"""Build the public discovery files from the same accepted entries as the site."""

import json
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from urllib.robotparser import RobotFileParser

import yaml

from validate import ROOT, active_types, parse_entry, require, validate


SITEMAP_NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
SOURCE_FIELDS = ("url", "locator", "source_edition", "source_modified")
OPTIONAL_FIELDS = ("authority_and_scope", "ratification_date", "content_license")
PUBLIC_BOUNDARY = (
    "Official SupoSystem institutional reference. The entries preserve the status and limits of "
    "their evidence. Inclusion does not establish independent validation or external recognition. "
    "Entry and source license notices apply to the text they cover."
)
SEARCH_AGENTS = ("Googlebot", "bingbot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot")
ROBOTS_META = {"robots", *(agent.casefold() for agent in SEARCH_AGENTS)}


class PublishedPage(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.canonicals = []
        self.links = set()
        self.directives = set()
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "link" and "canonical" in attrs.get("rel", "").lower().split():
            self.canonicals.append(attrs.get("href"))
        if tag == "a" and attrs.get("href"):
            self.links.add(attrs["href"])
        if tag == "meta" and attrs.get("name", "").casefold() in ROBOTS_META:
            self.directives.update(re.findall(r"[a-z]+", attrs.get("content", "").lower()))


def check_sitemap(site, base, entry_urls):
    root = ET.parse(site / "sitemap.xml").getroot()
    require(root.tag == f"{SITEMAP_NS}urlset", "expected an XML sitemap urlset")
    urls = [node.findtext(f"{SITEMAP_NS}loc") for node in root.findall(f"{SITEMAP_NS}url")]
    require(None not in urls and len(urls) == len(set(urls)), "missing or duplicate sitemap URLs")
    expected_entry_area = {urljoin(base, "entries/"), *entry_urls}
    entry_area = {url for url in urls if url.startswith(urljoin(base, "entries/"))}
    require(entry_area == expected_entry_area and base in urls, "sitemap differs from the public entry set")

    pages = {}
    for url in urls:
        path = url.removeprefix(base)
        require(url.startswith(base) and re.fullmatch(r"(?:[a-z0-9_-]+/)*", path),
                f"invalid sitemap URL: {url}")
        page = PublishedPage(site / path / "index.html")
        require(page.canonicals == [url], f"canonical URL mismatch: {url}")
        require(not page.directives.intersection({"noindex", "none", "nofollow"}), f"indexing directive blocks {url}")
        pages[url] = page
    return pages


def check_robots(site, base, urls):
    lines = (site / "robots.txt").read_text(encoding="utf-8").splitlines()
    named = {line.partition(":")[2].strip().casefold() for line in lines if line.lower().startswith("user-agent:")}
    parser = RobotFileParser()
    parser.parse(lines)
    require(parser.site_maps() == [urljoin(base, "sitemap.xml")], "robots.txt must declare the canonical sitemap")
    targets = [*urls, *(urljoin(base, name) for name in ("llms.txt", "llms-full.txt", "catalogue.json"))]
    for agent in SEARCH_AGENTS:
        require(agent.casefold() in named, f"missing explicit search crawler rule for {agent}")
        require(all(parser.can_fetch(agent, url) for url in targets), f"robots.txt blocks {agent}")


def read_entries(root, base):
    entries = []
    ids = set()
    types = active_types(root)
    for path in sorted((root / "docs/entries").rglob("*.md")):
        if path.name == "index.md":
            continue
        meta, body = parse_entry(path.read_text(encoding="utf-8"))
        validate(meta, body, path, types, ids)
        record = {key: meta[key] for key in ("id", "title", "division", "type", "revision", "evidence_boundary")}
        record.update({key: meta[key] for key in OPTIONAL_FIELDS if key in meta})
        record["url"] = urljoin(base, f"entries/{meta['id'].lower()}/")
        record["sources"] = [{key: source[key] for key in SOURCE_FIELDS if key in source} for source in meta["sources"]]
        entries.append((record, body))
    require(bool(entries), "no accepted public entries")
    return entries


def figure_text(body):
    """Retain the accessible description in the plain-text export."""
    import html
    def describe(m):
        return '**Figure 1.** ' + html.unescape(m.group(1))
    body = re.sub(r'<figure class="mf" data-summary="([^"]+)"[^>]*>.*?</figure>', describe, body, flags=re.S)
    require('<figure class="mf"' not in body, 'Missing figure summary')
    return body


def public_markdown(body, base, current_url, public_urls):
    body = figure_text(body)
    def public_link(match):
        destination = match[1]
        if destination.startswith("#"):
            return f"]({current_url}{destination})"
        if urlsplit(destination).scheme or destination.startswith("//"):
            return match[0]
        href = urlsplit(urljoin(markdown_url, destination))
        if href.path.endswith(".md"):
            public_url = urljoin(base, href.path.removesuffix(".md").lstrip("/") + "/")
            require(public_url in public_urls, f"article link has no public target: {destination}")
            href = href._replace(path=urlsplit(public_url).path)
        return f"]({href.geturl()})"

    # Resolve links written relative to an entry's Markdown file, then use the public routes.
    markdown_url = current_url.rstrip("/") + ".md"
    return re.sub(r"\]\(([^)\s]+)\)", public_link, body.strip())


def generate(root=ROOT):
    site = root / "site"
    config = yaml.safe_load((root / "mkdocs.yml").read_text(encoding="utf-8"))
    base = config["site_url"]
    name = config["site_name"]
    canonical = urlsplit(base)
    require(canonical.scheme == "https" and canonical.netloc and canonical.path == "/"
            and not canonical.query and not canonical.fragment, "expected an HTTPS canonical site root")
    entries = read_entries(root, base)
    pages = check_sitemap(site, base, {entry["url"] for entry, _ in entries})
    check_robots(site, base, pages)

    index = [
        f"# {name}", "", f"> {PUBLIC_BOUNDARY}", "", "## Discovery files", "",
        f"- [Entry index]({base}entries/)",
        f"- [Research Wing]({base}research/)",
        f"- [Editorial standards]({base}editorial-standards/)",
        f"- [XML sitemap]({base}sitemap.xml)",
        f"- [Structured JSON catalogue]({base}catalogue.json)",
        f"- [Full encyclopedia text]({base}llms-full.txt)",
        "", "## Accepted encyclopedia entries", "",
    ]
    full = [f"# {name} — full public text", "", PUBLIC_BOUNDARY]
    for entry, body in entries:
        url = entry["url"]
        for source in entry["sources"]:
            source_url = urlsplit(source["url"])
            require(not source_url.username and not source_url.password and source["url"] in pages[url].links,
                    f"{entry['id']}: source must be a public link on the canonical entry")
        label = f"{entry['id']} · {entry['title']}"
        classification = f"{entry['division']} / {entry['type']} · revision {entry['revision']}"
        index.append(f"- [{label}]({url}): {classification}")
        full.extend(("", "---", "", f"<!-- {entry['id']} -->", "",
                     f"[{label}]({url})", "", f"Classification: {classification}",
                     f"Evidence boundary: {entry['evidence_boundary']}", "",
                     "Source locators:", "",
                     *(f"- {source['url']} — {source['locator']}" for source in entry["sources"]),
                     "", public_markdown(body, base, url, pages)))

    catalogue = {
        "schema_version": 1,
        "site_name": name,
        "canonical_url": base,
        "editorial_boundary": PUBLIC_BOUNDARY,
        "entry_count": len(entries),
        "entries": [entry for entry, _ in entries],
    }
    outputs = {
        "llms.txt": "\n".join(index) + "\n",
        "llms-full.txt": "\n".join(full) + "\n",
        "catalogue.json": json.dumps(catalogue, ensure_ascii=False, indent=2) + "\n",
    }
    for filename, content in outputs.items():
        (site / filename).write_text(content, encoding="utf-8", newline="\n")
    print(f"PASS: Discovery files cover {len(entries)} accepted entries and {len(pages)} canonical sitemap URLs.")


if __name__ == "__main__":
    try:
        generate()
    except (OSError, ValueError, ET.ParseError) as error:
        sys.exit(f"Discovery build failed: {error}")

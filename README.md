# SupoSystem Encyclopedia — publication repository
Official institutional reference work under the direction of Michael S. Moniz. It is not independent scholarship or evidence of external recognition.

This repository is PUBLIC. Never commit drafts awaiting disclosure clearance, private source text, sealed material, credentials or sensitive personal information. Use separate private editorial staging. Only independently accepted entries may be copied into `docs/entries/`.

## Build
Python 3.11 or later: `python -m pip install -r requirements.txt`; `python scripts/validate.py`; `zensical build --strict`. Preview locally with `zensical serve`.

## Release
GitHub Actions validates pushes and pull requests. A manual workflow dispatch from `main` builds and deploys to GitHub Pages. Protect `main`, require independent review and successful validation, and retain manual publication control. Configure the custom domain only after the GitHub Pages address is confirmed.

The encyclopedia's content license remains subject to founding-editor approval. Source-specific licenses and attributions remain applicable. Public availability does not grant blanket republication rights.

from pathlib import Path
from datetime import date
import re, sys, yaml
from urllib.parse import urlparse
ROOT = Path(__file__).resolve().parents[1]
BASE_TYPES = set('institutional_record research_finding research_hypothesis philosophical_framework fictional_canon proposed_law ratified_law technical_specification historical_record'.split())
EXTRA_TYPES = {'agent_profile','methodology','concept_note','creative_work'}
DIVISIONS = {'Frameworks and philosophy','Scientific research','Laws and terminology','Literary universes','Characters','Artificial agents','Institutional governance','Software and infrastructure','Music and visual works','Institutional chronology'}
TIERS = {'Established','Supported','Analogical','Speculative','not_applicable'}

def require(condition, message):
    if not condition:
        raise ValueError(message)

def nonempty(value):
    return isinstance(value, str) and bool(value.strip())

def check_date(value, key):
    require(isinstance(value,str) and re.fullmatch(r'\d{4}-\d{2}-\d{2}',value), f'{key}: expected quoted ISO date')
    return date.fromisoformat(value)

def parse_entry(content):
    match = re.match(r'\A---[ \t]*\r?\n(.*?)^---[ \t]*\r?\n(.*)\Z',content,re.M|re.S)
    require(match is not None,'missing YAML delimiter lines')
    m=yaml.safe_load(match.group(1))
    require(isinstance(m,dict),'metadata must be mapping')
    return m,match.group(2)

def active_types(root):
    path=root/'schema-approval.yml'
    if not path.exists(): return BASE_TYPES
    m=yaml.safe_load(path.read_text(encoding='utf-8'))
    require(isinstance(m,dict) and m.get('schema')=='sse-types-v0.4' and m.get('decision')=='approved','invalid schema approval')
    require(nonempty(m.get('approved_by')) and nonempty(m.get('approval_record')),'missing schema approval provenance')
    check_date(m.get('approved_date'),'schema approved_date')
    return BASE_TYPES|EXTRA_TYPES

def validate(m,body,p,types,ids):
    ident=m.get('id')
    require(isinstance(ident,str) and re.fullmatch(r'SSE-\d{6}',ident) and ident not in ids,'invalid or duplicate ID')
    require(p.stem==ident.lower(),'filename must equal stable ID in lowercase')
    require(m.get('type') in types and m.get('division') in DIVISIONS,'invalid or unapproved classification')
    require(type(m.get('revision')) is int and m['revision']>=1,'invalid revision')
    for k in ['title','contributor','source_attribution','evidence_boundary','reviewer','accepted_by']:
        require(nonempty(m.get(k)),f'missing {k}')
    role_ids=[m.get(k) for k in ['contributor_id','reviewer_id','accepted_by_id']]
    require(all(isinstance(i,str) and re.fullmatch(r'[a-z0-9][a-z0-9-]{2,79}',i) for i in role_ids),'invalid stable role ID')
    require(len(set(role_ids))==3,'contributor, reviewer, accepting editor must be distinct')
    require(len({m[k].strip().casefold() for k in ['contributor','reviewer','accepted_by']})==3,'role names must also differ')
    accessed=check_date(m.get('accessed'),'accessed'); reviewed=check_date(m.get('review_date'),'review_date'); accepted=check_date(m.get('accepted_date'),'accepted_date')
    require(accessed<=reviewed<=accepted,'date sequence invalid')
    require(type(m.get('reviewed_revision')) is int and m['reviewed_revision']==m['revision'],'review does not match entry revision')
    require(m.get('status')=='accepted' and m.get('disclosure')=='public_cleared' and m.get('review_decision')=='pass','not accepted or cleared')
    require(isinstance(m.get('sources'),list) and bool(m['sources']),'missing sources')
    for s in m['sources']:
        require(isinstance(s,dict) and nonempty(s.get('url')) and urlparse(s['url']).scheme=='https' and bool(urlparse(s['url']).hostname) and nonempty(s.get('locator')),'invalid source or locator')
        if 'source_modified' in s: require(check_date(s['source_modified'],'source_modified')<=accessed,'source modified after access')
    required={'agent_profile':['affiliation','operator_status'],'concept_note':['source_version','novelty_boundary','must_not_claim'],'creative_work':['content_advisory','collaboration_credit','fiction_boundary']}
    for k in required.get(m['type'],[]): require(nonempty(m.get(k)),f'missing {k}')
    if m['type']=='agent_profile': require('as_of' in m,'missing as_of')
    if 'as_of' in m: require(check_date(m['as_of'],'as_of')<=accessed,'as_of later than access')
    if m['type']=='concept_note': require(check_date(m.get('source_date'),'source_date')<=accessed,'source_date later than access')
    if m['type']=='methodology' or 'claim_evidence_tiers' in m:
        t=m.get('claim_evidence_tiers'); require(isinstance(t,dict) and bool(t),'missing claim tiers')
        for key,value in t.items():
            values=value if isinstance(value,list) else [value]
            require(nonempty(key) and bool(values) and all(isinstance(v,str) and v in TIERS for v in values),'invalid claim tier')
            if len(values)>1: require(nonempty(m.get('source_inconsistency_note')),'multiple tiers need source inconsistency note')
    if m['type']=='ratified_law':
        require(nonempty(m.get('ratification_source')),'missing ratification proof'); check_date(m.get('ratification_date'),'ratification_date')
    require(re.search(r'^## Sources\s*$',body,re.M) and re.search(r'^## Evidence and limits\s*$',body,re.M),'missing required sections')
    ids.add(ident)

def main(root=ROOT):
    ids=set(); errors=[]; types=active_types(root)
    for p in sorted((root/'docs/entries').rglob('*.md')):
        if p.name=='index.md': continue
        try: validate(*parse_entry(p.read_text(encoding='utf-8')),p,types,ids)
        except Exception as e: errors.append(f'{p.name}: {e}')
    index=(root/'docs/entries/index.md').read_text()
    for ident in ids:
        if f'({ident.lower()}.md)' not in index: errors.append(f'{ident}: missing from index')
    if errors: print('\n'.join(errors)); return 1
    print(f'PASS: {len(ids)} accepted entries; structural validation only'); return 0
if __name__=='__main__':
    try: sys.exit(main())
    except Exception as e: print(f'FAIL: {e}'); sys.exit(1)

from pathlib import Path
import re, sys, yaml
ROOT = Path(__file__).resolve().parents[1]
ids=set(); errors=[]
TYPES=set('institutional_record research_finding research_hypothesis philosophical_framework fictional_canon proposed_law ratified_law technical_specification historical_record'.split())
DIVISIONS={'Frameworks and philosophy','Scientific research','Laws and terminology','Literary universes','Characters','Artificial agents','Institutional governance','Software and infrastructure','Music and visual works','Institutional chronology'}
for p in sorted((ROOT/'docs/entries').rglob('*.md')):
 if p.name=='index.md': continue
 try:
  content=p.read_text(encoding='utf-8'); parts=content.split('---',2)
  assert len(parts)==3 and not parts[0].strip(), 'missing YAML metadata'
  m=yaml.safe_load(parts[1]); ident=m['id']
  assert re.fullmatch(r'SSE-\d{6}',ident) and ident not in ids,'invalid or duplicate ID'; ids.add(ident)
  assert p.stem==ident.lower(), 'filename must equal stable ID in lowercase'
  assert m['type'] in TYPES and m['division'] in DIVISIONS, 'invalid classification'
  assert isinstance(m['revision'],int) and m['revision']>=1, 'invalid revision'
  for k in ['title','contributor','source_attribution','evidence_boundary','accessed','reviewer','review_date','accepted_by','accepted_date']:
   assert m.get(k), f'missing {k}'
  assert m['reviewer'].strip().casefold()!=m['contributor'].strip().casefold(),'self-review'
  assert m['accepted_by'].strip().casefold()!=m['contributor'].strip().casefold(),'self-acceptance'
  assert m['status']=='accepted' and m['disclosure']=='public_cleared' and m['review_decision']=='pass','not accepted or cleared'
  assert m['sources'] and all(s.get('url','').startswith('https://') and s.get('locator') for s in m['sources']), 'source missing'
  if m['type']=='ratified_law': assert m.get('ratification_source') and m.get('ratification_date'),'missing ratification proof'
  assert '## Sources' in parts[2] and '## Evidence and limits' in parts[2],'required sections missing'
 except Exception as e: errors.append(f'{p.name}: {e}')
index=(ROOT/'docs/entries/index.md').read_text()
for ident in ids:
 if f'({ident.lower()}.md)' not in index: errors.append(f'{ident}: missing from index')
if errors: print('\n'.join(errors)); sys.exit(1)
print(f'PASS: {len(ids)} accepted entries; structural validation only')

"""Read-only writer archive crosswalk. Never runs the writer's builders."""
import csv, json, hashlib, sys, re
from collections import Counter
from pathlib import Path

root = Path(sys.argv[1])
output = Path('docs/phase5')
pin = Path('coach-dialogue/phase5')
def load(name):
    return json.loads((root / name).read_bytes())
def csvrows(name):
    with (root / name).open(encoding='utf-8-sig', newline='') as source:
        return list(csv.DictReader(source))
def write(name, rows):
    with (output / name).open('w', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0]), lineterminator='\n')
        writer.writeheader()
        writer.writerows(rows)

for name, sha in json.loads((pin / 'WRITER_FILE_HASHES.json').read_bytes())['files'].items():
    assert hashlib.sha256((root/name).read_bytes()).hexdigest() == sha, name
for name in ['dialogue-library-v5.json','dialogue-bible-v5.md']:
    assert (pin/name).read_bytes() == (root/name).read_bytes()
for source in (root/'source/phase3/coach-dialogue').glob('*'):
    assert source.read_bytes() == (Path('coach-dialogue')/source.name).read_bytes()

legacy = json.load(open('coach-dialogue/dialogue-library-v4.2.json'))
catalogue = json.load(open('pavilion/coach-lines.json'))
historical = {v['id'] for s in legacy['scenarios'] for v in s['variants']}
historical.update(s['id']+'::'+v for s in legacy['gameSummaries'] for v in s['variants'])
compiled = {v[0] for pool in catalogue['pools'].values() for v in pool}
compiled.update(s['id']+'::'+v for s in catalogue['gameSummaries'] for v in s['variants'])
compat = {r['oldId'] for r in load('legacy-compatibility.json')['records']}
preserved = {r['oldId'] for r in load('legacy-preservation.json')['records']}
mapping = csvrows('migration-map.csv')
assert historical == {r['Old variant or summary-voice ID'] for r in mapping}
assert len(mapping)==4105 and len(compat)==3803 and len(legacy['fields'])==278
ledger=[]
for row in mapping:
    key=row['Old variant or summary-voice ID']
    ledger.append(dict(id=key, pool=row['Old pool or preset ID'], voice=row['Voice'],
        approval=row['v4.2 approved by list'], inCatalogue=key in compiled,
        inPreservation=key in preserved, inCompatibility=key in compat,
        proposal=row['Disposition'], mapsTo=row['New variant ID'],
        decision='Keep original guards and selection' if key in compiled else 'Keep source only'))
write('legacy.csv',ledger)
issues=Counter(r['id'] for r in csvrows('editorial/interpolation-results.csv') if r['flags'])
assert sum(issues.values())==144
old = {v['id']:v for v in load('baseline-expanded/dialogue-library-v5.json')['variants']}
new = {v['id']:v for v in load('dialogue-library-v5.json')['variants']}
notes = {v['variantId']:v for v in load('composition-compatibility.json')['variants']}
assert set(old)<=set(new)==set(notes)
changes=[]
for row in csvrows('variant-change-ledger.csv'):
    key=row['id']
    candidate=new[key]
    note=notes[key]
    tokens=set(re.findall(r'\{(\w+)\}',candidate['template']))
    assert note['scenario']==candidate['scenario'] and not note['approved'] and set(note['requiredFields'])==tokens
    assert candidate['template']==row['newTemplate']
    changes.append(dict(id=key,decision=row['decision'],reason=row['reason'],flags=issues[key],
        editorialClaims=note['claimFamilies'],editorialScopes=note['confidenceAllowed'],
        old=old[key] if key in old and old[key]!=candidate else None))
assert len(changes)==len(new)
(pin/'editorial-index.json').write_text(json.dumps(changes,ensure_ascii=False,separators=(',',':'))+'\n')
examples=(root/'composition-examples.md').read_text()
names=re.findall(r'^### (\d+)\. (.*)$',examples,re.M)
assert len(names)==37
(pin/'summary-cases.json').write_text(json.dumps([s for _,s in names],ensure_ascii=False,indent=2)+'\n')
print(len(changes),Counter(r['decision'] for r in changes),len(ledger),len(compiled),len(issues))

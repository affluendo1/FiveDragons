#!/usr/bin/env python3
"""Offline editorial screen, not a legal replay or independent editorial decision."""
import collections,csv,hashlib,html,itertools,json,pathlib,re,random,unicodedata,sys,difflib
from screen_candidates import screen, notation
D=pathlib.Path(__file__).resolve().parent.parent
J=lambda n:json.loads((D/n).read_text()); dump=lambda n,v:(D/n).write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
rows=J('dialogue-library-v5.1-candidate.json')['candidates']; historical=J('historical-candidate1-rendered-examples.json'); changes=J('changelog.json'); fixtures=J('fixture-expectations.json'); caps=J('contract/bible51-capabilities.json'); oldex=collections.defaultdict(list)
for e in historical['isolated_development_renders']+historical['synthetic_interpolations']:oldex[e['candidate_id']].append(e)
tok=re.compile(r'\{([a-z_]+)\}')
# The new proof routes have scenario-specific sample phrases, not facts extracted by runtime.
newargs={
'develop-knight':{'piece_np':'the knight'},'bishop-ray-cleared':{'piece_np':'the bishop'},'central-pawn-advance':{'piece_np':'the pawn'},'reinforce-piece':{'attacker_np':'the knight','target_np':'the central pawn'},'first-guard':{'attacker_np':'the rook','target_np':'the bishop'},'last-guard-lost':{'defender_np':'the queen','target_np':'the bishop','attacker_np':'the opposing knight'},'rook-open-entry':{'piece_np':'the rook'},'king-covers-pawn':{'target_np':'the passed pawn'},'prevent-legal-capture':{'attacker_np':'the opposing rook','target_np':'the bishop'},'persistent-attack-capture':{'attacker_np':'the knight','target_np':'the opposing queen'},'attack-restored':{'attacker_np':'the bishop','target_np':'the opposing rook'},'historical-interval':{'prior_event_clause':'White traded a rook and knight for a queen and bishop','actual_payoff_clause':'White gained four material points over that interval'}}
# Complete NP with determiner; never prepend a second determiner. Other held rows
# retain the supplied perspective-invariant clauses; they are not certified as viewer-aware.
def role_np(value,viewer,enemy=False):
 if viewer=='both':return value
 role=re.sub(r'^(?:the opposing |the |a |an |your opponent’s |your |White’s |Black’s )','',value,flags=re.I)
 return ('your opponent’s ' if enemy else 'your ')+role
# Supported adapter capitalises only the first character; held proposals explicitly
# request sentence-ready case for complete clauses and noun phrases at sentence boundaries.
def render(template,args,exact=False):
 if set(tok.findall(template))-args.keys() or any(not args[k].strip() for k in tok.findall(template)):raise ValueError('missing argument')
 def rep(m):
  a=args[m.group(1)]; prefix=template[:m.start()].rstrip()
  if not exact and (not prefix or prefix[-1:] in '.!?'):a=a[0].upper()+a[1:]
  return a
 t=tok.sub(rep,template); return t[0].upper()+t[1:]
def notational(t):
 n=''.join(c for c in unicodedata.normalize('NFKC',html.unescape(t)) if unicodedata.category(c)!='Cf')
 return notation(n) or bool(re.search(r'[♔-♟]|(?<!\w)[kqrbn][a-h][1-8](?!\w)|\b(?:move\s+\d+|\d+\.(?:\.\.)?\s*(?=[A-Za-z]))',n,re.I))
errors,warnings=screen(J('dialogue-library-v5.1-candidate.json')); report={'structural_errors':errors,'quarantine_warnings':len(warnings)}
try:
 import jsonschema
 jsonschema.validate(J('dialogue-library-v5.1-candidate.json'),J('contract/EDITORIAL-EXCHANGE.schema.json')); report['json_schema']='pass'
except ImportError:report['json_schema']='not run: jsonschema unavailable'
by={r['candidate_id']:r for r in rows}; results=[]; failures=[]; grammar=[]; long=[]; missing_checks=0; route_errors=[]; duplicate=[]; pool=collections.defaultdict(list)
for r in rows:
 i=r['candidate_id']; oldid=re.sub(r'\.c2-\d+$','',i); key=oldid.split('.')[-1]; compatible=r['status']=='compatible'
 route=next((c for c in caps['routes'] if all(r[k]==c[k] for k in ['scenario','surface','slot','scope']) and r['voice'] in c['voices']),None)
 if compatible and not(route and route['status']=='supported' and set(r['required_slots'])==set(route['required']) and set(r['claims'])==set(route['claims']) and set(r['positive_fixtures'])==set(route['positiveFixtures']) and set(r['negative_fixtures'])==set(route['negativeFixtures'])):route_errors.append(i)
 if not compatible and route and route['status']=='supported':route_errors.append(i)
 base=oldex[oldid]; samples=[]
 if compatible:
  samples=[(e['viewer'],e['inputs'],e['fixture'],'frozen Candidate.1 replay-derived inputs; Candidate.2 synthetic interpolation') for e in base]
  if not samples:raise ValueError(i)
 else:
  sample=base[0]['inputs'] if base else newargs.get(key,{})
  for v in ['w','b','both']:
   a=dict(sample)
   if key in newargs:
    for k,val in a.items():
     if k.endswith('_np'):
      enemy=val.startswith('the opposing '); a[k]=role_np(val,'both' if v=='both' else ('w' if v=='w' else 'b'),enemy if v=='w' else not enemy)
   samples.append((v,a,r['positive_fixtures'][0],'synthetic only; unchanged clauses may be perspective-invariant'))
 for v,a,f,p in samples:
  out=render(r['template'],a,compatible); results.append({'candidate_id':i,'viewer':v,'fixture':f,'inputs':a,'output':out,'provenance':p});
  if notational(out):failures.append({'id':i,'output':out})
  if re.search(r'\b(?:your your|the your|you attacks|white have|black have)\b',out,re.I) or re.search(r'[.!?]\s+[a-z]',out):grammar.append({'id':i,'output':out})
  if r['surface'] in ('ordinary','experimental') and len(out.split())>45:long.append({'id':i,'words':len(out.split())})
 if r['required_slots']:
  a=dict(samples[0][1]); a.pop(r['required_slots'][0]);
  try:render(r['template'],a,compatible); raise AssertionError('missing argument accepted')
  except ValueError:missing_checks+=1
 pool[(r['scenario'],r['voice'],r['surface'],r['slot'],tuple(r['claims']),tuple(r['positive_fixtures']))].append(r)
# Multiplicity check on supported fork: three targets (two of one role and one of another).
mult=[]
for r in rows:
 if r['status']=='compatible' and r['scenario']=='tactical.fork':
  out=render(r['template'],{'attacker_np':'your queen','targets_np':'your opponent’s two knights and rook'},True)
  mult.append({'id':r['candidate_id'],'output':out});
  if notational(out):failures.append(mult[-1])
  if re.search(r'\b(?:both|two targets|two pieces|two threats)\b',out,re.I):grammar.append(mult[-1])
for k,group in pool.items():
 for a,b in itertools.combinations(group,2):
  score=difflib.SequenceMatcher(None,a['template'].casefold(),b['template'].casefold()).ratio()
  if score>=.85:duplicate.append({'a':a['candidate_id'],'b':b['candidate_id'],'similarity':round(score,3)})
negative=['Qd4','qd4','Nf3','e2e4','♛','Q&#100;4','Q\u202ed4','14. Qd4','move 24','O-O']
assert all(notational(t) for t in negative)
# Same frozen input on both versions; blind labels randomized reproducibly.
comparison=[]; blind=[]; key=[]; rng=random.Random(5102)
for i,e in changes['revised'].items():
 s=next((a for a in oldex[i] if a['viewer']=='both'),oldex[i][0]); args=s['inputs']; exact=by[i]['status']=='compatible'; a=render(e['before'],args,exact); b=render(e['after'],args,exact)
 comparison.append({'id':i,'inputs':args,'before':a,'after':b,'reason':e['reason'],'provenance':'identical frozen input; synthetic render of both versions'})
 swap=rng.choice([True,False]); n=f'B{len(blind)+1:03}'; blind.append({'case':n,'voice':by[i]['voice'],'scenario':by[i]['scenario'],'evidence_inputs':args,'A':b if swap else a,'B':a if swap else b,'assessment':'Score each for naturalness, comprehension, specificity, fidelity to provided proof guard and voice (1–5); no score prefilled.','proof_guard':by[i]['notes']});key.append({'case':n,'candidate2':'A' if swap else 'B','candidate_id':i})
dump('rendered-examples.json',{'provenance':'Candidate.2 synthetic interpolation only. Historical Candidate.1 actual adapter outputs in separately named file. No live or new engineering rendering.','examples':results,'multiplicity_probes':mult});dump('before-after-comparison.json',comparison);dump('blinded-editorial-packet.json',blind);dump('blinded-answer-key.json',key);dump('repetition-review-flags.json',duplicate)
report.update(candidate_rows=len(rows),table_matched=sum(r['status']=='compatible' for r in rows),route_errors=route_errors,synthetic_interpolations=len(results),notation_failures=failures,grammar_flags=grammar,overlong_flags=long,missing_argument_rejections=missing_checks,multiplicity_probes=len(mult),negative_notation_probes=len(negative),near_duplicate_flags=len(duplicate),comparison_pairs=len(comparison),independent_human_assessment='not conducted',new_legal_replay='not executed: dependency unavailable',new_runtime_rendering='not executed')
dump('validation-report.json',report);print(json.dumps({k:(len(v) if isinstance(v,list) else v) for k,v in report.items()},indent=2));sys.exit(bool(errors or route_errors or failures))

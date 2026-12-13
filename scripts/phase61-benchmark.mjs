import {createResolver} from '../pavilion/coach-compose.js';
import { readFileSync,writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { River } from '../pavilion/hand.js';
import { Chess } from 'chess.js';
import { handPhase } from '../pavilion/ledger.js';
import { finalReview } from '../pavilion/review-results.js';
import { planCoachReview,coachSummary } from '../pavilion/coach-dialogue.js';
import { loadOpenings } from '../pavilion/openings.js';
import { manifest } from './coach-compiler.mjs';
import { files,replay } from './coach-corpus.mjs';
import scores from '../tests/fixtures/intelligence/phase4-scores.json' with {type:'json'};
import live from '../tests/fixtures/phase5/live-scores.json' with {type:'json'};
const openings = readFileSync('public/openings.json');
await loadOpenings(JSON.parse(openings));
const production=process.argv.includes('--approved');
const release=production||process.argv.includes('--release');
const prior=process.argv.includes('--prior');
const {stage,resolverFor,enabled,fixtures,variants,approved,packageHash}=await import(release?'./phase62-release.mjs':prior?'./phase6-candidate.mjs':'./phase61-candidate.mjs');
const policy=production?JSON.parse(readFileSync('release/policy.json')):null;
const started=performance.now(),artifact=production?approved(policy):stage();
const staged=production?createResolver(artifact,{mode:'approved',enabled:policy.allowlist}):resolverFor(artifact);
const summaries={};
const compileMs=performance.now()-started;
const games=files.map(file=>({name:file,...replay(file,scores.standard)}));
const extra=live.map(({name,moves,plies})=>{
  const river=River.fromPGN(readFileSync('tests/fixtures/phase5/games/'+name+'.pgn','utf8'));
  assert.equal(plies,river.tiles.length);
  assert.equal(plies,moves.length);
  const measured=moves.map((entry,i)=>{
    assert.equal(entry.move,river.tiles[i].san);
    return {...entry,phase:handPhase(new Chess(river.tiles[i].before))};
  });
  return {name,river,entries:finalReview(measured,river.headers,river.tiles).entries};
});
const inc=(o,k)=>o[k]=(o[k]??0)+1;
import {branchCoach} from '../pavilion/coach-dialogue.js';
import {ReviewVariations} from '../pavilion/review-variation.js';
import {explainReview} from '../pavilion/coach-explain.js';
import {signature,similar} from '../pavilion/coach-diversity.js';
import {readings,line,play} from '../tests/fixtures/phase5/cases.js';
const voices=manifest.voices, views=['w','b','both'];
const out=(name,value)=>writeFileSync('docs/phase6.1/'+name+'.json',JSON.stringify(value,null,2)+'\n');
const controlled=[...games,...extra];
// Deterministic legal workloads. Frozen labels stress specific lanes, not engine judgements.
function generate(name,n,seed,style,fen) {
  const h=new Chess(fen),codes=[];
  for(const lan of fen?[]:'d2d4 d7d5 c2c4 e7e6 b1c3 g8f6'.split(' ')) codes.push(h.move(lan).lan);
  while(codes.length<n&&!h.isGameOver()){
    const moves=h.moves({verbose:true});
    const subset=moves.filter(m=>style==='capture'?m.captured:style==='quiet'?!m.captured&&!m.san.includes('+'):true);
    const pool=subset.length?subset:moves;
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    codes.push(h.move(pool[Math.floor(seed*pool.length/2**32)].lan).lan);
  }
  const river=play(fen,codes.join(' '));
  const entries=readings(river).map((e,i)=>({...e,label:style==='errors'&&i%3?'Mistake':i%4?'Good':'Excellent'}));
  return {name,river,entries};
}
const stress=[generate('short',18,2,'capture'),generate('quiet',88,14,'quiet'),
  generate('trades',80,1,'capture'),generate('acceptable',110,60,'mixed'),
  generate('mistakes',84,3,'errors'),generate('late',160,45,'mixed'),
  generate('rook ending',148,15,'quiet','1r4k1/5pp1/8/8/8/8/5PP1/1R4K1 w - - 0 1')];
// Separate observed workload choices from isolated proof-fixture renders.
const reach={};
function countUse(id,session,kind){
  if(!release)return;
  const counts=(reach[id]??={})[session]??={eligible:0,selected:0};
  counts[kind]++;
}
const cohortIDs={},times={},metrics={},examples={},samples={},summaryIDs=new Set(),observed=new Set(),uses={};
function time(name,fn){
  const start=performance.now(),r=fn();
  (times[name]??=[]).push(performance.now()-start);
  return r;
}
function group(k) {
  return metrics[k]??={calls:0,served:0,multi:0,exact:0,last8:0,reusedID:0,template:0,near:0,intro:0,
    composition:0,joke:0,relationship:0,overlap:0,exhausted:0,eligible:new Set(),selected:new Set(),
    sequences:new Set(),slots:{},fallback:{},causes:{}};
}
const ids=m=>m?.components?.map(c=>c.id)??[];
function session(set,mode,voice,length) {
  const seen=[],keys=new Set(),starts=new Set(),forms=new Set(),facts=new Set(),jokes=new Set(),texts=new Set();
  const base=set+'/'+mode;
  const groups=[base,base+'/'+voice,base+'/'+(length<60?'short':length<=120?'typical':'long')].map(group);
  const observe=d=>{for(const x of d?.eligible??[]){
    countUse(x.id,base,'eligible');
    for(const g of groups)g.eligible.add(x.id);
  }};
  function read(m,original) {
    if(!m||m.silent)return;
    const s=signature(m.text),parts=m.components??[],selected=ids(m);
    const source=parts.length?'v5':/^(explain|local)\//.test(m.id)?'local':'legacy';
    const cohort=cohortIDs[set]??=new Set();
    for(const id of selected)cohort.add(id);
    const all=parts.length?selected:source==='legacy'?[m.id,m.note?.id].filter(Boolean):[];
    const intro=s.intro;
    const pattern=parts.length>1?parts.map(c=>c.slot+'-'+c.claims.join('+')).join('/'):null;
    const claims=(m.trace?.claims??[]).filter(c=>parts.some(p=>p.route===c.route));
    const links=claims.map(c=>[m.trace.actor,c.route,c.fields.observation].join('/')).filter((_,i)=>claims[i].fields.observation);
    const humorous=m.humour||/postcode|premises|parliament|contractual|invoice|resign.*discussion|appointment|to-do list|scheduling problem/i.test(m.text);
    const flags={exact:texts.has(m.text),last8:seen.slice(-8).some(t=>t.text===m.text),
      reusedID:all.some(id=>keys.has(id)),template:forms.has(s.shape),
      near:seen.some(t=>t.shape!==s.shape&&similar(t,s)),intro:intro&&starts.has(intro),
      composition:pattern&&forms.has(pattern),joke:humorous&&jokes.has(s.shape),
      relationship:links.some(x=>facts.has(x)),overlap:original&&!original.silent&&
        (original.text===m.text||ids(original).some(id=>selected.includes(id))),
      exhausted:m.reuse||parts.some(c=>c.reuse)};
    for(const g of [...groups,group(base+'/source/'+source),group(base+'/'+voice+'/'+source)]) {
      g.calls++;
      for(const [flag,value] of Object.entries(flags))if(value)g[flag]++;
      if(parts.length) {
        g.served++;
        if(parts.length>1)g.multi++;
        g.sequences.add(selected.join('/'));
        for(const c of parts){
          inc(g.slots,c.slot);
          g.selected.add(c.id);
          observed.add(c.id);
        }
      }else inc(g.fallback,m.scenario??'boundary');
      if(flags.reusedID||flags.exact) inc(g.causes,m.reuse||parts.find(c=>c.reuse)?.reuse||
        (source==='local'?'fixed board wording':source==='v5'?'same rendered text or constrained choice':'specialised or fixed fallback'));
    }
    for(const id of selected){inc(uses,id);countUse(id,base,'selected');}
    if(pattern) forms.add(pattern);
    if(humorous)jokes.add(s.shape);
    for(const id of all) keys.add(id);
    for(const link of links) facts.add(link);
    seen.push({...s,text:m.text});
    starts.add(intro); forms.add(s.shape); texts.add(m.text);
  }
  return {observe,read};
}
function sample(key,m){
  if(m?.text)samples[key]={text:m.text,ids:ids(m),scenario:m.scenario};
}
for(const [set,list] of [['controlled',controlled],['stress',stress]])for(const {name,river:g,entries} of list) {
  const args=[entries,g.tiles,g.headers];
  for(const v of voices){
    const summary=coachSummary(entries,g.headers,g.tiles,v,staged);
    const data=summaries[set+'/'+v]??={calls:0,served:0};
    data.calls++;
    if(ids(summary).length)data.served++;
    for(const id of ids(summary)){
      summaryIDs.add(id);
      countUse(id,set+'/summary','selected');
      (cohortIDs[set]??=new Set()).add(id);
    }
    sample([name,v,'summary'].join('/'),summary);
    for(const lens of views){
      const ordinary=session(set,'ordinary',v,entries.length),explain=session(set,'explain',v,entries.length);
      if(set==='controlled'){
        const baseline=session('default','ordinary',v,entries.length);
        const normal=planCoachReview(...args,lens,v,null,null);
        for(const m of [...normal.openingEvents,...normal.messages])baseline.read(m);
      }
      const plan=time('plan',()=>planCoachReview(...args,lens,v,e=>ordinary.observe(e.decision),staged));
      for(const m of [...plan.openingEvents,...plan.messages])ordinary.read(m);
      for(const [i,m] of plan.messages.entries()){
        const d=time('explain',()=>explainReview(...args,i,lens,v,staged,explain.observe)).dialogue;
        explain.read(d,m);
        if(lens==='both'&&set==='controlled')for(const [mode,msg] of [['ordinary',m],['explain',d]])
          sample([name,v,mode,i+1].join('/'),msg);
      }
      const last=entries.length-1;
      time('lateRevisit',()=>explainReview(...args,last,lens,v,staged));
      if(lens==='both'&&v==='analytical'){
        const fresh=structuredClone(entries);
        time('coldLate',()=>explainReview(fresh,g.tiles,g.headers,last,lens,v,staged));
        for(let i=0;i<30;i++)time('randomNavigation',()=>planCoachReview(...args,lens,v).messages[(i*71)%entries.length]);
      }
    }
  }
}
for(const voice of voices)for(const [test,gain] of [['stronger',80],['near',10],['adverse',65],['weaker',-90],['retry',95]]) {
  const track=session('branches','experiment',voice,19);
  const r={...staged,resolve(...args){const d=staged.resolve(...args);track.observe(d);return d}};
  const original=play(undefined,'e2e4'), trials=new ReviewVariations();
  const reference=()=>({matched:true,color:'w',move:'e4',label:test==='adverse'?'Blunder':'Good',played:line('e2e4')});
  let first;
  for(const move of new Chess().moves({verbose:true}).filter(m=>m.san!=='e4')){
    const item=trials.draft(original,{index:1},{rootIndex:0,origin:'retry'});
    trials.play(move);
    const entry={matched:true,move:move.san,color:'w',label:test==='adverse'||test==='weaker'?'Mistake':'Good',
      constrained:test!=='retry'||move.san!=='Nf3',played:line(move.lan,gain),best:line(move.lan,gain)};
    item.entries[0]={state:'ready',entry};
    const msg=time('experiment',()=>branchCoach(item,voice,reference,r));
    track.read(msg);
    sample([test,voice,'experiment',move.san].join('/'),msg);
    first??={item,msg};
  }
  assert.equal(branchCoach(first.item,voice,reference,r).text,first.msg.text);
}
for(const [key,g] of Object.entries(metrics)){
  g.rates=Object.fromEntries(Object.entries(g).filter(([k,v])=>k!=='calls'&&typeof v==='number').map(([k,v])=>[k,+(v/g.calls).toFixed(5)]));
  g.unique=g.selected.size;
  g.eligibleUnused=key.split('/').length<=3&&!key.endsWith('/source')?[...g.eligible].filter(id=>!g.selected.has(id)).length:null;
  if(key.split('/').length>3){delete g.eligibleUnused;delete g.eligible}else g.eligible=g.eligible.size;
  if(key.split('/').length===2)g.observedIDs=[...g.selected].sort();
  g.sequences=g.sequences.size;delete g.selected;
}
for(const [key,arr] of Object.entries(times)){
  arr.sort((a,b)=>a-b);
  times[key]={n:arr.length,median:arr[Math.floor(arr.length/2)],p95:arr[Math.floor(arr.length*.95)]};
}
// Isolate retained memory of a single loaded long game. Warm up the
// implementation before GC and retain both ordinary and Explain caches.
function retained(){
  const {river:g,entries}=stress[5];
  global.gc?.();
  const rows=structuredClone(entries),start=process.memoryUsage().heapUsed;
  const plan=planCoachReview(rows,g.tiles,g.headers,'both','analytical',null,staged);
  for(const i of rows.keys())explainReview(rows,g.tiles,g.headers,i,'both','analytical',staged);
  global.gc?.();
  const delta=process.memoryUsage().heapUsed-start;
  return {bytes:delta,plies:plan.messages.length,exposedGC:!!global.gc};
}
const report={packageHash,...(release&&{reach}),summaries,mode:staged.mode,compileMs,retained:retained(),cohorts:Object.fromEntries(Object.entries(cohortIDs).map(([k,v])=>[k,[...v].sort()])),stage:artifact.compiled.length,routes:production?policy.allowlist.length:enabled.length,metrics,times,summaryIDs:[...summaryIDs].sort(),
  allObserved:[...new Set([...summaryIDs,...observed])].sort(),uses};
for(const k of ['default/ordinary','controlled/ordinary','controlled/explain','stress/ordinary','stress/explain','branches/experiment']){
 const g=metrics[k];console.log(k,g.calls,g.served,g.multi,g.unique,g.exact,g.template,g.reusedID,g.intro,g.last8);
}
if(release)writeFileSync(process.argv[2],JSON.stringify(report,null,2)+'\n');
else if(prior)writeFileSync(process.argv[2],JSON.stringify({report,samples}));
else {
  const before=JSON.parse(readFileSync(process.argv[2]));
  assert.equal(before.report.metrics['controlled/ordinary'].served,4299);
  assert.equal(before.report.metrics['controlled/explain'].served,4344);
  assert.equal(before.report.cohorts.controlled.length,365);
  const picked=new Set();
  for(const [key,m] of Object.entries(samples)){
    const [voice,context]=key.split('/').slice(-3), old=before.samples[key];
    if(!old||old.text===m.text)continue;
    const tag=[voice,context,m.scenario].join('/');
    if(!picked.has(tag)){examples[key]={before:old,after:m};picked.add(tag)}
  }
  out('examples',examples);
  out('benchmark',{prior:before.report,current:report});
  out('matrix',Object.entries(fixtures).map(([fixture,ids])=>({fixture,components:ids.length,
    routes:[...new Set(ids.map(id=>variants.get(id).scenario))],observed:ids.filter(id=>observed.has(id)||summaryIDs.has(id))})));
  out('stress',stress.map(({name,river,entries})=>({name,root:river.root,plies:entries.length,moves:river.tiles.map(m=>m.lan),labels:entries.map(e=>e.label)})));
}

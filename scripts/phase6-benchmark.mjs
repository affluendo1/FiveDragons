import { readFileSync,writeFileSync,readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { River } from '../pavilion/hand.js';
import { Chess } from 'chess.js';
import { handPhase } from '../pavilion/ledger.js';
import { finalReview } from '../pavilion/review-results.js';
import { planCoachReview,coachSummary } from '../pavilion/coach-dialogue.js';
import { loadOpenings } from '../pavilion/openings.js';
import { manifest } from './coach-compiler.mjs';
import { stage,resolverFor,enabled,fixtures,variants,fileHash } from './phase6-candidate.mjs';
import { files,replay } from './coach-corpus.mjs';
import { tests } from '../tests/fixtures/phase5/cases.js';
import scores from '../tests/fixtures/intelligence/phase4-scores.json' with {type:'json'};
import live from '../tests/fixtures/phase5/live-scores.json' with {type:'json'};
const out=(name,value)=>writeFileSync('docs/phase6/'+name+'.json',JSON.stringify(value,null,2)+'\n');
const openings = readFileSync('public/openings.json');
await loadOpenings(JSON.parse(openings));
const artifact=stage(), staged=resolverFor(artifact);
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
import * as prior from './phase5-candidate.mjs';
import {fixture} from '../tests/fixtures/phase6/cases.js';
import {routes} from '../pavilion/coach-routes.js';
import {explainReview} from '../pavilion/coach-explain.js';
import {additions} from './phase6-candidate.mjs';
const previous=prior.resolverFor(prior.stage());
const history=JSON.parse(readFileSync('docs/phase5/benchmark.json'));
const all=[...games,...extra];
const voices=manifest.voices,views=['w','b','both'];
const examples=[],summaries=[],warnings=[];
const selected=m=>m?.components?.map(c=>c.id)??[];
function measure(){
  const eligible=new Set(),observed=new Set(),tuples=new Set(),dist={},slot={},family={},route={},voice={},view={},rejected={},fallback={};
  let calls=0,served=0,multi=0,components=0,duplicates=0,repeatedText=0,repeatedIDs=0,maxChars=0;
  return {
    observe(d){
      for(const x of d?.eligible??[]) eligible.add(x.id);
      for(const x of d?.rejected??[]) inc(rejected,x.reason);
    },
    read(m,v,lens,recent){
      if(m.silent)return;
      calls++;
      const ids=selected(m),n=ids.length;
      inc(dist,n);
      maxChars=Math.max(maxChars,m.text.length);
      if(n){
        served++;
        if(n>1) multi++;
        tuples.add(ids.join('/'));
        components+=n;
        inc(view,lens);
        const row=voice[v]??={served:0,multi:0,chars:0};
        row.served++;row.chars+=m.text.length;
        if(n>1)row.multi++;
        const atoms=m.components.flatMap(x=>x.claims);
        if(new Set(atoms).size!==atoms.length)duplicates++;
        for(const c of m.components) {
          observed.add(c.id);
          inc(slot,c.slot);inc(family,c.route.split('.')[0]);inc(route,c.route);
          if(recent.slice(-2).some(p=>selected(p).includes(c.id)))repeatedIDs++;
        }
      } else inc(fallback,m.trace?.fallback??'original event');
      if(recent.slice(-8).some(p=>p.text===m.text))repeatedText++;
      recent.push(m);
      if(/[{}]|the the |undefined|\bnull\b|\s{2,}|\b(?:is|with) The\b/i.test(m.text.replace(/\b(is|with) the\b/g,'_')) && warnings.length<50)
        warnings.push({ids,text:m.text});
    },
    report(){
      return {calls,served,multi,distribution:dist,components,mean:components/calls,meanWhenStaged:components/served,maxChars,
        eligible:eligible.size,eligibleIDs:[...eligible].sort(),observed:observed.size,observedIDs:[...observed].sort(),
        uniqueOrdered:tuples.size,duplicates,repeatedText,repeatedIDs,slot,family,route,voice,view,rejected,fallback};
    }
  };
}
const ordinary=measure(), detail=measure(), old=measure(), times=[],demos={},arrows={};
const seen=new Set();
for(const {river:g,entries,name} of all)for(const v of voices){
  const args=[entries,g.tiles,g.headers];
  const summary=coachSummary(entries,g.headers,g.tiles,v,staged);
  summaries.push({name,v,text:summary?.text,ids:selected(summary)});
  for(const lens of views) {
    const review=(r,m)=>planCoachReview(...args,lens,v,e=>m.observe(e.decision),r);
    const before=review(previous,old),now=review(staged,ordinary);
    for(const [run,metric] of [[before,old],[now,ordinary]]) {
      const recent=[];
      for(const m of [...run.openingEvents,...run.messages])metric.read(m,v,lens,recent);
    }
    const recent=[];
    for(const [i,move] of g.tiles.entries()){
      const start=performance.now();
      const d=explainReview(...args,i,lens,v,staged,detail.observe);
      times.push(performance.now()-start);
      const m=d.dialogue;
      detail.read(m,v,lens,recent);
      inc(demos,d.source);
      const h=new Chess(move.before);
      for(const [j,step] of d.moves.entries()){
        assert.equal(step.before,h.fen());
        assert.equal(h.move(step.lan).san,step.san);
        if(d.source==='recorded')assert.equal(step.lan,g.tiles[i+j].lan);
      }
      const after=new Chess(move.after);
      for (const a of d.arrows){
        const from=a.code.slice(0,2),to=a.code.slice(2);
        assert.ok(after.get(from) && after.attackers(to,after.get(from).color).includes(from),name+' '+i+' '+a.code);
        inc(arrows,a.role);
      }
      const key=v+'/'+(m.components?.map(x=>x.route).join('/')||m.trace.grade);
      if(!seen.has(key) && (lens==='both'||i===21)){
        seen.add(key);
        examples.push({name,ply:i+1,voice:v,viewer:lens,grade:m.trace.grade,
          legacy:planCoachReview(...args,lens,v).messages[i].text,phase5:before.messages[i].text,
          ordinary:now.messages[i].text,ordinaryIDs:selected(now.messages[i]),explain:m.text,ids:selected(m),
          evidence:m.trace.claims,demonstration:m.trace.demonstration});
      }
    }
  }
}
const targeted=new Set(),matrix=[];
for(const [phase,groups] of [[5,prior.fixtures],[6,additions]])for(const [key,ids] of Object.entries(groups)){
  const sample=phase===5?tests.get(key)(true):fixture(key,true);
  for(const voice of new Set(ids.map(id=>variants.get(id).voice))){
    const m=sample.run(staged,voice,'both');
    for(const id of selected(m))targeted.add(id);
    matrix.push({phase,key,voice,root:sample.g.root,path:sample.g.tiles.map(x=>x.lan),index:sample.index,
      isolated:ids.filter(id=>variants.get(id).voice===voice),targeted:selected(m),text:m?.text,claims:m?.trace?.claims});
  }
}
const percentiles=t=>{t.sort((a,b)=>a-b);return {n:t.length,median:t[Math.floor(t.length*.5)],p95:t[Math.floor(t.length*.95)]};};
const elapsed=(fn,n)=>{fn();return percentiles(Array.from({length:n},()=>{const t=performance.now();fn();return performance.now()-t;}));};
const {river:g,entries}=games[2];
const plan=r=>planCoachReview(entries,g.tiles,g.headers,'both','analytical',()=>{},r);
const lateJump=()=>{const long=games[0];
  explainReview(long.entries,long.river.tiles,long.river.headers,long.river.tiles.length-1,'both','analytical',resolverFor(artifact));
};
const timings={lateJumpPlies:games[0].river.tiles.length,lateJumpFreshResolver:elapsed(lateJump,8),explain:percentiles(times),compile:elapsed(stage,5),index:elapsed(()=>resolverFor(artifact),50),
  plies:g.tiles.length,phase5:elapsed(()=>plan(previous),40),phase6:elapsed(()=>plan(staged),40)};
function bundle(dir){
  const path=dir+'/assets/';
  const raw=Buffer.concat(readdirSync(path).filter(f=>f.endsWith('.js')).map(f=>readFileSync(path+f)));
  const text=raw.toString();
  for(const token of ['test.tactical.discovered-attack','PINNED FILE','intelligence-phase5.test.js','approvalKeyInput','composition-compatibility.json']) assert.ok(!text.includes(token));
  const included=[...variants.keys()].filter(id=>text.includes(id));
  if(dir==='dist') assert.equal(included.length,0);
  else assert.equal(included.length,artifact.compiled.length);
  return {bytes:raw.length,gzip:gzipSync(raw).length,ids:included.length};
}
const report={fileHash,counts:artifact.counts,projections:Object.keys(routes).length,routes:enabled.length,
  games:all.length,plies:all.reduce((n,g)=>n+g.river.tiles.length,0),
  phase5:old.report(),ordinary:ordinary.report(),explain:detail.report(),demos,arrows,
  isolatedIDs:new Set(matrix.flatMap(r=>r.isolated)).size,targeted:targeted.size,
  targetedIDs:[...targeted].sort(),summaries:summaries.length,summaryIDs:[...new Set(summaries.flatMap(x=>x.ids))],
  warnings,timings,heapUsed:process.memoryUsage().heapUsed,peakRSSKiB:process.resourceUsage().maxRSS,
  data:{previous:history.data,production:bundle('dist'),testOnly:bundle('test-results/coach-test-only')}};
for(const key of ['phase5','ordinary','explain']){
  const m=report[key];
  console.log(key,m.calls,m.served,m.multi,m.eligible,m.observed,m.slot,m.repeatedText,m.repeatedIDs);
  assert.equal(m.duplicates,0);
  assert.equal(m.repeatedIDs,0);
}
assert.equal(report.ordinary.calls,7281);
console.log(timings,report.data);
out('benchmark',report);out('examples',examples);out('summaries',summaries);out('matrix',matrix);

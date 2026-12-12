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
import { stage,resolverFor,enabled,fixtures,variants,fileHash } from './phase5-candidate.mjs';
import { files,replay } from './coach-corpus.mjs';
import { tests } from '../tests/fixtures/phase5/cases.js';
import {summaryCases} from '../tests/fixtures/phase5/summaries.js';
import scores from '../tests/fixtures/intelligence/phase4-scores.json' with {type:'json'};
import live from '../tests/fixtures/phase5/live-scores.json' with {type:'json'};
import legacy from '../pavilion/coach-lines.json' with {type:'json'};
const out=(name,value)=>writeFileSync('docs/phase5/'+name+'.json',JSON.stringify(value,null,2)+'\n');
const openings = readFileSync('public/openings.json');
await loadOpenings(JSON.parse(openings));
const artifact=stage(), staged=resolverFor(artifact);
const registry=new Set(Object.values(legacy.pools).flat().map(v=>v[0]));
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
const examples=[];
function corpus(set,resolver) {
  const eligible=new Set(),oldEligible=new Set(),selected=new Set(),legacyIDs=new Set(),tuples=new Set(),multi=new Set();
  const rejections={},voice={},perspective={},slots={},routes={},fallback={},presets={},summarySelections={},summaryIDs=new Set();
  let calls=0,served=0,combined=0,repeatedText=0,duplicateAtoms=0,recentComponents=0,summaryCount=0;
  for (const {river:g,entries,name} of set) for (const v of manifest.voices) {
    const summary=coachSummary(entries,g.headers,g.tiles,v,resolver);
    if(summary) {
      summaryCount++;
      inc(presets,summary.id);
      for(const c of summary.components??[]) {inc(summarySelections,c.route);summaryIDs.add(c.id);}
    }
    for(const viewer of ['w','b','both']) {
      const selection=planCoachReview(entries,g.tiles,g.headers,viewer,v,e=>{
        for(const id of e.eligible) if(registry.has(id)) oldEligible.add(id);
        for(const {id} of e.decision?.eligible??[]) eligible.add(id);
        for(const {reason} of e.decision?.rejected??[]) inc(rejections,reason);
      },resolver);
      const recent=[];
      for(const msg of [...selection.openingEvents,...selection.messages]) {
        if(msg.silent) continue;
        calls++;
        if(recent.slice(-8).some(m=>m.text===msg.text)) repeatedText++;
        if(!msg.components) {
          for(const item of [msg,msg.note,...msg.events??[]].filter(Boolean)) if(registry.has(item.id)) legacyIDs.add(item.id);
          if(resolver) inc(fallback,msg.trace?.fallback??'separate original event');
        } else {
          served++;inc(voice,v);inc(perspective,viewer);
          const tuple=msg.components.map(c=>c.id).join('/');
          tuples.add(tuple);
          if(msg.components.length>1){combined++;multi.add(tuple);}
          const atoms=msg.components.flatMap(c=>c.claims);
          if(atoms.length!==new Set(atoms).size) duplicateAtoms++;
          for(const c of msg.components) {
            if(recent.slice(-2).some(m=>m.components?.some(k=>k.id===c.id))) recentComponents++;
            selected.add(c.id);inc(slots,c.slot);inc(routes,c.route);
          }
          if(viewer==='both' && !examples.some(e=>e.voice===v && e.route===msg.scenario)) {
            const i=msg.trace.ply-1;
            examples.push({name,voice:v,viewer,ply:i+1,route:msg.scenario,
              legacy:planCoachReview(entries,g.tiles,g.headers,viewer,v).messages[i].text,
              staged:msg.text,ids:msg.components.map(c=>c.id)});
          }
        }
        recent.push(msg);
      }
    }
  }
  return {games:set.length,calls,legacyEligible:oldEligible.size,legacySelected:legacyIDs.size,
    served,fallback,combined,uniqueOrdered:tuples.size,uniqueMulti:multi.size,duplicateAtoms,recentComponents,repeatedText,
    eligible:eligible.size,eligibleIDs:[...eligible].sort(),observed:selected.size,observedIDs:[...selected].sort(),voice,perspective,slots,routes,rejections,
    summaries:{calls:summaryCount,presets,summarySelections,observedIDs:[...summaryIDs].sort()}};
}
const coverage={};
for (const [id,set] of [['phase4',games],['additional',extra]]) {
  const baseline=corpus(set),candidate=corpus(set,staged);
  assert.equal(baseline.calls,candidate.calls);
  assert.equal(candidate.duplicateAtoms+candidate.recentComponents,0);
  coverage[id]={baseline,candidate};
}
assert.equal(coverage.phase4.baseline.calls,5100);
const traces=[],matrix={};
for(const [key,group] of Object.entries(fixtures)) {
  const positive=tests.get(key)(true),negative=tests.get(key)(false);
  for(const v of new Set(group.map(id=>variants.get(id).voice))) {
    for(const viewer of ['both','w','b']) {
      const msg=positive.run(staged,v,viewer);
      if(viewer!=='both'&&!['review','preview'].includes(msg?.trace?.consumer)) continue;
      const neg=negative.run(staged,v,viewer);
      const legacy=positive.run(undefined,v,viewer)?.text;
      const ids=msg?.components?.map(c=>c.id)??[];
      assert.ok(ids.some(id=>group.includes(id)),key);
      assert.ok(!neg?.components?.some(c=>group.includes(c.id)),key);
      const g=positive.g;
      const selected=msg.trace.chosen;
      const proof=msg.trace.claims.filter(c=>selected.some(v=>v.route===c.route));
      traces.push({key,voice:v,viewer,consumer:msg.trace.consumer,initial:g.root,path:g.tiles.map(m=>m.lan),ply:msg.trace.ply,
        actor:msg.trace.actor,beneficiary:msg.trace.beneficiary,selected,proof,legacy,staged:msg.text,
        negative:{initial:negative.g.root,path:negative.g.tiles.map(m=>m.lan),text:neg?.text}});
    }
  }
}
for(const s of manifest.scenarios) {
  const uses=Object.keys(fixtures).filter(k=>fixtures[k].some(id=>variants.get(id).scenario===s.id));
  const samples=traces.filter(t=>t.selected.some(c=>c.route===s.id));
  const observations=Object.values(coverage).map(({candidate:c})=>(c.routes[s.id]??0)+(c.summaries.summarySelections[s.id]??0));
  matrix[s.id]={paired:uses,testOnly:enabled.includes(s.id),fixtureMessages:samples.length,
    observedInOriginal:observations[0],observedInAdditional:observations[1]};
}
const elapsed=(fn,n)=>{
  fn();const times=[];
  for(let i=0;i<n;i++){const start=performance.now();fn();times.push(performance.now()-start);}
  times.sort((a,b)=>a-b);
  return {n,median:times[Math.floor(n/2)],p95:times[Math.floor(.95*n)]};
};
const {river:g,entries}=games[2];
const plan=resolver=>planCoachReview(entries,g.tiles,g.headers,'both','analytical',()=>{},resolver);
const fixture=tests.get('experiment')(true);
const rebuildBranch=()=>{
  fixture.run(staged,'enthusiastic');
  fixture.run(staged,'analytical');
};
const timings={compile:elapsed(stage,10),index:elapsed(()=>resolverFor(artifact),100),
  legacyRebuild:elapsed(()=>plan(),100),candidateRebuild:elapsed(()=>plan(staged),100),
  branchVoicePair:elapsed(rebuildBranch,50),experimentCache:elapsed(()=>fixture.run(staged,'analytical'),200),experimentFresh:elapsed(()=>tests.get('experiment')(true).run(staged,'analytical'),20)};
function bundle(dir){
  const path=dir+'/assets/';
  const raw=Buffer.concat(readdirSync(path).filter(f=>f.endsWith('.js')).map(f=>readFileSync(path+f)));
  const text=raw.toString();
  for(const token of ['test.tactical.discovered-attack','PINNED FILE','intelligence-phase5.test.js','approvalKeyInput','composition-compatibility.json']) assert.ok(!text.includes(token));
  const included=[...variants.keys()].filter(id=>text.includes(id));
  if(dir==='dist') assert.equal(included.length,0);
  else {
    // A later build may also stage new, independently guarded components.
    for(const v of artifact.compiled)assert.ok(included.includes(v.id));
  }
  return {bytes:raw.length,gzip:gzipSync(raw).length,ids:included.length};
}
const report={fileHash,decisions:artifact.counts,enabledForTests:enabled.length,coverage,examples,
  liveRuns:live.map(({moves,...r})=>r),timings,processHeap:process.memoryUsage().heapUsed,
  data:{openings:openings.length,production:bundle('dist'),testOnly:bundle('test-results/coach-test-only')}};
out('benchmark',report);out('matrix',matrix);
writeFileSync('docs/phase5/traces.json','[\n'+traces.map(t=>JSON.stringify(t)).join(',\n')+'\n]\n');
console.log(timings,report.data);
for(const [name,{baseline,candidate:c}] of Object.entries(coverage)) console.log(name,baseline.calls,baseline.legacySelected,c.served,c.observed,c.combined,c.routes,c.summaries.summarySelections);
out('summaries',summaryCases().map(({id,title,g,n,run})=>({id,title,root:g.root,path:g.tiles.map(m=>m.lan),
  character:n.character,turns:n.turns.map(t=>t.move),finish:n.boardFinish??n.termination,recorded:n.result,
  examples:manifest.voices.map(voice=>{
    const msg=run(voice,staged);
    return {voice,legacy:run(voice)?.text,candidate:msg?.text,ids:msg?.components?.map(c=>c.id)??[]};
  })})));

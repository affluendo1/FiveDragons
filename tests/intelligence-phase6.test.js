import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Chess} from 'chess.js';
import {loadOpenings} from '../pavilion/openings.js';
import {planCoachReview} from '../pavilion/coach-dialogue.js';
import {explainReview,lineForReview} from '../pavilion/coach-explain.js';
import {createResolver} from '../pavilion/coach-compose.js';
import {compileBank,manifest} from '../scripts/coach-compiler.mjs';
import {files,replay} from '../scripts/coach-corpus.mjs';
import {proofHash,bank,stage,variants,sidecar,enabled,resolverFor,additions,reviewedArtifact} from '../scripts/phase6-candidate.mjs';
import {fixture} from './fixtures/phase6/cases.js';
import {play,readings} from './fixtures/phase5/cases.js';
await loadOpenings(JSON.parse(readFileSync('public/openings.json')));
const artifact=stage(), staged=resolverFor(artifact);
const views=['w','b','both'];
const ids=m=>m?.components?.map(c=>c.id)??[];
const show=({g,index,entries},v='analytical',lens='both',r=staged)=>explainReview(entries,g.tiles,g.headers,index,lens,v,r);
for (const [key,group] of Object.entries(additions)) {
  test(key+'/positive',()=>{
    const c=fixture(key,true),snapshot=JSON.stringify([c.g.tiles,c.g.headers,c.g.index,c.entries]);
    for(const id of group) {
      const {scenario,voice,slot}=variants.get(id), guard=sidecar.variants[id];
      // Isolate just this choice. Keep real prerequisites and other slots.
      const r=resolverFor({...artifact,compiled:artifact.compiled.filter(x=>x.id===id||x.scenario!==scenario||x.slot!==slot)});
      for (const lens of views) {
        const m=c.run(r,voice,lens);
        assert.ok(ids(m).includes(id),id+' '+lens+' '+m?.text);
        const claim=m.trace.claims.find(x=>x.route===scenario && x.scope===guard.scope);
        assert.equal(claim.tense,guard.tense);
        assert.deepEqual(claim.atoms,guard.claims);
        assert.equal(m.trace.voice,voice);
        assert.equal(m.trace.viewer,lens);
        assert.doesNotMatch(m.text,/[{}]|the the |undefined|\bnull\b|guaranteed|unavoidable/i);
        if(guard.context) assert.equal(m.trace.context,guard.context);
        if(slot==='secondary') assert.ok(m.components.indexOf(m.components.find(c=>c.id===id))>0);
      }
    }
    assert.equal(JSON.stringify([c.g.tiles,c.g.headers,c.g.index,c.entries]),snapshot);
  });
  test(key+'/negative',()=>{
    const c=fixture(key,false);
    for(const voice of manifest.voices) for(const lens of views) {
      const msg=c.run(staged,voice,lens);
      assert.ok(!ids(msg).some(id=>group.includes(id)),msg?.text);
      const claim=msg?.trace?.claims.find(x=>x.route===variants.get(group[0]).scenario);
      // The declined offer can still expose a ray, but has no recovery.
      if (claim && key==='checking-offer') assert.ok(!claim.atoms.includes('check'));
    }
  });
}
test('current gate digests, receipts and narrower context',()=>{
  const old=JSON.parse(readFileSync('docs/phase6/blockers.json')).proofHash;
  assert.deepEqual(JSON.parse(readFileSync('docs/phase6/sidecar.json','utf8').replaceAll(old,proofHash)),sidecar);
  assert.deepEqual(JSON.parse(readFileSync('docs/phase6/allowlist.json')).allowlist,enabled);
  assert.equal(compileBank(bank,sidecar).compiled.length,0);
  assert.throws(()=>createResolver(artifact,{mode:'approved',enabled}));
  assert.throws(()=>reviewedArtifact({allowlist:enabled,authorisations:[]}));
  const bad=structuredClone(sidecar), id=additions['checking-offer'][0];
  bad.variants[id].context='any';
  assert.ok(!compileBank(bank,bad,{testOnly:true}).compiled.some(v=>v.id===id));
  const c=fixture('recorded',true);
  assert.ok(!ids(c.run(staged,'analytical','both')).some(id=>sidecar.variants[id].context==='explain'));
  assert.equal(show(c,'analytical','both',resolverFor(artifact,[])).dialogue.text,show(c,'analytical','both',null).dialogue.text);
});
test('recorded check, offer, acceptance and later payoff need the same path',()=>{
  for(const voice of manifest.voices) for (const view of views) for(const r of [staged,null]) {
    const c=fixture('recorded',true), d=show(c,voice,view,r);
    assert.equal(d.source,'recorded');
    assert.deepEqual(d.moves.map(x=>x.lan),['f2d3','f1d3','c5g1']);
    assert.equal(d.arrows[0].code,'c5g1');
    for(const s of ['check','c5','g1','Bxd3','Bxg1']) assert.ok(d.dialogue.text.includes(s),d.dialogue.text);
    assert.equal(d.dialogue.trace.grade,'Good');
    assert.equal(c.entries[21].played.score.value,344);
    assert.equal(c.entries[21].best.score.value,417);
    const payoff=ok=>show(fixture('payoff',ok),voice,view,r).dialogue.text;
    assert.match(payoff(true),/11… Nd3\+/);
    assert.doesNotMatch(payoff(false),/Nd3|recover/i);
  }
});
test('legal prefix, current entry, provisional, bounds, depth and restricted lines',()=>{
  const c=fixture('delivery.alternative-line',true);
  assert.equal(show(c).source,'alternative');
  const {g,entries}=c;
  assert.ok(lineForReview(g.tiles[0],entries[0]));
  for(const pv of [['e2e4','e7e4'],['d2d4'],[]])
    assert.equal(lineForReview(g.tiles[0],{...entries[0],played:{pv}}),null);
  for(const change of [{provisional:true},{matched:false},{constrained:true},{index:2},{move:'d4'},
    ...[{rank:2},{bound:'upper'},{score:{type:'mate',value:1}},{depth:12},{pv:['d2d4','d2d3']}].map(x=>({best:{...entries[0].best,...x}}))]){
    const result=show({...c,entries:[{...entries[0],...change},entries[1]]});
    assert.equal(result.source,'recorded');
    assert.ok(!ids(result.dialogue).some(id=>id.includes('alternative-line')));
  }
  const stale=fixture('recorded',true);
  stale.g.tiles[1].lan='b7b5';
  assert.equal(show(stale).dialogue.components,undefined);
});
test('full response, visible interposition and conditional illustrations',()=>{
  for(const voice of manifest.voices) {
    const d=show(fixture('tactical.interposition',true),voice);
    assert.match(d.dialogue.text,/Be2.*e8.*e1/);
    assert.equal(d.arrows[0].code,'e8e2');
    const a=show(fixture('abandoned',true),voice);
    assert.equal(a.source,'illustration');
    assert.match(a.dialogue.text,/Rxe3/);
    assert.doesNotMatch(show(fixture('abandoned',false),voice).dialogue.text,/same capture/);
    assert.match(show(fixture('refuted',true),voice).dialogue.text,/Bxd6/);
    assert.match(show(fixture('mate.hook-mate',true),voice).dialogue.text,/hook/i);
  }
});
test('forced, incomplete, missing lines and adverse reviews can always be explained',()=>{
  const g=play('7k/8/6K1/8/8/8/8/7R b - - 0 1','h8g8');
  assert.equal(new Chess(g.tiles[0].before).moves().length,1);
  for(const v of manifest.voices) {
    const d=show({g,index:0,entries:readings(g)},v);
    assert.match(d.dialogue.text,/only legal/);
    for(const label of ['Mistake','Miss','Blunder']) {
      const c=fixture('delivery.alternative-line',true);
      c.entries[0].label=label;
      const result=show(c,v);
      assert.equal(result.source,'alternative');
      assert.match(result.dialogue.text,/d4/);
      assert.equal(c.entries[0].label,label);
    }
  }
});
test('a direct question during absence leaves every scheduled message unchanged',()=>{
  const {river:g,entries}=replay(files[0]);
  const run=()=>planCoachReview(entries,g.tiles,g.headers,'both','uninterested',null,staged).messages;
  const before=run();
  assert.equal(before[33].absence,'departure');
  assert.ok(before[34].silent);
  for (const index of [35,33,39,34,40,35]) {
    const d=show({g,index,entries},'uninterested');
    assert.ok(d.dialogue.text);
    assert.equal(d.dialogue.text,show({g,index,entries},'uninterested').dialogue.text);
  }
  assert.deepEqual(run(),before);
});

import {fixtures as inherited} from '../scripts/phase5-candidate.mjs';
import {tests as earlier} from './fixtures/phase5/cases.js';

test('the expanded build retains all inherited isolated uses and negative controls',()=>{
  for(const [key,idsInCase] of Object.entries(inherited)) {
    const yes=earlier.get(key)(true), no=earlier.get(key)(false);
    for (const id of idsInCase) {
      const {voice,scenario}=variants.get(id);
      const only=resolverFor({...artifact,compiled:artifact.compiled.filter(x=>
        x.id===id||x.scenario!==scenario)});
      const actual=yes.run(only,voice,'both');
      assert.ok(ids(actual).includes(id),key+' '+id+' '+actual?.text);
      assert.ok(!ids(no.run(only,voice,'both')).includes(id),id);
    }
  }
});

test('Explain builds the same chronological history on a backwards scrub and a fresh opening',()=>{
  const a=replay(files[1]),b=replay(files[1]);
  const read=({river:g,entries},index)=>show({g,index,entries}).dialogue;
  const ordered=a.river.tiles.slice(0,28).map((_,i)=>read(a,i));
  for (const i of [27,14,19,0,5,27]) {
    assert.equal(read(b,i).text,ordered[i].text);
    for (const previous of ordered.slice(Math.max(0,i-2),i))
      assert.ok(!ids(ordered[i]).some(id=>ids(previous).includes(id)));
  }
});

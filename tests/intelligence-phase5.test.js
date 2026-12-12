import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadOpenings } from '../pavilion/openings.js';
import { createResolver } from '../pavilion/coach-compose.js';
import { coachSummary, planCoachReview } from '../pavilion/coach-dialogue.js';
import { finalReview } from '../pavilion/review-results.js';
import { manifest, compileBank, fingerprint, approvalKey } from '../scripts/coach-compiler.mjs';
import { bank, stage, resolverFor, enabled, sidecar, variants, fixtures, proposal, fileHash } from '../scripts/phase5-candidate.mjs';
import { tests, nd, play, readings, finishes } from './fixtures/phase5/cases.js';

await loadOpenings(JSON.parse(readFileSync('public/openings.json')));
const artifact = stage(), staged = resolverFor(artifact), empty = resolverFor(artifact,[]);
const views = ['w','b','both'];
const ids = m => m?.components?.map(x=>x.id) ?? [];
const isolated = (id, group) => resolverFor({...artifact,compiled:artifact.compiled.filter(v =>
  v.id===id || !group.includes(v.id) || v.scenario!==variants.get(id).scenario)});

test('canonical false stays false and test-only cannot cross either production gate',()=>{
  assert.equal(bank.variants.length,4058);
  assert.equal(bank.variants.some(v=>v.approved),false);
  assert.equal(artifact.invalid,0);
  assert.equal(artifact.counts.testCompiled,Object.keys(sidecar.variants).length);
  assert.equal(compileBank(bank,sidecar).compiled.length,0);
  assert.throws(()=>createResolver(artifact,{mode:'approved',enabled}));
  assert.throws(()=>createResolver({...artifact,testOnly:false},{mode:'approved',enabled}));
  assert.throws(()=>createResolver({...artifact,testOnly:false},{mode:'test-only',enabled}));
  const id=artifact.compiled[0].id;
  const {variant,guard,key}=proposal(id);
  assert.equal(variants.get(id).approved,false);
  assert.notEqual(guard.fingerprint,fingerprint(variants.get(id)));
  assert.notEqual(key,approvalKey(variant,{...guard,fixtures:guard.fixtures.slice().reverse()}));
  const stale=structuredClone(sidecar);
  stale.variants[id].fixtures.fill(stale.variants[id].fixtures[0]);
  assert.ok(!compileBank(bank,stale,{testOnly:true}).compiled.some(v=>v.id===id));
  assert.deepEqual(Object.keys(fixtures).sort(),[...tests.keys()].sort());
});

// Each guard points to two different executions. Positive tests isolate
// alternatives in a pool to ensure EVERY proposed ID actually renders.
// These forced choices are never included in the corpus observation counts.
for(const [name,group] of Object.entries(fixtures)) {
  test(name+'/positive',()=>{
    const c=tests.get(name)(true);
    const snapshot=JSON.stringify([c.g.tiles,c.g.headers,c.g.index,c.entries]);
    for(const id of group) {
      const v=variants.get(id), g=sidecar.variants[id];
      const r=isolated(id,group);
      for(const viewer of g.consumer==='review'||g.consumer==='preview'?views:['both']) {
        const m=c.run(r,v.voice,viewer);
        assert.ok(ids(m).includes(id),id+' '+viewer+' '+m?.text);
        assert.equal(m.trace.catalogue.source,fileHash);
        assert.equal(m.trace.consumer,g.consumer);
        assert.equal(m.trace.voice,v.voice);
        const claim=m.trace.claims.find(x=>x.route===v.scenario && x.scope===g.scope);
        assert.ok(claim);
        assert.equal(claim.tense,g.tense);
        assert.deepEqual(claim.atoms,g.claims);
        assert.doesNotMatch(m.text,/[{}]|the the |\.\.|centipawns?|guaranteed|unavoidable/i);
        assert.equal(m.text,c.run(r,v.voice,viewer).text);
        if(name==='tactical.interposition') {
          assert.match(m.text,/Be2.*rook.*e8.*king.*e1/);
          assert.equal(m.text.match(/Be2/g).length,1);
        }
        if(name==='recorded') {
          assert.equal(m.trace.grade,'Good');
          assert.match(m.text,/bishop on c5.*knight on g1.*Nd3\+.*Bxd3.*Bxg1.*recovered/i);
          assert.equal(m.components.length,2);
        }
        if(name==='preview'||name==='experiment') assert.match(m.text,/Bxd3.*(?:can.*Bxg1|Bxg1 can)/);
        if(name==='refuted') assert.equal(m.trace.beneficiary,'b');
        if(name==='payoff') assert.match(m.text,/11… Nd3\+.*Bxg1/);
      }
    }
    assert.equal(JSON.stringify([c.g.tiles,c.g.headers,c.g.index,c.entries]),snapshot);
  });
  test(name+'/negative',()=>{
    const c=tests.get(name)(false);
    for(const voice of manifest.voices) {
      const msg=c.run(staged,voice,'both');
      assert.ok(!ids(msg).some(id=>group.includes(id)),voice+' '+msg?.text);
      assert.equal(c.run(empty,voice,'both')?.text,c.run(undefined,voice,'both')?.text);
    }
  });
}

test('recorded, summary, preview and branch rollback after switching voice or removing a route',()=>{
  for(const [key,disabled] of [['recorded','tactical.temporary-sacrifice'],['preview','delivery.tactical-connection'],
    ['experiment','delivery.tactical-connection'],['narrative.balanced','narrative.balanced'],['variation.stronger','variation.stronger']]) {
    const c=tests.get(key)(true), rolled=resolverFor(artifact,enabled.filter(id=>id!==disabled));
    for(const voice of manifest.voices) {
      const prior=c.run(undefined,voice,'both')?.text;
      assert.ok(c.run(staged,voice,'both')?.components);
      assert.equal(c.run(rolled,voice,'both')?.text,prior);
      assert.equal(c.run(empty,voice,'both')?.text,prior);
      assert.equal(c.run(undefined,voice,'both')?.text,prior);
    }
  }
});

test('corrupt evidence, illegal prefix and changed PV cannot borrow the full-bank proof',()=>{
  for(const [key,mutate] of [
    ['recorded',c=>{c.entries[21].tactical.forEach(e=>e.detail='Bogus.') }],
    ['recorded',c=>{c.g.tiles[0].lan='a1a8'}],
    ['abandoned',c=>{c.entries[0].played.bound='lower'}],
    ['refuted',c=>{c.entries[0].pointLoss=.001}],
    ['interference',c=>{c.entries[0].played.pv.pop()}],
  ]){
    const c=tests.get(key)(true);mutate(c);
    assert.equal(ids(c.run(staged,'enthusiastic','both')).length,0,key);
  }
});

test('both colours and special moves keep independent original grades, scorecard and summary',()=>{
  for(const [fen,codes] of [
    ['4k2r/8/8/8/8/8/8/4K2R w Kk - 0 1','e1g1 e8d7'],
    ['4k2r/8/8/8/8/8/8/4K2R b Kk - 0 1','e8g8 e1d2'],
    ['3k4/6P1/8/8/8/8/p7/7K b - - 0 1','a2a1q h1g2'],
    ['3k4/8/8/8/3Pp3/8/8/7K b - d3 0 1','e4d3 h1g2'],
    ['8/4k3/8/8/8/3K4/P7/8 w - - 0 1','d3e3 e7f7'],
  ]) {
    const g=play(fen,codes), report=finalReview(readings(g),g.headers,g.tiles), before=JSON.stringify(report);
    for(const voice of manifest.voices) {
      const m=planCoachReview(report.entries,g.tiles,g.headers,'both',voice,null,staged).messages[0];
      assert.ok(!m.trace.claims.some(c=>c.route==='endgame.distant-opposition'));
      coachSummary(report.entries,g.headers,g.tiles,voice,staged);
    }
    assert.equal(JSON.stringify(report),before);
  }
});

test('reopened JSON reports rederive the original episode and preserve the absence schedule',()=>{
  const g=nd(), c=tests.get('recorded')(true);
  const saved=JSON.parse(JSON.stringify(c.entries)).map(({tactical,...v})=>v);
  const entries=finalReview(saved,g.headers,g.tiles).entries;
  for(const voice of manifest.voices) for(const viewer of views) {
    const run=r=>planCoachReview(entries,g.tiles,g.headers,viewer,voice,null,r).messages;
    const legacy=run(), updated=run(staged);
    assert.deepEqual(updated.map(m=>m.absence),legacy.map(m=>m.absence));
    assert.deepEqual(updated.map(m=>m.text),run(staged).map(m=>m.text));
    assert.deepEqual(legacy.map(m=>m.text),run(empty).map(m=>m.text));
    assert.equal(updated[21].components.length,2);
  }
  assert.doesNotMatch(JSON.stringify(entries),/coach-debug|components|catalogue|trace|v5\./);
});

test('a provisional engine grade cannot erase a legally recorded recovery',()=>{
  const c=tests.get('recorded')(true);
  c.entries[23].provisional=true;
  for (const voice of manifest.voices) {
    const msg=planCoachReview(c.entries,c.g.tiles,c.g.headers,'both',voice,null,staged).messages[23];
    assert.match(msg.text,/offered with 11… Nd3\+/);
    assert.ok(!msg.trace.claims.some(c=>c.route.startsWith('grade.')));
  }
});

import {summaryCases} from './fixtures/phase5/summaries.js';
import {recordedDrawEvents} from '../pavilion/coach-game.js';
import {positionFeatures} from '../pavilion/position-evidence.js';
import {Chess} from 'chess.js';
const sketches=summaryCases();
assert.equal(sketches.length,37);
for (const {id,title,n,g,entries,run} of sketches) test('writer summary '+id+' '+title,()=>{
  const snapshot=JSON.stringify([g.tiles,g.headers,entries]);
  const character={1:'gradual-advantage',2:'comeback',3:'reversals',4:'failed-conversion',8:'short-mate',
    13:'balanced',14:'decisive-swing',34:'short-mate'}[id];
  if(character) assert.equal(n.character,character);
  const ending={8:'checkmate',10:'stalemate',11:'time forfeit',16:'abandonment',17:'adjudication',
    21:'agreement',22:'fivefold repetition',23:'insufficient material',24:'the 75-move rule',
    25:'threefold repetition',34:'checkmate',35:'time forfeit',37:'agreement'}[id];
  if(ending) assert.equal(n.termination||n.boardFinish,ending);
  if([19,31].includes(id)) assert.equal(n.termination,undefined);
  if([9,15,32].includes(id)) assert.ok(n.endgame);
  if(id===15) assert.equal(n.turns[0].type,'equaliser');
  if(id===20||id===21) assert.equal(recordedDrawEvents(g.headers,g.tiles).size,2);
  if(id===37) assert.ok(positionFeatures(g.hand).some(f=>f.id==='wrong-bishop-rook-pawn'));
  assert.ok(n.turns.length<=2 && (!n.turns[1]||n.turns[0].ply<n.turns[1].ply));
  for(const voice of manifest.voices) {
    const baseline=run(voice), candidate=run(voice,staged);
    assert.equal(run(voice,empty)?.text,baseline?.text);
    assert.ok(candidate?.text && !/[{}]/.test(candidate.text),voice);
    if(candidate.components) assert.ok(candidate.text.length<=550 && candidate.components.length<=5);
    if([12,36].includes(id)) assert.match(candidate.text,/disagrees|conflicts/);
    if([26,27,30].includes(id)) assert.equal(candidate.text.split('Bxg1').length,2);
    if(id===28) {assert.match(candidate.text,/Rxe3/);assert.doesNotMatch(candidate.text,/Ra2/);}
    if([5,6,7,9,18,20,29,32,33].includes(id)) assert.doesNotMatch(candidate.text,/\bwon\b|resign|timeout|checkmate/i);
  }
  assert.equal(JSON.stringify([g.tiles,g.headers,entries]),snapshot);
});

test('geometry does not displace a direct attack or the specific recapture',()=>{
  const g=play('7k/8/8/8/8/3q4/P7/R5K1 w - - 0 1','a1d1 h8g8');
  const msg=planCoachReview(readings(g),g.tiles,{},'both','analytical',null,staged).messages[0];
  assert.equal(msg.components,undefined);
  assert.match(msg.text,/queen|d3/);
  const hand=new Chess('7k/8/8/4p3/4R3/8/8/K7 w - - 0 1');
  assert.ok(positionFeatures(hand).some(f=>f.id==='blockade-passer'));
});

import {replay,files} from '../scripts/coach-corpus.mjs';
import {reviewedArtifact,proofHash} from '../scripts/phase5-candidate.mjs';
test('seeded real game departures replace p, last six silent plies and return unchanged',()=>{
  const {river:g,entries}=replay(files[0]);
  const run=(voice,r)=>planCoachReview(entries,g.tiles,g.headers,'both',voice,null,r).messages;
  const original=run('uninterested'), result=run('uninterested',staged);
  for(const ply of [34,110]){
    assert.equal(result[ply-1].absence,'departure');
    assert.equal(result[ply+6].absence,'return');
    assert.ok(result.slice(ply,ply+6).every(m=>m.silent && !m.text));
    for(let i=ply-1;i<=ply+6;i++) {
      assert.equal(result[i].text,original[i].text);
      assert.equal(result[i].components,undefined);
    }
  }
  for (const voice of manifest.voices.filter(v=>v!=='uninterested')) assert.ok(!run(voice,staged).some(m=>m.silent||m.absence));
});

test('review queue and route list alone cannot authorise a build',()=>{
  assert.throws(()=>reviewedArtifact({allowlist:enabled,authorisations:[]}));
  assert.throws(()=>reviewedArtifact({allowlist:enabled,authorisations:[{id:artifact.compiled[0].id}]}));
  // The Phase 5 archive remains byte-frozen. Rebind only its proof digest
  // here. The current sidecar has a separate exact check in Phase 6.
  const old=JSON.parse(readFileSync('docs/phase5/blockers.json')).proofHash;
  const pinned=JSON.parse(readFileSync('docs/phase5/sidecar.json','utf8').replaceAll(old,proofHash));
  assert.deepEqual(pinned,sidecar,'Re-run coach:phase5:audit and invalidate prior receipts after fixture changes');
  assert.deepEqual(JSON.parse(readFileSync('docs/phase5/allowlist.json')).allowlist,enabled);
});

test('the same named terminal cages stage on black moves and reject the mirrored near misses',()=>{
  for(const [name,fen,yes,no] of finishes){
    const [board,,...tail]=fen.split(' ');
    const root=board.split('/').reverse().join('/').replace(/[A-Za-z]/g,c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase())+' b '+tail.join(' ');
    for(const code of [yes,no]){
      const g=play(root,code.replace(/[1-8]/g,r=>9-Number(r)));
      for(const voice of manifest.voices){
        const msg=planCoachReview([],g.tiles,{},'w',voice,null,staged).messages[0];
        assert.equal(msg.scenario==='mate.'+name,code===yes,name);
        if(code===yes) assert.equal(msg.trace.actor,'b');
      }
    }
  }
});

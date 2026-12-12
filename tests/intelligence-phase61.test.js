import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Chess} from 'chess.js';
import {loadOpenings} from '../pavilion/openings.js';
import {branchCoach,planCoachReview} from '../pavilion/coach-dialogue.js';
import {explainReview} from '../pavilion/coach-explain.js';
import {history,signature,similar} from '../pavilion/coach-diversity.js';
import {ReviewVariations} from '../pavilion/review-variation.js';
import {createResolver} from '../pavilion/coach-compose.js';
import {compileBank,digest,fingerprint,manifest} from '../scripts/coach-compiler.mjs';
import {stage,proofHash,variants,resolverFor,edits,fixtures,bank,sidecar,fileHash,reviewedArtifact,enabled} from '../scripts/phase61-candidate.mjs';
import {example} from './fixtures/phase61/cases.js';
import {play,line,readings} from './fixtures/phase5/cases.js';

await loadOpenings(JSON.parse(readFileSync('public/openings.json')));
const artifact=stage(), staged=resolverFor(artifact);
const ids=m=>m?.components?.map(c=>c.id)??[];
const shortFork=[3,13,26,38].map(i=>bank.variants[i].id);
function isolate(id,key){
  const {scenario,slot}=variants.get(id);
  // Leave the real board lead in place. A long fork description can
  // legitimately crowd out a reaction, particularly for Uninterested.
  return resolverFor({...artifact,compiled:artifact.compiled.filter(v=>
    key.startsWith('grade.')&&v.scenario==='tactical.fork'?shortFork.includes(v.id):
    v.id===id||v.scenario!==scenario||v.slot!==slot&&key==='checking-offer')});
}
for(const [key,group] of Object.entries(fixtures)) {
  for(const ok of [true,false])test(key+(ok?'/positive':'/negative'),()=>{
    const c=example(key,ok);
    const snapshot=JSON.stringify([c.g.tiles,c.g.headers,c.entries]);
    for(const id of group){
      const v=variants.get(id),g=sidecar.variants[id],r=isolate(id,key);
      for(const viewer of ['review','preview'].includes(g.consumer)?['w','b','both']:['both']){
        const m=c.run(r,v.voice,viewer);
        assert.equal(ids(m).includes(id),ok,id+' '+viewer+' '+m?.text);
        if(!ok) continue;
        const claim=m.trace.claims.find(x=>x.route===v.scenario&&x.scope===g.scope);
        assert.equal(claim.tense,g.tense);
        assert.deepEqual(claim.atoms,g.claims);
        assert.equal(m.trace.consumer,g.consumer);
        if(g.context)assert.equal(m.trace.context,g.context);
        assert.doesNotMatch(m.text,/the the |[{}]|undefined|unavoidable|guaranteed/i);
        if(v.slot==='reaction')assert.ok(ids(m).indexOf(id)>0);
        if(key==='fork-line')assert.match(m.text,/Kf8.*Nxf7/);
      }
    }
    assert.equal(snapshot,JSON.stringify([c.g.tiles,c.g.headers,c.entries]));
  });
}

test('canonical bytes, derivative, guards and stale authorisations',()=>{
  const bytes=readFileSync('coach-dialogue/phase5/dialogue-library-v5.json');
  assert.equal(digest(bytes),fileHash);
  const canonical=JSON.parse(bytes);
  const rows=new Map(edits.map(e=>[e.id,e]));
  assert.equal(bank.variants.length,4058);
  bank.variants.forEach((v,i)=>{
    const old=canonical.variants[i],revision=rows.get(v.id);
    assert.equal(v.approved,false);
    if(!revision)return assert.deepEqual(v,old);
    assert.equal(revision.originalFingerprint,fingerprint(old));
    assert.equal(revision.revisedFingerprint,fingerprint(v));
    assert.notEqual(revision.originalFingerprint,revision.revisedFingerprint);
    assert.equal(sidecar.variants[v.id].fingerprint,revision.revisedFingerprint);
  });
  const prior=JSON.parse(readFileSync('docs/phase6.1/blockers.json'));
  const archive=readFileSync('docs/phase6.1/sidecar.json','utf8');
  assert.equal(digest(JSON.stringify(JSON.parse(archive))),prior.guardHash);
  assert.deepEqual(JSON.parse(archive.replaceAll(prior.proofHash,proofHash)),sidecar);
  assert.equal(new Set(Object.values(fixtures).flat()).size,artifact.compiled.length);
  assert.equal(compileBank(bank,sidecar).compiled.length,0);
  assert.throws(()=>createResolver(artifact,{mode:'approved',enabled}));
  assert.throws(()=>reviewedArtifact({allowlist:enabled,authorisations:[]}));
  assert.throws(()=>reviewedArtifact({allowlist:enabled,authorisations:[{id:edits[0].id,receipt:'stale',reviewer:'test',date:'2026-12-12'}]}),/stale/);
  const stale=compileBank(canonical,sidecar,{testOnly:true});
  assert.ok(!stale.compiled.some(v=>rows.has(v.id)));
});

test('protected dovetail queen checks diagonally, occupied exits are orthogonal',()=>{
  const c=example('mate.dovetail-mate',true);
  const h=new Chess(c.g.tiles[c.index].before);
  assert.equal(h.move('g5e5').san,'Qe5#');
  assert.ok(h.isCheckmate());
  assert.deepEqual(h.attackers('d4','w'),['e5']);
  assert.ok(h.attackers('e5','w').includes('f6'));
  for(const s of ['c4','d3'])assert.equal(h.get(s).color,'b');
  const id='v5.mate.dovetail-mate.analytical.001';
  assert.match(c.run(isolate(id,'mate.dovetail-mate'),'analytical','both').text,/checks diagonally.*block the exits/);
  const n=example('mate.dovetail-mate',false);
  assert.equal(new Chess(n.g.tiles[n.index].after).isCheckmate(),false);
});

test('lexical collisions, introductions, humour and full history survive eight unrelated decisions',()=>{
  const a=signature('The knight moves from b1 to d2.');
  assert.equal(a.shape,signature('The bishop moves from c1 to e3.').shape);
  assert.equal(signature('The rook captures a4.').intro,'');
  assert.equal(signature('Look at the knight').intro,signature('Look at the bishop').intro);
  assert.ok(similar(signature('Look at how the pieces line up behind the pawn today.'),
    signature('Look at how the pieces line up behind the pawn here.')));
  const ledger=[{id:'joke',text:'The knight changed postcodes.'}];
  const seen=history(ledger);
  ledger.push(...Array.from({length:45},(_,i)=>({id:'other'+i,text:'Waiting.'})));
  assert.ok(history(ledger).cost('joke','Something else.')>1000);
  assert.ok(seen.cost('new','The bishop changed postcodes.')>seen.cost('new','The bishop covers d3.'));
  assert.equal(history([]).cost('joke','The knight changed postcodes.'),0);
});

test('session siblings spend available comparisons before reuse and restore exact branches',()=>{
  const recorded=play(undefined,'e2e4'), entries=readings(recorded),trials=new ReviewVariations();
  const reference=()=>({matched:true,color:'w',move:'e4',label:'Good',played:line('e2e4')});
  const plan=()=>planCoachReview(entries,recorded.tiles,recorded.headers,'both','analytical',null,staged);
  const before=JSON.stringify(plan());
  const choices=[];
  for(const move of new Chess().moves({verbose:true}).filter(m=>m.san!=='e4')){
    const t=trials.draft(recorded,{index:1},{rootIndex:0,origin:'retry'});
    trials.play(move);
    t.entries[0]={state:'ready',entry:{matched:true,move:move.san,color:'w',label:'Good',constrained:true,played:line(move.lan,80)}};
    const msg=branchCoach(t,'analytical',reference,staged);
    choices.push({t,msg});
  }
  const size=artifact.compiled.filter(v=>v.scenario==='variation.stronger'&&v.voice==='analytical').length;
  assert.ok(size>=4);
  assert.equal(new Set(choices.slice(0,size).map(x=>x.msg.id)).size,size);
  assert.ok(choices.slice(size).some(x=>x.msg.components?.some(c=>c.reuse)));
  for(const {t,msg} of choices.reverse()){
    assert.equal(branchCoach(t,'analytical',reference,staged).text,msg.text);
    assert.equal(branchCoach(t,'uninterested',reference,staged).personality,'uninterested');
  }
  assert.equal(JSON.stringify(plan()),before);
  trials.clear();
  assert.equal(trials.active,null);
});

test('reopening and seeking a long game preserve separate ordinary and Explain plans',()=>{
  const g=play(undefined,Array(24).fill('g1f3 g8f6 f3g1 f6g8').join(' '));
  const raw=readings(g),snapshot=JSON.stringify(raw);
  for(const v of manifest.voices){
    const run=(rows,lens,r)=>planCoachReview(rows,g.tiles,g.headers,lens,v,null,r).messages.map(m=>m.text);
    const before=run(raw,'w',staged);
    const explain=(i,rows,lens)=>explainReview(rows,g.tiles,g.headers,i,lens,v,staged).dialogue.text;
    const late=explain(90,raw,'w');
    explain(6,raw,'b');
    explain(9,raw,'w');
    assert.equal(explain(90,raw,'w'),late);
    assert.equal(explain(90,JSON.parse(snapshot),'w'),late);
    assert.deepEqual(run(JSON.parse(snapshot),'w',staged),before);
    assert.deepEqual(run(raw,'b',resolverFor(artifact,[])),run(raw,'b',null));
  }
  assert.equal(JSON.stringify(raw),snapshot);
});

test('active Explain complements the original central observation and keeps an independent history',()=>{
  const c=example('position.central-control',true);
  for(const v of manifest.voices){
    const m=c.run(staged,v,'both');
    const detail=explainReview(c.entries,c.g.tiles,c.g.headers,0,'both',v,staged).dialogue;
    assert.match(detail.text,/d4 and e5/);
    assert.notEqual(detail.text,m.text);
    assert.ok(ids(detail).every(id=>!ids(m).includes(id)));
    assert.equal(c.run(staged,v,'both').text,m.text);
  }
});

test('a spent joke cannot reroll across a cleared or re-opened saved review',()=>{
  const game=play(undefined,'a2a3 a7a6 b2b3 b7b6 c2c3 c7c6 d2d3 d7d6 e2e3 e7e6 f2f3 f7f6 g2g3 g7g6 h2h3 h7h6');
  const rows=readings(game).map(x=>({...x,label:'Mistake'}));
  const review=()=>planCoachReview(structuredClone(rows),game.tiles,game.headers,'both','uninterested-but-interested',null,staged).messages;
  const first=review();
  assert.deepEqual(first.map(m=>m.text),review().map(m=>m.text));
  const jokes=first.filter(m=>m.humour);
  assert.ok(jokes.length);
  assert.equal(new Set(jokes.map(m=>signature(m.text).shape)).size,jokes.length);
});

test('experiment viewer isolation, consecutive moves and replacement preserve a saved prefix',()=>{
  const trials=new ReviewVariations(), recorded=play(undefined,'e2e4 e7e5');
  const t=trials.draft(recorded,{index:1},{origin:'retry',rootIndex:0});
  function add(san){
    const move=new Chess(trials.active.game.hand.fen()).move(san);
    trials.play(move);
    trials.active.entries.push({state:'ready',entry:{matched:true,move:san,color:move.color,
      label:'Good',constrained:true,played:line(move.lan,80)}});
  }
  const reference=(_,i)=>i===0?{matched:true,color:'w',move:'e4',label:'Good',played:line('e2e4')}:null;
  const read=(view='w')=>branchCoach(trials.active,'analytical',reference,staged,view);
  add('d4');
  const first=read();
  assert.equal(read('b').trace.viewer,'b');
  assert.equal(first.trace.viewer,'w');
  add('d5');
  const reply=read();
  trials.seek(t.id,1);
  add('Nf6');
  assert.notEqual(read().trace.branch,reply.trace.branch);
  trials.seek(t.id,2);
  assert.equal(read().text,reply.text);
  trials.seek(t.id,1);
  assert.equal(read().text,first.text);
  assert.equal(recorded.tiles.map(m=>m.san).join(' '),'e4 e5');
});

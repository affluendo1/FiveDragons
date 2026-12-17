import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Chess} from 'chess.js';
import {review} from '../scripts/phase62-games.mjs';
import {rateLedger,ledgerPriority,previousScore} from '../pavilion/ledger-pass.js';
import {needsRegrade,snapshotCompatible} from '../pavilion/review-library.js';
import {planCoachReview,coachVariation} from '../pavilion/coach-dialogue.js';
import {explainReview} from '../pavilion/coach-explain.js';
import {decisionMessage,recordedMessage} from '../pavilion/coach-decision.js';
import {stage,approved,packageHash,resolverFor,enabled,proposal} from '../scripts/phase62-release.mjs';
import {sidecar} from '../scripts/release-candidate.mjs';
import {createResolver} from '../pavilion/coach-compose.js';

const line=(pv,value,type='cp',depth=18)=>({pv:pv.split(' '),depth,score:{type,value}});
const queen=review('phase62/qe6'), long=review('phase62/complete');
const artifact=stage(), resolver=resolverFor(artifact);

test('SF18 depth 18 verifies two immediate mates but only one collapse from a viable position',()=>{
  const {game,entries,sides}=queen;
  assert.deepEqual(entries.slice(-4).map(e=>e.label),['Catastrophe','Miss','Blunder','Best']);
  assert.equal(sides[0].counts.Miss,1);
  assert.equal(sides[1].counts.Catastrophe,1);
  assert.equal(entries[18].opportunity,'mate');
  assert.equal(entries[19].best.score.value,-567);
  const h=new Chess(game.tiles[19].before);
  assert.equal(h.moves().length,4);
  assert.equal(h.move(entries[19].best.pv[0]).san,'Bd7');
  assert.ok(!h.moves().some(m=>m.endsWith('#')));
  for(const i of [17,19]){
    const board=new Chess(game.tiles[i].after);
    assert.equal(board.move(entries[i].immediateMate).san,'Qd8#');
    assert.ok(board.isCheckmate());
  }
});

test('local mate takes precedence without conversion, across saturation, Book and missing played searches',()=>{
  const [meta,[best,played]]=queen.inputs[17];
  for(const cp of [500,20,-300,-800]){
    const safe={...best,score:{type:'cp',value:cp}};
    const grade=rateLedger({...meta,book:{eco:'A00'}},[safe]);
    assert.equal(grade.label,cp===-800?'Blunder':'Catastrophe');
    assert.equal(grade.provisional,false);
    assert.ok(grade.played.legalProof);
    assert.equal(grade.matched,false);
    assert.match(decisionMessage(grade,meta.move).text,/Qd8#/);
  }
  for(const override of [{depth:9},{bound:true},{provisional:true},{rank:2},{pv:['e7e9']},{score:{type:'cp',value:22,bound:true}}])
    assert.notEqual(rateLedger(meta,[{...best,...override},played],null,true).label,'Catastrophe');
  assert.equal(previousScore('a1a2',{...played,bound:true}),undefined);
  const accelerated=rateLedger(meta,[{...best,score:{type:'mate',value:-5}},played],null,true);
  assert.notEqual(accelerated.label,'Catastrophe');
  assert.ok(accelerated.conversionLoss>0);
  assert.equal(rateLedger({...meta,legalMoves:1},[best,played],null,true).label,'Forced');
});

test('equivalent mates, a shallow reply or a broken continuation cannot prove Miss',()=>{
  const [meta,[best,played]]=queen.inputs[18];
  for(const override of [{score:{type:'mate',value:2}},{depth:12},{pv:[meta.move.lan,'a1a8']},{bound:true}])
    assert.notEqual(rateLedger(meta,[best,{...played,...override}],null,true).label,'Miss');
});

test('a deeper checking capture can earn Great, unlike a free queen or a recapture',()=>{
  const hand=new Chess('4k3/5q2/3p4/8/2N5/8/8/4K3 w - - 0 1');
  const meta={legalMoves:hand.moves().length,move:hand.move('Nxd6+')};
  const field=[line('c4d6 e8d8 d6f7 d8c8',360),line('c4e3',-110)];
  assert.equal(rateLedger(meta,field,null,true).label,'Great');
  assert.equal(ledgerPriority(rateLedger(meta,field)),4);
  assert.equal(rateLedger(meta,field,null,true,false).label,'Best');
  assert.equal(rateLedger(meta,[line('c4d6 e8d8',360),field[1]],null,true).label,'Best');
  const free=new Chess('4k3/8/3q4/8/2N5/8/8/4K3 w - - 0 1');
  assert.equal(rateLedger({legalMoves:free.moves().length,move:free.move('Nxd6+')},
    [line('c4d6 e8d8',360),field[1]],null,true).label,'Best');
  assert.equal(long.entries[30].label,'Great');
  assert.equal(long.entries[30].critical.pathway,'important-material');
  assert.equal(long.entries[40].label,'Best');
});

test('Nd3+ is attractive but inferior at depth 18. A sound offer with the same proved recovery is eligible',()=>{
  const [meta,[best,,played]]=review('intelligence/nd3').inputs[21];
  assert.equal(rateLedger(meta,[best,played],null,true).label,'Good');
  const strong={...best,score:{type:'cp',value:382}};
  const offer={...played,score:{type:'cp',value:360}};
  const grade=rateLedger(meta,[strong,offer],null,true);
  assert.equal(grade.label,'Brilliant');
  assert.equal(grade.investment,'opened-line-recovery');
  for(const override of [{bound:true},{depth:14},{pv:offer.pv.slice(0,3)},{pv:['f2d3','e1d1','c5g1','h2g2']}])
    assert.notEqual(rateLedger(meta,[strong,{...offer,...override}],null,true).label,'Brilliant');
  assert.notEqual(rateLedger(meta,[{...strong,pv:['a1a8']},offer],null,true).label,'Brilliant');
});

test('escape with tempo links a missed rook to the first move and intervening exchange',()=>{
  const [meta,[best,played]]=long.inputs[29];
  assert.equal(long.entries[29].label,'Miss');
  assert.deepEqual(long.entries[29].transaction,{target:'r',square:'a1',gain:3,steps:6});
  const shortened = rateLedger(meta,[{...best,pv:best.pv.slice(0,5)},played],null,true);
  assert.equal(shortened.label, 'Miss');
  assert.equal(shortened.critical.pathway, 'missed-advantage');
  assert.equal(shortened.transaction, undefined);
  assert.equal(long.entries[32].label,'Blunder');
  assert.equal(long.entries[39].label,'Blunder');
  assert.equal(long.entries[43].label,'Blunder');
});

test('a significant free queen in a saturated win differs from an equivalent result',()=>{
  const h=new Chess('4k3/8/3q4/8/2N5/8/8/4K3 w - - 0 1');
  const meta={legalMoves:h.moves().length,move:h.move('Ne3')};
  const best=line('c4d6 e8d8',1450);
  const miss=rateLedger(meta,[best,line('c4e3 e8d8',940)],null,true);
  assert.equal(miss.label,'Miss');
  assert.ok(miss.pointLoss<.03);
  assert.notEqual(rateLedger(meta,[best,line('c4e3 e8d8',1400)],null,true).label,'Miss');
});

test('an exact stalemate resource can be missed without a generic drawing hint',()=>{
  const h=new Chess('7k/5K2/8/6Q1/8/8/8/8 w - - 0 1');
  const meta={legalMoves:h.moves().length,move:h.move('Qg4')};
  const grade=rateLedger(meta,[line('g5g6',0),line('g5g4',-260)],null,true);
  assert.equal(grade.label,'Miss');
  assert.equal(grade.opportunity,'stalemate');
});

for(const voice of ['enthusiastic','analytical','uninterested','uninterested-but-interested'])
test(voice+' keeps missed mate separate from actual history in every view',()=>{
  const {entries,game:{tiles,headers}}=queen;
  for(const viewer of ['w','b','both']){
    const plan=planCoachReview(entries,tiles,headers,viewer,voice,null,resolver);
    for(const i of [17,18,19]){
      const ordinary=plan.messages[i];
      if(!ordinary.absence && !ordinary.silent)assert.match(ordinary.text,/Qd8#/);
      const explain=explainReview(entries,tiles,headers,i,viewer,voice,resolver);
      assert.match(explain.dialogue.text,/Qd8#/);
      assert.equal(explain.moves[1].san,i===18?'Bd7':'Qd8#');
      assert.equal(explain.source,'illustration');
      assert.match(coachVariation(entries[i],tiles[i],voice).text,/Qd8#/);
    }
  }
});

test('real links require the original capture, identity and legal reply',()=>{
  const {entries,game:{tiles}}=long;
  for(const [i,pattern] of [[22,/checking knight.*Bxg1/],[30,/same bishop.*Bxg1/],[38,/defends.*c4.*Rxc4.*Nxc4/],[43,/rook for a bishop/]]){
    assert.match(recordedMessage(entries[i],tiles,i,'analytical').text,pattern);
    const changed=tiles.slice();
    const index=i===30?26:i+1;
    changed[index]={...changed[index],before:tiles[0].before};
    assert.equal(recordedMessage(entries[i],changed,i,'analytical'),undefined);
  }
});

test('only a compatible previous classifier takes the automatic raw-cache regrade path',()=>{
  const snapshot={...queen,state:'complete',reviewSettings:'fast'};
  assert.ok(snapshotCompatible(snapshot,queen.game,'fast'));
  const prior={...snapshot,versions:{...snapshot.versions,classification:'5.0-decision-proof'}};
  assert.equal(snapshotCompatible(prior,queen.game,'fast'),false);
  assert.equal(needsRegrade(prior,queen.game,'fast'),true);
  const old={...snapshot,versions:{...snapshot.versions,classification:'4.1-variation-evidence'}};
  assert.equal(snapshotCompatible(old,queen.game,'fast'),false);
  assert.equal(needsRegrade(old,queen.game,'fast'),true);
  assert.equal(needsRegrade(old,queen.game,'deep'),false);
  assert.equal(needsRegrade(old,long.game,'fast'),false);
});

test('release rehearsal has exact nominations, cannot be approved and refuses missing or stale decisions',()=>{
  const ids=JSON.parse(readFileSync('release/recommended.json'));
  assert.deepEqual(artifact.compiled.map(v=>v.id).sort(),ids);
  assert.ok(artifact.compiled.every(v=>!v.approved));
  assert.throws(()=>createResolver(artifact,{mode:'approved',enabled}));
  const input={mode:'approved',packageHash,allowlist:enabled,authorisations:[]};
  for(const p of [undefined,{},input,{...input,authorisations:[{id:ids[0],receipt:'stale'}]},
      {...input,packageHash:'outdated',authorisations:[{id:ids[0]}]}])assert.throws(()=>approved(p));
  const snapshot=JSON.parse(readFileSync('docs/release/recommendations.json'));
  assert.notEqual(snapshot.packageHash,packageHash);
  const archived = JSON.parse(readFileSync('docs/release/sidecar.json'));
  assert.deepEqual(Object.keys(archived.variants).sort(),Object.keys(sidecar.variants).sort());
  for (const {id, input: releaseInput} of snapshot.rows) {
    assert.notEqual(releaseInput,proposal(id).key);
    assert.equal(archived.variants[id].fingerprint,sidecar.variants[id].fingerprint);
  }
});

test('a clearance sacrifice differs from simply executing the last mate',()=>{
  const {entries,game,inputs}=review('analysis-cases/opera',false);
  assert.equal(entries[30].investment,'forced-clearance');
  assert.equal(entries[30].label,'Brilliant');
  assert.equal(entries[31].label,'Forced');
  assert.equal(entries[32].label,'Best');
  assert.match(decisionMessage(entries[30],game.tiles[30]).text,/Qb8\+.*queen.*Nxb8.*Rd8#/);
  const [meta,[best,second]]=inputs[30];
  assert.notEqual(rateLedger(meta,[{...best,pv:best.pv.slice(0,2)},second],null,true).label,'Brilliant');
  assert.notEqual(rateLedger(meta,[best,{...second,depth:14}],null,true).label,'Brilliant');
});

test('intermediate check and quiet promotion support survive stricter Great requirements',()=>{
  const check=review('phase5/games/queens',false).entries[15];
  assert.equal(check.label,'Great');
  assert.equal(check.resource,'intermediate-check');
  const support=review('analysis-benchmark',false).entries[105];
  assert.equal(support.label,'Great');
  assert.equal(support.resource,'new-defence');
  assert.equal(support.move,'Ke2');
});

test('the shallower Bd4 line supports the threat but no realised rook gain',()=>{
  const {entries,game}=review('phase62/complete',false);
  const reason=decisionMessage(entries[29],game.tiles[29]);
  assert.equal(entries[29].label,'Miss');
  assert.equal(entries[29].transaction, undefined);
  assert.match(reason.text,/Rxg1.*bishop.*Bd4.*rook on a1/);
  assert.doesNotMatch(reason.text,/Bxa1|wins/);
});

test('legacy and rehearsal preserve the same missed opportunity and the renewed finish',async()=>{
  const {coachSummary}=await import('../pavilion/coach-dialogue.js');
  const {entries,game:g}=queen;
  for(const r of [undefined,resolver]){
    const m=planCoachReview(entries,g.tiles,g.headers,'both','analytical',null,r);
    assert.match(m.messages[17].text,/Qd8#/);
    assert.match(m.messages[18].text,/Qd8#.*Bd7/);
    assert.match(coachSummary(entries,g.headers,g.tiles,'analytical',r).text,/Qd8#.*Qe6.*Bxc6\+.*bxc6.*Qd8#/);
  }
});

test('exhausted branch comparisons use changed coverage only for a different legal sibling',async()=>{
  const {variationComparison}=await import('../pavilion/review-variation.js');
  const original={matched:true,color:'w',move:'e4',played:line('e2e4',100),label:'Good'};
  const ledger=[];
  for(const san of ['a3','h3','b3','c3','d3','f3','g3']){
    const move=new Chess().move(san);
    const entry={move:san,color:'w',matched:true,label:'Mistake',played:line(move.lan,0)};
    const message=coachVariation(entry,move,'analytical',variationComparison(entry,original,move),null,{ledger});
    ledger.push(message);
  }
  assert.ok(ledger.some(m=>m.localObservation));
  assert.ok(ledger.every(m=>m.text.includes('e4')));
  assert.equal(new Set(ledger.map(m=>m.text)).size,ledger.length);
});

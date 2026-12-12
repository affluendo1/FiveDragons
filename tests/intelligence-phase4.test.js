import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { Chess } from 'chess.js';
import { River } from '../pavilion/hand.js';
import { branchCoach, planCoachReview, coachSummary, coachVariation } from '../pavilion/coach-dialogue.js';
import { entryTactics, finalReview, tacticalContinuation } from '../pavilion/review-results.js';
import { variationComparison } from '../pavilion/review-variation.js';
import { reviewNarrative, planSummary, composeGameNarrative } from '../pavilion/review-narrative.js';
import { inspectLine } from '../pavilion/chess-evidence.js';
import { planMove } from '../pavilion/coach-plan.js';
import { createResolver } from '../pavilion/coach-compose.js';
import { loadOpenings } from '../pavilion/openings.js';
import { approvalKey, compileBank, fingerprint, manifest, manifestHash } from '../scripts/coach-compiler.mjs';
import { samples, fixtureResolver } from './fixtures/intelligence/phase4-test-bank.js';
import probes from './fixtures/intelligence/phase4-lines.json' with {type:'json'};
import cages from './fixtures/intelligence/phase3-development.json' with {type:'json'};

const nd = River.fromPGN(readFileSync('tests/fixtures/intelligence/nd3.pgn','utf8'));
const line = (pv, value = 0) => ({ depth:18, score:{ type:'cp', value }, pv:pv.split(' '), rank:1 });
const raw = nd.tiles.map((m,i) => ({ index:i+1, color:m.color, move:m.san, label:'Good' }));
Object.assign(raw[21], { best:line('f2g4 h3g4 c5g1',417), played:line('f2d3 f1d3 c5g1',344), pointLoss:.05 });
const entries = finalReview(raw,nd.headers,nd.tiles).entries;
const staged = fixtureResolver();
const review = (voice = 'analytical', resolver = staged, viewer = 'both') =>
  planCoachReview(entries,nd.tiles,nd.headers,viewer,voice,undefined,resolver).messages;
const movePlan = () => planMove({ moves:nd.tiles, index:21, entry:entries[21], grade:'Good', voice:'analytical' });
const trial = { ...raw[21], tactical: entryTactics(raw[21], nd.tiles[21]) };
const experiment = { moves:nd.tiles, index:21, start:21, origin:'retry', resolver:staged };

for (const [group, rows] of Object.entries(probes)) for (const [id, fen, setup, moves, expected] of rows) {
  test(group + ' ' + id + ' ' + moves, () => {
    const hand = new Chess(fen);
    const previous = setup ? hand.move(setup) : undefined;
    const pv = moves.split(' ');
    const episode = inspectLine(hand.fen(), { pv }, { previous });
    assert.equal(episode.steps.length, pv.length);
    const has = ep => ep.rootMotifs.some(m => m.id === id && m.link);
    assert.equal(has(episode), expected);
    assert.ok(!has(inspectLine(hand.fen(),{ pv:pv.slice(0,-1) },{ previous })));
    if (setup) assert.ok(!has(inspectLine(hand.fen(),{ pv })));
  });
}

test('positive normal review composes rooted SAN, ray and matching recovery across voices and perspectives', () => {
  const observed = new Set();
  for (const voice of manifest.voices) for (const viewer of ['w','b','both']) {
    const m = review(voice, staged, viewer)[21];
    assert.match(m.text, /bishop on c5.*knight on g1.*Bxd3.*Bxg1/i);
    assert.doesNotMatch(m.text,/forced|the the |\.\.|[{}]/i);
    assert.equal(m.trace.origin,'recorded');
    assert.equal(m.trace.actor,'b');
    assert.equal(m.trace.viewer,viewer);
    assert.equal(m.components.filter(x => x.claims.includes('ray')).length,1);
    if (viewer === 'both') observed.add(m.text);
    if (voice === 'analytical') assert.deepEqual(m.components.map(x=>x.slot),['primary','secondary','continuation','reaction']);
    if (voice === 'uninterested') assert.equal(m.components.length,2);
  }
  assert.equal(observed.size,4);
  assert.deepEqual(review()[21],review()[21]);
  assert.match(review()[23].text,/11… Nd3\+/);
});

test('negative composition rejects stale evidence, wrong chronology, actor, branch, scope, source, episode and optional gaps', () => {
  for (const [prop, value] of Object.entries({ source:'illustration', actor:'w', beneficiary:'w', root:'different', branch:'elsewhere',
    episode:'other', scope:'conditional', step:-1, tense:'conditional', ply:3, mechanism:'pin', lifecycle:'missed' })) {
    const p = movePlan();
    p.claims.find(c=>c.route==='tactical.temporary-sacrifice')[prop] = value;
    const result = staged.resolve(p);
    assert.equal(result.message,null,prop);
    assert.ok(result.rejected.length);
  }
  const p = movePlan();
  delete p.claims.find(c=>c.route==='tactical.temporary-sacrifice').fields.reply;
  assert.ok(staged.resolve(p).rejected.some(r=>r.reason==='missing field reply'));
  const wrong = movePlan();
  wrong.claims.find(c=>c.route==='tactical.temporary-sacrifice').provenance.reply = 'preferred';
  assert.ok(staged.resolve(wrong).rejected.some(r=>r.reason==='incompatible field source'));
  const earlier = staged.resolve(movePlan()).message;
  assert.ok(staged.resolve(movePlan(),[earlier]).rejected.some(r=>r.reason==='repetition'));
  assert.equal(planMove({ moves:nd.tiles,index:21,entry:entries[20],grade:'Good',voice:'analytical' }).claims.length,0);
});

test('conditional experiment stays on the correct branch including comparison, decline and the later payoff', () => {
  const move = nd.tiles[21];
  const original = { ...raw[21], matched:true, move:'Nxg4', played:line('f2g4',230) };
  const comparison = variationComparison({ ...trial, matched:true },original,move);
  const msg = coachVariation(trial,move,'analytical',comparison,null,experiment);
  assert.match(msg.text,/If Bxd3.*Bxg1 can recover.*Nd3\+ improves on Nxg4/);
  assert.equal(msg.trace.consumer,'experiment');
  assert.doesNotMatch(coachVariation(trial,move,'analytical',{...comparison},null,experiment).text,/improves on/);
  assert.doesNotMatch(msg.text,/recovered/);
  const continuation = moves => tacticalContinuation(i=>i===21?trial.tactical:[],23,moves,{recorded:false,start:21});
  const completed = coachVariation(raw[23],nd.tiles[23],'analytical',null,continuation(nd.tiles),{ ...experiment,index:23 });
  assert.match(completed.text,/Bxg1.*Nd3\+/);
  const other = nd.fork();
  other.seek(22); other.play('e1d1'); other.play('c5g1');
  assert.equal(continuation(other.tiles),null);
  const declined = coachVariation(raw[23],other.tiles[23],'analytical',null,continuation(nd.tiles),
    { ...experiment,index:23,moves:other.tiles });
  assert.doesNotMatch(declined.text,/recover|offered|Nd3/);
  assert.equal(review()[21].trace.origin,'recorded');
});

test('same-root score validation rejects bounds, SAN mismatch, constrained preferred and wrongly inferred error', () => {
  const move = nd.tiles[21];
  const x = { ...raw[21], matched:true, constrained:false, best:line('f2d3 f1d3',344) };
  const y = { ...x, move:'Nxg4', played:line('f2g4',200) };
  assert.equal(variationComparison(x,y,move).context,'find-preferred');
  assert.equal(variationComparison({ ...x, constrained:true },y,move).context,undefined);
  assert.equal(variationComparison({ ...x, best:{ ...x.best, rank:2 } },y,move).context,undefined);
  assert.equal(variationComparison(x,{ ...y, move:'Kd1' },move),null);
  for (const patch of [{depth:12},{bound:'upper'},{score:{type:'mate',value:1}},{score:{type:'cp',value:NaN}}])
    assert.equal(variationComparison({ ...x,played:{...x.played,...patch} },y,move),null);
  assert.equal(variationComparison({...x,label:'Mistake'},x,move).context,undefined);
});

test('compiler is closed, binds metadata to exact variants and forbids accidental activation', () => {
  const { bank, sidecar } = samples();
  assert.throws(()=>compileBank({...bank, pending:true}));
  assert.throws(()=>compileBank({version:'5-pending',variants:[]}));
  assert.throws(()=>compileBank(bank,{...sidecar,manifestHash:'old'}));
  assert.equal(compileBank(bank,sidecar).compiled.length,0);
  assert.equal(compileBank(bank).compiled.length,0);
  const testBank = compileBank(bank,sidecar,{testOnly:true});
  assert.throws(()=>createResolver(testBank,{mode:'approved'}));
  assert.ok(testBank.compiled.length);
  for (const change of [{guard:{}},{approved:1},{template:'{attacker} {bogus}'},{slot:'opening'},
    {template:'{attacker} {targets} {'},{claimIds:['ray','ray']},{voice:'fifth'},{notes:1}]) {
    const invalid = compileBank({version:'5',variants:[{ ...bank.variants[0], ...change }]});
    assert.equal(invalid.invalid,1);
    assert.equal(invalid.compiled.length,0);
  }
  const first = bank.variants[0];
  assert.equal(compileBank({version:'5',variants:[first,{...first,id:'clone'}]}).invalid,2);
  first.template += ' A forced win.';
  assert.deepEqual(compileBank(bank,sidecar,{testOnly:true}).records[0].reasons,['claim review','invalid proof guard']);
  first.approved = false;
  sidecar.variants[first.id].fingerprint = fingerprint(first);
  assert.ok(compileBank(bank,sidecar,{testOnly:true}).records[0].reasons.includes('pending approval'));
  for (const scenario of ['tactical.windmill','tactical.double-attack','delivery.role-aware-actor','delivery.coaching-absence']) {
    assert.ok(compileBank({version:'5',variants:[{...first,scenario,template:'Here is {move}.'}]}).records[0].reasons.includes('authoring blocked'));
  }
  assert.equal(manifestHash,'9bb678ec4c175885e59cdb1834af59c48763698c014320c41579c30a24a7b904');
});

test('route rollback, missing optional token and renderer version preserve the recorded legacy review', () => {
  const legacy = review('analytical',null);
  const disabled = fixtureResolver(samples(),{enabled:[]});
  assert.deepEqual(review('analytical',disabled).map(m=>m.text),legacy.map(m=>m.text));
  const input = samples();
  const onlyOptional = fixtureResolver(input,{ enabled:['delivery.tactical-connection'] });
  const result = review('analytical',onlyOptional)[21];
  assert.equal(result.text,legacy[21].text);
  assert.ok(result.trace.rejected.some(r=>r.reason==='missing field priorMove'));
  assert.notEqual(review()[21].text,result.text);
});

test('terminal geometry, actual mate, short summary and contradictory result are separate from a reported mate', () => {
  const [,fen,yes,no] = cages.mate[0];
  for (const code of [yes,no]) {
    const g = new River(fen); g.play(code);
    const message = planCoachReview([],g.tiles,{},'both','analytical',undefined,staged).messages[0];
    assert.equal(Boolean(message.components),code===yes);
  }
  const g = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
  const n = reviewNarrative([],g.tiles,g.headers);
  assert.match(staged.resolve(planSummary(n,g.tiles,'analytical')).message.text,/Black.*Qh4#.*checkmate/);
  for (const Termination of ['Black resigned','on time']) {
    const clash = reviewNarrative([],g.tiles,{Result:'0-1',Termination});
    assert.match(composeGameNarrative(clash,'analytical'),/conflicts/);
    assert.equal(staged.resolve(planSummary(clash,g.tiles,'analytical')).message,null);
  }
  assert.ok(!coachSummary([], {Result:'*'},nd.tiles,'analytical')?.text.match(/resigned|won the game|timeout/));
});

test('multiple-turn composition retains chronology and explicitly recorded ending', () => {
  const g = River.fromPGN('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6');
  const data = g.tiles.map((move,i)=>({index:i+1,best:line(move.lan,i<2?650:0), played:line(move.lan,i<2?-650:0)}));
  const n = reviewNarrative(data,g.tiles,{Result:'1/2-1/2',Termination:'draw by agreement'});
  const summary = staged.resolve(planSummary(n,g.tiles,'analytical')).message;
  assert.deepEqual(summary.components.map(c=>c.slot),['character','turning-point','transition','turning-point']);
  assert.match(composeGameNarrative(n,'analytical',null,staged,g.tiles),/1\. e4.*1… e5.*agreement/);
  assert.equal(new Set(manifest.voices.map(v=>composeGameNarrative(n,v))).size,4);
});

test('opening path uses a verified name and preserves SAN spelling and a genuine transposition', async () => {
  const catalogue = await loadOpenings(JSON.parse(readFileSync('public/openings.json')));
  const g = River.fromPGN('1. c4 e6 2. Nc3 Nf6 3. d4 d5 4. Bg5');
  const result = planCoachReview([],g.tiles,g.headers,'both','analytical',undefined,staged);
  const name = catalogue.identify(g.root,g.tiles,6);
  assert.ok(name.transposed);
  assert.ok(result.messages.some(m=>m.components?.some(c=>c.slot==='opening')));
  assert.ok(result.messages.every(m=>!m.text.includes('{')));
});

test('the writing bank cannot authorise itself even with a developer flag, stale receipts fail closed', () => {
  const {bank,sidecar} = samples();
  const v = bank.variants[0], g = sidecar.variants[v.id];
  g.decision = 'approved';
  assert.ok(compileBank(bank,sidecar).records[0].reasons.includes('missing reviewed fixture receipt'));
  const receipts = new Set([approvalKey(v,g)]);
  const accepted = compileBank(bank,sidecar,{receipts});
  assert.deepEqual(accepted.compiled.map(x=>x.id),[v.id]);
  g.fixtures[1] += '-revised';
  assert.equal(compileBank(bank,sidecar,{receipts}).compiled.length,0);
});

test('branch replay uses only its chronological prefix and survives scrubbing and voice changes', () => {
  const game = nd.fork();
  const state = { game, start:21, origin:'retry',
    entries:[trial,raw[22],raw[23]].map(entry=>({state:'ready',entry})) };
  const get = (voice='analytical') => branchCoach(state,voice,()=>null,staged);
  const final = get();
  assert.match(final.text,/Bxg1.*Nd3/);
  game.seek(22);
  const first = get();
  assert.match(first.text,/If Bxd3.*can recover/);
  assert.notEqual(first.text,get('uninterested').text);
  assert.deepEqual(get(),first);
  game.seek(24);
  assert.deepEqual(get(),final);
  assert.ok(!final.trace.text.includes('11…'));
  const restored = structuredClone(entries);
  assert.deepEqual(planCoachReview(restored,nd.tiles,nd.headers,'both','analytical',undefined,staged).messages,review());
});

test('narrative retains the played recovery once and rejects mismatched or hypothetical later events', () => {
  for (const voice of manifest.voices) {
    const text = coachSummary(entries,nd.headers,nd.tiles,voice).text;
    assert.equal(text.match(/Bxg1/g)?.length,1);
    assert.match(text,/Nd3\+.*Bxd3.*Bxg1/);
    assert.doesNotMatch(text,/won the game|resigned|on time/);
  }
  const divergent = nd.fork();
  divergent.seek(22);
  divergent.play('e1d1'); divergent.play('c5g1');
  for (const [data,branch] of [[entries,divergent],[entries.map((e,i)=>i===21?trial:e),nd]]) {
    const narrative = reviewNarrative(data,branch.tiles,branch.headers);
    assert.doesNotMatch(composeGameNarrative(narrative,'analytical') ?? '',/recover|took the knight/);
  }
});

test('normal review gives linked X-ray and intermediate checks their own contract with a legal later capture', () => {
  for (const [id,fen,setup,pv,yes] of probes.development.concat(probes.heldOut)) {
    const river = new River(fen);
    if (setup) river.play(setup);
    pv.split(' ').forEach(lan => river.play(lan));
    const data = river.tiles.map((m,i)=>({index:i+1,color:m.color,move:m.san,label:'Good'}));
    const report = finalReview(data,{},river.tiles);
    const msg = planCoachReview(report.entries,river.tiles,{},'both','analytical',undefined,staged).messages[Number(!!setup)];
    assert.equal(msg.trace.claims.some(c=>c.route==='tactical.'+id),yes);
    assert.doesNotMatch(msg.text,/on ([a-h][1-8]) on \1/);
    if (yes) {
      assert.match(msg.text,id==='x-ray'?/opened the line.*take back/:/recapture was available.*check/);
      assert.ok(msg.text.includes(river.tiles.at(-1).san));
    }
  }
});

test('the failed fork is a conditional refutation with the correct beneficiary and a real answering capture', () => {
  const move = new Chess('4k3/4bq2/8/8/2N5/8/8/4K3 w - - 0 1').move('c4d6');
  const base = { label:'Blunder', move:move.san, color:'w', best:line('c4d2',120),
    played:line('c4d6 e7d6',-270), pointLoss:.24 };
  const e = {...base,tactical:entryTactics(base,move)};
  const m = coachVariation(e,move,'analytical',null,null,{resolver:staged});
  assert.equal(m.components[0].slot,'consequence');
  assert.equal(m.trace.ranked[0].evidence.beneficiary,'b');
  assert.match(m.text,/Bxd6 removes the attacker/);
  const bad = {...e, tactical:e.tactical.map(t=>({...t,reply:'Kd8'}))};
  assert.equal(coachVariation(bad,move,'analytical',null,null,{resolver:staged}).components,undefined);
});

test('an abandoned defender gives the recorded summary an exact capture and a counterfactual alternative only on the card', () => {
  const game = new River('4r3/7k/8/8/8/4N3/8/R3R1K1 w - - 0 1');
  game.play('e1f1'); game.play('e8e3');
  const raw = game.tiles.map((move,i)=>({move:move.san,index:i+1,color:move.color,label:'Best'}));
  Object.assign(raw[0],{label:'Blunder',pointLoss:.5,best:line('a1a2 h7g6',650), played:line('e1f1 e8e3',-650)});
  const report = finalReview(raw,{},game.tiles);
  const message = planCoachReview(report.entries,game.tiles,{},'both','analytical',undefined,staged).messages[0];
  const link = message.trace.claims.find(c=>c.route==='delivery.tactical-connection');
  assert.equal(message.trace.ranked[0].evidence.defender,'the rook on e1');
  assert.equal(link.fields.defender,undefined); // the frozen delivery contract excludes this field
  assert.equal(link.fields.payoffMove,'Rxe3');
  assert.notEqual(link.fields.payoff,link.fields.payoffMove);
  assert.match(message.text,/defence of e3.*Rxe3.*Ra2/);
  const summary = coachSummary(report.entries,{},game.tiles,'analytical').text;
  assert.match(summary,/stopped guarding e3.*1… Rxe3/);
  assert.doesNotMatch(summary,/Ra2|mating attack/);
});

test('the read-only authoring audit accounts for each original index without publishing candidate text', () => {
  const audit = JSON.parse(readFileSync('docs/coach-v5-candidate-audit.json'));
  assert.equal(audit.manifestHash, manifestHash);
  const totals = {};
  const seen = new Set();
  for (const row of audit.rejected) for (const [first,last] of row.ranges) {
    assert.ok(row.reasons.includes('pending approval'));
    for (let i=first;i<=last;i++) {
      assert.ok(!seen.has(i) && i>=0 && i<audit.counts.authored);
      seen.add(i);
      for (const reason of row.reasons) totals[reason] = (totals[reason] ?? 0)+1;
    }
  }
  assert.deepEqual(totals,audit.reasonCounts);
  assert.equal(seen.size,3251);
  assert.equal(Object.keys(audit.proposedOnly).length,299);
  assert.equal(audit.retiredProposals.length,3);
});

for (const [group, fen, san, hook] of [
  ['development','R7/4kp2/5N2/4P3/8/8/8/K7 w - - 0 1','a8e8',true],
  ['development','R7/4kp2/5N2/4B3/8/8/8/K7 w - - 0 1','a8e8',false],
  ['development','R7/4kn2/5N2/4P3/8/8/8/K7 w - - 0 1','a8e8',false],
  ['held-out','k7/8/8/8/4p3/5n2/4KP2/r7 b - - 0 1','a1e1',true],
  ['held-out','k7/8/8/8/4b3/5n2/4KP2/r7 b - - 0 1','a1e1',false],
  ['held-out','k7/8/8/8/4p3/5n2/4KN2/r7 b - - 0 1','a1e1',false],
]) test(group+' Hook mate with a flight through the king '+fen, () => {
  const g = new River(fen);
  const move = g.play(san);
  assert.ok(move.san.endsWith('#'));
  const {entries} = finalReview([{index:1, label:'Best', move:move.san, color:move.color}],{},g.tiles);
  assert.equal(entries[0].tactical.some(t=>t.mechanism==='hook-mate'),hook);
  const card = planCoachReview(entries,g.tiles,{},'both','analytical',null,staged).messages[0];
  assert.equal(card.components?.[0]?.route==='mate.hook-mate',hook);
  if (hook) assert.match(card.text,/knight protects the checking rook/);
});

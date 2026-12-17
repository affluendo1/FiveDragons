import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { bible52Projections, createEditorial52Session } from '../pavilion/coach-editorial52.js';
import { endingEvidence } from '../pavilion/coach-v3-facts.js';
import { approveBible52 } from '../scripts/bible52-approval.mjs';
import { exchangeSha, proposeBible52 } from '../scripts/bible52-integration.mjs';

const proposal = proposeBible52();

test('Candidate.2 pins catalogue identity and requires fresh approval for every permitted use', () => {
  assert.equal(proposal.packet.fingerprint, exchangeSha);
  assert.equal(proposal.uses.length + proposal.held.length, 2994);
  assert.equal(proposal.preservedAcknowledgements, 79);
  assert.equal(proposal.packet.activation, 'development-only');
  assert.ok(proposal.decisions.every(row => row.decision === 'pending'));
  assert.throws(() => approveBible52(null, proposal), /independent Bible 5.2 approval/u);
  assert.throws(() => approveBible52({ mode: 'connected-coach', catalogueFingerprint: proposal.catalogueFingerprint }, proposal),
    /independent Bible 5.2 approval/u);
});

test('ineffective-fork dialogue keeps the played capture and searched queen check separate', () => {
  const board = new Chess('rnbqk2r/pppp1ppp/3n4/4N3/2B5/2P5/P1PP1PPP/R1BQK2R w KQkq - 2 7');
  const fork = board.move('Nxf7');
  const capture = board.move('Nxf7');
  const entry = { label:'Blunder', matched:true, move:fork.san, color:fork.color,
    played:{ depth:18, score:{ type:'cp',value:-400 }, pv:['e5f7','d8e7'] }};
  const routes = bible52Projections(fork, entry, [], capture, {}, 'both');
  assert.equal(routes[0]?.route, 'exposed-attacker');
  assert.match(routes[0].args.conditional_reply_clause, /In the game, Black stopped the fork by taking the knight with a knight/u);
  assert.match(routes[0].args.conditional_reply_clause, /searched line starts with a different reply, a queen check/u);
  assert.ok(!bible52Projections(fork, entry, [], undefined, {}, 'both').some(row => row.route === 'exposed-attacker'));
});

test('the queen-and-bishop mate routes through personality-specific pairs and respects silence', () => {
  const move = new Chess('8/p1p2k1p/3pb2P/8/7K/8/n7/6q1 b - - 5 39').move('Qg4#');
  const context = { root:move.before, moves:[move], entries:[{ label:'Best' }], messages:[{}], viewer:'both' };
  const analytical = createEditorial52Session(proposal.packet, { ...context, voice:'analytical' });
  const enthusiastic = createEditorial52Session(proposal.packet, { ...context, voice:'enthusiastic' });
  assert.equal(analytical.at(0).projection, 'named-queen-bishop-mate-guard');
  assert.equal(analytical.explain(0).ordinaryId, analytical.at(0).id);
  assert.match(analytical.explain(0).text, /bishop guards the checking queen/u);
  assert.notEqual(analytical.explain(0).text, enthusiastic.explain(0).text);
  const silence = createEditorial52Session(proposal.packet, { ...context, messages:[{ silent:true }], voice:'analytical' });
  assert.equal(silence.at(0), null);
  assert.equal(silence.explain(0), null);
});

test('an abandoned game keeps the searched mating finish hypothetical', () => {
  const move = new Chess('r1b1r1k1/ppN2ppp/q7/8/P7/5P2/1P1B2PP/R2n2KR b - - 0 18').move('Qb6+');
  const ending = endingEvidence(move, { Result:'0-1', Termination:'Black won - game abandoned' });
  assert.equal(ending.fields.terminationReason, 'abandonment');
  const entry = { label:'Best', matched:true, move:move.san, color:move.color,
    played:{ depth:18, score:{ type:'mate',value:3 }, pv:['a6b6','d2e3','b6e3','g1f1','e3f2'] }};
  const [mate] = bible52Projections(move, entry, [], undefined, { recordEnding:ending.fields }, 'both');
  assert.equal(mate.route, 'sampled-mate-abandonment');
  assert.match(mate.args.conditional_payoff_clause, /^In the searched line, Black mates in 3/u);
  assert.match(mate.args.finish_clause, /record lists abandonment/u);
});

test('suffocation wording is held when the checking knight also covers an unblocked escape', () => {
  const board = new Chess('4Bbkb/6r1/8/3N4/8/8/8/K7 w - - 0 1');
  const move = board.move('Nf6#');
  assert.ok(board.isCheckmate());
  assert.ok(!bible52Projections(move, { label:'Best' }, [], undefined, {}, 'both')
    .some(row => row.route === 'named-suffocation-mate'));
});

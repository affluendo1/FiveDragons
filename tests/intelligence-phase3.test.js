import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { Chess } from 'chess.js';
import { inspectLine, inspectMove, reviewEpisodes } from '../pavilion/chess-evidence.js';
import { planCoachReview, coachVariation } from '../pavilion/coach-dialogue.js';
import { River } from '../pavilion/hand.js';
import { positionFeatures } from '../pavilion/position-evidence.js';
import { enrichTacticalReview, finalReview, tacticalContinuation } from '../pavilion/review-results.js';
import { reviewNarrative } from '../pavilion/review-narrative.js';
import { tacticalStep } from '../pavilion/tactical-proof.js';
import { variationComparison } from '../pavilion/review-variation.js';

const read = file => readFileSync(new URL('./fixtures/intelligence/' + file, import.meta.url), 'utf8');
const fixtures = JSON.parse(read('phase3-development.json'));
const nd3 = River.fromPGN(read('nd3.pgn'));
const voices = ['analytical', 'enthusiastic', 'uninterested', 'uninterested-but-interested'];
const line = (pv, value = 0, depth = 18) => ({ pv: pv.split(' '), depth, score: { type: 'cp', value } });

function mirror(fen, ...codes) {
  const [board, turn, ...rest] = fen.split(' ');
  return [board.split('/').reverse().join('/').replace(/[a-z]/gi, piece => piece === piece.toUpperCase() ?
    piece.toLowerCase() : piece.toUpperCase()) + ' ' + (turn === 'w' ? 'b' : 'w') + ' ' + rest.join(' '),
  ...codes.map(code => code.replace(/[1-8]/g, rank => 9 - Number(rank)))];
}

for (const [id, fen, positive, negative] of fixtures.mate) {
  test(id + ' verifies the final cage for both colours and rejects an unfinished near miss', () => {
    for (const [position, yes, no] of [[fen, positive, negative], mirror(fen, positive, negative)]) {
      const move = new Chess(position).move(yes);
      const proof = inspectMove(move).find(item => item.id === id);
      assert.equal(proof?.status, 'verified', move.san + ' ' + id);
      assert.equal(proof.attackers[0].color, move.color);
      assert.ok(proof.targets.some(piece => piece.type === 'k' && piece.color !== move.color));
      assert.ok(!inspectMove(new Chess(position).move(no)).some(item => item.id === id));
    }
  });
}

for (const [id, fen, pv] of fixtures.line) {
  test(id + ' exposes a scoped mechanism in the legal replay', () => {
    const episode = inspectLine(fen, { pv });
    const motif = episode.rootMotifs.find(item => item.id === id);
    assert.ok(motif);
    if (pv.length > 1) {
      assert.equal(motif.link.payoffIndex, 2);
      assert.equal(motif.status, 'conditional');
      assert.ok(!inspectLine(fen, { pv: pv.slice(0, 2) }).rootMotifs.some(item => item.id === id));
    } else assert.equal(motif.status, 'legal');
  });
}

test('Nd3 correlates the opened bishop line, recorded payoff and legal replies', () => {
  const index = 21;
  const move = nd3.tiles[index];
  const played = line('f2d3 f1d3 c5g1 h2g2 g1d4', 344);
  const best = line('f2g4 h3g4 c5g1', 417);
  const searched = inspectLine(move.before, played);
  assert.deepEqual(searched.connection.links.map(link => link.relation),
    ['offer-accepted', 'opens-capture-line', 'recovers-material']);
  assert.match(searched.connection.detail, /Nd3\+ gives check.*bishop on c5.*knight on g1.*If White accepts.*Bxg1/);
  assert.equal(searched.connection.status, 'conditional');
  assert.equal(tacticalStep(searched, 1), 'Bxd3 accepts the material offer.');
  assert.match(tacticalStep(searched, 2), /Bxg1 recovers.*g1/);
  assert.equal(searched.defences.length, 4);
  assert.ok(searched.defences.every(reply => reply.status === 'bounded'));
  assert.equal(inspectLine(move.before, line('f2d3 e1d1')).connection, null);
  assert.ok(inspectLine(move.before, line('f2d3 f1d3', 0, 0)).defences.some(reply => reply.status === 'legal'));
  const raw = nd3.tiles.map((item, i) => ({ index: i + 1, move: item.san, color: item.color, label: 'Good' }));
  Object.assign(raw[index], { best, played, pointLoss: .05 });
  const report = finalReview(raw, nd3.headers, nd3.tiles);
  assert.equal(report.entries[index].label, 'Good');
  assert.equal(report.entries[index].tactical[0].status, 'verified');
  assert.equal(report.entries[index + 2].tactical[0].continuedFrom, 22);
  const phaseTwo = raw.map(entry => ({ ...entry, tactical: [{ lifecycle: 'created', detail: 'outdated' }] }));
  const refreshed = enrichTacticalReview(phaseTwo, nd3.tiles);
  assert.equal(refreshed[21].tactical[0].mechanism, 'discovered-recovery');
  assert.ok(refreshed.every(entry => !entry.tactical?.some(item => item.detail === 'outdated')));
  assert.equal(reviewNarrative(report.entries, nd3.tiles, nd3.headers).episodes[0].continuedAt[0], 24);
  const messages = [];
  for (const voice of voices) {
    const review = planCoachReview(report.entries, nd3.tiles, nd3.headers, 'both', voice).messages;
    assert.match(review[index].text, /g1.*Bxd3.*Bxg1/);
    assert.match(review[index + 2].text, /Bxg1.*Nd3\+/);
    messages.push(review[index].text);
  }
  assert.ok(new Set(messages).size >= 3);
  const varied = { ...raw[21], tactical: [{
    ...report.entries[21].tactical[0], detail: searched.connection.detail, brief: searched.connection.brief, lifecycle: 'created',
  }] };
  assert.match(coachVariation(varied, move, 'analytical').text, /If White accepts/);
  assert.equal(tacticalContinuation(i => i === 21 ? varied.tactical : [], 23, nd3.tiles,
    { recorded: false, start: 21 }).continuedFrom, 22);
  const other = nd3.fork();
  other.seek(22);
  other.play('e1d1');
  other.play('c5g1');
  assert.equal(tacticalContinuation(i => i === 21 ? varied.tactical : [], 23, other.tiles,
    { recorded: false, start: 21 }), null);
});

test('an error links the lost defender to the opponent’s legal capture and tests the same reply against the alternative', () => {
  const fen = '4r3/7k/8/8/8/4N3/8/R3R1K1 w - - 0 1';
  const game = new River(fen);
  game.play('e1f1');
  game.play('e8e3');
  const [move, reply] = game.tiles;
  const raw = [
    { label: 'Blunder', index: 1, color: move.color, move: move.san, pointLoss: .27,
      best: line('a1a2 h7g6', 100), played: line('e1f1 e8e3', -300) },
    { label: 'Best', index: 2, color: reply.color, move: reply.san },
  ];
  const entries = finalReview(raw, game.headers, game.tiles).entries;
  const cause = entries[0].tactical.find(item => item.lifecycle === 'allowed');
  assert.equal(cause.mechanism, 'abandoned-defence');
  assert.deepEqual(cause.contrast, { move: 'Ra2', reply: 'Rxe3', recapture: 'Rxe3' });
  assert.match(planCoachReview(entries, game.tiles, game.headers, 'both', 'analytical').messages[0].text,
    /defence of e3.*If Black plays Rxe3.*After Ra2/);
  const thin = { ...raw[0], played: line('e1f1 e8e3', -300, 7) };
  const mismatch = { ...raw[0], played: line('a1a2 h7g6', -300) };
  const bound = { ...raw[0], played: { ...raw[0].played, bound: 'upper' } };
  for (const entry of [thin, mismatch, bound, { ...raw[0], pointLoss: .008 }]) {
    assert.ok(!reviewEpisodes(entry, move).some(item => ['missed', 'allowed', 'refuted'].includes(item.lifecycle)));
  }
});

test('a fork refuted by capture answers why it fails in an experimental branch', () => {
  const rooted = new Chess('4k3/4bq2/8/8/2N5/8/8/4K3 w - - 0 1');
  const attempt = rooted.move('c4d6');
  assert.equal(attempt.san, 'Nd6+');
  const baseline = line('c4d2', 120);
  const failed = line('c4d6 e7d6', -270);
  const entry = { label: 'Blunder', best: baseline, played: failed, pointLoss: .24 };
  const tactical = finalReview([{ ...entry, color: attempt.color, index: 1, move: attempt.san }], {}, [attempt]).entries[0].tactical;
  assert.equal(tactical.find(item => item.lifecycle === 'refuted')?.mechanism, 'capture-attacker');
  assert.match(coachVariation({ ...entry, tactical }, attempt, 'analytical').text, /Bxd6 removes the attacker/);
  assert.ok(!reviewEpisodes({ ...entry, pointLoss: .02 }, attempt).some(item => item.lifecycle === 'refuted'));

});

test('phase-three positional features report geometry without an invented outcome', () => {
  const ids = fen => positionFeatures(new Chess(fen)).map(item => item.id);
  assert.ok(ids('8/4k3/8/8/8/4K3/P7/8 w - - 0 1').includes('distant-opposition'));
  assert.ok(!ids('8/4k3/8/4p3/8/4K3/P7/8 w - - 0 1').includes('distant-opposition'));
  assert.ok(ids('7k/8/6KP/8/2B5/8/8/8 w - - 0 1').includes('wrong-bishop-rook-pawn'));
  assert.ok(!ids('7k/8/6KP/8/3B4/8/8/8 w - - 0 1').includes('wrong-bishop-rook-pawn'));
});

test('variation comparison only uses equivalent-depth exact rooted results for subtypes', () => {
  const original = { matched: true, label: 'Blunder', move: 'Rf1', played: line('e1f1 e8e3', -310) };
  const variation = { matched: true, label: 'Mistake', move: 'Ra2', played: line('a1a2', -230) };
  assert.equal(variationComparison(variation, original).context, 'improve-on-blunder');
  assert.equal(variationComparison(original, original).context, 'repeat-original-error');
  assert.equal(variationComparison({ ...variation, played: { ...variation.played, depth: 17 } }, original), null);
});

test('a desperado captures before the same attacker takes it, with a distinct delayed recapture', () => {
  const fen = '7q/k7/5N2/3p3p/4P3/8/8/4R1K1 b - - 0 1';
  const pv = ['d5e4', 'f6h5', 'h8h5', 'e1e4'];
  const episode = inspectLine(fen, { pv }, { trigger: 1 });
  const tactic = episode.rootMotifs.find(item => item.id === 'desperado');
  assert.equal(tactic?.status, 'conditional');
  assert.match(tactic.explanation, /Nxh5.*Qxh5.*Rxe4/);
  assert.equal(inspectLine(fen, { pv: pv.slice(0, 3) }, { trigger: 1 }).rootMotifs.some(item => item.id === 'desperado'), false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Chess, DEFAULT_POSITION } from 'chess.js';
import { River } from '../pavilion/hand.js';
import { FlowerBook } from '../pavilion/flower-book.js';
import { OpeningCatalogue, openingKey } from '../pavilion/openings.js';
import { inspectLine, inspectMove, tacticalEpisodes, reviewEpisodes } from '../pavilion/chess-evidence.js';
import { positionFeatures } from '../pavilion/position-evidence.js';
import { rateLedger } from '../pavilion/ledger-pass.js';
import { reviewNarrative, composeGameNarrative } from '../pavilion/review-narrative.js';
import { planCoachReview } from '../pavilion/coach-dialogue.js';
import { evidenceLines } from '../pavilion/coach-evidence-lines.js';
import { isRedundantTemplate } from '../pavilion/coach-wording.js';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const data = JSON.parse(read('../public/openings.json'));
const catalogue = new OpeningCatalogue(data);
const nd3 = River.fromPGN(read('fixtures/intelligence/nd3.pgn'));
const knight = nd3.tiles[21];
const line = (pv, value, depth = 18, type = 'cp') => ({ pv: pv.split(' '), score: { value, type }, depth });
const nd3Line = line('f2d3 f1d3 c5g1 h2g2 g1d4 c1b2 d8e6 b2d4 e5d4 g2g3 b7b6 b3b4', 344);
const alternative = line('f2g4 h3g4 c5g1 h2h4 f7f5 a1a2 f5g4', 417);
const voices = Object.keys(evidenceLines['opening-identified']);
const has = (move, concept) => inspectMove(move).find(item => item.id === concept);

test('every source line is present with its unique ID, original moves and opening search', () => {
  assert.deepEqual(data.totals.rejected, []);
  assert.equal(catalogue.entries.length, Object.values(data.totals.source).reduce((a, b) => a + b));
  assert.equal(new Set(catalogue.entries.map(item => item.id)).size, catalogue.entries.length);
  assert.equal(catalogue.search('B90 Najdorf').rows[0].eco, 'B90');
  assert.match(catalogue.search('Simagín Spassky').rows[0].name, /Simagin/);
  for (const row of catalogue.entries) assert.ok(row.path && row.pgn && row.family);
  for (const voice of voices) for (const scenario of ['opening-identified', 'opening-variation']) {
    assert.equal(evidenceLines[scenario][voice].filter(text => text.includes('{openingName}')).length, 2);
  }
});

test('opening follows transpositions, history and verified custom-start policy', () => {
  const primary = River.fromPGN('1. d4 d5 2. c4 e6 3. Nc3 Nf6');
  const transposed = River.fromPGN('1. c4 e6 2. Nc3 Nf6 3. d4 d5');
  const name = game => catalogue.identify(game.root, game.tiles, game.index)?.name;
  assert.equal(openingKey(primary.hand.fen()), openingKey(transposed.hand.fen()));
  assert.equal(name(primary), name(transposed));
  assert.ok(name(primary));
  const branch = primary.fork(['c1g5', 'f8e7'], 2);
  assert.match(name(branch), /Modern Variation/);
  branch.seek(primary.index);
  assert.equal(name(branch), name(primary));
  assert.ok(catalogue.identify(transposed.root, transposed.tiles).transposed);
  assert.equal(primary.index, 6);
  transposed.seek(1);
  assert.notEqual(name(transposed), name(primary));
  transposed.seek(0);
  assert.equal(name(transposed), undefined);
  assert.equal(catalogue.identify(primary.hand.fen(), branch.tiles.slice(primary.index)), null);
});

test('opening keys honour legal en passant and castling, and preserve colliding entries', () => {
  const pinned = 'k3r3/8/8/3pP3/8/8/8/4K3 w - d6 0 1';
  const legal = 'k7/8/8/3pP3/8/8/8/4K3 w - d6 0 1';
  assert.equal(openingKey(pinned), openingKey(pinned.replace('d6', '-')));
  assert.notEqual(openingKey(legal), openingKey(legal.replace('d6', '-')));
  assert.notEqual(openingKey(DEFAULT_POSITION), openingKey(DEFAULT_POSITION.replace('KQkq', 'KQ')));
  const moves = River.fromPGN('1. d4');
  const original = catalogue.entries.find(item => item.path === 'd2d4');
  const book = new OpeningCatalogue({ entries: [
    [original.eco, original.name, original.pgn, original.path, 'a:1'],
    [original.eco, original.family + ': Alternate', original.pgn, 'g1f3', 'a:2'],
  ], positions: { [openingKey(moves.hand.fen())]: [0, 1] } });
  const picked = book.identify(moves.root, moves.tiles);
  assert.equal(picked.id, 'a:1');
  assert.equal(picked.alternatives.length, 2);
  const starter = new FlowerBook([
    { fen: DEFAULT_POSITION, move: 'd2d4', name: 'First', eco: 'A40' },
    { fen: DEFAULT_POSITION, move: 'd2d4', name: 'Second', eco: 'A40' },
  ]);
  assert.equal(starter.hands.get(openingKey(DEFAULT_POSITION)).get('d2d4').length, 2);
});

test('Nd3+ links its check, c5 discovery, conditional offer and g1 recovery', () => {
  const episode = inspectLine(knight.before, nd3Line);
  assert.equal(episode.beneficiary, 'b');
  assert.equal(episode.move.san, 'Nd3+');
  assert.ok(episode.steps[0].findings.some(item => item.id === 'check'));
  assert.ok(episode.rootMotifs.some(item => item.id === 'discovered-attack' &&
    item.attackers[0].square === 'c5' && item.targets[0].square === 'g1'));
  assert.equal(episode.material.commitment, 3);
  assert.equal(episode.material.recovery, 'Bxg1');
  assert.equal(episode.material.recoverySquare, 'g1');
  assert.deepEqual(episode.defences.map(reply => reply.san).sort(), ['Bxd3', 'Kd1', 'Kd2', 'Ke2']);
  assert.equal(episode.status, 'conditional');
  assert.equal(episode.forkProof.checked, 4);
  assert.ok(episode.forkProof.outcomes.some(reply => !reply.capture));
  const played = inspectLine(knight.before, line('f2d3 e1d1', 310));
  assert.equal(played.material.commitment, 0);
  const events = reviewEpisodes({ best: alternative, played: nd3Line, pointLoss: .05 }, knight, nd3.tiles.slice(22));
  assert.ok(events.some(item => item.lifecycle === 'executed' && item.material.recovery === 'Bxg1'));
  assert.equal(tacticalEpisodes(knight.before, [alternative, nd3Line, nd3Line]).filter(item => item.move.san === 'Nd3+').length, 1);
});

test('Brilliant requires soundness independently of rank and preserves the numerical loss', () => {
  const meta = { move: knight, legalMoves: new Chess(knight.before).moves().length, phase: 'Middlegame', rating: 481 };
  const shallow = rateLedger(meta, [alternative, { ...nd3Line, depth: 7 }], undefined, true);
  assert.notEqual(shallow.label, 'Brilliant');
  const measured = rateLedger(meta, [alternative, nd3Line], undefined, true);
  assert.equal(measured.label, 'Good');
  const recovered = line('f2d3 f1d3 c5g1 h2g2', 360, 18);
  const near = line('f2g4 h3g4 c5g1', 382, 18);
  const verified = rateLedger(meta, [near, recovered], undefined, true);
  assert.equal(verified.label, 'Brilliant');
  assert.ok(verified.pointLoss > 0);
  assert.notEqual(rateLedger(meta, [near, { ...recovered, score: { value: -300, type: 'cp' } }], undefined, true).label, 'Brilliant');
});

test('actual mating geometry and special moves are distinct from rights and possibilities', () => {
  const fools = River.fromPGN('1. f3 e5 2. g4 Qh4#');
  assert.ok(has(fools.tiles.at(-1), 'checkmate'));
  assert.equal(has(fools.tiles.at(-1), 'back-rank-mate'), undefined);
  const ep = new Chess('k7/8/8/3pP3/8/8/8/4K3 w - d6 0 1').move('exd6');
  assert.ok(has(ep, 'en-passant'));
  const promoted = new Chess('8/P5k1/8/8/8/8/7K/8 w - - 0 1').move('a8=N');
  assert.equal(has(promoted, 'promotion').subtype, 'n');
  assert.ok(has(promoted, 'insufficient-material'));
  const start = catalogue.search('Ruy Lopez').rows[0];
  assert.ok(River.fromPGN(start.pgn).tiles.length > 4);
});

test('positional evidence describes supported pawns and rook placement, with no false passer after blocking pawns', () => {
  const structure = new Chess('3k4/8/5P2/4P3/P7/P7/5R2/4K3 w - - 0 1');
  const features = positionFeatures(structure);
  for (const id of ['protected-passer', 'doubled-pawns', 'pawn-chain', 'rook-behind-passer', 'pawn-islands']) {
    assert.ok(features.some(item => item.id === id && item.color === 'w'), id);
  }
  const blocked = new Chess('4k3/8/6p1/5P2/8/8/8/4K3 w - - 0 1');
  assert.ok(!positionFeatures(blocked).some(item => item.color === 'w' && item.id.endsWith('passer')));
});

test('summaries use corroborated chronological turns without overwriting recorded results', () => {
  const moves = River.fromPGN('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5').tiles;
  const values = [[0, 0], [0, -600], [600, 500], [-500, -480], [520, 480], [-480, -470],
    [480, -620], [620, 610], [-610, -600], [600, -20], [20, 0], [0, 0]];
  const entries = moves.map((move, i) => ({ index: i + 1, phase: 'Middlegame', best: line(move.lan, values[i][0]),
    played: line(move.lan, values[i][1]) }));
  const narrative = reviewNarrative(entries, moves, { Result: '1/2-1/2' });
  assert.ok(narrative.turns.length > 0);
  assert.ok(narrative.turns.every((event, i) => !i || event.ply > narrative.turns[i - 1].ply));
  for (const voice of voices) assert.match(composeGameNarrative(narrative, voice), /recorded result was a draw/);
  const mate = River.fromPGN('1. f3 e5 2. g4 Qh4#');
  const contradiction = reviewNarrative([], mate.tiles, { Result: '1-0', Termination: 'Black resigned' });
  assert.equal(contradiction.result, '1-0');
  assert.equal(contradiction.boardFinish, null);
  assert.match(composeGameNarrative(contradiction, 'analytical'), /disagrees/);
});

test('first-move and literal narration is gated while real purpose and personality still render', () => {
  assert.ok(isRedundantTemplate('We start with {move}, moving the pawn from {from} to {to}.', { id: 'first-move-white' }));
  assert.ok(isRedundantTemplate('{boardAction}.', { id: 'simple-capture' }));
  assert.ok(!isRedundantTemplate('{move} opens the diagonal for {target}.', { id: 'discovered-attack' }));
  const moves = River.fromPGN('1. e4 e5 2. Nf3 Nc6').tiles;
  for (const voice of voices) {
    const plan = planCoachReview([], moves, {}, 'both', voice);
    assert.equal(plan.messages.length, moves.length);
    assert.ok(plan.messages.every(message => !/from e2 to e4|\{\w+\}/.test(message.text)));
  }
});

test('game trajectories distinguish single turning points, failed conversions and steady balance', () => {
  const fixture = River.fromPGN('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O');
  const make = (sequence, Result) => {
    const entries = fixture.tiles.map((move, index) => {
      const [before, after] = sequence(index);
      const sign = move.color === 'w' ? 1 : -1;
      return { index: index + 1, phase: 'Middlegame', best: line(move.lan, before * sign),
        played: line(move.lan, after * sign) };
    });
    return reviewNarrative(entries, fixture.tiles, { Result });
  };
  assert.equal(make(() => [5, 0], '1/2-1/2').character, 'balanced');
  assert.equal(make(i => i < 5 ? [0, 0] : i === 5 ? [0, 700] : [700, 700], '1-0').character, 'decisive-swing');
  assert.equal(make(i => i < 4 ? [-720, -720] : i === 4 ? [-720, 700] : [700, 700], '1-0').character, 'comeback');
  assert.equal(make(i => i < 8 ? [700, 700] : i === 8 ? [700, 0] : [0, 0], '1/2-1/2').character, 'failed-conversion');
  assert.equal(make(i => [i * 70, i * 70 + 12], '1-0').character, 'gradual-advantage');
});

test('the tactical preview never turns the branch ending into a recorded outcome', () => {
  const candidate = line('f2d3 f1d3 c5g1 h2g2', 344);
  const checked = line('f2d3 e1d1 c5g1', 332);
  const [episode] = tacticalEpisodes(knight.before, [candidate], [], [checked]);
  assert.ok(episode.alternatives.some(branch => branch.steps[1].move.san === 'Kd1'));
  assert.equal(episode.source, 'engine');
  assert.equal(episode.status, 'conditional');
});

test('reserved held-out move fixtures recognise their expected geometry and reject near misses', () => {
  for (const { fen, san, present, absent } of JSON.parse(read('fixtures/intelligence/held-out.json'))) {
    const move = new Chess(fen).move(san);
    const found = inspectMove(move);
    assert.ok(present.every(id => found.some(item => item.id === id)), san + ' missed a motif');
    assert.ok(absent.every(id => !found.some(item => item.id === id)), san + ' included a spurious motif');
  }
});

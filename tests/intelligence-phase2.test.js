import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { inspectLine, inspectMove } from '../pavilion/chess-evidence.js';
import { positionFeatures } from '../pavilion/position-evidence.js';
import { composeGameNarrative } from '../pavilion/review-narrative.js';

const mates = [
  ['ladder-mate', '7k/R7/8/8/8/8/8/1R4K1 w - - 0 1', 'b1b8', 'b1b5'],
  ['arabian-mate', '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1', 'a7h7', 'a7g7'],
  ['anastasia-mate', '8/8/4N1pk/8/8/8/8/1K3R2 w - - 0 1', 'f1h1', 'f1f2'],
  ['epaulette-mate', '3rkr2/8/3Q4/8/8/8/8/6K1 w - - 0 1', 'd6e6', 'd6c6'],
  ['dovetail-mate', '8/8/5K2/6Q1/2pk4/3p4/8/8 w - - 0 1', 'g5e5', 'g5g6'],
  ['boden-mate', '2kr4/3p4/3B4/1B6/8/8/8/7K w - - 0 1', 'b5a6', 'b5a4'],
];
for (const [pattern, fen, positive, negative] of mates) {
  test(pattern + ' requires the finished mating geometry', () => {
    const first = new Chess(fen).move(positive);
    const second = new Chess(fen).move(negative);
    assert.ok(first.san.endsWith('#'), first.san);
    const result = inspectMove(first).find(item => item.id === pattern);
    assert.equal(result?.status, 'verified', JSON.stringify(inspectMove(first)));
    assert.ok(!inspectMove(second).some(item => item.id === pattern));
  });
}

test('overload requires the defender to move before the second target is captured', () => {
  const fen = 'k7/8/4r3/3nr3/2B5/8/8/4R1K1 w - - 0 1';
  const episode = inspectLine(fen, { pv: ['c4d5', 'e5d5', 'e1e6'] });
  const tactic = episode.rootMotifs.find(item => item.id === 'overloading');
  assert.equal(tactic?.status, 'conditional');
  assert.match(tactic.explanation, /Rxd5.*Rxe6/);
  assert.ok(!inspectLine(fen, { pv: ['c4d5', 'e5d5'] }).rootMotifs.some(item => item.id === 'overloading'));
});

test('defensive interference requires the piece to remain on the interrupted line', () => {
  const fen = 'k7/8/8/3q3r/6B1/8/8/K2R4 w - - 0 1';
  const episode = inspectLine(fen, { pv: ['g4f5', 'a8a7', 'd1d5'] });
  assert.match(episode.rootMotifs.find(item => item.id === 'interference')?.explanation ?? '', /h5.*d5/);
  const nearby = inspectLine(fen, { pv: ['g4h3', 'a8a7', 'd1d5'] });
  assert.ok(!nearby.rootMotifs.some(item => item.id === 'interference'));
});

test('cross-pins and batteries identify the relevant pieces without claiming material', () => {
  const cross = new Chess('4k3/8/8/8/2q1n2R/8/8/4R1K1 w - - 0 1');
  const pin = inspectMove(cross.move('e1e2')).find(item => item.id === 'cross-pin');
  assert.equal(pin?.status, 'geometric');
  assert.deepEqual(pin.attackers.map(piece => piece.square), ['e2','h4']);
  const good = new Chess('k7/8/5n2/8/8/4R3/8/5R1K w - - 0 1');
  assert.ok(inspectMove(good.move('e3f3')).some(item => item.id === 'battery' && item.status === 'geometric'));
  const board = new Chess('k7/8/6q1/8/8/4R3/8/5R1K w - - 0 1');
  const move = board.move('e3f3');
  assert.ok(!inspectMove(move).some(item => item.id === 'battery'), 'No target lies on the f-file.');
});

test('a protected king-side knight outpost and a blockaded passer are observations', () => {
  const board = new Chess('7k/8/1n6/1P2N3/5P2/8/8/K7 w - - 0 1');
  const features = positionFeatures(board);
  assert.ok(features.some(item => item.id === 'outpost' && item.squares[0] === 'e5'));
  assert.ok(features.some(item => item.id === 'blockade-passer' && item.squares[0] === 'b5'));
  const chase = new Chess('7k/3p4/1n6/1P2N3/5P2/8/8/K7 w - - 0 1');
  assert.ok(!positionFeatures(chase).some(item => item.id === 'outpost' && item.squares[0] === 'e5'));
});

test('a material tactic allowed after a mistake never becomes a mating attack in the summary', () => {
  const common = { move: '17. Bb5', type: 'advantage', beneficiary: 'b', to: 'b' };
  const plain = { turns: [{ ...common, consequence: { lifecycle: 'allowed', move: 'Nxe4', mating: false } }] };
  const mate = { turns: [{ ...common, consequence: { lifecycle: 'allowed', move: 'Qh2+', mating: true } }] };
  assert.match(composeGameNarrative(plain, 'analytical'), /opponent can use Nxe4/);
  assert.doesNotMatch(composeGameNarrative(plain, 'analytical'), /mating attack/);
  assert.match(composeGameNarrative(mate, 'analytical'), /mating attack/);
});

test('opening-specific mates require the legal move sequence', async () => {
  const { River } = await import('../pavilion/hand.js');
  const { mateCases } = await import('../pavilion/coach-board.js');
  const { readFileSync } = await import('node:fs');
  const cases = [
    ['scholar-mate', '1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7#'],
    ['legal-mate', '1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. Nc3 Bg4 5. Nxe5 Bxd1 6. Bxf7+ Ke7 7. Nd5#'],
    ['opera-mate', readFileSync(new URL('./fixtures/analysis-cases/opera.pgn', import.meta.url), 'utf8')],
  ];
  for (const [pattern, pgn] of cases) {
    const river = River.fromPGN(pgn);
    const move = river.tiles.at(-1);
    const before = new Chess(move.before);
    assert.ok(mateCases(move, river.hand, before, river.tiles.slice(0, -1)).some(item => item.id === pattern), pattern);
    assert.ok(!mateCases(move, river.hand, before).some(item => item.id === pattern), pattern);
  }
});

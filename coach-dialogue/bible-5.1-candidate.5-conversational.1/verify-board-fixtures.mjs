import fs from 'node:fs';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

const [repo, destination] = process.argv.slice(2);
const importFrom = relative => import(pathToFileURL(repo + '/' + relative).href);
const { Chess } = await importFrom('node_modules/chess.js/dist/cjs/chess.js');
const { River } = await importFrom('pavilion/hand.js');
const { loadOpenings } = await importFrom('pavilion/openings.js');
const { releaseExample } = await importFrom('tests/fixtures/release-cases.js');
const { fixtures } = await importFrom('scripts/phase62-release.mjs');

await loadOpenings(JSON.parse(fs.readFileSync(repo + '/public/openings.json')));
const examples = {};
for (const name of Object.keys(fixtures)) {
  examples[name] = Object.fromEntries([true, false].map(ok => {
    const { g, index, entries } = releaseExample(name, ok);
    const move = g.tiles[index];
    const specimen = { placement: index + 1, prefix_start_fen: g.tiles[0]?.before,
      prefix_uci: g.tiles.slice(0, index + 1).map(tile => tile.lan), before_fen: move?.before,
      played_uci: move?.lan, after_fen: move?.after, label: entries?.[index]?.label, provisional: entries?.[index]?.provisional };
    if (!move) specimen.note = 'Legacy consumer owns selection. The fixture function is authoritative for its context.';
    return [ok ? 'positive' : 'negative', specimen];
  }));
}

const { tiles } = River.fromPGN(fs.readFileSync(repo + '/tests/fixtures/connected-coach/comparative.pgn', 'utf8'));
const moveAt = ply => tiles[ply - 1];
const board = (ply, timing = 'after') => new Chess(moveAt(ply)[timing]);
const controls = (hand, square, colour) => hand.attackers(square, colour);
const played = (ply, type, captured) => {
  const move = board(ply, 'before').move(moveAt(ply).lan);
  assert.equal(move.piece, type);
  if (captured) assert.equal(move.captured, captured);
  return move;
};
const checks = [];
const verify = (name, fn) => { fn(); checks.push(name); };
const checkAttack = (ply, target, colour, from, beforeFrom = from) => {
  assert.ok(controls(board(ply), target, colour).includes(from));
  assert.ok(!controls(board(ply, 'before'), target, colour).includes(beforeFrom));
};
verify('5: knight adds a guard to the friendly central pawn', () => {
  played(5, 'n'); assert.equal(board(5).get('e4').color, 'w'); checkAttack(5, 'e4', 'w', 'c3', 'b1');
});
verify('6: legal white pawn advance attacks the knight', () => {
  const hand = board(6); assert.equal(hand.move('e4e5').piece, 'p');
  assert.ok(controls(hand, 'f6', 'w').includes('e5'));
});
verify('8: pawn capture adds an attack on the opposing bishop', () => {
  played(8, 'p', 'p'); checkAttack(8, 'd3', 'b', 'e4', 'd5');
  assert.equal(board(8).get('d3').type, 'b');
});
verify('12: pawn move clears a bishop diagonal', () => {
  played(12, 'p'); checkAttack(12, 'd6', 'b', 'f8');
});
verify('14: pawn advance attacks the opposing central pawn', () => {
  played(14, 'p'); checkAttack(14, 'd4', 'b', 'c5', 'c6');
});
verify('17: support is added to an already guarded pawn', () => {
  played(17, 'p'); assert.equal(board(17).get('c5').color, 'w');
  checkAttack(17, 'c5', 'w', 'b4', 'b2'); assert.ok(controls(board(17, 'before'), 'c5', 'w').length >= 1);
  assert.equal(moveAt(18).san, 'b6');
});
verify('22: knight takes back a pawn', () => { played(22, 'n', 'p'); assert.equal(moveAt(21).to, moveAt(22).to); });
verify('23: legal queen exchange before knight capture', () => {
  const hand = board(23, 'before');
  for (const [move, captured] of [['d1d8', 'q'], ['e8d8', 'q'], ['e4c5', 'n']])
    assert.equal(hand.move(move).captured, captured);
});
verify('24: bishop recaptures knight', () => { played(24, 'b', 'n'); assert.equal(moveAt(23).to, moveAt(24).to); });
verify('25–26: castling and rook displacement for both sides', () => {
  for (const [ply, king, rook, colour] of [[25, 'g1', 'f1', 'w'], [26, 'g8', 'f8', 'b']]) {
    assert.ok(played(ply, 'k').isKingsideCastle());
    assert.deepEqual(board(ply).get(king), { type: 'k', color: colour });
    assert.deepEqual(board(ply).get(rook), { type: 'r', color: colour });
  }
});
verify('27–28: the quiet queen fork is legal, branch-only, and has two targets', () => {
  const hand = board(27); assert.equal(hand.fen(), board(28, 'before').fen());
  assert.equal(hand.move('d8d4').captured, undefined);
  assert.ok(!controls(board(28), 'a1', 'b').includes('d6'));
  for (const target of ['e5', 'a1']) {
    assert.ok(controls(hand, target, 'b').includes('d4'));
  }
});
verify('29: knight attacks the bishop', () => { played(29, 'n'); checkAttack(29, 'c5', 'w', 'd3', 'e5'); });
verify('34: bishop loses its last geometric guard and can be legally captured', () => {
  played(34, 'q');
  assert.deepEqual(controls(board(34, 'before'), 'c5', 'b'), ['d6']);
  assert.deepEqual(controls(board(34), 'c5', 'b'), []);
  assert.equal(board(34).move('d3c5').captured, 'b');
});
verify('35: bishop taken and direct plus uncovered queen attacks', () => {
  played(35, 'n', 'b');
  checkAttack(35, 'd7', 'w', 'c5', 'd3'); checkAttack(35, 'd7', 'w', 'd1');
});
verify('36: queen attacks persist and the bishop adds a rook attack', () => {
  played(36, 'b'); checkAttack(36, 'f1', 'b', 'a6', 'c8');
  assert.ok(['c5','d1'].every(square => controls(board(36), 'd7', 'w').includes(square)));
});
verify('37: knight captures queen', () => { played(37, 'n', 'q'); });
verify('37–40: recorded four-capture exchange gains four material points, before any future action', () => {
  const values = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  const balance = hand => hand.board().flat().filter(Boolean).reduce((a,p) => a + (p.color === 'w' ? 1 : -1) * values[p.type], 0);
  const observed = [board(36), board(37), board(38), board(39), board(40)].map(balance);
  assert.deepEqual(observed, [4, 13, 8, 11, 8]);
  assert.equal(tiles.length, 40);
});
fs.writeFileSync(destination, JSON.stringify({ examples, checks, comparative: tiles.map(({san, lan, before, after}) =>
  ({san, lan, before, after})) }, null, 2) + '\n');
console.log(Object.keys(examples).length + ' historical fixture pairs extracted and ' + checks.length + ' comparative board checks passed');

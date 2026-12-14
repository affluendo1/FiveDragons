import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const development = resolve(process.argv[2] ?? '.');
const local = (path) => readFileSync(new URL(path, import.meta.url));
const fromDevelopment = (path) => import(pathToFileURL(resolve(development, path)));
const { Chess } = await fromDevelopment('node_modules/chess.js/dist/esm/chess.js');
const { River } = await fromDevelopment('pavilion/hand.js');
const { coachProposition, naturalCoachArguments } = await fromDevelopment('pavilion/coach-semantics.js');
const { containsChessNotation, conversationalCoach } = await fromDevelopment('pavilion/coach-language.js');
const { inspectBible51Exchange, renderBible51Fixture } = await fromDevelopment('scripts/bible51-candidate.mjs');
const bytes = local('dialogue-library-v5.1-candidate.json');
const { candidates } = JSON.parse(bytes);
const report = inspectBible51Exchange(bytes);
assert.deepEqual(report.errors, []);
assert.equal(report.activation, 'disabled');
assert.equal(report.rows.filter(row => row.status === 'rejected').length, 0);

const comparative = River.fromPGN(readFileSync(resolve(development, 'tests/fixtures/connected-coach/comparative.pgn'), 'utf8'));
const mate = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
const whiteMate = River.fromPGN('1. e4 f6 2. d4 g5 3. Qh5# 1-0');
const forkRoot = comparative.tiles[27].before;
const fork = new Chess(forkRoot).move('d8d4');
const repeated = new Chess('7k/4b1b1/3r4/8/3N4/8/8/1K6 w - - 0 1').move('d4f5');
const whiteFork = new Chess('4k3/4r3/3q4/8/3N4/8/8/K7 w - - 0 1').move('d4f5');
const matrix = {
  'tactical.fork': {
    positive: [['comparative-quiet-fork', fork], ['white-minor-piece-fork', whiteFork], ['three-targets-two-bishops', repeated]],
    negative: [['comparative-recorded-queen-move', comparative.tiles[27]]],
  },
  'position.central-control': {
    positive: [['centre-ordinary', new Chess().move('g1f3')]],
    negative: [['flank-pawn', new Chess().move('h2h3')]],
  },
  'promotion.passed-pawn': {
    positive: [['passer-ordinary', new Chess('7k/8/4P3/8/8/8/8/K7 w - - 0 1').move('e6e7')]],
    negative: [['opposed-pawn', new Chess('7k/5p2/8/4P3/8/8/8/K7 w - - 0 1').move('e5e6')]],
  },
  'mate.checkmate': {
    positive: [['black-mate', mate.tiles.at(-1)], ['white-mate', whiteMate.tiles.at(-1)]],
    negative: [['black-near-mate', mate.tiles.at(-2)], ['white-near-mate', whiteMate.tiles.at(-2)]],
  },
};
const viewers = ['w', 'b', 'both'];
const examples = [];
let negativeAssertions = 0;
for (const row of candidates) {
  if (row.status !== 'compatible') continue;
  const branch = row.surface === 'experimental' ? 'experimental' : 'recorded';
  const otherBranch = branch === 'recorded' ? 'experimental' : 'recorded';
  const { positive, negative } = matrix[row.scenario];
  for (const [name, move] of positive) {
    const fact = coachProposition(move, { branch });
    for (const viewer of viewers) {
      const output = renderBible51Fixture(row, fact, viewer);
      const inputs = naturalCoachArguments(fact, viewer);
      assert.ok(output, row.candidate_id + ' ' + name);
      assert.ok(!containsChessNotation(output), output);
      assert.doesNotMatch(output, /[{}<>]|undefined|\bthe the\b/iu);
      assert.equal(output[0], output[0].toUpperCase());
      if (name === 'three-targets-two-bishops') {
        assert.match(output, /rook/);
        assert.match(output, /2 bishops/);
      }
      for (const changed of [
        { ...fact, branch: otherBranch },
        { ...fact, scope: 'unresolved' },
        { ...fact, basis: null },
        { ...fact, actor: fact.actor === 'w' ? 'b' : 'w' },
        { ...fact, basis: { before: fact.basis.before, move: 'Q&#100;4' } },
      ]) {
        assert.equal(renderBible51Fixture(row, changed, viewer), null);
        negativeAssertions++;
      }
      assert.equal(renderBible51Fixture({ ...row, approved: true }, fact, viewer), null);
      assert.equal(renderBible51Fixture({ ...row, required_slots: [] }, fact, viewer), null);
      negativeAssertions += 2;
      examples.push({ candidate_id: row.candidate_id, fixture: name, viewer, branch, inputs, output,
        technical: { before_fen: move.before, uci: move.lan },
        test_status: 'passed isolated development adapter replay and render' });
    }
  }
  for (const [, move] of negative) {
    for (const viewer of viewers) {
      assert.equal(renderBible51Fixture(row, coachProposition(move, { branch }), viewer), null);
      negativeAssertions++;
    }
  }
}

const distinct = new Map();
for (const example of examples) {
  const key = [example.branch, example.fixture, example.viewer].join('/');
  const pool = distinct.get(key) ?? new Set();
  pool.add(example.output);
  distinct.set(key, pool);
}
const distinctCounts = Object.fromEntries([...distinct.entries()].map(([key, pool]) => [key, pool.size]));

const fallback = [];
for (const [label, text] of [
  ['plain legacy', 'The rook guards the pawn.'],
  ['SAN', 'Try Qd4.'],
  ['hidden SAN', '<em>Qd4</em>'],
  ['entity SAN', 'Q&#100;4'],
  ['numbered move', 'Move 14 was decisive.'],
  ['isolated figurine', 'The ♛ has moved.'],
  ['bidi SAN', 'Q\u202ed4'],
]) {
  const rendered = conversationalCoach({ personality: 'analytical', text, events: [{ text }] });
  assert.ok(!containsChessNotation(rendered.text));
  if (label !== 'plain legacy') assert.deepEqual(rendered.events, []);
  fallback.push({ label, input: text, output: rendered.text, event_count: rendered.events.length });
}
const silence = conversationalCoach({ personality: 'uninterested', silent: true, text: 'Try Qd4.' }, { move: mate.tiles.at(-1) });
assert.equal(silence.text, '');
const notice = 'I’m back. Let’s see the board.';
const returned = conversationalCoach({ personality: 'uninterested', absence: 'return', text: notice },
  { move: comparative.tiles[34] });
assert.equal(returned.text, notice);

console.log(JSON.stringify({
  hash: report.hash, activation: report.activation,
  audit: Object.fromEntries([...new Set(report.rows.map(row => row.status))]
    .map(status => [status, report.rows.filter(row => row.status === status).length])),
  negativeAssertions, distinctFixtureGroups: distinct.size, distinctCounts, fallback, silenceAndReturnAssertions: 2, examples,
}, null, 2));

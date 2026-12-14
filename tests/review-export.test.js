import assert from 'node:assert/strict';
import test from 'node:test';
import { River } from '../pavilion/hand.js';
import { exportReviewPGN } from '../pavilion/review-export.js';

const pgn = `[White "White Player"]
[Black "Black Player"]
[Result "0-1"]
[SetUp "1"]
[FEN "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR b KQkq - 0 7"]

7... e5 {[%clk 0:04:29.5]} 8. Nf3 {[%emt 0:00:03.25]} Nc6 0-1`;
const side = { accuracy: 91, competitive: 87, performance: { estimate: 1500 }, phases: { Opening: 91 } };
const options = {
  version: '2.1.1', viewer: 'b', voice: 'Analytical',
  summary: 'A {close} game decided by a late mistake.',
  openingEvents: [{ text: 'Let’s get started.' }],
  highlights: [{ label: 'Costly error', index: 2, coach: 'That was the turning point.' }],
  commentary(index) {
    return {
      ordinary: index === 1 ? null : { text: 'Coach comment ' + index + '.' },
      explanations: [{ text: 'Verified explanation ' + index + '.' }],
    };
  },
};

test('full review PGN round-trips all mainline moves, result, custom start and clocks', async () => {
  const game = River.fromPGN(pgn);
  game.seek(1);
  const entries = [
    { index: 1, color: 'b', label: 'Best', book: true, played: { score: { type: 'cp', value: 52 } } },
    { index: 2, color: 'w', label: 'Mistake', played: { score: { type: 'mate', value: -3 } } },
    { index: 3, color: 'b', label: 'Forced' },
  ];
  const report = { entries, state: 'complete', engine: 'Stockfish', sides: [
    { ...side, counts: { Mistake: 1 } }, { ...side, counts: { Book: 1, Forced: 1 } },
  ] };
  const exported = await exportReviewPGN(game, report, options);
  const loaded = River.fromPGN(exported);
  assert.equal(game.index, 1);
  assert.equal(loaded.root, game.root);
  assert.equal(loaded.headers.Result, '0-1');
  assert.deepEqual(loaded.tiles.map(move => move.san), ['e5', 'Nf3', 'Nc6']);
  assert.deepEqual(loaded.clocks, game.clocks);
  assert.deepEqual(loaded.elapsed, game.elapsed);
  assert.match(exported, /Coach summary: A \(close\) game/);
  assert.match(exported, /White — Accuracy: 91% \| Competitive accuracy: 87%/);
  assert.match(exported, /7\.\.\. e5 \{\n\[%eval -0\.52\] \[%clk 0:04:29\.5\]\nClassification: Book/);
  assert.match(exported, /8\. Nf3 \{\n\[%eval #-3\] \[%emt 0:00:03\.25\]\nClassification: Mistake/);
  assert.match(exported, /8\.\.\. Nc6 \{\nClassification: Forced\nEvaluation: unavailable/);
  assert.equal([...exported.matchAll(/^Explain: /gm)].length, 3);
  assert.match(exported, /Coach: Coach comment 0\./);
  assert.match(exported, /Coach: Let’s get started\./);
  assert.match(exported, /Highlight — 8\. Nf3: Costly error\./);
  assert.match(exported, /Explain: Verified explanation 1\./);
  assert.doesNotMatch(exported, /Coach comment 1/);
});

test('unfinished reviews cannot be exported as a complete review', async () => {
  await assert.rejects(exportReviewPGN(River.fromPGN(pgn), { state: 'failed', entries: [] }, options),
    /completed review is required/);
});

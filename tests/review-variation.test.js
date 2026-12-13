import test from 'node:test';
import assert from 'node:assert/strict';
import { River, handStatus } from '../pavilion/hand.js';
import { ReviewVariations } from '../pavilion/review-variation.js';
import { coachVariation } from '../pavilion/coach-dialogue.js';

const play = (session, san) => {
  const legal = session.active.game.hand.moves({ verbose: true }).find(move => move.san === san);
  assert.ok(legal, san);
  return session.play(legal);
};

test('retry, continuation, and engine prefixes preserve the original and the exact anchor', () => {
  const main = River.fromPGN('1. e4 e5 2. Nf3 Nc6');
  main.seek(3);
  const original = main.pgn();
  const variations = new ReviewVariations();
  const anchor = { index: 3, kind: 'best', step: 1, pane: 0 };
  const trial = variations.draft(main, anchor, { rootIndex: 2, demo: ['f1c4'], origin: 'engine' });
  assert.equal(trial.game.tiles.at(-1).san, 'Bc4');
  play(variations, 'Nc6');
  play(variations, 'Nf3');
  assert.equal(trial.game.index, 5);
  assert.ok(variations.seek(trial.id, 4));
  play(variations, 'd3');
  assert.equal(trial.game.tiles.at(-1).san, 'Nf3');
  assert.equal(variations.active.game.tiles.at(-1).san, 'd3');
  assert.notEqual(variations.active.id, trial.id);
  assert.deepEqual(variations.leave(), anchor);
  assert.equal(main.pgn(), original);
  assert.equal(main.index, 3);
  assert.ok(variations.seek(trial.id, 5));
});

test('both colours can play special moves and terminals block continuation', () => {
  for (const [fen, san, color, ended] of [
    ['k7/6P1/8/8/8/8/8/7K w - - 0 1', 'g8=Q+', 'w', false],
    ['r3k2r/8/8/8/8/8/8/R3K2R b KQkq - 0 20', 'O-O-O', 'b', false],
    ['k7/8/8/8/3Pp3/8/8/7K b - d3 0 2', 'exd3', 'b', false],
    ['6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', 'Rd8#', 'w', true],
    ['k7/2Q5/2K5/8/8/8/8/8 w - - 0 1', 'Qb6', 'w', true],
  ]) {
    const original = River.fromFEN(fen);
    const session = new ReviewVariations();
    session.draft(original, { index: 0 }, { rootIndex: 0, origin: 'retry' });
    assert.equal(play(session, san).color, color);
    assert.equal(Boolean(handStatus(session.active.game.hand).ended), ended);
    assert.equal(original.tiles.length, 0);
  }
});

test('out-of-order results cannot publish after Resume, and failures remain retryable', async () => {
  const main = River.fromPGN('1. e4');
  const session = new ReviewVariations();
  session.draft(main, { index: 1 }, { rootIndex: 0, origin: 'retry' });
  play(session, 'd4');
  let complete, signal, writes = 0;
  const first = session.analyse((_game, active) => {
    signal = active;
    return new Promise(resolve => { complete = resolve; });
  }, () => writes++);
  assert.equal(session.entry.state, 'loading');
  const item = session.active;
  assert.deepEqual(session.leave(), { index: 1 });
  assert.ok(signal.aborted);
  complete({label: 'Best'});
  await first;
  assert.equal(writes, 1);
  assert.equal(item.entries[0].state, 'loading');
  session.seek(item.id, 1);
  await session.analyse(async () => { throw new Error('Engine unavailable'); }, () => writes++);
  assert.equal(session.entry.state, 'failed');
  await session.analyse(async () => ({label: 'Best'}), () => writes++);
  assert.equal(session.entry.state, 'ready');
  assert.equal(session.entry.entry.label, 'Best');
});

test('branch coaching uses every existing voice without importing an original termination', () => {
  const game = River.fromPGN('1. Nf3 d5');
  const move = game.tiles[0];
  const entry = { label: 'Good', played: { pv: [move.lan], depth: 16, score: {type:'cp',value:1} }};
  for (const voice of ['enthusiastic', 'analytical', 'uninterested', 'uninterested-but-interested']) {
    const result = coachVariation(entry, move, voice);
    assert.equal(result.personality, voice);
    assert.doesNotMatch(result.text, /time forfeit|resigned|from g1 to f3/);
  }
});

test('interactive comparisons require matched, exact scores at the same search depth', async () => {
  const { variationComparison } = await import('../pavilion/review-variation.js');
  const option = (move, value, depth) => ({ move, matched: true, played: { depth, score: { type: 'cp', value } } });
  assert.equal(variationComparison(option('d4', 80, 15), option('e4', 20, 15)).relation, 'stronger');
  assert.equal(variationComparison(option('d4', 25, 15), option('e4', 20, 15)).relation, 'near-equivalent');
  assert.equal(variationComparison(option('d4', 80, 15), option('e4', 20, 14)), null);
});

test('backwards navigation discards only the active temporary continuation at the anchor', async () => {
  const main = River.fromPGN('1. e4 e5 2. Nf3 Nc6');
  main.seek(3);
  const pgn = main.pgn(), fen = main.hand.fen();
  const anchor = { index: 3, kind: 'explain', step: 1, pane: 0 };
  const session = new ReviewVariations();
  const branch = session.draft(main, anchor, { rootIndex: 2, demo: ['f1c4'], origin: 'engine' });
  play(session, 'Nc6');
  play(session, 'Nf3');
  assert.equal(session.navigate('previous').item, branch);
  play(session, 'd3');
  const alternative = session.active;
  let finish, signal, updates = 0;
  const pending = session.analyse((_game, active) => {
    signal = active;
    return new Promise(resolve => { finish = resolve; });
  }, () => updates++);
  assert.equal(session.navigate('previous').item, alternative);
  assert.deepEqual(session.navigate('previous'), { anchor });
  assert.equal(session.active, null);
  assert.ok(signal.aborted);
  assert.equal(session.seek(alternative.id, 5), false);
  assert.equal(session.navigate('previous'), null);

  finish({ label: 'Best' });
  await pending;
  assert.equal(updates, 1);
  assert.equal(main.index, 3);
  assert.equal(main.hand.fen(), fen);
  assert.equal(main.pgn(), pgn);
  assert.equal(session.seek(branch.id, 5), true);
});

test('First and explicit seek at the branch root return the recorded anchor', () => {
  for (const action of ['first', 'seek']) {
    const main = River.fromPGN('1. e4 e5');
    main.seek(1);
    const session = new ReviewVariations();
    session.draft(main, { index: 1, pane: 0 }, { rootIndex: 1, origin: 'continuation' });
    play(session, 'c5');
    assert.deepEqual(session.navigate(action, 1), { anchor: { index: 1, pane: 0 } });
    assert.deepEqual(session.items, []);
  }
});

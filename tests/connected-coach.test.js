import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { River } from '../pavilion/hand.js';
import { conversationalCoach, conversationalExplanation, containsChessNotation } from '../pavilion/coach-language.js';

test('rendered notation detector catches notation, spacing and invisible joins without matching ordinary words', () => {
  for (const text of ['Nxd3+', 'Qh5#', 'e2e4', 'Ng1-f3', '0–0–0', 'exd8=Q+', 'e7e8q',
    '1.… Nf6 2. e5', '♘f3', 'N\u200bxd3', '♟e7–e8=Q#', 'queen on D4', 'Move 14', '♘', '13…'])
    assert.equal(containsChessNotation(text), true, text);
  for (const text of ['A pawn blocks the file.', 'Checkmate!', 'One move.', 'Nice work!',
    'You’re giving your advanced pawn more protection.', 'Go back and try that again.'])
    assert.equal(containsChessNotation(text), false, text);
});

test('candidate rewrites composed fallback prose, preserves absence and selects the correct viewer', () => {
  const river = River.fromPGN('1. e4 d5 2. exd5 Qxd5');
  const move = river.tiles.at(-1), previous = river.tiles.at(-2);
  for (const voice of ['enthusiastic', 'analytical', 'uninterested', 'uninterested-but-interested']) {
    const source = { personality: voice, text: 'Qxd5. Black recaptures', events: [
      { text: 'The game continues.' }, { text: 'Try d4.' },
    ] };
    for (const [viewer, expected] of [
      ['b', 'You recaptured the pawn.'], ['w', 'Your opponent recaptures the pawn.'], ['both', 'Black recaptures the pawn.'],
    ]) {
      const output = conversationalCoach(source, { move, previous, viewer });
      assert.equal(output.text, expected);
      assert.equal(output.personality, voice);
      assert.equal(output.events.length, 1);
      assert.equal(containsChessNotation(output.text), false);
    }
    assert.equal(conversationalCoach({ ...source, silent: true }).text, '');
    const natural = { personality: voice, text: 'Nice work finding a defence.' };
    assert.equal(conversationalCoach(natural).text, natural.text);
  }
});

test('ordinary uncertainty and terminal fallbacks never make an unverified mating claim', () => {
  const game = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
  const move = game.tiles[2];
  const original = { text: 'After g4 look at Qh4#.', personality: 'analytical' };
  const entry = { immediateMate: 'd8h4', played: { pv: ['g2g4'] } };
  assert.match(conversationalCoach(original, { move, entry, viewer: 'w' }).text, /left your king open to immediate checkmate/);
  for (const wrong of ['d8e7', 'd8d1'])
    assert.doesNotMatch(conversationalCoach(original, { move, entry: { ...entry, immediateMate: wrong } }).text, /mate/);
  assert.equal(conversationalCoach(original, { move: game.tiles[3] }).text, 'Black delivers checkmate.');
});


test('candidate prioritises a quiet fork over a queen trade and agrees with the subject', () => {
  const game = River.fromPGN(readFileSync('tests/fixtures/connected-coach/comparative.pgn', 'utf8'));
  const source = { text: 'Qd4 attacks a1.', personality: 'analytical' };
  const move = game.tiles[27];
  const entry = { label: 'Mistake', matched: true, best: { pv: ['d8d4'] }, played: { pv: [move.lan, 'd1d6'] } };
  assert.match(conversationalCoach(source, { move, entry }).text, /Black could have used the queen.*knight and rook/);
  const capture = game.tiles[34];
  assert.equal(conversationalCoach(source, { move: capture }).text,
    'White captures the bishop and creates two new attacks on Black’s queen.');
});

test('Explain grounds conversational detail in the displayed move and keeps line notation separate', () => {
  const game = River.fromPGN(readFileSync('tests/fixtures/connected-coach/comparative.pgn', 'utf8'));
  const moves = game.tiles.slice(34, 37);
  const dialogue = { personality: 'analytical', text: 'Nxc5 opens the line to d7.', events: [
    { text: 'A recorded event.' }, { text: 'Nxd7 was next.' },
  ] };
  const context = { viewer: 'w', previous: game.tiles[33] };
  const current = conversationalExplanation(dialogue, { source: 'recorded', moves, step: 1 }, context);
  assert.equal(current.text, 'Moving your knight opens a line from your queen to your opponent’s queen. Your knight also attacks that queen.');
  assert.deepEqual(current.events, [{ text: 'A recorded event.' }]);
  const root = conversationalExplanation(dialogue, { source: 'alternative', moves, step: 0 }, context);
  assert.equal(root.text, '');
  assert.equal(root.events, undefined);
  const later = conversationalExplanation(dialogue, { source: 'illustration', moves, step: 3 }, context);
  assert.equal(later.text, 'In this line, you captured the queen.');
  assert.equal(later.events, undefined);
  assert.equal(containsChessNotation(later.text), false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { River } from '../pavilion/hand.js';
import { conversationalCoach, conversationalExplanation, containsChessNotation } from '../pavilion/coach-language.js';
import { coachProposition } from '../pavilion/coach-semantics.js';
import { createPieceHistory } from '../pavilion/piece-history.js';

test('an adverse move can name an exposed piece when legal replay establishes a new capture', () => {
  const source = { personality: 'analytical', text: 'Bd4?' };
  const render = fen => conversationalCoach(source, { move: new Chess(fen).move('c3d4'), viewer: 'w', entry: { label: 'Mistake' } });
  const exposed = render('7k/8/8/4p3/8/2B5/8/7K w - - 0 1');
  assert.equal(exposed.semantic?.kind, 'exposed-capture');
  assert.match(exposed.text, /Your opponent could take your bishop.*without an immediate recapture/);
  assert.equal(render('7k/8/8/4p3/8/2B2N2/8/7K w - - 0 1').semantic, undefined);
  assert.equal(render('4k3/8/8/4p3/8/2B5/8/4R2K w - - 0 1').semantic, undefined);
});

test('rendered notation detector catches notation, spacing and invisible joins without matching ordinary words', () => {
  for (const text of ['Nxd3+', 'Qh5#', 'e2e4', 'Ng1-f3', '0–0–0', 'exd8=Q+', 'e7e8q',
    '1.… Nf6 2. e5', '♘f3', 'N\u200bxd3', '♟e7–e8=Q#', 'queen on D4', 'Move 14', '♘', '13…'])
    assert.equal(containsChessNotation(text), true, text);
  for (const text of ['A pawn blocks the file.', 'Checkmate!', 'One move.', 'Nice work!',
    'You’re giving your advanced pawn more protection.', 'Go back and try that again.'])
    assert.equal(containsChessNotation(text), false, text);
});

test('quiet development explains its actual central effect with distinct voice and ownership', () => {
  const move = new Chess().move('g1f3');
  const context = { move, viewer: 'w' };
  const original = { scenario: 'grade-only-best', text: 'Nf3 is good.' };
  const lines = ['analytical', 'enthusiastic', 'uninterested', 'uninterested-but-interested']
    .map(personality => conversationalCoach({ ...original, personality }, context).text);
  assert.equal(new Set(lines).size, 4);
  assert.ok(lines.every(line => /centr/.test(line) && !containsChessNotation(line)));
  assert.match(conversationalCoach({ ...original, personality: 'analytical' }, { ...context, viewer: 'b' }).text,
    /^Your opponent brings their knight/);
  const uncertain = conversationalCoach({ ...original, personality: 'analytical' }, {
    ...context, entry: { label: 'Blunder' },
  });
  assert.match(uncertain.text, /clear explanation/);
});

test('a legal recapture gives a quiet move a defensive purpose while a pinned piece cannot supply it', () => {
  const free = new Chess('k4r2/8/8/2p5/3P4/8/8/K5N1 w - - 0 1').move('g1f3');
  const pinned = new Chess('k4r2/8/8/2p5/3P4/8/8/5KN1 w - - 0 1').move('g1f3');
  const dialogue = { text: 'Nf3.', personality: 'analytical' };
  const reply = conversationalCoach(dialogue, { move: free, viewer: 'w' });
  assert.equal(reply.semantic.kind, 'new-defender');
  assert.equal(reply.semantic.scope, 'conditional');
  assert.match(reply.text, /knight can take back/);
  const block = conversationalCoach(dialogue, { move: pinned, viewer: 'w' });
  assert.equal(block.semantic.kind, 'block-check');
  assert.match(block.text, /blocks|blocked/);
  assert.doesNotMatch(block.text, /take back|recaptur/);
  const bishop = River.fromPGN('1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 c5 6. Be3').tiles.at(-1);
  assert.match(conversationalCoach({ ...dialogue, text: 'Be3.' }, { move: bishop, viewer: 'both' }).text,
    /develops the bishop.*the bishop can take back/);
});

test('a capture keeps the new attack and a terminal replacement keeps the return announcement', () => {
  const game = River.fromPGN('1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 c5 6. Be3 cxd4');
  const capture = conversationalCoach({ personality: 'analytical', text: 'cxd4 attacks the bishop.' },
    { move: game.tiles.at(-1), viewer: 'both' });
  assert.match(capture.text, /captures the pawn.*attacks White’s bishop/);
  const mate = River.fromPGN('1. f3 e5 2. g4 Qh4#').tiles.at(-1);
  const finish = conversationalCoach({
    personality: 'uninterested', absence: 'return-terminal', absenceAnnouncement: 'I’m back.',
    text: 'I’m back. Qh4# ends it.',
  }, { move: mate, viewer: 'w' });
  assert.equal(finish.text, 'I’m back. Your opponent delivers checkmate.');
  assert.equal(finish.absence, 'return-terminal');
  assert.equal(containsChessNotation(finish.text), false);
});

test('a late record note survives notation replacement as a separate ordinary event', () => {
  const move = new Chess().move('e2e4');
  const dialogue = { personality: 'analytical', text: 'e4 takes space. The record ends at e4.',
    recordEnding: { id: 'last-move-incomplete' } };
  const result = conversationalCoach(dialogue, { move, viewer: 'w' });
  assert.equal(result.events[0].text, 'The supplied game record ends here.');
  assert.equal(containsChessNotation(result.text), false);
});

test('a sampled mate needs the entire legal line, including the terminal board', () => {
  const game = River.fromPGN(readFileSync('tests/fixtures/analysis-benchmark.pgn', 'utf8'));
  const move = game.tiles[143];
  const board = new Chess(move.after);
  const reply = board.move('Kh8'), finish = board.move('Qg7#');
  const played = { score: { type: 'mate', value: 2 }, depth: 15, pv: [move.lan, reply.lan, finish.lan] };
  const dialogue = { personality: 'analytical', text: 'Kf6 maintains mate.' };
  const render = entry => conversationalCoach(dialogue, { move, entry, viewer: 'both' });
  assert.equal(render({ played }).semantic.kind, 'sampled-mate');
  assert.match(render({ played }).text, /queen delivers checkmate/);
  assert.doesNotMatch(render({ played: { ...played, pv: [move.lan, reply.lan] } }).text, /checkmate/);
  assert.doesNotMatch(render({ played, provisional: true }).text, /checkmate/);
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

test('comparative P0 coaching distinguishes added guards, fork evidence and persistent threats', () => {
  const game = River.fromPGN(readFileSync('tests/fixtures/connected-coach/comparative.pgn', 'utf8'));
  const source = { text: 'Qd4 attacks a1.', personality: 'analytical' };
  const render = (ply, entry, viewer = 'both') => conversationalCoach(source, { move: game.tiles[ply - 1], entry, viewer });
  assert.match(render(5, undefined, 'w').text, /You developed your knight and added protection to your pawn in the centre/);
  assert.match(render(17).text, /pawn now has another defender/);
  assert.doesNotMatch(render(18).text, /another defender/);
  const threat = { label: 'Mistake', played: { pv: [game.tiles[26].lan, 'd8d4'] } };
  assert.match(render(27, threat).text, /Black could use the queen.*knight and rook/);
  const move = game.tiles[27];
  const preferred = {
    label: 'Mistake', move: move.san, color: move.color, matched: true, constrained: false, playedSource: 'root-search',
    best: { rank: 1, depth: 16, score: { type: 'cp', value: 250 }, pv: ['d8d4'] },
    played: { depth: 16, score: { type: 'cp', value: 60 }, pv: [move.lan] },
  };
  assert.equal(render(28, preferred).semantic.scope, 'engine-supported');
  assert.match(render(28, preferred).text, /The engine preferred a queen move.*knight and rook/);
  assert.equal(render(28, { ...preferred, constrained: true }).semantic.scope, 'conditional');
  assert.equal(render(28, { ...preferred, playedSource: 'reconstructed-child' }).semantic.scope, 'conditional');
  assert.doesNotMatch(render(28, { ...preferred, best: { ...preferred.best, pv: [move.lan] } }).text, /engine preferred|at once/);
  const abandoned = coachProposition(game.tiles[33]);
  assert.equal(abandoned.kind, 'lost-defence');
  assert.equal(abandoned.targetSquare, 'c5');
  assert.equal(abandoned.reply, game.tiles[34].lan);
  assert.match(render(34).text, /moves the queen away, leaving the bishop undefended/);
  assert.match(render(35).text, /captures the bishop and creates two new attacks/);
  assert.match(render(36).text, /attacks White’s rook.*while the queen remains under attack from two pieces/);
  assert.equal(render(37).text, 'White captures the queen.');
});

test('Explain accounts for all four observed captures only at the endpoint of the recorded replay', () => {
  const game = River.fromPGN(readFileSync('tests/fixtures/connected-coach/comparative.pgn', 'utf8'));
  const recordedExchange = createPieceHistory(game.root, game.tiles).recordedQueenExchangeAt(40);
  const source = { text: 'Rxd7 captures the knight.', personality: 'analytical' };
  const moves = game.tiles.slice(36);
  const render = (step, kind = 'recorded', sequence = moves) => conversationalExplanation(source,
    { source: kind, moves: sequence, step, recordedExchange }, { viewer: 'both' }).text;
  assert.equal(render(4), 'Across those four recorded captures, White took a queen and a bishop and Black took a rook and a knight. White gained 4 points of material over that sequence.');
  assert.equal(render(1), 'White captures the queen.');
  assert.doesNotMatch(render(4, 'illustration'), /gained 4 points/);
  assert.doesNotMatch(render(1, 'recorded', [moves[3]]), /gained 4 points/);
  assert.equal(containsChessNotation(render(4)), false);
});

test('a quiet king retreat can show a viable flank passer without interpreting the grade', () => {
  const hand = new Chess('8/8/7k/5p2/P2Pp3/R3P2K/1B6/6N1 b - - 5 83');
  const move = hand.move('h6h7'), entry = { label: 'Best' };
  const dialogue = { personality: 'analytical', text: move.san, trace: {} };
  assert.equal(coachProposition(move, { entry }).kind, 'flank-passer-can-advance');
  const detail = conversationalExplanation(dialogue, { source: 'recorded', moves: [move], step: 1 },
    { viewer: 'both', entry, explicit: true });
  assert.match(detail.text, /can still advance without being taken immediately/);
  assert.match(detail.text, /neighbouring file/);
  const blocked = new Chess('8/8/p6k/5p2/P2Pp3/R3P2K/1B6/6N1 b - - 5 83').move('h6h7');
  assert.notEqual(coachProposition(blocked, { entry })?.kind, 'flank-passer-can-advance');
  assert.equal(coachProposition(move, { entry: { label: 'Mistake' } }), null);
});

test('Explain names the legal attacker and immediate outcome beyond the ordinary warning', () => {
  const mate = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1').tiles;
  const move = mate[2], previous = mate[1];
  const dialogue = { personality: 'analytical', text: move.san, trace: {} };
  const entry = { immediateMate: mate[3].lan, played: { pv: [move.lan] }, label: 'Catastrophe' };
  const context = { move, previous, viewer: 'w', entry, explicit: true };
  const ordinary = conversationalCoach(dialogue, context);
  const explanation = conversationalExplanation(dialogue, { source: 'recorded', moves: [move], step: 1 }, context);
  assert.match(explanation.text, /queen can give checkmate immediately/);
  assert.notEqual(ordinary.text, explanation.text);
  assert.doesNotMatch(explanation.text, /reason for the grade/);
});

test('quiet development identifies fresh cover and rejects an immobile rook', () => {
  const bishop = new Chess('4k3/8/8/8/8/2N5/8/2B1K3 w - - 0 1').move('c1b2');
  assert.equal(coachProposition(bishop).kind, 'develops-with-cover');
  assert.equal(coachProposition(bishop).target.role, 'n');
  const free = new Chess('5k2/8/8/8/8/3PPP2/8/R2Q3K w - - 0 1').move('d1e2');
  const blocked = new Chess('5k2/8/8/8/8/3PPP2/8/RN1Q3K w - - 0 1').move('d1e2');
  assert.equal(coachProposition(free).kind, 'makes-room-for-rook');
  assert.notEqual(coachProposition(blocked)?.kind, 'makes-room-for-rook');
});

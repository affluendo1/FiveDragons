import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { River, tileCode, handStatus } from '../pavilion/hand.js';
import { expectedScore, classifyTile, displayFortune, heavenlyHand } from '../pavilion/fortune.js';
import { confirmMatingRuns, previousScore, rateLedger, ledgerPriority, verificationPriority, verificationCandidates } from '../pavilion/ledger-pass.js';
import { ledgerAccuracy, ledgerPerformance, gradeReason } from '../pavilion/ledger.js';
import { materialWind } from '../pavilion/open-wall.js';
import { tileIdea } from '../pavilion/tile-ideas.js';
import { offeredTile, judgeOffer } from '../pavilion/tile-offers.js';
import { sacrificeLedger } from '../pavilion/tile-ledger.js';
import { readJade } from '../pavilion/jade.js';
import { reviewGrade, reviewTrail, historyGrade, reviewChartValue } from '../pavilion/review-trail.js';
import { finalReview } from '../pavilion/review-results.js';
import { boardMoveEvents } from '../pavilion/board-effects.js';

const game = River.fromPGN(readFileSync(new URL('fixtures/analysis-benchmark.pgn', import.meta.url), 'utf8'));
const line = (pv, value, type = 'cp', depth = 18) => ({ pv: pv.split(' '), score: { type, value }, depth });

const mate = value => ({ score: { type: 'mate', value } });
const mateInTwo = [
  { color: 'w', label: 'Blunder', best: { score: { type: 'cp', value: -80 } }, played: mate(-2) },
  { color: 'b', label: 'Good', best: mate(2), played: mate(2) },
  { color: 'w', label: 'Forced', best: mate(-1), played: mate(-1) },
  { color: 'b', label: 'Best', terminal: 'mate', best: mate(1), played: mate(1) },
];

test('confirmed short mate grades the blunder, mating moves and checkmate without changing defence', () => {
  const grades = confirmMatingRuns(mateInTwo);
  assert.deepEqual(grades.map(entry => entry.label), ['Catastrophe', 'Best', 'Forced', 'Best']);
  assert.equal(grades[0].mateRun, 2);
  assert.equal(historyGrade(grades[0]), 'Catastrophe');
  assert.equal(grades[2], mateInTwo[2]);
  assert.equal(mateInTwo[0].label, 'Blunder');
});

test('an unconverted or delayed mate preserves every original grade', () => {
  const [mistake, first, defence, finish] = mateInTwo;
  const delayed = [mistake, { ...first, played: mate(3) }, defence, finish];
  const missedFasterMate = [mistake, { ...first, best: mate(1) }, defence, finish];
  const resigned = [mistake, first, defence];
  const noMate = [mistake, first, defence, { ...finish, terminal: 'stalemate' }];
  const alreadyLosing = [{ ...mistake, best: { score: { type: 'cp', value: -300 } } }, first, defence, finish];
  const stalled = [{ ...mistake, played: mate(-3) }, { ...first, best: mate(3), played: mate(3) },
    defence, { ...first, best: mate(3), played: mate(3) }, defence, finish];
  for (const game of [delayed, missedFasterMate, resigned, noMate, alreadyLosing, stalled]) {
    assert.equal(confirmMatingRuns(game), game);
  }
});

test('benchmark reconstructs every exact position, promotion and terminal mate', () => {
  assert.equal(game.tiles.length, 148);
  const stroll = new River(game.root);
  for (const move of game.tiles) {
    assert.equal(move.before, stroll.hand.fen());
    assert.equal(move.after, stroll.play(tileCode(move)).after);
  }
  assert.equal(game.tiles[107].promotion, 'q');
  assert.equal(game.tiles[147].san, 'Qa8#');
  assert.deepEqual(handStatus(stroll.hand), { title: 'Checkmate', note: 'Black wins', ended: true });
  assert.equal(game.position(14).fen, game.tiles[13].after);
});

test('tempo and the available knight capture come from the actual board', () => {
  assert.match(tileIdea(game.tiles[12]).detail, /pawn on e5 attacks the knight on f6/);
  const attack = materialWind(game.tiles[13].after, line('e5f6 e7f6 d5d1', 400));
  assert.equal(attack.material, 2);
  assert.equal(attack.capture.san, 'exf6');
});

test('a bishop can be sacrificed by moving its queen defender', () => {
  const position = game.tiles[42];
  const response = line('h8h7 f6f7 h7h8 f7f6 h8g8', 0);
  const offer = offeredTile(position.after, position, [response]);
  assert.equal(offer.capture.san, 'Kxh7');
  assert.equal(judgeOffer(offer, response).kind, 'Sacrifice');
  const option = line('f5f6 ' + response.pv.join(' '), 0);
  const facts = sacrificeLedger(position.before, option.pv);
  assert.equal(facts.accepted.captured, 'b');
  assert.ok(facts.checks.length >= 2);
  assert.match(gradeReason({ label: 'Best', played: option, best: option }, position), /bishop on h7 exposed.*Qxf7\+/);
});

test('an equal queen trade followed by a second trade is no sacrifice', () => {
  const move = game.tiles[48];
  const option = line('g3e3 e8e3 a1e1 e3e1 f1e1 d8d5', 140);
  assert.equal(sacrificeLedger(move.before, option.pv), null);
  assert.equal(heavenlyHand(move.before, [option, line('g3f3', -120)]), null);
  assert.match(gradeReason({ label: 'Great', best: option, played: option }, move), /exchange material evenly/);
});

test('a pawn fork names both targets directly', () => {
  const fork = tileIdea(game.tiles[25]);
  assert.equal(fork.kind, 'Fork');
  assert.ok(fork.targets.includes('c3'));
  assert.ok(fork.targets.includes('e3'));
});

test('equal queen trades do not absorb later material losses', () => {
  const move = game.tiles[47];
  const played = line('g8f8 g3e3 e8e3 a1e1 e3e8 e1e8', -143);
  const best = line('e3g3 h2g3 d8d2 h1h4 d2c2 a1d1', 177);
  const reason = gradeReason({ label: 'Blunder', pointLoss: .5, best, played }, move);
  assert.match(reason, /exchange queens evenly.*later takes the rook on e8/);
});

test('equal outcomes with a long queen conversion do not bury important decisions', () => {
  const scored = Array.from({ length: 12 }, (_, index) => ({ index: 9 + index, best: line('e2e4', 20),
    pointLoss: .1, label: 'Inaccuracy', weight: 1 }));
  const last = game.tiles[108];
  const quiet = rateLedger({ move: last, legalMoves: 5, index: 109, sparse: true }, [
    line('g3g4', -4, 'mate'), line('g3h4', -3, 'mate'),
  ], undefined, true);
  assert.equal(quiet.weight, .04);
  assert.equal(ledgerPriority(quiet), 0);
  const extended = [...scored, ...Array(40).fill({ ...quiet, pointLoss: 0 })];
  assert.ok(Number(ledgerAccuracy(extended)) - Number(ledgerAccuracy(scored)) < 5);
  assert.equal(ledgerAccuracy(extended, true), ledgerAccuracy(scored, true));
  assert.deepEqual(ledgerPerformance(extended, 900), ledgerPerformance(scored, 900));
});

test('scores and legacy flags alone cannot identify a missed win', () => {
  assert.notEqual(classifyTile(line('f7f8q', 4, 'mate'), line('g4f5', 12)).label, 'Miss');
  assert.notEqual(classifyTile(line('f7f8q', 240), line('g4f5', 5), null, false, 18, { tacticalWin: true }).label, 'Miss');
  assert.equal(classifyTile(line('f7f8q', 0), line('g4f5', -200)).label, 'Mistake');
  assert.equal(classifyTile(line('f7f8q', 240), line('g4f5', 5), null, false, 1).label, 'Forced');
});

test('two checks and a hint do not establish a drawing sequence', () => {
  const best = line('f6f7 h7h8 f7f6 h8g8', 0);
  const played = line('f6h4 h7g8', -260);
  const result = classifyTile(best, played, null, false, 20, { drawingChecks: true });
  assert.notEqual(result.label, 'Miss');
  assert.equal(result.opportunity, undefined);
  assert.notEqual(classifyTile(best, played, null, false, 20).label, 'Miss');
});

test('final review accounts for each move and applies rare grades before publishing', () => {
  const complete = finalReview(mateInTwo.map((entry, index) => ({ ...entry, index: index + 1 })), {});
  assert.equal(complete.entries[0].label, 'Catastrophe');
  assert.equal(complete.sides[0].counts.Forced, 1);
  assert.equal(complete.sides[0].counts.Catastrophe, 1);
  assert.deepEqual(complete.sides[1].counts, { Best: 2 });
});

test('board events use the actual king and en passant capture square', () => {
  const river = River.fromPGN('1. e4 a6 2. e5 d5 3. exd6 *');
  assert.deepEqual(boardMoveEvents(river.tiles.at(-1), river.hand), { capture: 'd5', mate: false, king: null });
  const mateGame = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
  assert.deepEqual(boardMoveEvents(mateGame.tiles.at(-1), mateGame.hand), { capture: null, mate: true, king: 'e1' });
});

test('reversing perspective reverses win and loss without changing the display scale', () => {
  const read = readJade('info depth 18 multipv 1 score cp 228 wdl 985 15 0 nodes 500 pv a7a8q');
  const reversed = previousScore('b2b3', read);
  assert.equal(reversed.score.value, -228);
  assert.deepEqual(reversed.score.wdl, [0, 15, 985]);
  assert.ok(Math.abs(expectedScore(read.score) + expectedScore(reversed.score) - 1) < 1e-10);
  assert.equal(displayFortune(reversed.score, -1), '+2.28');
  assert.equal(readJade('info depth 18 score cp 228 upperbound wdl 985 15 0 pv a7a8q'), null);
});

test('guided review skips routine moves and filters the selected player', () => {
  const entries = [{ index: 1, color: 'w', label: 'Blunder' }, { index: 2, color: 'b', label: 'Great' },
    { index: 3, color: 'w', label: 'Forced' }, { index: 4, color: 'b', label: 'Best' }];
  assert.deepEqual(reviewTrail(entries, 'both', 'key', '').map(x => x.index), [1, 2]);
  assert.deepEqual(reviewTrail(entries, 'b', 'all', '').map(x => x.index), [2, 4]);
  assert.deepEqual(reviewTrail(entries, 'w', 'all', 'Forced').map(x => x.index), [3]);
});

test('book grades reflect verified opening data without hiding mistakes', () => {
  const book = { name: 'King’s Pawn Game', eco: 'B00' };
  const entries = [
    { index: 1, color: 'w', label: 'Good', book },
    { index: 2, color: 'b', label: 'Mistake', book },
    { index: 3, color: 'w', label: 'Best' },
  ];
  assert.deepEqual(entries.map(reviewGrade), ['Book', 'Mistake', 'Best']);
  assert.deepEqual(reviewTrail(entries, 'both', 'key', 'Book').map(entry => entry.index), [1]);
  assert.equal(entries[0].label, 'Good');
});

test('review navigation follows visible marks while preserving routine plies in the game', () => {
  const entries = [
    { index: 1, color: 'w', label: 'Best', separation: .01 },
    { index: 2, color: 'b', label: 'Excellent' },
    { index: 3, color: 'w', label: 'Inaccuracy' },
    { index: 4, color: 'b', label: 'Best', separation: .12 },
    { index: 5, color: 'w', label: 'Best', terminal: 'mate' },
  ];
  assert.deepEqual(entries.map(historyGrade), [null, null, 'Inaccuracy', 'Best', 'Best']);
  assert.deepEqual(reviewTrail(entries, 'both', 'key', '').map(entry => entry.index), [3, 4, 5]);
  assert.equal(reviewTrail(entries, 'both', 'all', '').length, 5);
});

test('the review chart distinguishes large leads and mate distance', () => {
  const value = (amount) => reviewChartValue({ type: 'cp', value: amount }, 2000);
  assert.equal(value(0), 0);
  assert.equal(value(-1000), -value(1000));
  assert.ok(value(1800) - value(900) > .15);
  assert.ok(reviewChartValue({ type: 'mate', value: 2 }) > reviewChartValue({ type: 'mate', value: 10 }));
});

test('verification distinguishes an unmatched loss from an unexpectedly stronger played score', () => {
  const line = (value, code) => ({ depth: 12, score: { type: 'cp', value }, pv: [code] });
  const entry = { label: 'Mistake', matched: false, best: line(0, 'e2e4'), played: line(-80, 'd2d4') };
  assert.deepEqual(verificationPriority(entry), { priority: 9, reason: 'unmatched-loss', gap: 80 });
  assert.deepEqual(verificationPriority({ ...entry, played: line(80, 'd2d4') }),
    { priority: 9, reason: 'inconsistent-scores', gap: -80 });
  assert.equal(ledgerPriority({ ...entry, played: line(-44, 'd2d4') }), 5);
  assert.equal(ledgerPriority({ ...entry, matched: true }), 5);
  assert.equal(ledgerPriority({ ...entry, played: { ...entry.played, bound: 'lower' } }), 5);
  assert.equal(ledgerPriority({ ...entry, decided: true }), 0);
  assert.equal(ledgerPriority({ ...entry, decided: true, verifyGain: true }), 8);
  assert.equal(ledgerPriority({ ...entry, exact: true }), 0);
});

test('verification cap and equal-priority order stay stable as unmatched losses compete', () => {
  const best = { depth: 12, score: { type: 'cp', value: 0 }, pv: ['e2e4'] };
  const played = { depth: 11, score: { type: 'cp', value: -99 }, pv: ['d2d4'] };
  const entry = { label: 'Mistake', matched: false, best, played };
  const entries = [ { label: 'Blunder' }, entry, { verifyDanger: true }, entry, entry, entry, entry ];
  assert.deepEqual(verificationCandidates(entries, .24).map(row => row.index), [2, 1, 3, 4]);
});

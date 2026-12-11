import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { River, tileCode } from '../pavilion/hand.js';
import { boardCases, captureSquare } from '../pavilion/coach-board.js';
import { planCoachReview, coachPreview, coachSummary } from '../pavilion/coach-dialogue.js';
import { missedGiftEvidence, reviewCases } from '../pavilion/coach-review-facts.js';
import { changedDefence } from '../pavilion/coach-tactics.js';
import { choicesFor, repeatPenalty, spectator } from '../pavilion/coach-wording.js';
import { gameSummaryEvidence, matingRun, recordedDrawEvents } from '../pavilion/coach-game.js';
import { scheduleAbsence } from '../pavilion/coach-timeline.js';
import { coachCase } from '../pavilion/coach-board.js';
import { rateLedger } from '../pavilion/ledger-pass.js';
import { normalizePavilion } from '../pavilion/pavilion.js';
import catalogue from '../pavilion/coach-lines.json' with { type: 'json' };

const line = (hand, moves, value = 20, type = 'cp') => ({
  depth: 18, score: { type, value }, pv: moves.map(san => tileCode(hand.move(san))),
});
const captureGame = () => River.fromPGN('[SetUp "1"]\n[FEN "4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1"]\n\n1. exd5 Kd7 2. Ke2 Kd6 *');

test('dialogue catalogue contains audited actor pools from the complete bible', () => {
  assert.equal(catalogue.version, '4.2');
  assert.equal(catalogue.counts.pools, 400);
  assert.equal(catalogue.counts.variants, 3457);
  assert.equal(catalogue.counts.fields, 278);
  const active = Object.values(catalogue.pools).flat();
  assert.ok(active.length > 300);
  for (const pool of Object.values(catalogue.pools)) {
    for (const [variant, voice, actor, humour, text, fields] of pool) {
      assert.ok(['your', 'opponent', 'shared'].includes(actor));
      assert.ok(catalogue.personalities.includes(voice));
      assert.ok(!humour || voice === 'enthusiastic' || voice === spectator || variant.startsWith('uninterested-'));
      assert.doesNotMatch(text, /\[(OBS|HUMOUR|Require)\b/i);
      assert.deepEqual([...fields].sort(), [...new Set([...text.matchAll(/\{(\w+)\}/g)].map(match => match[1]))].sort());
      assert.ok(!fields.some(field => /(?:eval|score)/i.test(field)));
    }
  }
});

test('a pawn actually won is recognised for either perspective and remains stable on revisit', () => {
  const game = captureGame();
  const played = line(new Chess(game.root), ['exd5', 'Kd7', 'Ke2', 'Kd6'], 190);
  const entries = [{ color: 'w', label: 'Best', played, best: played, pointLoss: 0, afterChance: .72 }];
  const white = planCoachReview(entries, game.tiles, game.headers, 'w');
  const black = planCoachReview(entries, game.tiles, game.headers, 'b');
  assert.equal(white.messages[0].scenario, 'pawn-lost-actual');
  assert.equal(black.messages[0].scenario, 'pawn-lost-actual');
  assert.strictEqual(planCoachReview(entries, game.tiles, game.headers, 'w').messages[0], white.messages[0]);
  assert.doesNotMatch(white.messages[0].text + black.messages[0].text, /\{\w+\}/);
});

test('a threatened bishop is only described as abandoned if the former legal recapture disappears', () => {
  const hand = new Chess('4k3/4b3/8/8/7B/5N2/8/4K3 w - - 0 1');
  const move = hand.move('Nd2');
  const capture = hand.move('Bxh4+');
  const facts = changedDefence(move, capture);
  const causal = facts.find(fact => fact.id === 'abandoned-defender-free-capture');
  assert.equal(causal.fields.defenderFrom, 'f3');
  assert.equal(causal.fields.victimSquare, 'h4');
  assert.equal(causal.fields.captureReply, 'Bxh4+');
  const defended = new Chess('4k3/4b3/8/8/7B/5NP1/8/4K3 w - - 0 1');
  const left = defended.move('Nd2');
  assert.ok(!changedDefence(left, defended.move('Bxh4+')).some(fact => fact.id === 'abandoned-defender-free-capture'));
});

test('a played recapture and an unplayed preferred branch cannot become an actual gain', () => {
  const game = captureGame();
  const move = game.tiles[0];
  const best = line(new Chess(game.root), ['Kd2', 'Kd7', 'exd5', 'Kd6'], 100);
  const wrongBranch = { label: 'Inaccuracy', played: best, best };
  assert.ok(!reviewCases(wrongBranch, move).some(fact => fact.id === 'pawn-lost-actual'));
  const preview = coachPreview(move, best, 'w');
  assert.equal(preview.scenario, 'best-preview');
  assert.doesNotMatch(preview.text, /\bexd5 was played\b/);
  const trade = River.fromPGN('1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd8 *');
  const actual = line(new Chess(trade.tiles[2].before), ['exd5', 'Qxd5', 'Nc3', 'Qd8'], 50);
  const parsed = reviewCases({ label: 'Best', best: actual, played: actual }, trade.tiles[2]);
  assert.ok(parsed.some(fact => fact.id === 'equivalent-trade'));
  assert.ok(!parsed.some(fact => fact.id === 'pawn-lost-actual'));
});

test('legal forced moves, mate length, claims, and actual endings have separate routes', () => {
  const final = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
  assert.equal(reviewCases({ label: 'Great', terminal: 'mate' }, final.tiles[3],
    { moves: final.tiles, index: 3 })[0].id, 'fools-mate');
  assert.equal(reviewCases({ label: 'Catastrophe', mateRun: 1 }, final.tiles[2])[0].id, 'catastrophe');
  const capture = captureGame();
  const cp = line(new Chess(capture.root), ['exd5', 'Kd7', 'Ke2', 'Kd6'], 450);
  const mate = { ...cp, score: { type: 'mate', value: 3 } };
  const late = { ...cp, score: { type: 'mate', value: 6 } };
  const defender = { ...cp, score: { type: 'mate', value: -3 } };
  const sooner = { ...cp, score: { type: 'mate', value: -2 } };
  assert.equal(reviewCases({ label: 'Good', best: mate, played: late }, capture.tiles[0])[0].id, 'mate-delayed');
  assert.equal(reviewCases({ label: 'Good', best: mate, played: cp, afterChance: .92 }, capture.tiles[0])[0].id, 'mate-still-winning');
  assert.equal(reviewCases({ label: 'Mistake', best: defender, played: sooner }, capture.tiles[0])[0].id, 'defender-mate-shortens');
  assert.equal(reviewCases({ label: 'Blunder', best: cp, played: { ...mate, score: { type: 'mate', value: -1 } } }, capture.tiles[0])[0].id, 'mate-allowed');

  const repeat = River.fromPGN('1. Nf3 Nf6 2. Ng1 Ng8 3. Nf3 Nf6 4. Ng1 Ng8 *');
  assert.equal(reviewCases({ label: 'Best' }, repeat.tiles[7], { occurrences: 3 })[0].id, 'threefold');
  assert.equal(reviewCases({ label: 'Best', terminal: 'fivefold repetition' }, repeat.tiles[7])[0].id, 'fivefold');
  assert.notEqual(reviewCases({ label: 'Best' }, repeat.tiles[7])[0].id, 'threefold');
  assert.notEqual(reviewCases({ label: 'Best' }, repeat.tiles[7])[0].id, 'forced');

  const ep = River.fromPGN('1. e4 a6 2. e5 d5 3. exd6 *').tiles.at(-1);
  assert.equal(captureSquare(ep), 'd5');
  assert.equal(boardCases(ep).find(item => item.id === 'en-passant').fields.square, 'd5');
});

test('the full-game allocation is stable and never substitutes a reaction for an explanation', () => {
  const game = River.fromPGN(readFileSync(new URL('fixtures/analysis-stress.pgn', import.meta.url), 'utf8'));
  const entries = game.tiles.map((move, index) => ({ label: 'Best', index: index + 1, color: move.color }));
  for (const voice of catalogue.personalities) {
    const result = planCoachReview(entries, game.tiles, game.headers, 'both', voice);
    assert.equal(result.messages.length, game.tiles.length);
    assert.strictEqual(result, planCoachReview(entries, game.tiles, game.headers, 'both', voice));
    assert.ok(result.humour <= result.humourLimit);
    for (const [index, message] of result.messages.entries()) {
      assert.doesNotMatch(message.text, /\{[^}]*\}|\[(?:OBS|EXPLAIN|TEACH|HUMOUR|REACTION)\]/);
      assert.doesNotMatch(message.text, /[+−-]\d+\.\d+|\bcentipawns?\b|\bM\d+\b/i);
      assert.equal(message.personality, voice);
      assert.equal(message.perspective, 'shared');
      if (message.humour && voice !== spectator && !message.absence && !message.silent) assert.ok(voice === 'enthusiastic' && !result.messages[index - 1]?.humour);
    }
  }
});

test('close engine choices are named and quiet development names the piece and square', () => {
  const game = River.fromPGN('1. Nf3 d5 2. d4 *');
  const root = () => new Chess(game.root);
  const played = line(root(), ['Nf3', 'd5', 'd4'], 25);
  const best = line(root(), ['d4', 'Nf6', 'Nf3'], 30);
  const entries = [{ label: 'Best', played, best }];
  const coach = planCoachReview(entries, game.tiles, game.headers).messages[0];
  const direct = planCoachReview(entries, game.tiles, game.headers, 'both', 'analytical').messages[0];
  for (const message of [coach, direct]) {
    assert.match(message.text, /Nf3/);
    assert.match(message.text, /d4 and e5|knight from g1 to f3/);
    assert.doesNotMatch(message.text, /Either choice is fine/);
  }
  assert.notEqual(coach.text, direct.text);
  assert.ok(planCoachReview(entries, game.tiles, game.headers, 'both', 'uninterested').messages[0].text.length < direct.text.length);
  assert.strictEqual(coach, planCoachReview(entries, game.tiles, game.headers).messages[0]);
});

test('a Great move compares the verified runner-up and gives the concrete consequence', () => {
  const game = River.fromPGN('1. f3 e5 2. Nc3 Nf6 3. d4 *');
  const move = game.tiles[2];
  const best = line(new Chess(move.before), ['Nc3', 'Nf6', 'd4'], 5);
  const runner = line(new Chess(move.before), ['g4', 'Qh4#'], -1, 'mate');
  const entry = rateLedger({ move, legalMoves: 19, index: 3 }, [best, runner], null, true);
  assert.equal(entry.label, 'Great');
  assert.strictEqual(entry.runnerUp, runner);
  const review = planCoachReview([null, null, entry], game.tiles, game.headers);
  assert.equal(review.messages[2].scenario, 'great-alternative-mate');
  assert.match(review.messages[2].text, /Nc3.*g4.*Qh4#/);
});

test('a blunder names the capture on the board and how the stronger move adds a defender', () => {
  const game = River.fromPGN('[SetUp "1"]\n[FEN "4k3/4b3/8/8/7B/5N2/6P1/4K3 w - - 0 1"]\n\n1. Nd2 Bxh4+ 2. Kf1 *');
  const move = game.tiles[0];
  const played = line(new Chess(move.before), ['Nd2', 'Bxh4+', 'Kf1', 'Kd7'], -300);
  const best = line(new Chess(move.before), ['g3', 'Kd7', 'Ke2', 'Ke6'], 0);
  const entries = [{ label: 'Blunder', played, best, pointLoss: .35 }];
  const message = planCoachReview(entries, game.tiles, game.headers, 'both', 'analytical').messages[0].text;
  assert.match(message, /Bxh4\+/);
  assert.match(message, /bishop.*h4|h4.*bishop/);
  assert.match(message, /g3 adds a defender/);
  assert.match(message, /If Bxh4,/);
  assert.match(message, /gxh4/);
  const mover = planCoachReview(entries, game.tiles, game.headers, 'w', 'analytical').messages[0];
  const opponent = planCoachReview(entries, game.tiles, game.headers, 'b', 'analytical').messages[0];
  assert.equal(mover.perspective, 'your');
  assert.equal(opponent.perspective, 'opponent');
  assert.doesNotMatch(message, /[+−-]\d+\.\d+/);
});

test('critical lines without a known reason retain the named better choice without citing evals', () => {
  const game = River.fromPGN('1. a3 a6 2. h3 h6 *');
  const move = game.tiles[2];
  const played = line(new Chess(move.before), ['h3', 'h6'], -220);
  const best = line(new Chess(move.before), ['d4', 'd5'], 30);
  const messages = planCoachReview([null, null, { label: 'Blunder', played, best }], game.tiles, game.headers).messages;
  assert.match(messages[2].text, /h3.*d4.*reason is unclear/);
  assert.doesNotMatch(messages[2].text, /centipawns|[+−-]\d+\.\d+|compare.*line/i);
});

test('personality defaults and ending text respect the recorded PGN result', () => {
  assert.equal(normalizePavilion({ coachPersonality: 'unknown', coachVoice: 'direct' }).coachPersonality, 'enthusiastic');
  assert.equal(normalizePavilion({ coachPersonality: 'analytical', reviewMode: 'deep' }).coachPersonality, 'analytical');
  assert.equal(normalizePavilion({ coachPersonality: spectator }).coachPersonality, spectator);
  const game = River.fromPGN('1. e4 e5 2. Nf3 *');
  const cases = [
    [{ Result: '1-0', Termination: 'Black resigned' }, /Black resign/],
    [{ Result: '0-1', Termination: 'White resigned' }, /White resign/],
    [{ Result: '1/2-1/2', Termination: 'Black ran out of time' }, /White runs out of time|Black ran out of time|clock|time expired|time expires/i],
    [{ Result: '1/2-1/2', Termination: 'draw by agreement' }, /agreement|agreed|called it a draw| agree/i],
    [{ Result: '1-0' }, /result|reason|1-0/i],
    [{ Result: '*' }, /result|record ends/i],
  ];
  for (const [headers, expected] of cases) {
    const result = planCoachReview([], game.tiles, headers);
    const final = result.messages.at(-1);
    assert.match([final.text, ...(final.events ?? []).map(event => event.text)].join(' '), expected);
  }
});

test('missed gift requires a newly exposed opportunity and a substantial drop', () => {
  const game = River.fromPGN('[SetUp "1"]\n[FEN "4k3/4b3/8/8/7B/5N2/6P1/4K3 w - - 0 1"]\n\n1. Nd2 Kd7 2. Bg5 Ke6 *');
  const [previous, move] = game.tiles;
  const prior = { label: 'Blunder', best: line(new Chess(previous.before), ['g3', 'Kd7'], 15),
    played: line(new Chess(previous.before), ['Nd2', 'Bxh4+', 'Kf1', 'Kd7', 'Kg1'], -320) };
  const entry = { label: 'Miss', best: line(new Chess(move.before), ['Bxh4+', 'Kf1', 'Kd7', 'Kg1'], 320),
    played: line(new Chess(move.before), ['Kd7', 'Bg5', 'Ke6', 'Bf4'], 5) };
  assert.equal(missedGiftEvidence(prior, previous, entry, move)?.id, 'ubi-missed-gift-after-blunder');
  assert.equal(missedGiftEvidence({ ...prior, label: 'Good' }, previous, entry, move), null);
  assert.equal(missedGiftEvidence({ ...prior, played: { ...prior.played, pv: ['f3d2', 'e8d7'] } }, previous, entry, move), null);
  assert.equal(missedGiftEvidence(prior, previous, { ...entry, played: { ...entry.played, score: { type: 'cp', value: 250 } } }, move), null);
  const alreadyHanging = new Chess('4k3/4b3/8/8/7B/8/6P1/1N2K3 w - - 0 1');
  const differentPrevious = alreadyHanging.move('Nd2');
  const differentMove = alreadyHanging.move('Kd7');
  assert.equal(missedGiftEvidence({ ...prior, played: { ...prior.played, pv: [tileCode(differentPrevious), entry.best.pv[0]] } },
    differentPrevious, entry, differentMove), null);
  const entries = [prior, entry];
  const plan = viewer => planCoachReview(entries, game.tiles, game.headers, viewer, spectator).messages[1];
  assert.equal(plan('b').scenario, 'ubi-missed-gift-after-blunder');
  assert.equal(plan('b').perspective, 'your');
  assert.equal(plan('w').perspective, 'opponent');
  assert.notEqual(plan('both').scenario, 'ubi-missed-gift-after-blunder');
  assert.equal(plan('both').personality, spectator);
  assert.notEqual(planCoachReview(entries, game.tiles, game.headers, 'b', 'analytical').messages[1].scenario, 'ubi-missed-gift-after-blunder');
});

test('the spectator shares repetition history across aliased grade and mechanism pools', () => {
  const info = { move: 'Nf3' };
  const main = choicesFor(coachCase('brilliant', info), 'your', spectator);
  const fallback = choicesFor(coachCase('grade-only-brilliant', info), 'your', spectator);
  const aliased = fallback.find(line => line.text === main[0].text);
  assert.ok(aliased);
  assert.notEqual(aliased.id, main[0].id);
  assert.ok(repeatPenalty(aliased, [main[0]]) >= 110);
});

test('missing or report-like chess fragments cannot reach public dialogue', () => {
  const good = { move: 'Nd5', playedReason: 'it forks the king and queen' };
  assert.ok(choicesFor(coachCase('great', good), 'shared', 'enthusiastic').length);
  for (const fragment of ['the continuation confirms a net piece gain', 'another playable choice', 'the engine approves']) {
    assert.deepEqual(choicesFor(coachCase('great', { ...good, playedReason: fragment }), 'shared', 'enthusiastic'), []);
  }
});

test('Uninterested departs once, stays silent for six plies and returns before terminal commentary', () => {
  const setup = { gameId: 'test', plyCount: 13, probability: 1 };
  const schedule = scheduleAbsence(setup);
  assert.equal(schedule[1], 'departure');
  assert.deepEqual(schedule.slice(2, 8), Array(6).fill('silent'));
  assert.equal(schedule[8], 'return');
  assert.equal(scheduleAbsence({ ...setup, terminalPly: 5 })[5], 'return-terminal');
  assert.ok(scheduleAbsence({ ...setup, probability: 0 }).every(status => status === 'normal'));
  const game = River.fromPGN(readFileSync(new URL('fixtures/analysis-stress.pgn', import.meta.url), 'utf8'));
  const plan = side => planCoachReview([], game.tiles, game.headers, side, 'uninterested');
  assert.deepEqual(plan('w').messages.map(move => [move.absence, Boolean(move.silent)]),
    plan('b').messages.map(move => [move.absence, Boolean(move.silent)]));
  assert.ok(plan('w').messages.filter(move => move.silent).every(move => move.text === ''));
});

test('v4.2 gives rare board events and actual mate their own paragraph and summary', () => {
  const castle = River.fromPGN('[SetUp "1"]\n[FEN "5k2/R7/8/1B6/2B5/8/8/4K2R w K - 0 1"]\n\n1. O-O# 1-0');
  const move = castle.tiles[0];
  assert.equal(move.san, 'O-O#');
  for (const voice of catalogue.personalities) {
    assert.equal(planCoachReview([], castle.tiles, castle.headers, 'both', voice).messages[0].scenario, 'castle-mate');
    assert.equal(coachSummary([], castle.headers, castle.tiles, voice).id, 'castle-mate');
  }
  const ep = River.fromPGN('[SetUp "1"]\n[FEN "4k3/8/8/4Pp2/8/8/8/4R1K1 w - f6 0 1"]\n\n1. exf6+ *');
  const review = planCoachReview([], ep.tiles, ep.headers);
  assert.equal(review.messages[0].scenario, 'en-passant-discovery');
  for (const promotion of ['R', 'N', 'B']) {
    const game = River.fromPGN('[SetUp "1"]\n[FEN "7k/P7/8/8/8/8/7P/4K3 w - - 0 1"]\n\n1. a8=' + promotion + ' *');
    assert.equal(planCoachReview([], game.tiles, game.headers).messages[0].scenario, 'underpromotion-actual');
  }
  const queens = River.fromPGN('[SetUp "1"]\n[FEN "4k3/4q3/8/8/8/8/4Q3/4K3 w - - 0 1"]\n\n1. Qxe7+ Kxe7 1/2-1/2');
  assert.equal(coachSummary([], queens.headers, queens.tiles).id, 'last-queens-draw');
});

test('draw offer and acceptance are event lines and a claim is separate from a draw result', () => {
  const game = River.fromPGN('1. Nf3 Nf6 2. Ng1 Ng8 3. Nf3 Nf6 4. Ng1 Ng8 5. e4 *');
  const plain = { Result: '1/2-1/2' };
  assert.equal(coachSummary([], plain, game.tiles).id, 'unknown-draw');
  assert.equal(planCoachReview([], game.tiles, game.headers).messages[7].scenario, 'draw-repetition-claim-available');
  const moves = game.tiles.slice(0, 8);
  const claimed = { ...plain, Termination: 'White claimed a draw by threefold repetition' };
  const last = planCoachReview([], moves, claimed).messages[7];
  assert.notEqual(last.scenario, 'draw-repetition-claim-available');
  assert.equal(last.events[0].scenario, 'event-draw-claimed');
  assert.equal(coachSummary([], claimed, moves).id, 'threefold');
  const agreement = { ...plain, BestMoveDrawEvents: '2:White:offer,2:Black:decline,8:Black:offer,8:White:accept' };
  const timeline = recordedDrawEvents(agreement, moves);
  assert.deepEqual(timeline.get(2).map(event => event.id), ['event-draw-offered', 'event-draw-declined']);
  assert.deepEqual(timeline.get(8).map(event => event.id), ['event-draw-offered', 'event-draw-accepted']);
  assert.equal(planCoachReview([], moves, agreement).messages.length, 8);
  assert.equal(coachSummary([], agreement, moves).id, 'accepted-after-offer');
  assert.equal(recordedDrawEvents({ ...agreement, Result: '1-0' }, moves).size, 0);
});

test('whole-game mate tracking compares attacker turns and rejects a lengthened route', () => {
  const game = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
  const start = game.tiles[1];
  const mate = line(new Chess(start.before), ['e5', 'g4', 'Qh4#'], 2, 'mate');
  const entries = [{}, { best: mate, played: mate }, {}, {}];
  const { segment } = matingRun(entries, game.tiles);
  assert.equal(segment.turns, 2);
  assert.equal(segment.distance, 2);
  const longer = [{}, { best: mate, played: { ...mate, score: { type: 'mate', value: 3 } } }, {}, {}];
  assert.equal(matingRun(longer, game.tiles).detour, true);
  assert.equal(matingRun(longer, game.tiles).segment, undefined);
  assert.equal(gameSummaryEvidence([], game.headers, game.tiles).verifiedFlags.foolsMate, true);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { arrowRoutes } from '../pavilion/tile-table.js';
import { seatsFor, safePortrait } from '../pavilion/seats.js';
import { handPhase, ledgerAccuracy, ledgerPerformance, gradeReason, reviewArrows } from '../pavilion/ledger.js';
import { rateLedger, previousScore, ledgerPriority } from '../pavilion/ledger-pass.js';
import { offeredTile, judgeOffer } from '../pavilion/tile-offers.js';
import { botTurnPlan, humanTile } from '../pavilion/sparring-style.js';
import { archivePath } from '../pavilion/game-scrolls.js';
import { River, pearlLine, handStatus } from '../pavilion/hand.js';
import { classifyTile, displayFortune, fiveDragons, fortuneGauge, heavenlyHand } from '../pavilion/fortune.js';
import { Jade, readJade } from '../pavilion/jade.js';
import { normalizePavilion, visibleLines, windBudget } from '../pavilion/pavilion.js';
import { drawDoors, drawWind, materialWind, tilePurpose, windPlans } from '../pavilion/open-wall.js';
import { FlowerBook } from '../pavilion/flower-book.js';
import { queuedSteps, resolveQueued, clockText, canMateOnTime } from '../pavilion/sparring-rules.js';
import { materialBalance } from '../pavilion/seats-bar.js';
import { collectIdeas } from '../pavilion/tile-ideas.js';

const line = (move, value, depth = 14) => ({ pv: [move], score: { type: 'cp', value }, depth });

test('review reuses the reply score with the mover perspective and the correct mate distance', () => {
  assert.deepEqual(previousScore('a1a2', { score: { type: 'mate', value: -2 }, depth: 9, pv: ['h8g8'] }),
    { score: { type: 'mate', value: 3 }, depth: 10, pv: ['a1a2', 'h8g8'] });
  const river = new River();
  const move = river.play('d2d4');
  const meta = { move, legalMoves: 20, phase: 'Opening', index: 1 };
  const quick = rateLedger(meta, [line('e2e4', 27, 9)], line('d7d5', 230, 9));
  assert.equal(quick.played.score.value, -230);
  assert.equal(quick.provisional, true);
  assert.ok(ledgerPriority(quick) > 0);
  const verified = rateLedger(meta, [line('e2e4', 24), line('d2d4', 12)], undefined, true, false);
  assert.equal(verified.provisional, false);
  assert.equal(verified.matched, true);
});

test('played Elo needs a sample of decisions and falls with repeated errors', () => {
  const entries = Array.from({ length: 16 }, (_, index) => ({ index: 9 + index, label: 'Good', pointLoss: .02,
    best: line('e2e4', 20) }));
  assert.equal(ledgerPerformance(entries.slice(0, 7), 1100), null);
  assert.equal(ledgerPerformance(entries), null);
  assert.ok(ledgerPerformance(entries, 1100).high > ledgerPerformance(entries.map(entry => ({ ...entry, pointLoss: .19 })), 1100).high);
});

test('the offer check prioritizes the natural queen grab and separates trades and blunders', () => {
  const legal = River.fromPGN('1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. Nc3 Bg4 5. h3 Bh5 6. Nxe5 *');
  const offer = offeredTile(legal.hand.fen(), legal.tiles.at(-1), [line('c6e5', -10)]);
  assert.equal(offer.capture.san, 'Bxd1');
  assert.equal(judgeOffer(offer, { pv: ['h5d1', 'c4f7', 'e8e7', 'c3d5'], score: { type: 'mate', value: -2 }, depth: 15 }).kind, 'Sacrifice');
  const trade = River.fromFEN('4k3/8/8/8/rp6/8/8/R3K3 b - - 0 1');
  const traded = offeredTile(trade.play('a4a3').after, trade.tiles.at(-1), [line('a1a3', 32)]);
  assert.equal(judgeOffer(traded, { ...line('a1a3', 32), pv: ['a1a3', 'b4a3'] }).kind, 'Trade');
  const blunder = River.fromFEN('4k3/8/8/8/8/1q6/8/1R2K3 b - - 0 1');
  const hanging = offeredTile(blunder.play('b3b2').after, blunder.tiles.at(-1), [line('b1b2', 530)]);
  assert.equal(judgeOffer(hanging, line('b1b2', 530)).kind, 'Blunder');
});

test('the bot varies normal pace by clock and never waits out a flag by choice', () => {
  const hand = new River().hand;
  assert.ok(botTurnPlan(hand, 800, 300000, 0, () => .5).think > 900);
  assert.ok(botTurnPlan(hand, 800, 1800, 0, () => .5).think < 300);
  const moves = hand.moves({ verbose: true });
  assert.equal(humanTile([line('e2e4', 30), line('a2a3', -180)], moves, 2400, { random: () => .5 }).san, 'e4');
});

test('Chess.com searches build only public player archive URLs', () => {
  assert.equal(archivePath('Example_User', '2025-01'), 'https://api.chess.com/pub/player/example_user/games/2025/01');
  assert.throws(() => archivePath('../player', '2025-01'));
  assert.throws(() => archivePath('player', '2025-13'));
});

test('a premove is resolved against the position after the other side moves', () => {
  const river = River.fromPGN('1. e4 *');
  const premove = queuedSteps(river.hand, 'g1', 'w').find(move => move.to === 'f3');
  assert.equal(resolveQueued(river.hand, premove), null);
  river.play('d7d5');
  assert.equal(resolveQueued(river.hand, premove).san, 'Nf3');
  const inCheck = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
  assert.equal(resolveQueued(inCheck.hand, premove), null);
});

test('seat material follows the active ply and the chess clock never shows negative time', () => {
  const river = River.fromPGN('1. e4 d5 2. exd5 *');
  assert.equal(materialBalance(river.hand), 1);
  river.seek(2);
  assert.equal(materialBalance(river.hand), 0);
  assert.equal(clockText(-20), '0:00');
  assert.equal(clockText(60700), '1:01');
  const ending = River.fromFEN('4k3/8/8/8/8/8/8/4KB2 w - - 0 1');
  assert.equal(canMateOnTime(ending.hand, 'b'), false);
  assert.equal(canMateOnTime(ending.hand, 'w'), false);
});

test('tactics identify a fork and the engine move that creates it', () => {
  const river = River.fromFEN('4k3/7q/8/3N4/8/8/8/4K3 w - - 0 1');
  const [fork] = collectIdeas(river.hand.fen(), [line('d5f6', 400)], []);
  assert.equal(fork.kind, 'Fork');
  assert.equal(fork.color, 'w');
  assert.deepEqual(fork.targets, ['e8', 'h7']);
});

test('five arrows require at least five lines and Off retains the configured variations', () => {
  assert.equal(visibleLines(normalizePavilion({ arrows: 5, variations: 1 })), 5);
  assert.equal(visibleLines(normalizePavilion({ arrows: 0, variations: 3 })), 3);
});

test('the draw scan keeps history, verifies immediate stalemate and flags unproven repetition', () => {
  const stalemate = River.fromFEN('7k/5K2/8/6Q1/8/8/8/8 w - - 0 1');
  assert.ok(drawDoors(stalemate.hand).routes.some(route => route.kind === 'stalemate' &&
    route.pv[0] === 'g5g6' && route.forced));
  const cycle = River.fromPGN('1. Nf3 Nf6 2. Ng1 Ng8 3. Nf3 Nf6 *');
  const before = cycle.hand.fen();
  assert.deepEqual(drawWind(cycle.hand, [{ pv: ['f3g1', 'f6g8'] }]), [
    { kind: 'repetition', pv: ['f3g1', 'f6g8'], forced: false },
  ]);
  assert.equal(cycle.hand.fen(), before);
  cycle.play('f3g1');
  assert.deepEqual(drawDoors(cycle.hand).routes, [{ kind: 'repetition', pv: ['f6g8'], forced: true }]);
  cycle.play('f6g8');
  assert.equal(drawDoors(cycle.hand).current, 'repetition');
});

test('plans and review explanations point to actual pieces, squares and exchanges', () => {
  const river = new River();
  const plans = windPlans(river.hand);
  assert.deepEqual(plans.map(side => side.color), ['w', 'b']);
  assert.match(plans[1].plans[0].title, /b8/);
  assert.match(tilePurpose(river.play('g1f3')), /d4 and e5/);
  const fork = River.fromFEN('4k3/7q/8/3N4/8/8/8/4K3 w - - 0 1');
  assert.match(tilePurpose(fork.play('d5f6')), /checks the king while attacking the queen on h7/);
  const hanging = River.fromFEN('4k3/8/8/8/8/8/1q6/1R2K3 w - - 0 1');
  assert.equal(materialWind(hanging.hand.fen(), line('b1b2', 500)).material, 9);
  assert.equal(materialWind(hanging.hand.fen(), line('b1b2', 500, 5)), null);
});

test('opening lookups use position keys and identify only the matching legal move', () => {
  const river = new River();
  const book = new FlowerBook([{ fen: river.hand.fen(), move: 'e2e4', name: 'King’s Pawn Game', eco: 'B00' }]);
  assert.deepEqual(book.find(river.hand, 'e2e4'), { name: 'King’s Pawn Game', eco: 'B00' });
  assert.equal(book.find(river.hand, 'd2d4'), null);
  const later = River.fromPGN('1. Nf3 Nf6 2. Ng1 Ng8 *');
  assert.deepEqual(book.find(later.hand, 'e2e4'), book.find(river.hand, 'e2e4'));
  assert.throws(() => new FlowerBook([{ fen: river.hand.fen(), move: 'e2e5', name: 'Illegal', eco: 'B00' }]));
});

test('forking a game keeps the original future and supports keyboard-style navigation', () => {
  const river = River.fromPGN('[Event "Sample"]\n\n1. e4 e5 2. Nf3 Nc6 *');
  river.seek(2);
  const branch = river.fork(['f1c4', 'g8f6'], 1);
  assert.equal(branch.tiles[2].san, 'Bc4');
  assert.equal(river.tiles[2].san, 'Nf3');
  assert.equal(branch.index, 3);
  assert.equal(river.index, 2);
  branch.play('f8c5');
  assert.equal(branch.tiles[3].san, 'Bc5');
  assert.equal(river.tiles[3].san, 'Nc6');
  assert.match(river.pgn(), /2\. Nf3 Nc6/);
});

test('history preserves repetition and standard special moves', () => {
  const river = new River();
  for (const move of ['g1f3', 'g8f6', 'f3g1', 'f6g8', 'g1f3', 'g8f6', 'f3g1', 'f6g8']) river.play(move);
  assert.equal(river.hand.isThreefoldRepetition(), true);
  assert.match(handStatus(river.hand).note, /draw claim available/);
  assert.equal(river.position().tiles.length, 8);
  assert.equal(River.fromPGN('1. e4 h5 2. e5 d5 3. exd6 *').tiles.at(-1).isEnPassant(), true);
  assert.equal(River.fromFEN('4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1').play('e1g1').san, 'O-O');
  assert.equal(River.fromFEN('7k/P7/8/8/8/8/8/7K w - - 0 1').play('a7a8n').promotion, 'n');
  assert.throws(() => River.fromFEN('4k3/8/8/8/8/8/8/4K3 w K - 0 1'), /Castling rights/);
});

test('terminal, notation and evaluation formatting', () => {
  const river = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
  assert.deepEqual(handStatus(river.hand), { title: 'Checkmate', note: 'Black wins', ended: true });
  const variation = pearlLine(new River().hand.fen(), ['e2e4', 'e7e5', 'bad']);
  assert.deepEqual(variation.map(tile => tile.san), ['e4', 'e5']);
  assert.equal(displayFortune({ type: 'mate', value: 2 }, -1), '−M2');
});

test('the evaluation bar keeps a White perspective and reserves full width for mate', () => {
  const river = new River();
  assert.equal(fortuneGauge(river.hand, false), null);
  const centipawns = { type: 'cp', value: 250 };
  const whiteScore = fortuneGauge(river.hand, false, centipawns);
  assert.ok(whiteScore.whiteShare > 50 && whiteScore.whiteShare < 100);
  assert.equal(whiteScore.label, '+2.50');
  river.play('e2e4');
  const blackScore = fortuneGauge(river.hand, false, centipawns);
  assert.ok(blackScore.whiteShare > 0 && blackScore.whiteShare < 50);
  assert.equal(blackScore.label, '−2.50');
  assert.equal(fortuneGauge(river.hand, false, centipawns, 1).whiteShare, whiteScore.whiteShare);
  assert.equal(fortuneGauge(river.hand, false, { type: 'cp', value: 0 }).whiteShare, 50);
  assert.equal(fortuneGauge(river.hand, false, { type: 'mate', value: -3 }).whiteShare, 100);
  assert.deepEqual(fortuneGauge(river.hand, false, { type: 'mate', value: 2 }), {
    whiteShare: 0, label: '−M2', description: 'Black can force mate in 2', state: 'mate',
  });
});

test('on-board checkmate and draws take precedence over any engine score', () => {
  const blackMate = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
  const whiteMate = River.fromPGN('1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7# 1-0');
  const drawn = River.fromFEN('4k3/8/8/8/8/8/8/4K3 w - - 0 1');
  assert.deepEqual(fortuneGauge(blackMate.hand, true), {
    whiteShare: 0, label: 'Mate', description: 'Black wins by checkmate', state: 'mate',
  });
  assert.equal(fortuneGauge(whiteMate.hand, true).whiteShare, 100);
  assert.deepEqual(fortuneGauge(drawn.hand, true, { type: 'mate', value: 1 }), {
    whiteShare: 50, label: 'Draw', description: 'Draw', state: 'draw',
  });
});

test('spectrum classifies actual score losses and permits empty categories', () => {
  const entries = [line('e2e4', 100), line('d2d4', 87), line('c2c4', 76), line('g1f3', 29), line('a2a4', -29)];
  assert.deepEqual(fiveDragons(entries).map(entry => entry?.pv[0]), ['e2e4', 'c2c4', 'g1f3', 'a2a4', undefined]);
  assert.equal(classifyTile(entries[0], line('a2a3', -251)).label, 'Blunder');
  assert.equal(classifyTile(entries[0], entries[1]).label, 'Excellent');
  assert.equal(classifyTile(entries[0], entries[0], line('a2a3', -80)).label, 'Best');
});

test('clustered scores give distinct ranked examples without inventing a blunder', () => {
  const readings = [140, 133, 129, 128, 124, 123, 117, 116, 114, 110]
    .map((value, index) => line('move-' + index, value));
  const choices = fiveDragons(readings);
  assert.equal(choices[2].relative, true);
  assert.equal(choices[3].relative, true);
  assert.ok(choices[2].fieldRank < choices[3].fieldRank);
  assert.equal(new Set(choices.filter(Boolean).map(entry => entry.pv[0])).size, 4);
  assert.equal(choices[4], null);
});

test('mate allowed is a blunder and large losses in winning positions can be modest in context', () => {
  const alternative = line('f2f4', 900);
  const stillWinning = line('e2e4', 620);
  assert.ok(['Excellent', 'Good'].includes(classifyTile(alternative, stillWinning).label));
  assert.equal(classifyTile(line('d2d4', 35),
    { ...line('g2g4', 0), score: { type: 'mate', value: -1 } }).label, 'Blunder');
});

test('sacrifice screen requires an accepted, sustained sacrifice within a strong line', () => {
  const fen = '3r2k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1';
  const candidate = { ...line('d1d8', 120), pv: ['d1d8', 'd8d1', 'g1f1', 'h7h6'] };
  assert.equal(heavenlyHand(fen, [candidate, line('d1d2', -20)]), null);
  const working = { ...line('d1d3', 160), pv: ['d1d3', 'd8d3', 'h2h3', 'h7h6'] };
  assert.equal(heavenlyHand(fen, [working, line('d1d2', -20)]).confirmed, false);
  assert.equal(heavenlyHand(fen, [{ ...working, depth: 9 }, line('d1d2', -20)]).confirmed, false);
});

test('UCI parsing keeps exact scores and promotion moves', () => {
  assert.deepEqual(readJade('info depth 15 seldepth 18 multipv 2 score mate -3 nodes 18447 pv a7a8n e8e7'),
    { depth: 15, rank: 2, score: { type: 'mate', value: -3 }, nodes: 18447, pv: ['a7a8n', 'e8e7'] });
  assert.equal(readJade('info depth 15 multipv 1 score cp 80 lowerbound pv a7a8q'), null);
});

class TestWorker extends EventTarget {
  send(text) { this.dispatchEvent(new MessageEvent('message', { data: text })); }
  postMessage(command) {
    this.commands.push(command);
    if (command === 'uci') queueMicrotask(() => this.send('uciok'));
    if (command === 'isready') queueMicrotask(() => this.send('readyok'));
  }
  commands = [];
  terminate() {}
}

test('an interrupted UCI search flushes before reuse and drops its later output', async () => {
  const worker = new TestWorker();
  const jade = new Jade('', () => worker);
  const aborter = new AbortController();
  const progress = [];
  const pending = jade.search({ position: new River().position(), count: 2, depth: 15, time: 1000, hash: 16,
    signal: aborter.signal, progress: entries => progress.push(entries) });
  const rejected = assert.rejects(pending, { name: 'AbortError' });
  await new Promise(resolve => setImmediate(resolve));
  worker.send('info depth 4 multipv 1 score cp 36 pv e2e4');
  worker.send('info depth 4 multipv 2 score cp 20 pv d2d4');
  aborter.abort();
  worker.send('info depth 5 multipv 1 score cp 19 pv g1f3');
  worker.send('bestmove e2e4');
  await rejected;
  assert.deepEqual(progress.map(entries => entries.length), [1, 2]);
  assert.equal(worker.commands.at(-1), 'stop');
});

test('MultiPV keeps the last coherent ordered round after duplicate, restarted and off-root replies', async () => {
  const worker = new TestWorker();
  const jade = new Jade('', () => worker);
  const search = jade.search({ position: new River().position(), count: 2, depth: 15, time: 1000, hash: 16,
    roots: ['e2e4', 'd2d4'], signal: new AbortController().signal });
  await new Promise(resolve => setImmediate(resolve));
  const info = (depth, rank, code, bound = '') => worker.send('info depth ' + depth + ' multipv ' + rank + ' score cp 20 ' + bound + ' pv ' + code);
  info(5, 1, 'e2e4'); info(5, 2, 'd2d4');
  info(6, 1, 'e2e4'); info(6, 2, 'e2e4'); info(6, 2, 'd2d4');
  info(7, 1, 'e2e4'); info(7, 1, 'e2e4', 'lowerbound'); info(7, 2, 'd2d4');
  info(8, 1, 'e2e4'); info(8, 2, 'g1f3');
  info(9, 2, 'd2d4'); info(9, 1, 'e2e4');
  worker.send('bestmove e2e4');
  assert.deepEqual((await search).map(line => [line.depth, line.pv[0]]), [[5, 'e2e4'], [5, 'd2d4']]);
});

test('saved settings use bounded values and Auto is the default', () => {
  assert.equal(normalizePavilion({ mode: 'invalid' }).mode, 'auto');
  assert.equal(windBudget(normalizePavilion({ mode: 'custom', depth: 300, seconds: 0 })).depth, 32);
  assert.equal(windBudget(normalizePavilion({ mode: 'custom', time: 2000, seconds: 0 })).time, 1000);
  assert.equal(normalizePavilion({ darkTile: '#8D5A96', pieceSize: 145 }).darkTile, '#8d5a96');
  assert.equal(normalizePavilion({ darkTile: 'invalid', pieceSize: 145 }).pieceSize, 100);
  assert.ok(windBudget(normalizePavilion()).previewTime < 500);
});


test('arrow geometry keeps shared targets, flipped positions and promotions stable', () => {
  const routes = arrowRoutes([
    { code: 'd2d4', tone: 'best' }, { code: 'd3d4', tone: 'alt' },
    { code: 'e2e4', tone: 'alternate' }, { code: 'e7e8q', tone: 'best' },
    { code: 'e7e8r', tone: 'alt' }, { code: 'a1a1' }, { code: 'bad' },
  ], false);
  assert.equal(routes.length, 4);
  assert.notDeepEqual(routes[0].badge, routes[1].badge);
  assert.ok(routes.every(route => !route.d.includes('NaN') && route.d.endsWith('Z')));
  assert.notEqual(arrowRoutes([{ code: 'd2d4' }], true)[0].d, routes[0].d);
});

test('PGN identities use a recognised provider and admit safe portrait URLs', () => {
  const chess = River.fromPGN('[Site "Chess.com"]\n[White "ExampleUser"]\n[WhiteElo "1390"]\n[Black "OtherPlayer"]\n\n1. e4 *');
  assert.deepEqual(seatsFor(chess.headers)[0], {
    color: 'White', name: 'ExampleUser', rating: '1390', handle: 'exampleuser', portrait: '',
  });
  assert.equal(seatsFor({ Site: 'chess.com.example.org', White: 'ExampleUser' })[0].handle, '');
  assert.equal(safePortrait('https://images.chesscomfiles.com/portrait.jpg'), 'https://images.chesscomfiles.com/portrait.jpg');
  assert.equal(safePortrait('http://images.chesscomfiles.com/portrait.jpg'), '');
  assert.equal(safePortrait('https://images.chesscomfiles.com@evil.example/portrait.jpg'), '');
});

test('review separates measurable move reasons from missing evidence', () => {
  const river = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
  const move = river.tiles[2];
  const best = line('d2d4', 0);
  const played = { depth: 14, pv: ['g2g4', 'd8h4'], score: { type: 'mate', value: -1 } };
  assert.match(gradeReason({ best, played }, move), /Qh4#/);
  assert.match(gradeReason(undefined, move), /sufficient depth/);
  assert.equal(handPhase(new River().hand), 'Opening');
  assert.equal(handPhase(River.fromFEN('7k/P7/8/8/8/8/8/7K w - - 0 1').hand), 'Endgame');
  assert.equal(ledgerAccuracy([{ pointLoss: 0 }, {}]), '100.0');
  assert.ok(+ledgerAccuracy([{ pointLoss: .1 }, { pointLoss: .3 }]) < 100);
  assert.equal(ledgerAccuracy([]), null);
});


test('one legal move is Forced even without a usable engine score', () => {
  const river = River.fromFEN('7k/8/6KQ/8/8/8/8/8 b - - 0 1');
  assert.deepEqual(river.hand.moves(), ['Kg8']);
  assert.equal(classifyTile(null, null, null, false, river.hand.moves().length).label, 'Forced');
  const move = river.play('h8g8');
  assert.match(gradeReason({ label: 'Forced' }, move), /only legal move/);
  assert.equal(ledgerAccuracy([{ label: 'Forced', pointLoss: 0 }]), null);
  const blunder = { label: 'Blunder', pointLoss: .35 };
  assert.equal(ledgerAccuracy([{ label: 'Forced', pointLoss: 0 }, blunder]), ledgerAccuracy([blunder]));
});

test('practically tied moves are Best and losing mates are graded by survival distance', () => {
  assert.equal(classifyTile(line('e2e4', 30), line('d2d4', 26)).label, 'Best');
  const mate = (code, value) => ({ depth: 15, pv: [code], score: { type: 'mate', value } });
  const earlierMate = classifyTile(mate('e1f1', -7), mate('e1d1', -2));
  assert.equal(earlierMate.label, 'Good');
  assert.equal(earlierMate.pointLoss, 0);
  assert.ok(earlierMate.conversionLoss > 0);
});

test('accuracy penalises competitive loss rather than grade labels', () => {
  const floor = grades => Number(ledgerAccuracy(grades));
  const mistake = { label: 'Mistake', pointLoss: .13 };
  const blunder = { label: 'Blunder', pointLoss: .32 };
  const best = { label: 'Best', pointLoss: 0 };
  assert.ok(floor([mistake, mistake, mistake]) <= 58);
  assert.ok(floor([blunder, blunder]) <= 30);
  assert.ok(floor([best, best, blunder]) < (100 + 100 + 30) / 3);
  assert.equal(floor([blunder]), floor([{ ...blunder, label: 'Miss' }]));
  assert.equal(floor([best, best]), 100);
});

test('review arrows follow the played branch for the reply and omit nonexistent alternatives', () => {
  const game = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
  const move = game.tiles[2];
  const entry = {
    label: 'Blunder', best: { pv: ['d2d4', 'e5d4'] }, played: { pv: ['g2g4', 'd8h4'] },
  };
  assert.deepEqual(reviewArrows(entry, move).map(({ label, code }) => [label, code]),
    [['P', 'g2g4'], ['B', 'd2d4'], ['R', 'd8h4']]);
  assert.deepEqual(reviewArrows(entry, move, true).map(({ code }) => code), ['d2d4']);
  assert.deepEqual(reviewArrows({ ...entry, label: 'Best' }, move).map(({ label }) => label), ['P', 'R']);
  assert.deepEqual(reviewArrows(entry, game.tiles[3]).map(({ label }) => label), ['P']);
});

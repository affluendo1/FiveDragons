import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { River } from '../pavilion/hand.js';
import { createPieceHistory } from '../pavilion/piece-history.js';
import { createReviewDiagnostics, reviewSearchDetails } from '../pavilion/review-diagnostics.js';
import { candidateLabel, quietFork } from '../scripts/connected-candidate.mjs';
import { rateLedger, verificationAllowance } from '../pavilion/ledger-pass.js';

const comparative = River.fromPGN(readFileSync('tests/fixtures/connected-coach/comparative.pgn', 'utf8'));

test('automatic and manual verification cannot spend the same follow-up time twice', () => {
  const auto = verificationAllowance(850);
  assert.deepEqual([auto(850), auto(850), auto(430)], [850, 430, 0]);
  const manual = verificationAllowance(1800, true);
  assert.deepEqual([manual(1800), manual(1800), manual(430), manual(1)], [1800, 1800, 430, 0]);
});

test('stable identity tracks the whole comparative prefix and hides future branch information', () => {
  const history = createPieceHistory(comparative.root, comparative.tiles);
  for (const [index, move] of comparative.tiles.entries()) {
    const view = history.view(index + 1);
    const expected = new Chess(move.after).board().flat().filter(Boolean);
    assert.deepEqual(Object.keys(view.board).sort(), expected.map(p => p.square).sort());
    for (const piece of expected) assert.equal(view.board[piece.square].role, piece.type);
    assert.equal(new Set(Object.values(view.board).map(piece => piece.id)).size, expected.length);
  }
  const fork = history.fork(34, ['e5g7']);
  assert.equal(fork.plies, 35);
  assert.notDeepEqual(fork.view(35).prefix, history.view(35).prefix);
  assert.throws(() => fork.moveAt(36), RangeError);
  assert.throws(() => createPieceHistory(comparative.root, [comparative.tiles[1]]), /diverges/);
});

test('piece history tracks castling rook, underpromotion lineage and en passant capture square', () => {
  const castle = createPieceHistory('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', ['O-O', 'O-O-O']);
  assert.equal(castle.view(2).board.f1.id, 'w:h1');
  assert.equal(castle.view(2).board.d8.id, 'b:a8');
  const promoted = createPieceHistory('k7/6P1/8/8/8/8/8/7K w - - 0 1', ['g8=N']);
  assert.deepEqual(promoted.moveAt(1).piece, { id: 'w:g7', color: 'w', role: 'n' });
  const ep = createPieceHistory('k7/8/8/8/3Pp3/8/8/7K b - d3 0 2', ['exd3']);
  assert.equal(ep.moveAt(1).capture.piece.id, 'w:d4');
  assert.equal(ep.view(1).board.d4, undefined);
});

test('trial and activated grading require comparable scope and preserve exact reported checkmate', () => {
  const move = comparative.tiles[34];
  const field = [
    { rank: 1, depth: 18, score: { type: 'cp', value: 437, wdl: [1000, 0, 0] }, pv: ['d3c5', 'd7e7', 'd1f3'] },
    { rank: 2, depth: 18, score: { type: 'cp', value: 89, wdl: [348, 652, 0] }, pv: ['e5g7', 'd7f5'] },
  ];
  const meta = { move, index: 35, legalMoves: new Chess(move.before).moves().length, rating: 516 };
  const grade = rateLedger(meta, field, undefined, true, true);
  assert.equal(grade.label, 'Great');
  assert.equal(grade.resource, 'capture-and-discovered-threat');
  const entry = rateLedger(meta, field, undefined, true, false);
  assert.equal(entry.label, 'Best');
  assert.deepEqual(candidateLabel({ ...entry, constrained: false }, meta, field), { label: 'Great', reason: 'capture-and-discovered-threat' });
  assert.equal(candidateLabel({ ...entry, constrained: true }, meta, field).label, 'Best');
  assert.equal(candidateLabel({ ...entry, provisional: true }, meta, field).label, 'Best');
  assert.equal(candidateLabel({ label: 'Catastrophe', beforeChance: .05 }, meta, field).label, 'Blunder');
  assert.equal(candidateLabel({ label: 'Catastrophe', beforeChance: .4 }, meta, field).label, 'Catastrophe');
  assert.equal(candidateLabel({ label: 'Forced' }, meta, field).label, 'Forced');
  assert.equal(quietFork(comparative.tiles[27].before, 'd8d4').type, 'quiet-fork');
});

test('diagnostics are bounded snapshots with explicit root/scope and no player data', () => {
  const logs = createReviewDiagnostics(2);
  const id = logs.next();
  const event = reviewSearchDetails({ id, review: 1, fen: 'fen',
    position: { gameIndex: 5, root: 'start', tiles: ['e2e4'], headers: { White: 'Private' } },
    count: 2, depth: 18, time: 400, roots: ['f1c4'], lane: 1, threads: 1, hash: 16, engine: { version: '18' } });
  logs.record({ id: 0 }); logs.record(event); logs.record({ id: 2 });
  const saved = logs.read();
  assert.equal(saved.length, 2);
  assert.equal(saved[0].requested.scope, 'restricted');
  assert.equal(saved[0].position, 'fen');
  assert.equal(saved[0].root, 'start');
  assert.equal(saved[0].perspective, 'root-side-to-move');
  assert.doesNotMatch(JSON.stringify(saved), /Private|e2e4|headers/);
  saved[0].position = 'elsewhere';
  assert.equal(logs.read()[0].position, 'fen');
});

test('comparative fixture preserves only the reconstructed 40-ply game', () => {
  const pgn = readFileSync('tests/fixtures/connected-coach/comparative.pgn', 'utf8');
  const game = River.fromPGN(pgn);
  assert.equal(game.tiles.length, 40);
  assert.equal(game.tiles[36].san, 'Nxd7');
  assert.equal(game.tiles[39].san, 'Rxd7');
  assert.equal(game.headers.Result, '*');
});

test('recorded material interval distinguishes gross queen capture from the net end of the observed exchange', () => {
  const history = createPieceHistory(comparative.root, comparative.tiles);
  assert.equal(history.materialBetween(36, 37).netWhite, 9);
  const trade = history.materialBetween(36, 40);
  assert.equal(trade.whiteCaptured, 12);
  assert.equal(trade.blackCaptured, 8);
  assert.equal(trade.netWhite, 4);
  assert.deepEqual(trade.steps.map(step => step.netWhite), [9, 4, 7, 4]);
  assert.throws(() => history.materialBetween(40, 36), RangeError);
  for (const ply of [36, 37, 38, 39]) assert.equal(history.recordedQueenExchangeAt(ply), null);
  const observed = history.recordedQueenExchangeAt(40);
  assert.equal(observed.scope, 'observed-interval');
  assert.equal(observed.netWhite, 4);
  assert.deepEqual(observed.codes, comparative.tiles.slice(36).map(move => move.lan));
  assert.equal(history.fork(39, [comparative.tiles[39].lan]).recordedQueenExchangeAt(40), null);
});

test('review comparison diagnoses reconstructed scores separately from same-root and terminal proofs', async () => {
  const { reviewDecisionDetails } = await import('../pavilion/review-diagnostics.js');
  const [move] = comparative.tiles;
  const meta = { move, index: 1, legalMoves: 20 };
  const root = { depth: 14, score: { type: 'cp', value: 25 }, pv: ['d2d4'] };
  const child = { depth: 11, score: { type: 'cp', value: -20, wdl: [200, 700, 100] }, pv: ['c7c6'] };
  const quick = rateLedger(meta, [root], child);
  assert.deepEqual(quick.played.score, { type: 'cp', value: 20, wdl: [100, 700, 200] });
  assert.deepEqual(reviewDecisionDetails(quick).comparison,
    { playedSource: 'reconstructed-child', depthDifference: 2, rootScope: 'unrestricted' });
  const direct = rateLedger(meta, [root, { ...root, pv: [move.lan] }], child, true, false);
  assert.deepEqual(reviewDecisionDetails(direct).comparison,
    { playedSource: 'root-search', depthDifference: 0, rootScope: 'restricted' });
  const game = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
  const mate = rateLedger({ move: game.tiles[3], legalMoves: 30, terminal: 'mate' });
  assert.equal(reviewDecisionDetails(mate).comparison.playedSource, 'terminal-board');
  assert.equal(mate.label, 'Best');
});

test('an exact historical attack can link to a later capture without implying a material windfall', () => {
  const history = createPieceHistory(comparative.root, comparative.tiles);
  const view = history.evidenceAt(37);
  const event = view.eventAt(37);
  assert.equal(event.capture.piece.role, 'q');
  const link = view.captureLink(event.piece.id, event.capture.piece.id, 35, 37);
  assert.equal(link.kind, 'persistent-attack-and-capture');
  assert.deepEqual([link.relation.fromPly, link.relation.throughPly], [35, 36]);
  assert.equal(link.relation.scope, 'geometric');
  assert.equal(link.scope, 'legal');
  assert.equal(Object.hasOwn(link, 'netGain'), false);
  assert.equal(history.evidenceAt(36).includes(event), false);
  assert.throws(() => history.evidenceAt(36).eventAt(37), /beyond/);
  const alternate = history.fork(34, ['e5g7']).evidenceAt(35);
  assert.equal(alternate.includes(view.eventAt(34)), true);
  assert.equal(alternate.includes(view.eventAt(35)), false);
  assert.equal(view.includes(alternate.eventAt(35)), false);
  assert.equal(alternate.eventAt(35).origin, 'experimental');
  assert.equal(alternate.eventAt(34).origin, 'recorded');
  const repeated = history.fork(34, [comparative.tiles[34].lan]).evidenceAt(35);
  assert.equal(repeated.includes(view.eventAt(35)), false);
});

test('an interrupted attack does not qualify as continuous even if restored before capture', () => {
  const root = '7k/8/8/8/b7/8/8/R6K w - - 0 1';
  const history = createPieceHistory(root, ['Rb1', 'Kh7', 'Ra1', 'Kh8', 'Rxa4']);
  const view = history.evidenceAt(5);
  assert.equal(view.captureLink('w:a1', 'b:a4', 0, 5), null);
  assert.ok(view.captureLink('w:a1', 'b:a4', 3, 5));
});

test('historical event membership rejects a forged payload even at the correct branch address', () => {
  const history = createPieceHistory(comparative.root, comparative.tiles);
  const view = history.evidenceAt(37);
  const event = view.eventAt(37);
  assert.ok(view.includes(structuredClone(event)));
  assert.equal(view.includes({ ...event, capture: { ...event.capture, piece: { ...event.capture.piece, role: 'p' } } }), false);
  assert.equal(view.includes({ ...event, netGain: 9 }), false);
  assert.equal(view.includes({ ...event, scope: 'verified' }), false);
  assert.equal(view.includes({ ...event, branch: event.branch.slice(1) }), false);
});

test('geometric defence and attack intervals carry their own exact prefix and reject backwards ranges', () => {
  const history = createPieceHistory('7k/8/8/8/b7/8/P7/R6K w - - 0 1', []);
  const view = history.evidenceAt(0);
  const [defence] = view.relationIntervals('w:a1', 'w:a2');
  assert.equal(defence.relation, 'defence');
  assert.equal(defence.scope, 'geometric');
  assert.deepEqual(defence.branch, []);
  assert.equal(defence.historyRoot.fen, history.root);
  assert.deepEqual(view.relationIntervals('w:a1', 'b:a4'), []);
  const trade = createPieceHistory(comparative.root, comparative.tiles).evidenceAt(37);
  const event = trade.eventAt(37);
  const link = trade.captureLink(event.piece.id, event.capture.piece.id, 35, 37);
  assert.equal(link.relation.relation, 'attack');
  assert.equal(link.relation.branch.length, 36);
  assert.throws(() => trade.relationIntervals(event.piece.id, event.capture.piece.id, 36, 35), /backwards/);
});

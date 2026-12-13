import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { River } from '../pavilion/hand.js';
import { createPieceHistory } from '../pavilion/piece-history.js';
import { createReviewDiagnostics, reviewSearchDetails } from '../pavilion/review-diagnostics.js';
import { candidateLabel, quietFork } from '../scripts/connected-candidate.mjs';
import { rateLedger } from '../pavilion/ledger-pass.js';

const comparative = River.fromPGN(readFileSync('tests/fixtures/connected-coach/comparative.pgn', 'utf8'));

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

test('offline grading trials require comparable scope and preserve exact reported checkmate', () => {
  const move = comparative.tiles[34];
  const field = [
    { rank: 1, depth: 18, score: { type: 'cp', value: 437, wdl: [1000, 0, 0] }, pv: ['d3c5', 'd7e7', 'd1f3'] },
    { rank: 2, depth: 18, score: { type: 'cp', value: 89, wdl: [348, 652, 0] }, pv: ['e5g7', 'd7f5'] },
  ];
  const meta = { move, index: 35, legalMoves: new Chess(move.before).moves().length, rating: 516 };
  const entry = rateLedger(meta, field, undefined, true, true);
  assert.equal(entry.label, 'Best');
  assert.deepEqual(candidateLabel(entry, meta, field), { label: 'Great', reason: 'capture-and-discovered-threat' });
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
});

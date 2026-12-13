import { Chess } from 'chess.js';

const materialValue = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const identity = ({ color, square }) => color + ':' + square;

// Build a provenance index from a validated starting position and exact
// moves. Each piece retains its starting square ID through promotion.
export function createPieceHistory(initialFen, moves) {
  const board = new Chess(initialFen);
  const root = board.fen();
  const live = new Map(board.board().flat().filter(Boolean).map(piece => [piece.square,
    { id: identity(piece), color: piece.color, role: piece.type }]));
  const initial = [...live].map(([square, piece]) => ({ square, ...piece }));
  const events = [];
  const prefix = [];

  function apply(target, event) {
    if (event.capture) target.delete(event.capture.square);
    if (event.rook) {
      target.delete(event.rook.from);
      target.set(event.rook.to, event.rook.piece);
    }
    target.delete(event.from);
    target.set(event.to, event.piece);
  }

  function walk(through) {
    const target = new Map(initial.map(({ square, ...piece }) => [square, piece]));
    for (let index = 0; index < through; index++) apply(target, events[index]);
    return target;
  }

  for (const input of moves) {
    if (typeof input !== 'string' && input.before !== board.fen()) throw new Error('History diverges before the move');
    const move = board.move(typeof input === 'string' ? input : input.lan);
    if (typeof input !== 'string' && move.after !== input.after) throw new Error('History diverges after the move');
    const piece = live.get(move.from);
    const captureSquare = move.isEnPassant() ? move.to[0] + move.from[1] : move.to;
    const capture = move.captured && { square: captureSquare, piece: live.get(captureSquare) };
    let rook;
    if (move.isKingsideCastle() || move.isQueensideCastle()) {
      const kingSide = move.isKingsideCastle(), rank = move.from[1];
      const from = (kingSide ? 'h' : 'a') + rank;
      rook = { from, to: (kingSide ? 'f' : 'd') + rank, piece: live.get(from) };
    }
    if (!piece || capture && !capture.piece || rook && !rook.piece) throw new Error('Piece identity could not be replayed');
    const event = { ply: events.length + 1, from: move.from, to: move.to,
      piece: { ...piece, role: move.promotion ?? piece.role }, previousRole: piece.role,
      ...(capture && { capture }), ...(rook && { rook }) };
    apply(live, event);
    prefix.push(move.lan);
    events.push(event);
  }

  function validate(ply) {
    if (!Number.isInteger(ply) || ply < 0 || ply > events.length) throw new RangeError('Invalid history ply');
  }
  return {
    root,
    plies: events.length,
    view(ply) {
      validate(ply);
      return structuredClone({
        root, ply, prefix: prefix.slice(0, ply), latest: events[ply - 1],
        board: Object.fromEntries(walk(ply)),
      });
    },
    moveAt(ply) {
      validate(ply);
      return structuredClone(events[ply - 1]);
    },
    materialBetween(fromPly, throughPly) {
      validate(fromPly);
      validate(throughPly);
      if (fromPly > throughPly) throw new RangeError('Material interval runs backwards');
      let netWhite = 0;
      let whiteCaptured = 0, blackCaptured = 0;
      const steps = events.slice(fromPly, throughPly).flatMap(event => {
        const captured = event.capture ? materialValue[event.capture.piece.role] : 0;
        const promotion = materialValue[event.piece.role] - materialValue[event.previousRole];
        if (!captured && !promotion) return [];
        if (event.piece.color === 'w') whiteCaptured += captured;
        else blackCaptured += captured;
        netWhite += (event.piece.color === 'w' ? 1 : -1) * (captured + promotion);
        return [{ ply: event.ply, captured, promotion, netWhite }];
      });
      // This is an observed interval. A score for an unresolved game line
      // does not establish whether the exchange is over or the gain is forced.
      return { root, fromPly, throughPly, whiteCaptured, blackCaptured, netWhite, steps };
    },
    fork(ply, continuation) {
      validate(ply);
      return createPieceHistory(root, [...prefix.slice(0, ply), ...continuation]);
    },
  };
}

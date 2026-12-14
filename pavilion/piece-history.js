import { Chess } from 'chess.js';

const materialValue = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const identity = ({ color, square }) => color + ':' + square;

// Compare the complete evidence payload, not just its branch address. Object
// property order is immaterial; arrays (including prefixes) are ordered.
function exactEvidence(left, right) {
  if (left === right) return true;
  if (!left || !right || typeof left !== 'object' || typeof right !== 'object' ||
      Array.isArray(left) !== Array.isArray(right)) return false;
  if (Array.isArray(left) && left.length !== right.length) return false;
  const keys = Object.keys(left);
  return keys.length === Object.keys(right).length &&
    keys.every(key => Object.hasOwn(right, key) && exactEvidence(left[key], right[key]));
}

// Build a provenance index from a validated starting position and exact
// moves. Each piece retains its starting square ID through promotion.
export function createPieceHistory(initialFen, moves, { recordedThrough = moves.length } = {}) {
  if (!Number.isInteger(recordedThrough) || recordedThrough < 0 || recordedThrough > moves.length)
    throw new RangeError('Invalid recorded prefix length');
  const board = new Chess(initialFen);
  const root = board.fen();
  const live = new Map(board.board().flat().filter(Boolean).map(piece => [piece.square,
    { id: identity(piece), color: piece.color, role: piece.type }]));
  const initial = [...live].map(([square, piece]) => ({ square, ...piece }));
  const events = [];
  const prefix = [];
  const positions = [root];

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
    positions.push(move.after);
    prefix.push(move.lan);
    events.push(event);
  }

  function validate(ply) {
    if (!Number.isInteger(ply) || ply < 0 || ply > events.length) throw new RangeError('Invalid history ply');
  }
  function evidenceAt(through) {
    validate(through);
    const historyRoot = Object.freeze({ version: 1, fen: root });
    const branch = Object.freeze(prefix.slice(0, through));
    const inScope = ply => {
      validate(ply);
      if (ply > through) throw new RangeError('Ply is beyond the evidence view');
    };
    const originAt = ply => ply <= recordedThrough ? 'recorded' : 'experimental';
    const eventAt = ply => {
      inScope(ply);
      const event = events[ply - 1];
      return event && structuredClone({
        ...event, id: ply + ':' + prefix[ply - 1], kind: event.capture ? 'capture' : 'move',
        scope: 'legal', origin: originAt(ply), historyRoot, branch: prefix.slice(0, ply),
      });
    };

    function relationIntervals(attacker, target, fromPly = 0, endPly = through) {
      inScope(fromPly);
      inScope(endPly);
      if (fromPly > endPly) throw new RangeError('Relation interval runs backwards');
      if (attacker === target) return [];
      const board = walk(fromPly);
      const intervals = [];
      let interval;
      for (let ply = fromPly; ply <= endPly; ply++) {
        if (ply > fromPly) apply(board, events[ply - 1]);
        const from = [...board].find(([, piece]) => piece.id === attacker)?.[0];
        const to = [...board].find(([, piece]) => piece.id === target)?.[0];
        const active = from && to && new Chess(positions[ply]).attackers(to, board.get(from).color).includes(from);
        if (active) {
          if (!interval) {
            interval = { fromPly: ply, throughPly: ply, attacker, target, scope: 'geometric',
              relation: board.get(from).color === board.get(to).color ? 'defence' : 'attack' };
            intervals.push(interval);
          }
          interval.throughPly = ply;
        } else interval = undefined;
      }
      return intervals.map(interval => ({
        ...interval, historyRoot, branch: prefix.slice(0, interval.throughPly),
        origin: originAt(interval.throughPly),
      }));
    }

    function captureLink(attacker, target, earlierPly, capturePly) {
      inScope(earlierPly);
      inScope(capturePly);
      const capture = eventAt(capturePly);
      if (earlierPly >= capturePly || capture?.piece.id !== attacker || capture.capture?.piece.id !== target) return null;
      const last = relationIntervals(attacker, target, earlierPly, capturePly)
        .find(interval => interval.fromPly === earlierPly && interval.throughPly === capturePly - 1);
      return last ? { kind: 'persistent-attack-and-capture', relation: last, capture, scope: 'legal' } : null;
    }

    function recaptureAt(ply) {
      inScope(ply);
      if (ply < 2) return null;
      const prior = events[ply - 2], current = events[ply - 1];
      if (!prior.capture || current.capture?.piece.id !== prior.piece.id) return null;
      return { kind: 'immediate-recapture', scope: 'legal', previous: eventAt(ply - 1), current: eventAt(ply) };
    }

    return {
      historyRoot, branch, through, eventAt, relationIntervals, captureLink, recaptureAt,
      includes(event) {
        return Number.isInteger(event?.ply) && event.ply > 0 && event.ply <= through &&
          exactEvidence(eventAt(event.ply), event);
      },
    };
  }

  function materialBetween(fromPly, throughPly) {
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
    return { root, fromPly, throughPly, whiteCaptured, blackCaptured, netWhite, steps };
  }

  // Bound the observation by capture of the original queen-taker. The
  // observed material change says nothing about subsequent play or force.
  function recordedQueenExchangeAt(throughPly) {
    validate(throughPly);
    if (throughPly < 4 || throughPly > recordedThrough) return null;
    const window = events.slice(throughPly - 4, throughPly);
    const [first, , , last] = window;
    if (first.capture?.piece.role !== 'q' || last.capture?.piece.id !== first.piece.id ||
        window.some(event => !event.capture || event.previousRole !== event.piece.role)) return null;
    return { kind: 'recorded-queen-exchange', scope: 'observed-interval',
      ...materialBetween(throughPly - window.length, throughPly),
      start: positions[throughPly - window.length], end: positions[throughPly],
      codes: prefix.slice(throughPly - window.length, throughPly),
      captures: window.map(event => ({ by: event.piece.color, role: event.capture.piece.role })) };
  }

  return {
    root,
    evidenceAt,
    materialBetween,
    recordedQueenExchangeAt,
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
    fork(ply, continuation) {
      validate(ply);
      return createPieceHistory(root, [...prefix.slice(0, ply), ...continuation],
        { recordedThrough: Math.min(recordedThrough, ply) });
    },
  };
}

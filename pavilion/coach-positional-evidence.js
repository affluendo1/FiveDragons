import { Chess } from 'chess.js';
import { isPassed, recaptures, turnAs } from './coach-board.js';
import { inspectMove } from './chess-evidence.js';
import { positionFeatures } from './position-evidence.js';
import { tileWorth } from './seats-bar.js';

export const centralSquares = ['d4', 'e4', 'd5', 'e5'];
const other = color => color === 'w' ? 'b' : 'w';
const identity = ({ type, color, square }) => ({ role: type, color, square });
const distance = (a, b) => Math.max(Math.abs(a.charCodeAt(0) - b.charCodeAt(0)), Math.abs(a[1] - b[1]));

// These witnesses describe a change on the two replayed boards. Geometric
// coverage does not establish that a future move is legal, safe or forced.
export function positionalWitness(before, after, move, { tacticalOnly = false } = {}) {
  const { from, to, color } = move;
  const enemy = other(color);
  const pieces = after.board().flat().filter(Boolean);
  const mover = identity({ ...after.get(to), square: to });
  const covers = square => after.attackers(square, color).includes(to);
  const covered = square => before.attackers(square, color).includes(from);
  const added = square => covers(square) && !covered(square);
  const witness = (kind, fields = {}, scope = 'geometric') => ({ kind, scope, mover, ...fields });

  if (before.isCheck()) {
    const motif = inspectMove(move, before, after).find(item => item.id === 'interposition');
    if (motif) return witness('block-check', { checker: identity(motif.targets[0]) }, 'legal');
    const king = before.findPiece({ type: 'k', color })[0];
    const checkers = before.attackers(king, enemy);
    if (move.piece === 'k' && !move.captured) return witness('king-evades-check', checkers.length === 1
      ? { checker: identity({ ...before.get(checkers[0]), square: checkers[0] }) } : {}, 'legal');
    if (move.captured) {
      const square = move.isEnPassant() ? to[0] + from[1] : to;
      if (checkers.includes(square))
        return witness('takes-checker', { captured: { role: move.captured, color: enemy, square } }, 'legal');
    }
  }

  const contacts = pieces.filter(piece => piece.color === enemy && piece.type !== 'k' && added(piece.square));
  const opponents = [...contacts].sort((a, b) => tileWorth[b.type] - tileWorth[a.type]);
  const major = opponents.find(piece => tileWorth[piece.type] > tileWorth[mover.role]);
  const saved = !move.captured && tileWorth[mover.role] > 1 &&
    before.isAttacked(from, enemy) && !after.isAttacked(to, enemy);
  if (saved && major)
    return witness('retreat-with-attack', { target: identity(major) });
  for (const target of pieces.filter(piece => piece.color === enemy && 'rnqb'.includes(piece.type))) {
    const previous = before.attackers(target.square, color);
    const slider = after.attackers(target.square, color).find(square => square !== to &&
      'brq'.includes(after.get(square).type) && before.get(square)?.type === after.get(square).type &&
      before.get(square)?.color === color && !previous.includes(square));
    if (slider && tileWorth[target.type] >= 3 && (!major || tileWorth[target.type] > tileWorth[major.type]))
      return witness('discovered-pressure', { target: identity(target), slider: identity({ ...after.get(slider), square: slider }) });
  }
  if (major) return witness('new-attack', { target: identity(major) });

  const backRank = color === 'w' ? '1' : '8';
  const developing = 'nb'.includes(move.piece) && from[1] === backRank && to[1] !== backRank;
  const advancesSupport = piece => move.piece === 'p' &&
    (color === 'w' ? Number(piece.square[1]) >= 5 : Number(piece.square[1]) <= 4);
  const guardContext = piece => ({
    central: developing && centralSquares.includes(piece.square), advanced: advancesSupport(piece),
    previousGuards: before.attackers(piece.square, color),
  });

  // A defender matters here only if it can legally take back after a legal
  // opposing capture. This avoids treating a pinned piece as a resource.
  const defenceTargets = pieces.filter(piece => piece.color === color && piece.type !== 'k' &&
    piece.square !== to && added(piece.square) && after.isAttacked(piece.square, enemy));
  if (defenceTargets.length) {
    for (const piece of defenceTargets.sort((a, b) => tileWorth[b.type] - tileWorth[a.type])) {
      const capture = after.attackers(piece.square, enemy).flatMap(square => after.moves({ square, verbose: true }))
        .find(take => take.captured && !take.isEnPassant() && take.to === piece.square &&
          new Chess(take.after).moves({ square: to, verbose: true })
            .some(reply => reply.captured && reply.to === take.to));
      if (capture) return witness('new-defender', { target: identity(piece), taker: capture.piece,
        reply: capture.lan, recaptureFrom: to, ...(piece.type === 'p' && guardContext(piece)) }, 'conditional');
    }
  }
  if (saved) return witness('retreat-from-attack');
  if (tacticalOnly) return null;

  if (move.isKingsideCastle() || move.isQueensideCastle())
    return witness('castle', { side: move.isKingsideCastle() ? 'king' : 'queen' }, 'legal');
  if ('brq'.includes(move.piece)) {
    const pin = inspectMove(move, before, after).find(item => item.id === 'pin' && item.subtype === 'absolute');
    if (pin) return witness('pin-to-king', { target: identity(pin.targets[0]) }, 'legal');
  }
  if (move.piece === 'p') {
    const pawn = after.get(to);
    if (isPassed(after, { ...pawn, square: to })) return witness('passed-pawn', {
      alreadyPassed: isPassed(before, { ...before.get(from), square: from }),
    });
  }

  const centre = centralSquares.filter(square => !before.isAttacked(square, color) && after.isAttacked(square, color) && covers(square));
  const centralPawn = move.piece === 'p' && centralSquares.includes(to);
  const guardedPawn = pieces.find(piece => piece.color === color && piece.type === 'p' && piece.square !== to &&
    added(piece.square) && (developing && centralSquares.includes(piece.square) ||
      advancesSupport(piece) && before.isAttacked(piece.square, color)));
  if (guardedPawn) return witness('adds-pawn-guard', { target: identity(guardedPawn), ...guardContext(guardedPawn) });
  if (centre.length || centralPawn) return witness('central-control', { squares: centre, developing, occupies: centralPawn });
  if (developing) {
    const rights = after.getCastlingRights(color);
    const lane = [
      { side: 'king', squares: ['f' + backRank, 'g' + backRank], allowed: rights.k },
      { side: 'queen', squares: ['b' + backRank, 'c' + backRank, 'd' + backRank], allowed: rights.q },
    ].find(castle => castle.allowed && castle.squares.includes(from) && castle.squares.every(square => !after.get(square)));
    if (lane) return witness('clears-castling', { side: lane.side });
  }

  // Use the same position feature definitions as Explain. Select the
  // affected piece, then confirm that the relationship appeared this ply.
  if (pieces.length <= 7 && move.piece === 'k') {
    const king = after.findPiece({ type: 'k', color: enemy })[0];
    const aligned = (a, b) => (a[0] === b[0] || a[1] === b[1]) && distance(a, b) === 2;
    if (aligned(to, king) && !aligned(from, king))
      return witness('opposition', { rival: { role: 'k', color: enemy, square: king } });
    const relevant = pieces.filter(piece => piece.type === 'p' && isPassed(after, piece) &&
      distance(to, piece.square) === 1 && distance(from, piece.square) > 1);
    if (relevant.length === 1) return witness('king-near-passer', { target: identity(relevant[0]) });
  }
  const straightAhead = pawn => pawn.square[0] + (Number(pawn.square[1]) + (pawn.color === 'w' ? 1 : -1));
  const blockade = pieces.find(pawn => pawn.type === 'p' && pawn.color === enemy && straightAhead(pawn) === to && isPassed(after, pawn));
  if (blockade) return witness('blocks-passer', { target: identity(blockade) });
  const unblocked = pieces.find(pawn => pawn.type === 'p' && pawn.color === color &&
    straightAhead(pawn) === from && isPassed(after, pawn));
  if (unblocked && !after.get(from)) return witness('clears-passer', { target: identity(unblocked) });

  if (pieces.length <= 8 && move.piece === 'k' && !move.captured && !after.isCheck()) {
    const target = pieces.find(pawn => pawn.color === enemy && isPassed(after, pawn) &&
      /^[a-h][1-8]$/u.test(straightAhead(pawn)) &&
      distance(to, straightAhead(pawn)) < distance(from, straightAhead(pawn)) &&
      distance(to, straightAhead(pawn)) <= 2);
    if (target) return witness('king-toward-passer-path', { target: identity(target) });
  }

  // Enumerate the other king's steps on both exact boards. Use the earlier
  // board only as a hypothetical turn and make no claim about the game line.
  if (pieces.length <= 10 && !move.captured && !after.isCheck() && 'krq'.includes(move.piece)) {
    const rival = after.findPiece({ type: 'k', color: enemy })[0];
    if (!before.isAttacked(rival, color)) {
      const former = turnAs(before, enemy).moves({ square: rival, verbose: true });
      const current = after.moves({ square: rival, verbose: true });
      const lost = former.filter(step => !step.captured && added(step.to) &&
        !current.some(reply => reply.lan === step.lan));
      if (lost.length) return witness('cuts-king-steps', { squares: lost.map(step => step.to) }, 'legal');
      const opened = current.filter(step => !step.captured && !former.some(reply => reply.lan === step.lan));
      const exposedSteps = opened.filter(step => covered(step.to) || before.attackers(step.to, color).some(square =>
        square !== from && !after.attackers(step.to, color).includes(square)));
      if (exposedSteps.length)
        return witness('opens-king-steps', { squares: exposedSteps.map(step => step.to) }, 'legal');
    }
  }

  if (move.piece === 'k') {
    const maintained = pieces.find(piece => piece.color === color && piece.type === 'p' &&
      covers(piece.square) && covered(piece.square));
    if (maintained) return witness('king-keeps-pawn-cover', { target: identity(maintained) });
    if (pieces.length <= 10 && !after.isCheck() && (from[1] - to[1]) * (color === 'w' ? 1 : -1) > 0) {
      // A flank passer can actually push in the resulting position, and the
      // opponent has no immediate legal capture of the pawn after that push.
      const target = pieces.find(pawn => pawn.color === enemy && /^[ah]/u.test(pawn.square) &&
        isPassed(after, pawn) && after.moves({ square: pawn.square, verbose: true }).some(reply =>
          reply.to === straightAhead(pawn) && !reply.promotion && !recaptures(reply).length));
      if (target) return witness('flank-passer-can-advance', { target: identity(target) }, 'conditional');
    }
  }

  if (move.piece === 'r') {
    const rookFeatures = positionFeatures(after).filter(feature =>
      feature.color === color && feature.squares[0] === to);
    const file = rookFeatures.find(feature => feature.id === 'open-file' || feature.id === 'semi-open-file');
    const target = opponents.find(piece => piece.square[0] === to[0]);
    if (from[0] !== to[0] && file) return witness('rook-file', {
      open: file.id === 'open-file', ...(target && { target: identity(target) }),
    });
    const seventh = rookFeatures.find(feature => feature.id === 'seventh-rank');
    const pawns = opponents.filter(piece => piece.type === 'p' && piece.square[1] === to[1]);
    if (seventh && from[1] !== to[1] && pawns.length) return witness('rook-pawn-rank', { targets: pawns.map(identity) });
    const partner = pieces.find(piece => piece.type === 'r' && piece.color === color && piece.square !== to &&
      added(piece.square));
    if (partner) return witness('connected-rooks', { partner: identity(partner) });
    const guarded = pieces.find(piece => piece.type === 'p' && piece.color === color && piece.square[0] === to[0] &&
      (isPassed(after, piece) || after.isAttacked(piece.square, enemy)) && added(piece.square));
    if (guarded) return witness('rook-backs-pawn', { target: identity(guarded) });
  }

  const target = opponents.find(piece => piece.type !== 'p') ??
    (move.piece === 'p' ? opponents[0] : null);
  if (target) return witness('new-attack', { target: identity(target) });
  const pawnSupport = move.piece === 'p' && pieces.find(piece =>
    piece.color === color && piece.type === 'p' && piece.square !== to && added(piece.square));
  if (pawnSupport) return witness('pawn-chain', { target: identity(pawnSupport) });

  if (move.piece === 'p') {
    const freed = pieces.find(piece => piece.color === color && piece.type === 'b' &&
      before.attackers(from, color).includes(piece.square) && after.attackers(from, color).includes(piece.square) &&
      !after.get(from));
    if (freed) {
      const paths = centralSquares.filter(square => after.attackers(square, color).includes(freed.square) &&
        !before.attackers(square, color).includes(freed.square));
      if (paths.length) return witness('opens-bishop', { bishop: identity(freed), squares: paths, central: true });
      const beyond = pieces.find(piece => piece.color === enemy &&
        after.attackers(piece.square, color).includes(freed.square) &&
        !before.attackers(piece.square, color).includes(freed.square));
      if (beyond) return witness('opens-bishop', { bishop: identity(freed), target: identity(beyond) });
      const canDevelop = from[1] === (color === 'w' ? '2' : '7') && freed.square[1] === backRank &&
        turnAs(after, color).moves({ square: freed.square, verbose: true }).some(next => next.to === from);
      if (canDevelop) return witness('frees-bishop-development', { bishop: identity(freed) }, 'legal');
    }
  }
  if (developing && move.piece === 'b') {
    const target = pieces.find(piece => piece.color === color && 'nbrq'.includes(piece.type) &&
      piece.square !== to && added(piece.square));
    if (target) return witness('develops-with-cover', { target: identity(target) });
  }
  if (move.piece === 'q' && !move.captured && from[1] === backRank) {
    const rook = after.attackers(from, color).find(square => after.get(square)?.type === 'r' &&
      square[1] === backRank && turnAs(after, color).moves({ square, verbose: true }).some(step => step.to === from));
    if (rook) return witness('makes-room-for-rook', { rook }, 'legal');
  }
  const guard = pieces.find(piece => piece.color === color && piece.square !== to && 'nbrq'.includes(piece.type) &&
    added(piece.square) && after.isAttacked(piece.square, enemy));
  if (guard) return witness('covers-attacked-piece', { target: identity(guard) });
  const central = centralSquares.filter(added);
  if (central.length) return witness('central-control', { squares: central, developing, occupies: false });
  if ('nbrq'.includes(move.piece)) {
    const oldReach = before.moves({ square: from }).filter(san => !san.includes('x')).length;
    const newReach = turnAs(after, color).moves({ square: to }).filter(san => !san.includes('x')).length;
    if (newReach >= oldReach + 3) return witness('piece-mobility', { gained: newReach - oldReach }, 'legal');
  }
  return null;
}

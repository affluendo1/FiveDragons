import { Chess } from 'chess.js';
import { tileNames } from './tile-table.js';
import { tileWorth } from './seats-bar.js';
import { tileIdea } from './tile-ideas.js';

export const otherSide = side => side === 'w' ? 'b' : 'w';
export const colorName = side => side === 'w' ? 'White' : 'Black';
export const pieceAt = piece => piece && tileNames[piece.type] + ' on ' + piece.square;
export const spoken = values => new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(values);
export const coachCase = (id, fields = {}, detail) => ({ id, fields, detail });
const central = ['d4', 'e4', 'd5', 'e5'];
const pieces = hand => hand.board().flat().filter(Boolean);
const fileDistance = (a, b) => Math.abs(a.charCodeAt(0) - b.charCodeAt(0));

export function captureSquare(move) {
  return move.isEnPassant() ? move.to[0] + move.from[1] : move.to;
}

export function turnAs(hand, side) {
  if (hand.turn() === side) return new Chess(hand.fen());
  // A hypothetical turn is used only for legal attack/defence comparisons, without en-passant rights.
  const fields = hand.fen().split(' ');
  fields[1] = side;
  fields[3] = '-';
  return new Chess(fields.join(' '));
}

export function legalCaptures(hand, side, square) {
  return turnAs(hand, side).moves({ verbose: true }).filter(move => move.captured && (!square || captureSquare(move) === square));
}

export function recaptures(capture) {
  return legalCaptures(new Chess(capture.after), otherSide(capture.color), capture.to);
}

export function isPassed(hand, pawn) {
  return pawn?.type === 'p' && !pieces(hand).some(piece => piece.type === 'p' && piece.color !== pawn.color &&
    fileDistance(piece.square, pawn.square) <= 1 && (piece.square[1] - pawn.square[1]) * (pawn.color === 'w' ? 1 : -1) > 0);
}

function moveTargets(hand, move) {
  return pieces(hand).filter(piece => piece.color !== move.color && hand.attackers(piece.square, move.color).includes(move.to) &&
    (piece.type === 'k' || tileWorth[piece.type] > (tileWorth[move.promotion ?? move.piece] ?? 0)));
}

export function forkAt(move, hand = new Chess(move.after), before = new Chess(move.before)) {
  const targets = moveTargets(hand, move).sort((a, b) => (b.type === 'k' ? 20 : tileWorth[b.type]) - (a.type === 'k' ? 20 : tileWorth[a.type]));
  if (targets.length < 2 || !targets.some(target => !before.attackers(target.square, move.color).includes(move.from))) return null;
  const [first, second] = targets;
  return { target1: pieceAt(first), target2: pieceAt(second), target: pieceAt(second), square: second.square, royal: first.type === 'k' && second.type === 'q',
    targetA: tileNames[first.type], targetB: tileNames[second.type], targets };
}

export function mateCases(move, hand, before, history = []) {
  if (!hand.isCheckmate()) return [];
  const square = hand.findPiece({ type: 'k', color: hand.turn() })[0];
  const options = [];
  const checkers = hand.attackers(square, move.color);
  const fields = { kingSquare: square, checkers: spoken(checkers.map(checker => 'the ' + pieceAt({ ...hand.get(checker), square: checker }))) };
  const neighbors = [];
  for (const file of 'abcdefgh') for (const rank of '12345678') {
    if (file + rank !== square && fileDistance(file, square) <= 1 && Math.abs(rank - square[1]) <= 1) neighbors.push(file + rank);
  }
  if (move.piece === 'n' && checkers.length === 1 && checkers[0] === move.to &&
      neighbors.every(target => hand.get(target)?.color === hand.turn())) {
    options.push(coachCase('smothered-mate'), coachCase('checkmate-pattern', { motif: 'smothered mate' }));
  }
  const backRank = hand.turn() === 'w' ? '1' : '8';
  const forward = neighbors.filter(target => target[1] !== backRank);
  if ('rq'.includes(move.piece) && checkers.includes(move.to) && move.to[1] === backRank && square[1] === backRank &&
      forward.filter(target => hand.get(target)?.color === hand.turn()).length >= 2) {
    options.push(coachCase('back-rank'), coachCase('checkmate-pattern', { motif: 'back-rank mate' }));
  }
  if (checkers.length === 1 && checkers[0] !== move.to && 'brq'.includes(hand.get(checkers[0])?.type ?? '') &&
      !before.attackers(square, move.color).includes(checkers[0])) {
    options.push(coachCase('discovered-mate', { square: checkers[0] }));
  }
  const opening = history.slice(-3);
  if (history.length === 3 && move.color === 'b' && move.san === 'Qh4#' && square === 'e1' && checkers.includes('h4') &&
      opening[0].piece === 'p' && opening[2].piece === 'p' &&
      [opening[0].to, opening[2].to].includes('g4') &&
      [opening[0].to, opening[2].to].some(to => to === 'f3' || to === 'f4')) options.unshift(coachCase('fools-mate'));
  return [...options.map(option => ({ ...option, fields: { ...fields, ...option.fields } })), coachCase('mate-delivered', fields)];
}

export function boardCases(move, before = new Chess(move.before), after = new Chess(move.after)) {
  const cases = [];
  const add = (id, fields) => cases.push(coachCase(id, fields));
  const { from, to, color } = move;
  const name = tileNames[move.promotion ?? move.piece];
  const enemy = otherSide(color);
  const king = after.findPiece({ type: 'k', color: enemy })[0];
  const checking = after.inCheck();
  const checkers = checking ? after.attackers(king, color).map(square => pieceAt({ ...after.get(square), square })) : [];
  const checkFields = { kingSquare: king, checkerSquare: checking ? after.attackers(king, color)[0] : null,
    checker: checkers[0] && 'the ' + checkers[0], checkerA: checkers[0] && 'the ' + checkers[0],
    checkerB: checkers[1] && 'the ' + checkers[1] };
  if (checkers.length > 1) add('double-check', checkFields);
  const fork = forkAt(move, after, before);
  if (fork) {
    if (move.promotion) add('promotion-tactic', fork);
    if (fork.royal) add('royal-fork', fork);
    if (checking && after.attackers(king, color).includes(to)) add('check-fork', { ...fork, kingSquare: king });
    add(move.piece === 'n' ? 'knight-fork' : move.piece === 'p' ? 'pawn-fork' : 'fork', fork);
    add('fork', fork);
  }
  const idea = tileIdea(move, before, after);
  if (idea?.kind === 'Pin') {
    const [target, pinnedKing] = idea.targets;
    if (!before.attackers(target, move.color).includes(from)) {
      add('pin', { piece: tileNames[after.get(target)?.type], square: target, kingSquare: pinnedKing });
    }
  }
  if (idea?.kind === 'Skewer') {
    const target = idea.targets[1];
    add('skewer', { piece: tileNames[after.get(target)?.type], square: target });
  }
  if (idea?.kind === 'Discovered attack' || idea?.kind === 'Discovered check') {
    const [attackerSquare, square] = idea.targets;
    add(idea.kind === 'Discovered check' ? 'discovered-check' : 'discovered-attack', {
      target: pieceAt({ ...after.get(square), square }),
      attackerAt: pieceAt({ ...after.get(attackerSquare), square: attackerSquare }),
      square, piece: tileNames[after.get(square)?.type],
    });
  }
  if (move.isEnPassant()) add('en-passant', { square: captureSquare(move) });
  if (move.promotion) add('promotion', { piece: name, square: to });
  if (move.isKingsideCastle() || move.isQueensideCastle()) {
    add('castling', { kingSquare: to, rookSquare: (move.isKingsideCastle() ? 'f' : 'd') + to[1] });
  }
  if (checking && !after.isCheckmate()) add('check-only', checkFields);
  if (before.inCheck()) {
    const kingSquare = before.findPiece({ type: 'k', color })[0];
    const threats = before.attackers(kingSquare, enemy).map(square => 'the ' + pieceAt({ ...before.get(square), square }));
    const evasionMethod = move.piece === 'k' && !move.captured ? 'moving the king to ' + to
      : move.captured && before.attackers(kingSquare, enemy).includes(captureSquare(move))
        ? 'capturing the checking ' + tileNames[move.captured] + ' on ' + captureSquare(move)
        : move.piece === 'k' ? 'taking the ' + tileNames[move.captured] + ' on ' + to + ' with the king'
          : 'interposing the ' + name + ' on ' + to;
    add('check-evasion', { kingSquare: after.findPiece({ type: 'k', color })[0], checker: spoken(threats), evasionMethod });
  }
  const control = central.filter(square => square === to || after.attackers(square, color).includes(to));
  const onHomeRank = from[1] === (color === 'w' ? '1' : '8');
  const opening = pieces(before).filter(piece => piece.type === 'p').length >= 10;
  if (opening && 'nb'.includes(move.piece) && onHomeRank && to[1] !== from[1] && control.length) {
    add('development', { piece: name, square: to, squares: spoken(control) });
  }
  if (opening && move.piece === 'p' && 'de'.includes(to[0]) && from[1] === (color === 'w' ? '2' : '7') && control.length) {
    add('pawn-centre', { squares: spoken(control) });
  }
  if (isPassed(after, { ...after.get(to), square: to })) {
    const supportSquare = after.attackers(to, color).find(square => after.get(square)?.type === 'p');
    if (supportSquare) add('protected-passer', { square: to, supportSquare });
    add('passed-pawn', { square: to });
  }
  const targets = moveTargets(after, move).filter(target => target.type !== 'k' && !before.attackers(target.square, color).includes(from));
  if (targets.length) add('tempo', { square: to, piece: name, target: pieceAt(targets[0]) });
  if (move.piece === 'r') {
    const file = to[0];
    const pawns = pieces(after).filter(piece => piece.type === 'p' && piece.square[0] === file);
    const target = pawns.find(pawn => pawn.color === enemy && after.attackers(pawn.square, color).includes(to));
    if (from[0] !== file && !pawns.length) add('open-file', { file });
    else if (from[0] !== file && target && pawns.every(pawn => pawn.color !== color)) {
      add('semi-open-file', { file, target: pieceAt(target) });
    }
    if (to[1] === (color === 'w' ? '7' : '2') && to[1] !== from[1] && targets.length) {
      add('rook-seventh', { target: pieceAt(targets[0]) });
    }
  }
  if ('nbrq'.includes(move.piece) && before.isAttacked(from, enemy) && !after.isAttacked(to, enemy)) {
    add('retreat', { from, square: to, piece: name });
  }
  if (move.captured) add('simple-capture', { square: captureSquare(move), piece: tileNames[move.captured] });
  return cases;
}

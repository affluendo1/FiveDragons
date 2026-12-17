import { Chess, DEFAULT_POSITION } from 'chess.js';
import { coachCase, colorName, otherSide, spoken } from './coach-board.js';
import { moveFields, positionIdea } from './coach-position.js';
import { tileNames } from './tile-table.js';

const withArticle = value => value && (/^(the|a|an) /.test(value) ? value : 'the ' + value);
const ray = (from, dest) => 'the ' + from + '–' + dest + ' line';
const matePatterns = { 'back-rank': 'a back-rank mate', 'smothered-mate': 'a smothered mate' };

export function dialogueEvidence(evidence, move, fields) {
  const f = evidence.fields;
  const extras = { ...fields, ...f };
  let id = evidence.id;
  if (f.target1 && f.target2) {
    extras.targetA = withArticle(f.target1);
    extras.targetB = withArticle(f.target2);
    extras.queenSquare = f.royal ? f.square : undefined;
  }
  if (f.target) extras.target = withArticle(f.target);
  if (f.attackerAt) {
    extras.sliderPiece = withArticle(f.attackerAt);
    extras.ray = ray(f.attackerAt.slice(-2), f.square);
  }
  if (id === 'pin') {
    extras.target = 'the ' + f.piece + ' on ' + f.square;
    extras.ray = ray(move.to, f.kingSquare);
  }
  if (f.checkers && f.kingSquare) extras.mateGeometry = 'The king on ' + f.kingSquare + ' has no legal answer to ' + f.checkers;
  if (matePatterns[id]) {
    extras.matePattern = matePatterns[id];
    id = 'checkmate-pattern';
  }
  if (id === 'checkmate-pattern' && !extras.matePattern && f.motif) extras.matePattern = 'a ' + f.motif;
  if (id === 'fools-mate') extras.ray = 'h4–e1';
  if (id === 'stalemate') extras.kingSquare = new Chess(move.after).findPiece({ type: 'k', color: otherSide(move.color) })[0];
  if (id === 'material-draw') {
    const material = new Chess(move.after).board().flat().filter(piece => piece && piece.type !== 'k');
    extras.remainingMaterial = material.length ? 'the two kings and ' +
      spoken(material.map(piece => 'a ' + tileNames[piece.type])) : 'the two kings';
  }
  if (id === 'castling') {
    extras.kingDest = f.kingSquare;
    extras.rookDest = f.rookSquare;
  }
  if (id === 'protected-passer') extras.pawnSquare = f.square;
  if (id === 'open-file') extras.rookTargetIdea = 'The file has no pawns on it';
  if (id.startsWith('position-central-control')) id = 'board-new-control';
  if (['position-pawn-contact', 'tempo'].includes(id)) id = 'board-new-attack';
  if (id === 'position-king-centre') id = 'board-quiet-king';
  if (id === 'position-king-support') id = 'position-pawn-support';
  if (id === 'position-rooks-connect' || id === 'position-pawn-support') {
    // Geometric support is less than a verified legal recapture.
    extras.supported = withArticle(f.defended);
  }
  if (id === 'promotion' || id === 'promotion-quiet') {
    id = 'promotion';
    extras.playedReason = 'the pawn reaches the last rank';
  }
  if (id === 'opening-exit') extras.playedReason = positionIdea(move);
  if (id === 'rook-seventh') extras.rookThreat = f.target && 'an attack on ' + withArticle(f.target);
  if (id === 'blunder-royal-fork' && f.royal) extras.queenSquare = f.square;
  if (id === 'opened-line-own-target') extras.ray = ray(f.blockSquare, f.victimSquare);
  if (id === 'attacker-captured-saves-target') extras.target = withArticle(extras.capturedTarget);
  if (id === 'mate-continues' || id === 'great-mate-sequence') {
    extras.nextMateIdea = f.reply && f.followup && 'One continuation is ' + f.reply + ' ' + f.followup;
  }
  return coachCase(id, extras);
}

export function openingEvidence(move, index, moves, cases) {
  const standard = moves[0].before === DEFAULT_POSITION;
  if (index !== 0 && !(index === 1 && standard)) return null;
  const purpose = positionIdea(move, cases);
  const book = cases.find(item => item.id === 'book');
  const openingPoint = purpose ? 'It ' + purpose + (book?.fields.opening ? ' in the ' + book.fields.opening : '')
    : book?.fields.opening ? 'This is part of the ' + book.fields.opening : null;
  return coachCase(standard ? 'first-move-' + (move.color === 'w' ? 'white' : 'black') : 'first-move-custom', { openingPoint });
}

export function endingEvidence(move, headers) {
  const { Result: result, Termination: reason = '' } = headers;
  if (!['1-0', '0-1', '1/2-1/2'].includes(result)) return coachCase('last-move-incomplete');
  const winner = result === '1-0' ? 'w' : result === '0-1' ? 'b' : null;
  const explicitColor = /\b(white|black)\b/i.exec(reason)?.[1]?.toLowerCase()?.[0];
  const loser = winner && otherSide(winner);
  if (/\bresign(?:ed|s|ation)?\b/i.test(reason) && loser && (!explicitColor || explicitColor === loser)) {
    return coachCase('resignation', { result, resigningColor: colorName(loser) });
  }
  if (/\b(time forfeit|out of time|on time|timeout|flagged)\b/i.test(reason) && (explicitColor || loser) &&
      (!explicitColor || !loser || explicitColor === loser)) {
    return coachCase('last-move-timeout', { result, timedOutColor: colorName(explicitColor || loser) });
  }
  if (result === '1/2-1/2' && /\b(draw agreed|agreed draw|draw by (?:mutual )?agreement|agreement)\b/i.test(reason)) {
    return coachCase('last-move-agreement', { result, finalContext: move.san + ' was the final recorded move' });
  }
  const terminationReason = /\babandon(?:ed|ment)\b/i.test(reason) ? 'abandonment' :
    /\badjudication\b/i.test(reason) ? 'adjudication' : null;
  if (terminationReason) return coachCase('last-move-adjudication', { result, terminationReason });
  return coachCase('last-move-unknown', { result });
}

export function literalEvidence(move, grade) {
  if (move.captured || move.promotion || move.san.startsWith('O-O') || /[+#]$/.test(move.san)) {
    return coachCase(grade === 'Unrated' ? 'position-literal' : 'board-grade-factual');
  }
  if (move.piece === 'k') return coachCase('board-quiet-king');
  if (move.piece === 'p') {
    const after = new Chess(move.after);
    const rank = Number(move.to[1]) + (move.color === 'w' ? 1 : -1);
    const file = move.to.charCodeAt(0);
    const squares = [file - 1, file + 1].filter(col => col >= 97 && col <= 104)
      .map(col => String.fromCharCode(col) + rank)
      .filter(square => after.attackers(square, move.color).includes(move.to));
    if (squares.length) return coachCase('board-quiet-pawn', { squares: spoken(squares) });
  }
  return coachCase('board-quiet');
}

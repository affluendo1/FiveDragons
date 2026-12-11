import { Chess } from 'chess.js';
import { captureSquare, coachCase, colorName, otherSide, pieceAt, recaptures, spoken } from './coach-board.js';
import { displayFortune, fortuneLoss } from './fortune.js';
import { readWind } from './open-wall.js';
import { tileCode } from './hand.js';
import { tileWorth } from './seats-bar.js';
import { tileNames } from './tile-table.js';

export const explainableLine = line => line?.depth >= 10 && line.score && line.pv?.length;
const centre = ['d4', 'e4', 'd5', 'e5'];
const rankDistance = (square, targets) => Math.min(...targets.map(target =>
  Math.max(Math.abs(square.charCodeAt(0) - target.charCodeAt(0)), Math.abs(square[1] - target[1]))));

export function moveFields(move) {
  return {
    move: move.san, from: move.from, to: move.to, moverPiece: tileNames[move.piece],
    side: colorName(move.color), enemy: colorName(otherSide(move.color)),
  };
}

export function quietPositionCases(move, before, after, phase) {
  const own = after.board().flat().filter(piece => piece?.color === move.color);
  const enemy = otherSide(move.color);
  const cases = [];
  const attacksNow = square => after.attackers(square, move.color).includes(move.to);
  const attackedBefore = square => before.attackers(square, move.color).includes(move.from);
  const reinforced = own.find(piece => (tileWorth[piece.type] ?? 0) >= 1 && piece.type !== 'k' && piece.square !== move.to &&
    after.isAttacked(piece.square, enemy) && attacksNow(piece.square) && !attackedBefore(piece.square));
  if (reinforced) cases.push(coachCase('position-reinforces', { defended: pieceAt(reinforced) }));
  if (move.piece === 'r') {
    const connected = own.find(piece => piece.type === 'r' && piece.square !== move.to &&
      attacksNow(piece.square) && !attackedBefore(piece.square));
    if (connected) cases.push(coachCase('position-rooks-connect', { joinedSquare: connected.square }));
  }
  if (move.piece === 'k' && phase === 'Endgame' && rankDistance(move.to, centre) < rankDistance(move.from, centre)) {
    const targets = own.filter(piece => piece.type === 'p' && attacksNow(piece.square) && !attackedBefore(piece.square));
    if (targets.length) cases.push(coachCase('position-king-support', { defended: pieceAt(targets[0]) }));
    else cases.push(coachCase('position-king-centre'));
  }
  if ('pnb'.includes(move.piece)) {
    const added = centre.filter(square => square !== move.to && attacksNow(square) && !attackedBefore(square));
    if (added.length) cases.push(coachCase('position-central-control', { squares: spoken(added) }));
  }
  if (move.piece === 'p') {
    const contact = after.board().flat().find(piece => piece?.color === enemy && piece.type === 'p' &&
      attacksNow(piece.square) && !attackedBefore(piece.square));
    if (contact) cases.push(coachCase('position-pawn-contact', { target: pieceAt(contact) }));
    const supported = own.find(piece => piece.type === 'p' && piece.square !== move.to &&
      attacksNow(piece.square) && !attackedBefore(piece.square));
    if (supported) cases.push(coachCase('position-pawn-support', { defended: pieceAt(supported) }));
  }
  return cases;
}

function captureFields(reply) {
  return {
    captureReply: reply.san, victim: tileNames[reply.captured], victimSquare: captureSquare(reply),
  };
}

export function replyContext(reply, response, cases, prefix) {
  if (!reply) return null;
  if (reply.san.endsWith('#')) return coachCase(prefix + '-mate', { reply: reply.san });
  if (reply.captured) {
    const trades = response?.captured && response.to === reply.to;
    return coachCase(prefix + (trades ? '-exchange' : '-capture'),
      { ...captureFields(reply), response: response?.san, reply: reply.san });
  }
  if (reply.san.endsWith('+')) {
    const kingSquare = new Chess(reply.after).findPiece({ type: 'k', color: otherSide(reply.color) })[0];
    return coachCase(prefix + '-check', { reply: reply.san, kingSquare });
  }
  const threat = cases.find(item => ['pawn-fork', 'knight-fork', 'fork', 'pin', 'tempo'].includes(item.id));
  if (threat?.fields.target1) return coachCase(prefix + '-fork', { reply: reply.san, ...threat.fields });
  return null;
}

export function saferAlternative(reply, alternative) {
  if (!reply?.captured || !alternative || recaptures(reply).length) return null;
  const afterAlternative = new Chess(alternative.after);
  const square = captureSquare(reply);
  const target = afterAlternative.get(square);
  if (target?.color !== alternative.color || target.type !== reply.captured) return null;
  let retry;
  try {
    retry = afterAlternative.move(tileCode(reply));
  } catch {
    return null;
  }
  if (captureSquare(retry) !== square) return null;
  const recovery = recaptures(retry).find(move => move.from === alternative.to &&
    (tileWorth[move.captured] ?? 0) >= (tileWorth[reply.captured] ?? 0));
  return recovery && coachCase('position-alternative-defends', {
    ...captureFields(reply), best: alternative.san, recovery: recovery.san,
  });
}

function branchText(moves) {
  return moves.slice(0, 3).map(move => move.san).join(' ');
}

export function greatChoice(entry, move, actual, played) {
  const second = entry.runnerUp;
  if (!explainableLine(second) || !explainableLine(actual) || actual.depth !== second.depth ||
      fortuneLoss(actual.score, second.score) < 125) return null;
  const moves = readWind(move.before, second.pv, 3).moves;
  const [runner, reply, response] = moves;
  if (!runner || tileCode(runner) === tileCode(move)) return null;
  const sign = move.color === 'w' ? 1 : -1;
  const fields = {
    runner: runner.san, playedScore: displayFortune(actual.score, sign), runnerScore: displayFortune(second.score, sign),
    runnerLine: branchText(moves), playedLine: branchText(played.moves),
  };
  // A capture in the worse line is useful evidence when the shown material sequence actually loses material there.
  // Otherwise show the comparison as an engine line, without attributing the whole gap to an isolated move.
  const loss = reply?.captured && (tileWorth[reply.captured] ?? 0) > (tileWorth[runner.captured] ?? 0);
  const recaptured = response?.captured && response.to === reply?.to;
  const tactical = reply?.san.endsWith('#') || (loss && !recaptured)
    ? replyContext(reply, response, [], 'great-alternative') : null;
  return tactical ? { ...tactical, fields: { ...fields, ...tactical.fields } }
    : coachCase(reply ? 'great-compare-line' : 'great-compare', fields);
}

export function branchEvidence(played, best, paired, grade, actual, preferred, move) {
  const [first, reply, followup] = played.moves;
  const [alternative, bestReply, bestFollowup] = best.moves;
  const result = [];
  const sign = move.color === 'w' ? 1 : -1;
  if (paired && first && alternative && alternative.lan !== first.lan) {
    const fields = {
      best: alternative.san, playedScore: displayFortune(actual.score, sign), bestScore: displayFortune(preferred.score, sign),
      playedLine: branchText(played.moves), bestLine: branchText(best.moves),
    };
    if (['Best', 'Excellent'].includes(grade) && fortuneLoss(preferred.score, actual.score) <= 30) {
      result.push(coachCase(reply && bestReply ? 'position-close-lines' : 'position-close', {
        ...fields, reply: reply?.san, bestReply: bestReply?.san,
      }));
    } else if (fortuneLoss(preferred.score, actual.score) > 0 && ['Good', 'Inaccuracy', 'Mistake', 'Miss', 'Blunder'].includes(grade)) {
      result.push(coachCase(reply && bestReply ? 'position-weaker-lines' : 'position-weaker', fields));
    }
  }
  if (explainableLine(actual) && reply) {
    if (followup?.captured && (!reply.captured || followup.to !== reply.to)) {
      result.push(coachCase('position-next-capture', {
        reply: reply.san, followup: followup.san, victim: tileNames[followup.captured], victimSquare: captureSquare(followup),
      }));
    }
    result.push(coachCase(followup ? 'position-continuation' : 'position-reply', { reply: reply.san, followup: followup?.san }));
  }
  if (paired && first?.lan === alternative?.lan && bestReply && bestFollowup && !result.length) {
    result.push(coachCase('position-continuation', { reply: bestReply.san, followup: bestFollowup.san }));
  }
  return result;
}

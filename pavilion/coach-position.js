import { Chess } from 'chess.js';
import { boardCases, captureSquare, coachCase, colorName, otherSide, pieceAt, recaptures, spoken, turnAs } from './coach-board.js';
import { fortuneLoss } from './fortune.js';
import { readWind } from './open-wall.js';
import { tileCode } from './hand.js';
import { tileWorth } from './seats-bar.js';
import { tileNames } from './tile-table.js';

export const explainableLine = line => line?.depth >= 10 && line.score && line.pv?.length;
const centre = ['d4', 'e4', 'd5', 'e5'];
const rankDistance = (square, targets) => Math.min(...targets.map(target =>
  Math.max(Math.abs(square.charCodeAt(0) - target.charCodeAt(0)), Math.abs(square[1] - target[1]))));

export function moveFields(move) {
  const movingPiece = tileNames[move.piece];
  const victim = move.captured && tileNames[move.captured];
  const square = move.captured && captureSquare(move);
  const boardAction = move.isKingsideCastle() || move.isQueensideCastle() ? 'castles ' + (move.isKingsideCastle() ? 'kingside' : 'queenside')
    : move.promotion ? 'promotes the pawn to a ' + tileNames[move.promotion] + ' on ' + move.to
      : victim ? 'captures the ' + victim + ' on ' + square
        : 'moves the ' + movingPiece + ' from ' + move.from + ' to ' + move.to;
  return {
    move: move.san, from: move.from, dest: move.to, to: move.to, movingPiece, boardAction, playedAction: boardAction,
    moverColor: colorName(move.color), otherColor: colorName(otherSide(move.color)),
    capturedPiece: victim, captureSquare: square, capturedTarget: victim && 'the ' + victim + ' on ' + square,
    promotionPiece: move.promotion && tileNames[move.promotion],
    numberedMove: move.before.split(' ')[5] + (move.color === 'w' ? '. ' : '… ') + move.san,
  };
}

export function quietPositionCases(move, before, after, phase) {
  const own = after.board().flat().filter(piece => piece?.color === move.color);
  const enemy = otherSide(move.color);
  const cases = [];
  const attacksNow = square => after.attackers(square, move.color).includes(move.to);
  const attackedBefore = square => before.attackers(square, move.color).includes(move.from);
  const possibleDefenders = own.filter(piece => piece.type !== 'k' && piece.square !== move.to &&
    attacksNow(piece.square) && !attackedBefore(piece.square));
  const targets = possibleDefenders.filter(piece => after.isAttacked(piece.square, enemy));
  if (targets.length) {
    const captures = turnAs(after, enemy).moves({ verbose: true }).filter(tile => tile.captured && !tile.isEnPassant());
    const defended = targets.find(piece => captures.some(tile => tile.to === piece.square &&
      recaptures(tile).some(take => take.from === move.to)));
    if (defended) cases.push(coachCase('board-new-defence', { target: 'the ' + pieceAt(defended) }));
  }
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
    ...captureFields(reply), captureReply: retry.san, best: alternative.san, recovery: recovery.san,
  });
}

export function positionIdea(move, cases = boardCases(move), tacticalOnly = false) {
  const idea = cases.find(item => ['check-fork', 'royal-fork', 'knight-fork', 'pawn-fork', 'fork', 'pin',
    'tempo', 'development', 'pawn-centre', 'board-new-defence', 'position-central-control', 'open-file'].includes(item.id));
  const facts = idea?.fields;
  if (move.san.endsWith('#')) return 'delivers checkmate';
  if (facts?.target1) return 'attacks the ' + facts.target1 + ' and the ' + facts.target2;
  if (idea?.id === 'pin') return 'pins the ' + facts.piece + ' on ' + facts.square + ' to the king on ' + facts.kingSquare;
  if (move.captured) return moveFields(move).boardAction;
  if (move.promotion) return moveFields(move).boardAction;
  if (facts?.target) return (idea.id === 'board-new-defence' ? 'supports the ' : 'attacks the ') + facts.target.replace(/^the /, '');
  if (move.san.endsWith('+')) return 'checks the king on ' + new Chess(move.after).findPiece({ type: 'k', color: otherSide(move.color) })[0];
  if (tacticalOnly) return null;
  if (facts?.squares) return 'adds control of ' + facts.squares;
  if (facts?.file) return 'occupies the open ' + facts.file + '-file';
  return null;
}

export function greatChoice(entry, move, actual, played) {
  const second = entry.runnerUp;
  if (!explainableLine(second) || !explainableLine(actual) || actual.depth !== second.depth ||
      fortuneLoss(actual.score, second.score) < 125) return null;
  const moves = readWind(move.before, second.pv, 3).moves;
  const [runner, reply, response] = moves;
  if (!runner || tileCode(runner) === tileCode(move)) return null;
  const playedIdea = positionIdea(move);
  const fields = { runner: runner.san, runnerUp: runner.san,
    playedAction: playedIdea ?? moveFields(move).boardAction };
  // A capture in the worse line is useful evidence when the shown material sequence actually loses material there.
  // Otherwise show the comparison as an engine line, without attributing the whole gap to an isolated move.
  const loss = reply?.captured && (tileWorth[reply.captured] ?? 0) > (tileWorth[runner.captured] ?? 0);
  const recaptured = response?.captured && response.to === reply?.to;
  const tactical = reply?.san.endsWith('#') || (loss && !recaptured)
    ? replyContext(reply, response, [], 'great-alternative') : null;
  if (tactical) return { ...tactical, fields: { ...fields, ...tactical.fields } };
  const enemyMove = moves.slice(1).find(tile => tile.color !== move.color && (tile.promotion || tile.san.endsWith('#')));
  if (enemyMove) return coachCase('great-alternative-threat', { ...fields, reply: enemyMove.san, threat: positionIdea(enemyMove) });
  const useful = played.moves.slice(2).find(tile => tile.color === move.color && tile.san.endsWith('#'));
  if (useful) return coachCase('great-follow-through', { ...fields, followup: useful.san });
  return coachCase('great-unique-unconfirmed', fields);
}

export function branchEvidence(played, best, paired, grade, actual, preferred, move, { actualNet, bestNet, horizon }) {
  const [first, reply, followup] = played.moves;
  const [alternative, bestReply] = best.moves;
  const result = [];
  if (paired && first && alternative && alternative.lan !== first.lan) {
    const fields = {
      best: alternative.san, reply: reply?.san, bestReply: bestReply?.san,
    };
    if (['Best', 'Excellent'].includes(grade) && fortuneLoss(preferred.score, actual.score) <= 30) {
      const a = positionIdea(first), b = positionIdea(alternative);
      const benefit = action => action?.replace(/^(attacks|pins|captures|promotes|checks|adds|occupies|delivers|supports)\b/,
        verb => verb === 'occupies' ? 'occupy' : verb.slice(0, -1));
      const goal = action => action?.replace(/^(attacks|pins|captures|promotes|checks|adds control of|occupies|delivers|supports)\b/,
        verb => ({ attacks: 'an attack on', pins: 'a pin of', captures: 'the capture of', promotes: 'a promotion for',
          checks: 'a check on', 'adds control of': 'added control of', occupies: 'occupation of', delivers: '', supports: 'protection for' })[verb]).trim();
      if (a && b && a !== b) result.push(coachCase('near-tie', {
        ...fields, playedReason: first.san + ' ' + a, playedBenefit: benefit(a), bestBenefit: benefit(b),
        playedGoal: goal(a), bestGoal: goal(b),
      }));
      result.push(coachCase('position-close', fields));
    } else if (fortuneLoss(preferred.score, actual.score) > 0 && ['Good', 'Inaccuracy', 'Mistake', 'Miss', 'Blunder'].includes(grade)) {
      if (horizon && bestNet > actualNet) {
        const lost = actualNet < 0 && played.moves.slice(1, horizon).find(tile => tile.color !== move.color && tile.captured);
        const won = bestNet > 0 && best.moves.slice(0, horizon).find(tile => tile.color === move.color && tile.captured);
        if (lost || won) result.push(coachCase('position-material-compared', {
          ...fields, actualEffect: lost && lost.san + ' ' + moveFields(lost).boardAction,
          bestEffect: won && won.san + ' ' + moveFields(won).boardAction,
        }));
      }
      const recapture = best.moves[2];
      if (bestReply?.captured && recapture?.captured && recapture.to === bestReply.to) {
        result.push(coachCase('position-alternative-exchange', {
          ...fields, captureReply: bestReply.san, recovery: recapture.san, square: bestReply.to,
        }));
      }
      result.push(coachCase('position-weaker', fields));
    }
  }
  if (explainableLine(actual) && reply) {
    if (followup?.captured && (!reply.captured || followup.to !== reply.to)) {
      result.push(coachCase('position-next-capture', {
        reply: reply.san, followup: followup.san, victim: tileNames[followup.captured], victimSquare: captureSquare(followup),
      }));
    }
    const effect = positionIdea(reply, undefined, true);
    if (effect) result.push(coachCase('position-reply', { reply: reply.san, effect }));
  }
  return result;
}

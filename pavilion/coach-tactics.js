import { Chess } from 'chess.js';
import { tileCode } from './hand.js';
import { tileNames } from './tile-table.js';
import { tileWorth } from './seats-bar.js';
import { captureSquare, coachCase, forkAt, isPassed, legalCaptures, otherSide, recaptures, turnAs } from './coach-board.js';

const worth = type => tileWorth[type] ?? 0;
const onRay = (origin, target, probe) => {
  const x = square => square.charCodeAt(0);
  const y = square => Number(square[1]);
  const dx = x(target) - x(origin), dy = y(target) - y(origin);
  if (dx && dy && Math.abs(dx) !== Math.abs(dy)) return false;
  const px = x(probe) - x(origin), py = y(probe) - y(origin);
  return px * dy === py * dx && px * dx + py * dy > 0 && px * px + py * py < dx * dx + dy * dy;
};

function defenseFields(move, capture) {
  return { defender: tileNames[move.piece], defenderFrom: move.from, defenderSquare: move.from,
    victim: tileNames[capture.captured], victimSquare: captureSquare(capture), attacker: tileNames[capture.piece],
    captureReply: capture.san, movingPiece: tileNames[move.piece], dest: move.to, blocker: tileNames[move.piece],
    blockSquare: move.from };
}

export function changedDefence(move, capture, before = new Chess(move.before), after = new Chess(move.after)) {
  const square = captureSquare(capture);
  if (capture.color === move.color || square === move.to || before.inCheck()) return [];
  const old = legalCaptures(before, capture.color, square).find(candidate => candidate.from === capture.from);
  const now = recaptures(capture);
  const formerly = old && recaptures(old).some(reply => reply.from === move.from && worth(reply.captured) >= worth(old.captured));
  const fields = defenseFields(move, capture);
  const results = [];
  if (formerly && !now.some(reply => reply.from === move.to)) {
    if (!now.length && !after.attackers(square, move.color).length) {
      if (isPassed(before, { ...before.get(square), square })) results.push(coachCase('passed-pawn-lost-support', {
        ...fields, pawnSquare: square,
      }));
      results.push(coachCase('abandoned-defender-free-capture', fields));
    } else if (now.length) results.push(coachCase('weakened-defence-not-free', fields));
  }
  if (!old && 'brq'.includes(capture.piece) && onRay(capture.from, square, move.from) &&
      !before.attackers(square, capture.color).includes(capture.from)) {
    results.push(coachCase('opened-line-own-target', fields));
  }
  if (!now.length && !capture.isEnPassant()) {
    const replyBoard = new Chess(capture.after);
    const king = replyBoard.findPiece({ type: 'k', color: move.color })[0];
    if (!replyBoard.inCheck()) {
      for (const defender of replyBoard.attackers(capture.to, move.color)) {
        const piece = replyBoard.get(defender);
        if (!piece || piece.type === 'k') continue;
        // Test the actual recapture after removing the pinned defender from its original square.
        const check = new Chess(replyBoard.fen());
        check.remove(defender);
        check.remove(capture.to);
        check.put(piece, capture.to);
        if (!check.isAttacked(king, capture.color)) continue;
        results.push(coachCase('pinned-defender-cannot-recapture', { ...fields,
          defender: tileNames[piece.type], defenderSquare: defender, defenderFrom: defender,
        }));
        break;
      }
    }
  }
  return results;
}

export function defenceCases(move, before, after, good, priorLoss) {
  if (!good || !priorLoss || before.inCheck()) return [];
  const enemy = otherSide(move.color);
  const old = legalCaptures(before, enemy).find(capture => worth(capture.captured) > 0 && !recaptures(capture).length);
  if (!old || captureSquare(old) === move.from) return [];
  const square = captureSquare(old);
  const relevant = legalCaptures(after, enemy).filter(capture => captureSquare(capture) === square || capture.to === move.to);
  if (relevant.some(capture => !recaptures(capture).some(reply => worth(reply.captured) >= worth(capture.captured)))) return [];
  const fields = { ...defenseFields(move, old), targetSquare: square, oldThreat: old.san, threat: old.san };
  const cases = [];
  if (move.captured && captureSquare(move) === old.from) cases.push(coachCase('attacker-captured-saves-target', fields));
  if (relevant.some(capture => captureSquare(capture) === square && recaptures(capture).some(reply => reply.from === move.to))) {
    cases.push(coachCase('reinforced-target', fields));
  }
  if ('brq'.includes(old.piece) && onRay(old.from, square, move.to)) {
    cases.push(coachCase('interpose-attack', { ...fields, blockSquare: move.to }));
  }
  if (cases.length && !move.captured && !after.inCheck()) cases.push(coachCase('quiet-defence'));
  return cases;
}

export function replyCases(move, reply, before, after, losingMaterial, outcomeDrop, baseFields) {
  if (!reply || !outcomeDrop) return [];
  const cases = [];
  if (reply.captured && losingMaterial >= worth(reply.captured)) {
    const fields = { ...baseFields, ...defenseFields(move, reply), piece: tileNames[reply.captured], square: captureSquare(reply) };
    if (!recaptures(reply).length) {
      cases.push(...changedDefence(move, reply, before, after).map(item => ({ ...item, fields: { ...fields, ...item.fields } })));
    } else {
      cases.push(...changedDefence(move, reply, before, after).filter(item => item.id === 'weakened-defence-not-free')
        .map(item => ({ ...item, fields: { ...fields, ...item.fields } })));
    }
    const id = { p: 'pawn-loss-threat', r: 'rook-hang', q: 'queen-hang' }[reply.captured] ?? 'hanging-piece';
    cases.push(coachCase(id, fields));
  }
  const fork = forkAt(reply);
  if (fork && losingMaterial >= 2) {
    const fields = { ...baseFields, ...fork };
    const prior = !before.inCheck() && legalFork(before, reply);
    if (fork.targets.some(target => target.square === move.to) && !prior) {
      cases.push(coachCase('missed-fork-by-moving-target', fields));
    }
    if (fork.royal) cases.push(coachCase('blunder-royal-fork', fields));
  }
  return cases;
}

function legalFork(before, reply) {
  try {
    return forkAt(turnAs(before, reply.color).move(tileCode(reply)));
  } catch { return null; }
}

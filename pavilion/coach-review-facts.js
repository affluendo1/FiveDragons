import { Chess } from 'chess.js';
import { expectedScore, fortuneLoss } from './fortune.js';
import { drawWind, readWind } from './open-wall.js';
import { tileCode } from './hand.js';
import { reviewGrade } from './review-trail.js';
import { captureValue, sacrificeLedger } from './tile-ledger.js';
import { tileNames } from './tile-table.js';
import { tileWorth } from './seats-bar.js';
import { boardCases, captureSquare, coachCase, forkAt, legalCaptures, mateCases, recaptures, spoken, turnAs } from './coach-board.js';
import { changedDefence, defenceCases, replyCases } from './coach-tactics.js';
import { branchEvidence, explainableLine as usable, greatChoice, positionIdea, quietPositionCases, replyContext, saferAlternative } from './coach-position.js';

const adverse = new Set(['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe']);
const accurate = new Set(['Best', 'Excellent', 'Good', 'Great', 'Brilliant']);
const decisiveBoard = new Set(['double-check', 'royal-fork', 'check-fork', 'knight-fork', 'pawn-fork', 'fork',
  'pin', 'skewer', 'discovered-attack', 'discovered-check', 'check-evasion', 'promotion', 'retreat']);
const worthwhile = move => tileWorth[move.captured] ?? 0;
const sanList = moves => moves.map(move => move.san).join(' ');
const wins = chance => chance >= .83;
const loses = chance => chance <= .17;
const even = chance => chance >= .41 && chance <= .59;
const terminalDraws = new Map([
  ['insufficient material', ['material-draw', 'insufficient material']],
  ['fivefold repetition', ['fivefold', 'fivefold repetition']],
  ['75-move rule', ['seventy-five-move', 'the 75-move rule']],
]);
const missedResponseGrades = new Set(['Miss', 'Mistake', 'Blunder']);

function linesFor(move, entry) {
  const root = move.before;
  const code = tileCode(move);
  const actual = entry?.played?.pv?.[0] === code ? entry.played : null;
  const preferred = entry?.best;
  const common = usable(actual) && usable(preferred) && Math.abs(actual.depth - preferred.depth) <= 4;
  const played = readWind(root, actual?.pv ?? [code], 8);
  const best = readWind(root, preferred?.pv ?? [], 8);
  const paired = common && played.moves.length && best.moves.length;
  const horizon = paired ? Math.floor(Math.min(played.moves.length, best.moves.length) / 2) * 2 : 0;
  const net = branch => horizon >= 2 ? branch.moves.slice(0, horizon).reduce((sum, tile) =>
    sum + (tile.color === move.color ? 1 : -1) * captureValue(tile), 0) : null;
  return { actual, preferred, played, best, paired,
    actualNet: net(played), bestNet: net(best), horizon };
}

export function missedGiftEvidence(prior, previousMove, entry, move) {
  const previousGrade = reviewGrade(prior);
  if (!previousMove || previousMove.after !== move.before || previousMove.color === move.color ||
      !missedResponseGrades.has(reviewGrade(entry)) || prior?.provisional || entry?.provisional ||
      (previousGrade !== 'Blunder' && !(previousGrade === 'Catastrophe' && prior.mateRun >= 1 && prior.mateRun <= 3))) return null;
  const { actual, preferred, best, paired, actualNet, bestNet, horizon } = linesFor(move, entry);
  const old = prior.played;
  const gift = best.moves[0];
  if (!paired || !usable(old) || !usable(prior.best) || Math.abs(old.depth - preferred.depth) > 4 ||
      Math.abs(old.depth - prior.best.depth) > 4 || old.pv[0] !== tileCode(previousMove) || old.pv[1] !== tileCode(gift) ||
      tileCode(gift) === tileCode(move)) return null;
  const gained = expectedScore(preferred.score), retained = expectedScore(actual.score);
  if (expectedScore(prior.best.score) < .38 || expectedScore(old.score) > .34 ||
      gained < .66 || retained > .57 || gained - retained < .18) return null;
  const previous = new Chess(previousMove.before);
  if (previous.inCheck()) return null;
  // Prove that this exact preceding move created the opportunity. A matching evaluation alone is insufficient.
  const newMate = gift.san.endsWith('#') && old.score.type === 'mate' && old.score.value === -1 &&
    !turnAs(previous, move.color).moves().some(san => san.endsWith('#'));
  const freeCapture = gift.captured && !recaptures(gift).length && horizon >= 4 && bestNet >= 2 && actualNet <= 0;
  const changed = freeCapture && changedDefence(previousMove, gift).some(item =>
    ['abandoned-defender-free-capture', 'opened-line-own-target'].includes(item.id));
  const movedIntoAttack = freeCapture && captureSquare(gift) === previousMove.to && !previousMove.promotion &&
    !legalCaptures(previous, move.color, previousMove.from).some(capture => !recaptures(capture).length);
  if (!newMate && !changed && !movedIntoAttack) return null;
  return coachCase('ubi-missed-gift-after-blunder', { best: gift.san });
}

function drawCase(entry, after, occurrences) {
  const final = terminalDraws.get(entry?.terminal);
  if (final) return coachCase(final[0], { drawRule: final[1] });
  if (after.isStalemate()) return coachCase('stalemate');
  if (after.isInsufficientMaterial()) return coachCase('material-draw');
  if (Number(after.fen().split(' ')[4]) >= 150) return coachCase('seventy-five-move');
  if (occurrences >= 5) return coachCase('fivefold');
  if (occurrences === 3) return coachCase('threefold', { claimStatus: 'The player to move can claim a draw' });
  if (Number(after.fen().split(' ')[4]) === 100) return coachCase('fifty-move', {
    halfmoveCount: 100, claimStatus: 'The player to move can claim a draw',
  });
  return null;
}

function verifiedCheckingDraw(moves, index, line, side) {
  if (!usable(line) || line.pv.length < 4) return null;
  const hand = new Chess(moves[0].before);
  for (let turn = 0; turn < index; turn++) hand.move(tileCode(moves[turn]));
  const route = drawWind(hand, [line]).find(path => path.forced && path.kind === 'repetition');
  if (!route) return null;
  const checks = readWind(hand.fen(), route.pv, route.pv.length).moves;
  const attack = checks.filter(move => move.color === side);
  return attack.length >= 2 && attack.every(move => move.san.endsWith('+')) ? sanList(checks) : null;
}

function matePaths(entry, prior, move, after, actual, preferred, paired, played, best) {
  if (!paired) return [];
  const cases = [];
  const a = actual.score;
  const b = preferred.score;
  const previous = usable(prior?.played) && prior.played.score.type === 'mate' &&
    Math.abs(prior.played.depth - actual.depth) <= 4 ? prior.played.score.value : null;
  const previousAttackDistance = previous < 0 ? -previous : null;
  const activeMate = a.type === 'mate' && a.value > 0;
  const fields = { checks: spoken(played.moves.filter(tile => tile.color === move.color && /[+#]$/.test(tile.san)).map(tile => tile.san)),
    afterMateDistance: a.type === 'mate' && a.value < 0 ? -a.value : undefined,
    playedRootMateDistance: activeMate ? a.value : undefined,
    rootMateDistance: b.type === 'mate' && b.value > 0 ? b.value : activeMate ? a.value : undefined };
  if (a.type === 'mate' && a.value < 0) {
    if (b.type === 'mate' && b.value < 0) {
      if (a.value > b.value) cases.push(coachCase('defender-mate-shortens'));
      else if (a.value === b.value) cases.push(coachCase('defender-mate-resist'));
    } else cases.push(coachCase('mate-allowed', { distance: -a.value }));
  } else if (activeMate) {
    if (b.type === 'mate' && b.value > 0 && a.value > b.value) {
      if (entry.phase === 'Endgame') cases.push(coachCase('winning-endgame-mate-delayed'));
      cases.push(coachCase('mate-delayed'));
    } else if (previousAttackDistance && a.value <= previousAttackDistance && b.type === 'mate' && a.value <= b.value) {
      if (a.value < previousAttackDistance) cases.push(coachCase('mate-distance-shorter'));
      if (entry.phase === 'Endgame' && !move.captured && !after.inCheck()) cases.push(coachCase('endgame-mate-quiet-progress'));
      if (entry.label === 'Great') cases.push(coachCase('great-mate-sequence', { ...fields, distance: a.value - 1 }));
      cases.push(coachCase('mate-continues', { ...fields, distance: a.value - 1 }));
    } else {
      if (a.value === 2 || a.value === 3) cases.push(coachCase(a.value === 2 ? 'mate-two' : 'mate-three', { distance: a.value, best: move.san }));
      cases.push(coachCase('mate-long', { distance: a.value }));
    }
  } else if (b.type === 'mate' && b.value > 0) {
    if (wins(entry.afterChance ?? expectedScore(a))) cases.push(coachCase('mate-still-winning'));
    else cases.push(coachCase('missed-mate', { distance: b.value, best: best.moves[0]?.san }));
  }
  return cases.map(item => ({ ...item, fields: { ...fields, ...item.fields } }));
}

export function reviewCases(entry, move, { prior, previousMove, index = 0, moves = [], occurrences } = {}) {
  if (!move) return [];
  const before = new Chess(move.before), after = new Chess(move.after);
  const label = reviewGrade(entry) ?? 'Unrated';
  const fallback = coachCase('grade-only-' + label.toLowerCase(), { grade: label });
  if (after.isCheckmate()) {
    const cases = mateCases(move, after, before, moves.slice(0, index));
    return cases;
  }
  const draw = drawCase(entry, after, occurrences);
  if (draw) return [draw];
  const board = boardCases(move, before, after);
  if (label === 'Catastrophe' && !entry.immediateMate && entry.mateRun >= 1 && entry.mateRun <= 3) {
    const reply = moves[index + 1]?.san ?? linesFor(move, entry).played.moves[1]?.san;
    const finish = moves.at(-1);
    return [coachCase('catastrophe', {
      distance: entry.mateRun, afterMateDistance: entry.mateRun, reply,
      finalMove: finish?.san.endsWith('#') ? finish.san : null,
      actualFinishLine: finish?.san.endsWith('#') ? sanList(moves.slice(index + 1)) : null,
    }), ...board, fallback];
  }
  if (before.moves().length === 1) {
    const evasion = board.find(item => item.id === 'check-evasion');
    return evasion ? [coachCase('forced-evasion', evasion.fields), coachCase('forced')] : [coachCase('forced')];
  }
  const quiet = quietPositionCases(move, before, after, entry?.phase);
  if (entry?.book && label === 'Book') return [coachCase('book', { opening: entry.book.name }), ...board, ...quiet];
  if (!entry || label === 'Unrated') return [...board, ...quiet, fallback];
  const { actual, preferred, played, best, paired, actualNet, bestNet, horizon } = linesFor(move, entry);
  const critical = adverse.has(label);
  const good = accurate.has(label);
  const reply = played.moves[1];
  const followup = played.moves[2];
  const alternative = best.moves[0]?.san !== move.san ? best.moves[0] : null;
  const fields = { move: move.san, best: alternative?.san, reply: reply?.san, followup: followup?.san,
    playedLine: sanList(played.moves.slice(1)), bestLine: sanList(best.moves), previousMove: previousMove?.san,
    tradeLine: sanList(played.moves.slice(0, 2)) };
  const beforeChance = paired ? entry.beforeChance ?? expectedScore(preferred.score) : null;
  const afterChance = paired ? entry.afterChance ?? expectedScore(actual.score) : null;
  const branches = branchEvidence(played, best, paired, label, actual, preferred, move, { actualNet, bestNet, horizon });
  const comparison = label === 'Great' ? greatChoice(entry, move, actual, played) : null;
  const tacticalReply = critical && usable(actual) && reply
    ? replyContext(reply, followup, boardCases(reply), 'position-reply') : null;
  const mates = matePaths(entry, prior, move, after, actual, preferred, paired, played, best);
  const replyIdea = mates.length && reply && positionIdea(reply, undefined, true);
  const cases = mates.map(item => ({ ...item, fields: { ...fields, ...item.fields,
    replyReason: replyIdea ? 'The reply ' + replyIdea : null,
  } }));

  if (label === 'Brilliant' && usable(actual) && (entry.acceptance || entry.matched)) {
    const offer = sacrificeLedger(move.before, entry.acceptance ? [tileCode(move), ...entry.acceptance] : actual.pv);
    if (offer && offer.replies.length && expectedScore(actual.score) >= .37 && entry.pointLoss <= .035) {
      const answer = offer.replies[0];
      const replyContext = answer.captured ? answer.san + ' takes the ' + tileNames[answer.captured] + ' on ' + captureSquare(answer)
        : /[+#]$/.test(answer.san) ? answer.san + ' comes with ' + (answer.san.endsWith('#') ? 'mate' : 'check') : null;
      const offerFields = { ...fields, piece: tileNames[offer.accepted.captured], square: captureSquare(offer.accepted),
        sacPiece: tileNames[offer.accepted.captured], sacSquare: captureSquare(offer.accepted), accept: offer.accepted.san,
        sacOutcome: replyContext && (move.color === 'w' ? 'White can play ' : 'Black can play ') + answer.san +
          (answer.captured ? ', taking the ' + tileNames[answer.captured] + ' on ' + captureSquare(answer)
            : answer.san.endsWith('#') ? ' for checkmate' : ' with check'),
        sacBenefit: replyContext && (answer.captured ? 'the capture ' + answer.san
          : answer.san.endsWith('#') ? 'checkmate with ' + answer.san : 'a check with ' + answer.san),
        checks: spoken(offer.checks.map(check => check.san)), reply: offer.accepted.san, followup: offer.replies[0].san };
      const example = coachCase('takeaway-thread', { move: offer.accepted.san, reply: offer.replies[0].san });
      if (captureSquare(offer.accepted) !== move.to && offer.checks.length >= 1) cases.push(coachCase('brilliant-counterplay', offerFields, example));
      if (offer.checks.length >= 2) cases.push(coachCase('sacrifice-checks', offerFields));
      if (captureSquare(offer.accepted) !== move.to) cases.push(coachCase('sacrifice-exposed', offerFields));
      cases.push(coachCase('sacrifice-accepted', offerFields), coachCase('brilliant', offerFields));
    }
  }

  const recapture = move.captured && previousMove?.captured && move.to === previousMove.to && !move.isEnPassant();
  if (paired && critical && alternative && fortuneLoss(preferred.score, actual.score) >= 45) {
    const enoughMaterial = actualNet !== null && actualNet < 0 && bestNet - actualNet >= 1;
    if (reply && enoughMaterial && !wins(afterChance)) {
      cases.push(...replyCases(move, reply, before, after, -actualNet, entry.pointLoss >= .07, fields));
    }
    if (enoughMaterial && actualNet <= -2) {
      const loss = played.moves.slice(1, horizon).find(tile => tile.color !== move.color && tile.captured);
      const retake = played.moves[played.moves.indexOf(loss) + 1];
      if (loss && retake?.captured && retake.to === loss.to) {
        const later = played.moves.slice(played.moves.indexOf(retake) + 1, horizon)
          .find(tile => tile.color !== move.color && tile.captured);
        if (loss.captured === 'q' && retake.captured === 'q' && later) {
          cases.push(coachCase('trade-then-loses', { ...fields, followup: later.san, piece: tileNames[later.captured], square: later.to }));
        }
        cases.push(coachCase('recapture-still-loses', { ...fields, followup: retake.san, material: -actualNet }));
      }
      if (recapture) cases.push(coachCase('forced-recapture-fails', { ...fields, captureReply: reply?.san, material: -actualNet }));
      cases.push(coachCase('material-loss', { ...fields, material: -actualNet },
        fields.reply && coachCase('takeaway-count')));
    }
    if (label === 'Miss' && bestNet >= 1 && bestNet > (actualNet ?? Infinity)) {
      const gain = best.moves.slice(0, horizon).find(tile => tile.color === move.color && tile.captured);
      if (gain) {
        const capture = { ...fields, piece: tileNames[gain.captured], square: captureSquare(gain),
          bestNetGain: 'a net material gain', target: 'the ' + tileNames[gain.captured] + ' on ' + captureSquare(gain) };
        if (alternative.captured && !recaptures(alternative).length) {
          const causes = previousMove && changedDefence(previousMove, alternative);
          if (causes?.some(caseInfo => caseInfo.id === 'abandoned-defender-free-capture')) {
            cases.push(coachCase('missed-capture-after-defender-left', { ...capture,
              victim: tileNames[gain.captured], victimSquare: captureSquare(gain) }));
          }
          cases.push(coachCase('missed-free-piece', capture));
        }
        cases.push(coachCase('miss-tactical', capture));
      }
    }
    if (label === 'Miss' && entry.opportunity === 'drawing-checks') {
      const cycleLine = moves.length && loses(afterChance) ? verifiedCheckingDraw(moves, index, preferred, move.color) : null;
      if (cycleLine) cases.push(coachCase('perpetual-available-missed', { ...fields, cycleLine }));
      cases.push(coachCase('miss-drawing', fields));
    }
    if (recapture && alternative.san.endsWith('+') && !alternative.captured && paired && actualNet !== null &&
        bestNet > actualNet && best.moves.slice(2, horizon).some(tile => tile.color === move.color && tile.captured && tile.to === move.to)) {
      cases.push(coachCase('missed-intermediate-check', fields));
    }
    if (tacticalReply) cases.push(tacticalReply);
    if (label === 'Blunder' && wins(beforeChance) && loses(afterChance)) cases.push(coachCase('winning-to-losing', fields));
    if (even(beforeChance) && loses(afterChance)) cases.push(coachCase('equal-to-losing', fields, coachCase('alternative-score', fields)));
    if (wins(beforeChance) && wins(afterChance)) cases.push(coachCase('winning-but-error', fields));
    if (loses(beforeChance) && loses(afterChance)) cases.push(coachCase('losing-but-error', fields));
    if (after.inCheck() && !after.isCheckmate()) cases.push(coachCase('checking-without-benefit', fields));
    if (reply && (reply.san.endsWith('+') || boardCases(reply).some(item => ['fork', 'pin', 'double-check', 'skewer'].includes(item.id)))) {
      cases.push(coachCase('opponent-reply', fields, coachCase('alternative-score', fields)));
    }
    cases.push(coachCase('evaluation-only', fields));
  }

  if (paired && good) {
    const fork = actualNet >= 1 && horizon >= 4 && forkAt(move, after, before);
    if (fork && played.moves.slice(2, horizon).some(tile => tile.color === move.color && tile.captured &&
        fork.targets.some(target => target.square === captureSquare(tile) && target.type === tile.captured))) {
      const fields = { targetA: 'the ' + fork.targetA, targetB: 'the ' + fork.targetB,
        targetASquare: fork.targets[0].square, targetBSquare: fork.targets[1].square,
        attackerPiece: tileNames[move.promotion ?? move.piece], attackerSquare: move.to };
      cases.push({ ...coachCase(move.promotion === 'n' ? 'underpromotion-knight-fork' : 'tactic-fork-created', fields),
        proof: move.promotion === 'n' ? 'knightPromotionFork' : 'forkCreated' });
    }
    const priorBad = adverse.has(reviewGrade(prior)) && usable(prior?.played) && prior.pointLoss >= .18;
    if (priorBad && wins(afterChance) && prior.beforeChance >= .83) cases.push(coachCase('losing-to-winning', fields));
    if (priorBad && even(afterChance) && prior.beforeChance >= .83) cases.push(coachCase('losing-to-equal', fields));
    if (moves.length && even(afterChance) && move.san.endsWith('+') && played.moves.filter(tile =>
      tile.color === move.color && tile.san.endsWith('+')).length >= 2) {
      const cycleLine = verifiedCheckingDraw(moves, index, actual, move.color);
      if (cycleLine) {
        if (moves[index - 2]?.san.endsWith('+')) cases.push(coachCase('perpetual-continues', { ...fields, cycleLine }));
        cases.push(coachCase('perpetual', { ...fields, side: move.color === 'w' ? 'White' : 'Black' }));
      }
    }
    if (move.captured && horizon >= 4 && actual.score.type === 'cp' && afterChance >= .48 &&
        actualNet >= worthwhile(move) && !recaptures(move).length && !move.promotion) {
      const id = { p: 'pawn-lost-actual', n: 'minor-lost-actual', b: 'minor-lost-actual', r: 'rook-won-actual', q: 'queen-lost-actual' }[move.captured];
      if (id) cases.push(coachCase(id, { piece: tileNames[move.captured], square: captureSquare(move) }));
    }
    if (move.captured && reply?.captured && reply.to === move.to && actualNet === 0) {
      if (wins(beforeChance) && wins(afterChance)) cases.push(coachCase('safe-trade-while-ahead', fields));
      cases.push(coachCase('equivalent-trade', fields));
    }
    if (horizon >= 4 && actualNet >= 2) {
      const gain = played.moves.slice(2, horizon).find(tile => tile.captured && tile.color === move.color);
      if (gain) cases.push(coachCase('material-gain', {
        ...fields, material: actualNet, followup: gain.san, victim: tileNames[gain.captured], victimSquare: captureSquare(gain),
      }));
    }
    cases.push(...defenceCases(move, before, after, good, priorBad || label === 'Great'));
    if (move.promotion && !after.inCheck() && !reply?.captured && !board.some(item => item.id.includes('fork'))) {
      cases.push(coachCase('promotion-quiet', { piece: tileNames[move.promotion] }));
    }
    if (entry.sparse && entry.phase === 'Endgame' && wins(beforeChance) && wins(afterChance)) {
      const stalemate = before.moves({ verbose: true }).find(tile => tile.lan !== move.lan && new Chess(tile.after).isStalemate());
      if (stalemate) cases.push(coachCase('endgame-stalemate-near-miss', { badAlternative: stalemate.san }));
    }
    if (!board.length && !move.captured && entry.phase === 'Endgame' && wins(beforeChance) && wins(afterChance) && actual.score.type !== 'mate') {
      cases.push(coachCase('winning-endgame-no-mate-proof'));
    }
  }

  if (tacticalReply && !cases.includes(tacticalReply)) cases.push(tacticalReply);
  if (critical) cases.push(...branches.filter(item => ['position-material-compared', 'position-alternative-exchange', 'position-weaker'].includes(item.id)));
  if (comparison?.id.startsWith('great-alternative')) cases.push(comparison);
  if (label === 'Great') {
    cases.push(...board.filter(item => decisiveBoard.has(item.id)), ...quiet.filter(item => item.id === 'position-reinforces'));
    if (comparison && !cases.includes(comparison)) cases.push(comparison);
  }
  if (recapture) cases.push(coachCase('ordinary-recapture', { square: move.to }));
  if (!critical) {
    const pin = board.find(item => item.id === 'pin');
    if (pin) cases.push({ ...coachCase('tactic-pin-created', {
      attackerPiece: tileNames[move.promotion ?? move.piece], attackerSquare: move.to,
      frontTarget: pin.fields.piece, frontSquare: pin.fields.square, rearSquare: pin.fields.kingSquare,
    }), proof: 'absolutePinCreated' });
    const discovered = board.find(item => item.id === 'discovered-attack' || item.id === 'discovered-check');
    if (discovered) cases.push({ ...coachCase('tactic-discovered-created', {
      revealedAttacker: discovered.fields.attackerAt.split(' on ')[0],
      revealedTarget: 'the ' + discovered.fields.piece, revealedSquare: discovered.fields.square,
    }), proof: 'discoveredAttackCreated' });
  }
  cases.push(...board.filter(item => label !== 'Great' || !decisiveBoard.has(item.id)),
    ...quiet.filter(item => label !== 'Great' || item.id !== 'position-reinforces'));
  if (label === 'Great' && !comparison && entry.separation >= .16 && usable(actual) && reply && followup) {
    cases.push(coachCase('great-separation', fields));
  }
  cases.push(...branches.filter(item => !critical || !['position-material-compared', 'position-alternative-exchange', 'position-weaker'].includes(item.id)));
  const defence = paired && critical && saferAlternative(reply, alternative);
  if (defence) cases.push(defence);
  if (prior?.book && !entry.book && entry.phase === 'Opening') cases.push(coachCase('opening-exit'));
  if (paired && good) {
    if (wins(beforeChance) && wins(afterChance)) cases.push(coachCase('winning-routine'));
    if (even(beforeChance) && even(afterChance)) cases.push(coachCase('equal-routine'));
    if (loses(beforeChance) && loses(afterChance) && ['Best', 'Excellent'].includes(label)) cases.push(coachCase('losing-best'));
    if (entry.phase === 'Endgame' && !move.captured && !after.inCheck() && actual.score.type === 'cp' &&
        ['Best', 'Excellent'].includes(label)) cases.push(coachCase('quiet-endgame-best'));
    cases.push(coachCase('quiet-no-proof', fields));
  }
  return [...cases, coachCase(fallback.id, { ...fields, grade: label })];
}

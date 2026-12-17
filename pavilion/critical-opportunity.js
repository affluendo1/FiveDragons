import { Chess } from 'chess.js';
import { legalLine, reliable } from './decision-proof.js';
import { replayContinuation, immediateRecapture } from './continuation-evidence.js';
import { expectedScore, fortuneValue } from './fortune.js';

export const grading52 = '5.2-critical-opportunities-r2';
const positive = new Set(['Best', 'Excellent', 'Good']);
const adverse = new Set(['Inaccuracy', 'Mistake', 'Blunder']);

function compare(move, first, second, minDepth, maxRank = 3) {
  return reliable(first, minDepth) && reliable(second, minDepth) && !first.partial && !second.partial &&
    first.rank === 1 && second.rank >= 2 && second.rank <= maxRank && first.depth === second.depth && first.pv[0] !== second.pv[0] &&
    fortuneValue(first.score) >= fortuneValue(second.score) && legalLine(move.before, first) && legalLine(move.before, second);
}

// A clean centipawn separation, a competitive expected-score drop, and
// a witnessed forcing conversion each answer a different grading question.
export const opportunityThresholds = Object.freeze({
  pawn: [105, .11], material: [115, .12], choice: [105, .145],
  contender: [.38, .83], conversion: [175, .15], tactical: true, flexible: true,
});

export function potentialGreatCandidate(meta, best, runner, gap) {
  if (meta.book || meta.terminal || meta.legalMoves < 2 || !reliable(best, 8) || !reliable(runner, 8) ||
      best.depth !== runner.depth || best.pv[0] !== meta.move.lan || meta.move.promotion) return false;
  const loss = fortuneValue(best.score) - fortuneValue(runner.score);
  return loss >= 105 || loss >= 65 && gap >= .145 ||
    loss >= 65 && meta.move.san.endsWith('+') && best.score.type === 'cp' && best.score.value >= 350;
}

export function potentialTacticalConversion(meta, best, runner) {
  const { move } = meta;
  if (meta.book || meta.terminal || meta.legalMoves < 2 || move.captured || !move.san.endsWith('+') ||
      !reliable(best, 8) || !reliable(runner, 8) || best.pv[0] !== move.lan ||
      best.score.type !== 'cp' || best.score.value < 350 || runner.score.type !== 'cp' ||
      best.score.value - runner.score.value < 65) return false;
  const board = new Chess(move.after);
  const king = board.findPiece({ type: 'k', color: board.turn() })[0];
  return board.isCheck() && board.attackers(king, move.color).some(square => square !== move.to) &&
    board.findPiece({ type: 'q', color: board.turn() }).some(square => board.attackers(square, move.color).includes(move.to));
}

function forcingConversion(meta, best, runner) {
  if (best.depth < 14 || !potentialTacticalConversion(meta, best, runner)) return false;
  const { move } = meta;
  const replay = replayContinuation(move.before, best.pv, 4);
  const payoff = replay?.steps[2]?.move;
  return payoff?.from === move.to && payoff.captured === 'q' &&
    replay.material >= 5 && (replay.steps.length === 4 || !replay.recapture);
}

export function criticalOpportunity(meta, options, grade, context, thresholds = opportunityThresholds) {
  const { move, previous, rating, legalMoves, terminal, book } = meta;
  const { verified, unrestricted, requested, decided, resource } = context;
  const [best, runner] = options ?? [];
  if (!verified || terminal || legalMoves < 2 || !grade || !best || !runner)
    return { reason: 'needs-verified-comparison' };
  if (!positive.has(grade.label) && !adverse.has(grade.label))
    return { reason: 'existing-' + grade.label.toLowerCase() };
  const bestPlayed = best.pv[0] === move.lan;
  const other = bestPlayed ? runner : options.find(line => line.pv[0] === move.lan);
  if (!other) return { reason: 'played-root-missing' };
  const before = expectedScore(best.score, rating), after = expectedScore(other.score, rating);
  const gap = before - after;
  const loss = fortuneValue(best.score) - fortuneValue(other.score);
  const details = { roots: bestPlayed ? [best.pv[0], runner.pv[0]] : [best.pv[0], move.lan],
    depth: best.depth, restriction: unrestricted ? 'unrestricted' : 'paired', gap, loss };
  const reject = reason => ({ ...details, reason });
  const award = (label, pathway) => ({ ...details, label, pathway });

  if (bestPlayed) {
    if (book || !unrestricted || options.length !== requested || options.length < 2 || move.promotion ||
        best.score.type === 'mate' && best.score.value <= 1) return reject('great-excluded');
    const flexible = thresholds.flexible;
    const minimum = flexible ? (meta.move.san.endsWith('+') ? 65 : 60) : 90;
    if (loss < minimum || !flexible && gap < .10) return reject('runner-remains-competitive');
    if (!compare(move, best, runner, flexible ? 12 : 14, 2)) return reject('incomparable-runner');
    const recapture = previous?.captured && previous.to === move.to && move.captured;
    // A forced check, subsequent queen capture and a still significant
    // material lead in the sample can justify conversion from a won position.
    if (thresholds.tactical && forcingConversion(meta, best, runner))
      return award('Great', 'forcing-tactical-conversion');
    if (before >= .92 && after >= .84 || before < .34) return reject('result-already-decided');
    if (recapture) {
      const competingCapture = previous.after === move.before && runner.pv[0].slice(2,4) === move.to &&
        before >= .43 && after <= .72 && best.depth >= 14 && (loss >= 140 || loss >= 90 && gap >= .17);
      return flexible && competingCapture ? award('Great', 'important-recapture-choice') : reject('obvious-recapture');
    }
    const surviving = runner.score.type === 'mate' && runner.score.value < 0 && before >= .35;
    const saving = before >= .43 && before <= .62 && after <= .29 && loss >= 125;
    if (surviving || saving) return award('Great', 'only-saving');
    if (resource && loss >= 120 && gap >= .13) return award('Great', 'advanced-resource');
    const beforeBoard = new Chess(move.before);
    const afterBoard = new Chess(move.after);
    const replyCapture = immediateRecapture(move, afterBoard);
    if (move.captured === 'q' && !replyCapture) return reject('free-queen');
    if (replyCapture?.piece === 'k') return reject('king-can-recapture');
    const clears = name => loss >= thresholds[name][0] && gap >= thresholds[name][1];
    const [viable, rival] = thresholds.contender;
    const difficultEvasion = flexible && best.depth >= 14 && !move.captured && before >= .40 &&
      after <= .68 && (loss >= 155 || loss >= 90 && gap >= .19);
    if (beforeBoard.isCheck() || legalMoves < 5) {
      return difficultEvasion ? award('Great', 'important-evasion') : reject('obvious-evasion');
    }
    if (move.captured === 'p' && !replyCapture && before >= .53 && after <= .75 && clears('pawn'))
      return award('Great', 'important-pawn-capture');
    if (move.captured && !replyCapture && before >= viable && after <= rival && clears('material'))
      return award('Great', 'important-material');
    const separates = flexible ? loss >= thresholds.choice[0] || loss >= 65 && gap >= thresholds.choice[1] : clears('choice');
    if (before >= viable && after <= rival && separates && (!flexible || after <= .72 || gap >= .09))
      return award('Great', 'important-choice');
    if (thresholds.conversion && before >= .89 && after < .84 && clears('conversion'))
      return award('Great', 'important-conversion');
    return reject('insufficient-great-separation');
  }
  // A decisive loss created from a live position stays a Blunder. Clear
  // defensive misses are limited to drawing resources, not failed wins.
  if (other.score.type === 'mate' && other.score.value < 0 ||
      other.score.type === 'cp' && other.score.value <= -250 && before >= .60 || before >= .60 && after < .22)
    return reject('new-decisive-loss');
  const strongSurrender = best.score.type === 'cp' && best.score.value >= 290 && other.score.type === 'cp' &&
    other.score.value >= -145 && (other.score.value <= 235 || other.score.value <= 270 && loss >= 350) &&
    loss >= 225 && (gap >= .07 || loss >= 330);
  if (loss < 135 || !strongSurrender && gap < .15 || !compare(move, best, other, 14))
    return reject('no-comparable-opportunity-loss');
  const winning = before >= .77 && after >= .31 && after <= .75 && loss >= 155 && gap >= .18 && (other.score.type !== 'cp' || other.score.value >= -75);
  const saving = before >= .44 && before <= .62 && after >= .22 && after <= .29 && other.score.type === 'cp' &&
    best.score.type === 'cp' && other.score.value > -345 && loss >= 185;
  if (strongSurrender || !decided && (winning || saving)) return award('Miss', saving ? 'missed-drawing-chance' : 'missed-advantage');
  return reject('opportunity-preserved-or-unclear');
}

// A large centipawn deterioration can have almost no effect on expected
// outcome in a lost game. This changes the label only, never numerical loss.
export function lostPositionQuality(meta, options, grade, context) {
  if (!context.verified || !context.decided || !positive.has(grade?.label)) return null;
  const [best] = options ?? [];
  const played = options?.find(line => line.pv[0] === meta.move.lan);
  if (best?.score.type !== 'cp' || !played || expectedScore(best.score, meta.rating) > .08 ||
      !compare(meta.move, best, played, 14)) return null;
  const loss = fortuneValue(best.score) - fortuneValue(played.score);
  if (loss < 240 || played.score.type === 'mate' && played.score.value >= 0) return null;
  return { label: 'Inaccuracy', pathway: 'lost-position-deterioration',
    depth: best.depth, loss,
    roots: [best.pv[0], meta.move.lan], restriction: context.unrestricted ? 'unrestricted' : 'paired' };
}

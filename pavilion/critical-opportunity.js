import { Chess } from 'chess.js';
import { legalLine, reliable } from './decision-proof.js';
import { expectedScore, fortuneValue } from './fortune.js';

export const grading52 = '5.2-critical-opportunities';
const positive = new Set(['Best', 'Excellent', 'Good']);
const adverse = new Set(['Inaccuracy', 'Mistake', 'Blunder']);

function compare(move, first, second, minDepth, maxRank = 3) {
  return reliable(first, minDepth) && reliable(second, minDepth) && !first.partial && !second.partial &&
    first.rank === 1 && second.rank >= 2 && second.rank <= maxRank && first.depth === second.depth && first.pv[0] !== second.pv[0] &&
    fortuneValue(first.score) >= fortuneValue(second.score) && legalLine(move.before, first) && legalLine(move.before, second);
}

// Use the engine gap to justify importance. The pathway describes the
// evidence we have, without asserting a tactical payoff based on the score.
export const opportunityThresholds = Object.freeze({
  pawn: [105, .11], material: [120, .12], choice: [130, .13],
  contender: [.43, .78], conversion: [175, .15],
});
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
    if (before >= .92 && after >= .84 || before < .34) return reject('result-already-decided');
    if (loss < 90 || gap < .10) return reject('runner-remains-competitive');
    if (!compare(move, best, runner, 14, 2)) return reject('incomparable-runner');
    if (previous?.captured && previous.to === move.to && move.captured)
      return reject('obvious-recapture');
    const surviving = runner.score.type === 'mate' && runner.score.value < 0 && before >= .35;
    const saving = before >= .43 && before <= .62 && after <= .29 && loss >= 125;
    if (surviving || saving) return award('Great', 'only-saving');
    if (resource && loss >= 120 && gap >= .13) return award('Great', 'advanced-resource');
    const beforeBoard = new Chess(move.before);
    const afterBoard = new Chess(move.after);
    const recaptures = move.captured ? afterBoard.moves({ verbose: true }).filter(reply => reply.captured && reply.to === move.to) : [];
    if (move.captured === 'q' && !recaptures.length) return reject('free-queen');
    if (recaptures.some(reply => reply.piece === 'k')) return reject('king-can-recapture');
    if (legalMoves < 5 || beforeBoard.isCheck()) return reject('obvious-evasion');
    const clears = name => loss >= thresholds[name][0] && gap >= thresholds[name][1];
    const [viable, rival] = thresholds.contender;
    if (move.captured === 'p' && !recaptures.length && before >= .53 && after <= .75 && clears('pawn'))
      return award('Great', 'important-pawn-capture');
    if (move.captured && !recaptures.length && before >= viable && after <= rival && clears('material'))
      return award('Great', 'important-material');
    if (before >= viable && after <= rival && clears('choice'))
      return award('Great', 'important-choice');
    if (thresholds.conversion && before >= .89 && after < .84 && clears('conversion'))
      return award('Great', 'important-conversion');
    return reject('insufficient-great-separation');
  }
  // A decisive loss created from a live position stays a Blunder. Clear
  // defensive misses are limited to drawing resources, not failed wins.
  if (other.score.type === 'mate' && other.score.value < 0 || before >= .60 && after < .24)
    return reject('new-decisive-loss');
  if (loss < 135 || gap < .15 || !compare(move, best, other, 14))
    return reject('no-comparable-opportunity-loss');
  const winning = before >= .77 && after >= .31 && after <= .75 && loss >= 155 && gap >= .18 && (other.score.type !== 'cp' || other.score.value >= -75);
  const saving = before >= .44 && before <= .62 && after >= .22 && after <= .29 && other.score.type === 'cp' &&
    best.score.type === 'cp' && other.score.value > -345 && loss >= 185;
  if (!decided && (winning || saving)) return award('Miss', saving ? 'missed-drawing-chance' : 'missed-advantage');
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

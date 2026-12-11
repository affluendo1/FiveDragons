import { accuracyMethod, ledgerAccuracy, ledgerPerformance, performanceContext, phaseNames, ratingMethod } from './ledger.js';
import { confirmMatingRuns, ledgerMethod } from './ledger-pass.js';
import { decisionSwing, reviewError, reviewGrade } from './review-trail.js';
import { fortuneValue } from './fortune.js';

export function finalReview(entries, headers) {
  const reviewed = confirmMatingRuns(entries);
  const sides = ['w', 'b'].map(color => {
    const moves = reviewed.filter(entry => entry.color === color);
    const counts = {};
    for (const move of moves) {
      const label = reviewGrade(move);
      counts[label] = (counts[label] ?? 0) + 1;
    }
    return {
      accuracy: ledgerAccuracy(moves),
      competitive: ledgerAccuracy(moves, true),
      performance: ledgerPerformance(moves, performanceContext(headers, color)),
      phases: Object.fromEntries(phaseNames.map(phase => [phase, ledgerAccuracy(moves.filter(move => move.phase === phase))])),
      counts,
    };
  });
  const pivotal = reviewed.filter(entry => !entry.decided && reviewError.has(entry.label))
    .sort((a, b) => decisionSwing(b) - decisionSwing(a));
  const strong = reviewed.find(entry => entry.label === 'Brilliant') ?? reviewed.find(entry => entry.label === 'Great');
  const turning = pivotal.find(entry => entry.best && entry.played && fortuneValue(entry.best.score) > 70 &&
    fortuneValue(entry.played.score) < -70);
  const catastrophe = pivotal.find(entry => entry.label === 'Catastrophe');
  const highlights = [['Strong decision', strong], ['Catastrophe', catastrophe], ['Costly error', pivotal.find(entry => entry !== catastrophe)],
    ['Advantage reversed', turning]].filter(([, entry], index, picks) => entry &&
      !picks.slice(0, index).some(([, previous]) => previous === entry))
    .slice(0, 3).map(([label, entry]) => ({ label, index: entry.index }));
  return { entries: reviewed, sides, highlights, versions: { classification: ledgerMethod, accuracy: accuracyMethod, rating: ratingMethod } };
}

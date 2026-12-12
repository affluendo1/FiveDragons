import { reviewEpisodes } from './chess-evidence.js';
import { openingKey } from './openings.js';
import { accuracyMethod, ledgerAccuracy, ledgerPerformance, performanceContext, phaseNames, ratingMethod } from './ledger.js';
import { confirmMatingRuns, ledgerMethod } from './ledger-pass.js';
import { decisionSwing, reviewError, reviewGrade } from './review-trail.js';
import { fortuneValue } from './fortune.js';

export function entryTactics(entry, move, following) {
  return reviewEpisodes(entry, move, following).map(episode => ({
    lifecycle: episode.lifecycle, status: episode.status, beneficiary: episode.beneficiary,
    title: episode.rootMotifs[0]?.headline ?? (episode.engineMate ? 'Mating opportunity' : 'Material tactic'),
    motifs: [...new Set(episode.rootMotifs.map(item => item.id))],
    mating: episode.engineMate || episode.mate,
    move: episode.move.san, continuation: episode.continuation,
    endKey: openingKey(episode.steps[episode.trigger + 2]?.move.after ?? episode.result),
    detail: episode.rootMotifs.slice(0, 2).map(item => item.explanation).join(' '),
  }));
}

export function finalReview(entries, headers, tiles = []) {
  const reviewed = confirmMatingRuns(entries).map((entry, index) => {
    const tactical = entryTactics(entry, tiles[index], tiles.slice(index + 1, index + 4));
    return tactical.length ? { ...entry, tactical } : entry;
  });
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

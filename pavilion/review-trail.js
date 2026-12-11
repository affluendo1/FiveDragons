import { expectedScore } from './fortune.js';

const notable = new Set(['Brilliant', 'Great', 'Book', 'Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe']);
export const reviewError = new Set(['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe']);

export function decisionSwing(entry) {
  if (Number.isFinite(entry.pointLoss)) return entry.pointLoss;
  if (!entry.best || !entry.played) return 0;
  return Math.max(0, expectedScore(entry.best.score) - expectedScore(entry.played.score));
}

export function decisionOrder(entry) {
  if (entry.label === 'Brilliant') return 1;
  if (entry.label === 'Great') return .48;
  return decisionSwing(entry);
}

export function reviewGrade(entry) {
  return entry?.book && ['Best', 'Excellent', 'Good'].includes(entry.label) ? 'Book' : entry?.label;
}

export function historyGrade(entry) {
  const label = reviewGrade(entry);
  if (notable.has(label)) return label;
  if (label === 'Best' && (entry.terminal === 'mate' || entry.separation >= .08)) return label;
  return null;
}

export function reviewTrail(entries, side, mode, filter) {
  return entries.filter(entry => (side === 'both' || side === entry.color) &&
    (!filter || filter === reviewGrade(entry) || filter === entry.phase) &&
    (mode === 'all' || filter || historyGrade(entry)));
}

export function reviewChartValue(score, range = 1200) {
  if (!score) return null;
  if (score.type === 'mate') return (score.value > 0 ? 1 : -1) *
    (.99 - Math.min(.07, Math.log1p(Math.abs(score.value)) * .02));
  return .9 * Math.max(-1, Math.min(1, Math.asinh(score.value / 300) / Math.asinh(range / 300)));
}

export const momentName = (entry, move) => move
  ? move.before.split(' ')[5] + (entry.color === 'w' ? '. ' : '… ') + entry.move
  : (Math.ceil(entry.index / 2) + (entry.color === 'w' ? '. ' : '… ') + entry.move);

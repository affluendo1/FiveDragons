import { expectedScore } from './fortune.js';

export const teachable = new Set(['Brilliant', 'Great', 'Mistake', 'Miss', 'Blunder']);
export const reviewError = new Set(['Inaccuracy', 'Mistake', 'Miss', 'Blunder']);

export function decisionSwing(entry) {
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

export function reviewTrail(entries, side, mode, filter) {
  const included = entries.filter(entry => (side === 'both' || side === entry.color) &&
    (!filter || filter === reviewGrade(entry) || filter === entry.phase));
  if (mode === 'all' || filter) return included;
  const moments = included.filter(entry => !entry.decided && (teachable.has(entry.label) || decisionSwing(entry) >= .12));
  if (!moments.length) return included.filter(entry => !entry.exact && entry.label !== 'Unrated').slice(0, 5);
  return moments.sort((a, b) => decisionOrder(b) - decisionOrder(a) || Number(a.provisional) - Number(b.provisional) ||
    a.index - b.index).slice(0, 16).sort((a, b) => a.index - b.index);
}

export const momentName = (entry, move) => move
  ? move.before.split(' ')[5] + (entry.color === 'w' ? '. ' : '… ') + entry.move
  : (Math.ceil(entry.index / 2) + (entry.color === 'w' ? '. ' : '… ') + entry.move);

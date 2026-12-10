import { fortuneLoss } from './fortune.js';
import { tileCode } from './hand.js';
import { tileWorth } from './seats-bar.js';

export function botTurnPlan(hand, level, remaining, increment, random = Math.random) {
  const opening = Number(hand.fen().split(' ')[5]) <= 8;
  const inCheck = hand.inCheck();
  const moves = hand.moves({ verbose: true });
  const nearForced = moves.length <= 3;
  const clockBudget = remaining / (opening ? 95 : 64) + increment * .35;
  const target = (opening ? 1250 : 2350) * (.65 + random() * .85) *
    (inCheck && !nearForced ? 1.45 : nearForced ? .76 : 1);
  const think = Math.floor(Math.max(0, Math.min(target, clockBudget, remaining - 80, 7000)));
  return {
    moves, think, opening,
    search: { count: Math.min(moves.length, level <= 800 ? 14 : level <= 1600 ? 9 : 4),
      depth: level <= 800 ? 8 : level <= 1600 ? 12 : level <= 2000 ? 15 : 19,
      time: Math.max(20, Math.min(think * .72, level <= 800 ? 550 : level <= 1600 ? 950 : 1850)) },
  };
}

export function humanTile(lines, moves, level, { opening, latest, random = Math.random } = {}) {
  if (!lines.length) return undefined;
  const curve = { 400: [145, 660, .27], 800: [88, 380, .16], 1200: [49, 235, .10], 1600: [29, 130, .06],
    2000: [18, 64, .025], 2400: [9, 28, .006] };
  const [temperature, cap, slip] = curve[level] ?? curve[1200];
  const lapse = random() < slip;
  const candidates = [];
  for (const line of lines) {
    const move = moves.find(tile => tileCode(tile) === line.pv[0]);
    if (!move) continue;
    const loss = fortuneLoss(lines[0].score, line.score);
    // Weaker opponents sometimes miss a threat, especially after an attractive capture or check.
    const danger = lines[0].score.type !== 'mate' && line.score.type === 'mate' && line.score.value < 0;
    if (loss > cap * (lapse ? 2 : 1) && !(danger && lapse && level <= 1200)) continue;
    const capture = tileWorth[move.captured] ?? 0;
    const recapture = latest?.captured && move.to === latest.to ? 12 : 0;
    const develop = opening && 'nb'.includes(move.piece) && ['1', '8'].includes(move.from[1]) ? 17 : 0;
    const centre = opening && ['d4', 'e4', 'd5', 'e5'].includes(move.to) ? 15 : 0;
    const castle = move.isKingsideCastle() || move.isQueensideCastle() ? 22 : 0;
    const novelty = move.san.endsWith('+') ? 8 : 0;
    const human = (capture * 8 + recapture + develop + centre + castle + novelty) * (level > 1600 ? .25 : 1);
    const penalty = danger ? cap * 1.5 : loss;
    const weight = Math.exp((human - penalty) / (temperature * (lapse ? 3.3 : 1)));
    candidates.push({ move, weight });
  }
  let cursor = random() * candidates.reduce((sum, candidate) => sum + candidate.weight, 0);
  for (const { move, weight } of candidates) {
    cursor -= weight;
    if (cursor <= 0) return move;
  }
  return candidates[0]?.move;
}

import { Chess } from 'chess.js';

export const spectrumNames = ['Best Move', 'Good Move', 'Average Move', 'Bad Move', 'Blunder'];
const tileValues = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };

export function fortuneValue(score) {
  if (score.type === 'cp') return Math.max(-12000, Math.min(12000, score.value));
  if (score.value === 0) return -30000;
  return Math.sign(score.value) * (30000 - Math.min(1000, Math.abs(score.value) * 35));
}

export function fortuneLoss(best, move) {
  if (best.type === 'mate' && move.type === 'mate' && Math.sign(best.value) === Math.sign(move.value)) {
    return Math.max(0, fortuneValue(best) - fortuneValue(move)) * .35;
  }
  return Math.max(0, fortuneValue(best) - fortuneValue(move));
}

export function displayFortune(score, multiplier = 1) {
  if (!score) return '—';
  const value = score.value * multiplier;
  if (score.type === 'mate') return value === 0 ? 'Mate' : (value < 0 ? '−' : '') + 'M' + Math.abs(value);
  return (value >= 0 ? '+' : '−') + (Math.abs(value) / 100).toFixed(2);
}

export function fiveDragons(lines) {
  const [best, ...rest] = lines;
  const dragons = [best ?? null, null, null, null, null];
  if (!best) return dragons;
  const targets = [0, 25, 75, 155, 340];
  for (const entry of rest) {
    const loss = fortuneLoss(best.score, entry.score);
    const rank = loss <= 45 ? 1 : loss <= 105 ? 2 : loss <= 220 ? 3 : 4;
    const previous = dragons[rank];
    if (!previous || Math.abs(loss - targets[rank]) < Math.abs(previous.loss - targets[rank])) {
      dragons[rank] = { ...entry, loss };
    }
  }
  return dragons;
}

export function classifyTile(best, played, second, brilliant = false) {
  if (!best || !played) return null;
  const loss = fortuneLoss(best.score, played.score);
  if (brilliant && best.pv[0] === played.pv[0] && best.depth >= 13) return { label: 'Brilliant', loss };
  if (best.pv[0] === played.pv[0]) {
    const great = second && best.depth >= 12 && fortuneLoss(best.score, second.score) >= 150 &&
      fortuneValue(best.score) > -100 && fortuneValue(best.score) < 650;
    return { label: great ? 'Great' : 'Best', loss };
  }
  const label = loss <= 28 ? 'Excellent' : loss <= 65 ? 'Good' : loss <= 110 ? 'Inaccuracy' :
    loss <= 215 ? 'Mistake' : 'Blunder';
  return { label, loss };
}

export function heavenlyHand(fen, lines) {
  const [best, second] = lines;
  if (!best || best.depth < 8 || best.pv.length < 4 || !second ||
      fortuneValue(best.score) < -25 || fortuneLoss(best.score, second.score) < 85) return null;
  const hand = new Chess(fen);
  const side = hand.turn();
  let balance = 0;
  let conceded = 0;
  let heavyReply = false;
  let forcingMove = false;
  for (const [index, code] of best.pv.slice(0, 6).entries()) {
    let move;
    try { move = hand.move(code); } catch { return null; }
    if (index === 0) forcingMove = /[+#]/.test(move.san);
    const sign = move.color === side ? 1 : -1;
    balance += (tileValues[move.captured] ?? 0) * sign;
    if (move.promotion) balance += (tileValues[move.promotion] - 100) * sign;
    if (index === 1 && (tileValues[move.captured] ?? 0) >= 320) heavyReply = true;
    if (index >= 2 && index <= 4) conceded = Math.max(conceded, -balance);
  }
  const tactical = forcingMove || best.score.type === 'mate' || fortuneValue(best.score) >= 55;
  if (!heavyReply || conceded < 215 || !tactical) return null;
  const confirmed = best.depth >= 13 && fortuneLoss(best.score, second.score) >= 120;
  return { entry: best, confirmed, conceded };
}

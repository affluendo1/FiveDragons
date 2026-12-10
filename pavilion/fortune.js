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

export function fortuneGauge(hand, ended, score, multiplier = hand.turn() === 'w' ? 1 : -1) {
  const mate = (whiteWins, label, description) => ({
    whiteShare: whiteWins ? 100 : 0, label, description, state: 'mate',
  });
  if (ended) {
    if (!hand.isCheckmate()) return { whiteShare: 50, label: 'Draw', description: 'Draw', state: 'draw' };
    const whiteWins = hand.turn() === 'b';
    return mate(whiteWins, 'Mate', (whiteWins ? 'White' : 'Black') + ' wins by checkmate');
  }
  if (!score) return null;
  const value = fortuneValue(score) * multiplier;
  const label = displayFortune(score, multiplier);
  if (score.type === 'mate') {
    const winner = value > 0 ? 'White' : 'Black';
    const description = score.value ? winner + ' can force mate in ' + Math.abs(score.value) : winner + ' wins by checkmate';
    return mate(value > 0, label, description);
  }
  return { whiteShare: 50 + 48 * Math.tanh(value / 380), label, description: 'White evaluation ' + label, state: 'score' };
}

export function readField(lines) {
  const sorted = [...lines].sort((a, b) => fortuneValue(b.score) - fortuneValue(a.score));
  const top = sorted[0];
  return sorted.map((entry, index) => ({
    ...entry, loss: fortuneLoss(top.score, entry.score), fieldRank: index + 1,
  }));
}

export function fiveDragons(lines) {
  const field = readField(lines);
  const [best, ...ranked] = field;
  const dragons = [best ?? null, null, null, null, null];
  if (!best) return dragons;
  const targets = [0, 25, 75, 155, 340];
  for (const entry of ranked) {
    const loss = entry.loss;
    const band = loss <= 45 ? 1 : loss <= 105 ? 2 : loss <= 220 ? 3 : 4;
    const previous = dragons[band];
    if (!previous || Math.abs(loss - targets[band]) < Math.abs(previous.loss - targets[band])) {
      dragons[band] = entry;
    }
  }

  // Pick ranks across the actual field when absolute loss thresholds leave a gap.
  // Relative samples get separate labels in the interface.
  const used = new Set(dragons.filter(Boolean).map(entry => entry.fieldRank));
  const choose = (band, target, low, high) => {
    if (dragons[band]) return;
    const eligible = ranked.filter(entry => entry.fieldRank > low && entry.fieldRank < high && !used.has(entry.fieldRank));
    const entry = eligible.reduce((closest, candidate) =>
      !closest || Math.abs(candidate.fieldRank - target) < Math.abs(closest.fieldRank - target)
        ? candidate : closest, null);
    if (!entry) return;
    used.add(entry.fieldRank);
    dragons[band] = { ...entry, relative: true };
  };
  const count = field.length;
  choose(1, 2, 1, dragons[2]?.fieldRank ?? dragons[3]?.fieldRank ?? dragons[4]?.fieldRank ?? count + 1);
  choose(2, (count + 1) / 2, dragons[1]?.fieldRank ?? 1, dragons[3]?.fieldRank ?? dragons[4]?.fieldRank ?? count + 1);
  choose(3, count * .8, dragons[2]?.fieldRank ?? dragons[1]?.fieldRank ?? 1, dragons[4]?.fieldRank ?? count + 1);
  return dragons;
}

function expectedScore(score) {
  return .5 + .5 * Math.tanh(fortuneValue(score) / 560);
}

function standardGrade(pointLoss) {
  if (pointLoss < .034) return 'Excellent';
  if (pointLoss < .075) return 'Good';
  if (pointLoss < .12) return 'Inaccuracy';
  return pointLoss < .212 ? 'Mistake' : 'Blunder';
}

export function classifyTile(best, played, second, brilliant = false, legalMoves) {
  if (legalMoves === 1) return { label: 'Forced', loss: 0, pointLoss: null };
  if (!best || !played) return null;
  const loss = fortuneLoss(best.score, played.score);
  if (best.pv[0] === played.pv[0]) {
    if (brilliant && best.depth >= 13) return { label: 'Brilliant', loss, pointLoss: 0 };
    const great = second && best.depth >= 12 && fortuneLoss(best.score, second.score) >= 150 &&
      fortuneValue(best.score) > -100 && fortuneValue(best.score) < 650;
    return { label: great ? 'Great' : 'Best', loss, pointLoss: 0 };
  }

  const baseline = best.score;
  const actual = played.score;
  if (baseline.type === 'cp' && actual.type === 'cp' && loss <= 12) {
    return { label: 'Best', loss, pointLoss: 0 };
  }

  let pointLoss = Math.max(0, expectedScore(baseline) - expectedScore(actual));
  if (baseline.type === 'mate' && actual.type === 'mate' && Math.sign(baseline.value) === Math.sign(actual.value)) {
    const distance = Math.max(0, actual.value - baseline.value);
    if (distance === 0) return { label: 'Best', loss, pointLoss: 0 };
    pointLoss = Math.min(.11, distance * .012);
  }
  const allowsMate = actual.type === 'mate' && actual.value < 0 &&
    (baseline.type !== 'mate' || baseline.value > 0);
  const missedMate = baseline.type === 'mate' && baseline.value > 0 && baseline.value <= 4 &&
    actual.type === 'cp' && actual.value >= 0 && actual.value < 700;
  const suddenlyMated = allowsMate && (pointLoss >= .18 ||
    (actual.value >= -2 && fortuneValue(baseline) > -400));
  const label = missedMate ? 'Miss' : suddenlyMated ? 'Blunder' : standardGrade(pointLoss);
  return { label, loss, pointLoss };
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

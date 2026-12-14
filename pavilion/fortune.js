import { investment, reliable, legalLine } from './decision-proof.js';
import { sacrificeLedger } from './tile-ledger.js';

export const spectrumNames = ['Best Move', 'Good Move', 'Average Move', 'Bad Move', 'Blunder'];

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

export function expectedScore(score, rating) {
  if (score.type === 'mate') return Number(score.value > 0);
  // Engine WDL models strong self-play. Blend with a wider curve for review decisions.
  const level = Math.max(400, Math.min(2400, rating || 1200));
  const curve = .5 + .5 * Math.tanh(fortuneValue(score) / (485 - (level - 400) * .07));
  if (!score.wdl) return curve;
  return .76 * curve + .24 * (score.wdl[0] + .5 * score.wdl[1]) / 1000;
}

function standardGrade(pointLoss) {
  if (pointLoss < .03) return 'Excellent';
  if (pointLoss < .064) return 'Good';
  if (pointLoss < .115) return 'Inaccuracy';
  return pointLoss < .28 ? 'Mistake' : 'Blunder';
}

export function classifyTile(best, played, second, brilliant = false, legalMoves, evidence = {}) {
  if (legalMoves === 1) return { label: 'Forced', loss: 0, pointLoss: null };
  if (!best || !played) return null;
  const loss = fortuneLoss(best.score, played.score);
  const baseline = best.score;
  const actual = played.score;
  const bestChance = expectedScore(baseline, evidence.rating);
  const actualChance = expectedScore(actual, evidence.rating);
  const delta=Math.max(0,bestChance-actualChance);
  if (evidence.immediateMate && !(baseline.type==='mate' && baseline.value<=0))
    return {label:bestChance < .12 ? 'Blunder' : 'Catastrophe', loss, pointLoss:delta,
      ...(bestChance >= .12 && {mateRun:1}), immediateMate:evidence.immediateMate};
  const discovery=brilliant && evidence.investment && reliable(played,15) && best.depth===played.depth;
  if (best.pv[0] === played.pv[0]) {
    const secondChance = second && expectedScore(second.score, evidence.rating);
    const comparable = evidence.resource && reliable(best,14) && reliable(second,14) &&
      second.pv[0]!==best.pv[0] && best.depth===second.depth && !(baseline.type==='mate'&&baseline.value<=1);
    const onlySurvival = comparable && best.depth >= 14 && second.score.type === 'mate' &&
      second.score.value < 0 && bestChance >= .30;
    const onlyDrawing = comparable && best.depth >= 14 && bestChance >= .44 && bestChance <= .60 &&
      secondChance < .28 && fortuneLoss(baseline, second.score) >= 125;
    const discovered = evidence.resource === 'capture-and-discovered-threat';
    const great = discovered ? comparable &&
      best.depth >= 16 && bestChance >= .42 && bestChance - secondChance >= .12 && fortuneLoss(baseline, second.score) >= 125 :
      (onlySurvival || onlyDrawing) || comparable && best.depth >= 12 && best.depth === second.depth &&
      fortuneLoss(baseline, second.score) >= 125 &&
      bestChance - secondChance >= .16 && bestChance >= .38 && secondChance < .76;
    return { label: discovery ? 'Brilliant' : great ? 'Great' : 'Best', loss, pointLoss: 0,
      ...(great && !discovery && {resource:evidence.resource}) };
  }
  if (baseline.type === 'cp' && actual.type === 'cp' && loss <= 12 && bestChance - actualChance < .034) {
    return { label: discovery ? 'Brilliant' : 'Best', loss, pointLoss: 0 };
  }

  const pointLoss = Math.max(0, bestChance - actualChance);
  let conversionLoss = 0;
  if (baseline.type === 'mate' && actual.type === 'mate' && Math.sign(baseline.value) === Math.sign(actual.value)) {
    const distance = Math.max(0, actual.value - baseline.value);
    if (distance === 0) return { label: 'Best', loss, pointLoss: 0 };
    conversionLoss = Math.min(.075, distance * .012);
  } else if (baseline.type === 'mate' && baseline.value > 0 && actualChance >= .9) {
    conversionLoss = .04;
  }
  const allowsMate = actual.type === 'mate' && actual.value < 0 && (baseline.type !== 'mate' || baseline.value > 0);
  const suddenlyMated = allowsMate && (pointLoss >= .28 || (actual.value >= -2 && fortuneValue(baseline) > -400));
  // An opportunity is an independently verified line, never a loss band.
  // Prefer a fresh decisive collapse to material a player could have won.
  const collapse=bestChance>=.55 && actualChance<.22;
  const opportunity=!allowsMate && !collapse ? evidence.missed : undefined;
  let label = suddenlyMated ? 'Blunder' : opportunity ? 'Miss' : standardGrade(pointLoss + conversionLoss);
  if (evidence.materialLoss >= 2 && loss >= 130 && pointLoss < .12 && !opportunity && !allowsMate)
    label = pointLoss < .085 ? 'Inaccuracy' : 'Mistake';
  if (discovery && ['Excellent','Good'].includes(label)) label = 'Brilliant';
  return { label, loss, pointLoss, conversionLoss, opportunity };
}

export function heavenlyHand(fen, lines) {
  const [best, second] = lines;
  if (!best || best.depth < 8 || best.pv.length < 4 || !second ||
      fortuneValue(best.score) < -40 || fortuneLoss(best.score, second.score) < 85) return null;
  let evidence;
  try { evidence = sacrificeLedger(fen, best.pv); } catch { return null; }
  if (!evidence || (!evidence.checks.length && !/[+#]$/.test(evidence.offer.san) &&
      best.score.type !== 'mate' && fortuneValue(best.score) < 65)) return null;
  const confirmed = Boolean(reliable(second,15) && best.depth===second.depth &&
    best.pv[0]!==second.pv[0] && fortuneLoss(best.score,second.score)>=115 && legalLine(fen,second) && investment(fen,best));
  return { entry: best, confirmed, conceded: evidence.given * 100, evidence };
}

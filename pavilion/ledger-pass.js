import { classifyTile, fortuneValue, heavenlyHand } from './fortune.js';
import { tileCode } from './hand.js';
import { offerRoots } from './tile-offers.js';

const budgets = {
  fast: [70, 13, 290, .24],
  auto: [105, 15, 570, .30],
  balanced: [150, 16, 850, .36],
  deep: [220, 18, 1500, .43],
};

export function ledgerBudget(pavilion) {
  const [quickTime, quickDepth, verifyTime, share] = budgets[pavilion.mode] ??
    [Math.min(240, pavilion.seconds * 40), Math.min(18, pavilion.depth), Math.min(1800, pavilion.seconds * 180), .4];
  return { quickTime, quickDepth, verifyTime, share };
}

export function previousScore(code, reply) {
  if (!reply) return undefined;
  const { type, value } = reply.score;
  // A losing mate count shrinks when the player who can mate makes a move.
  const parentValue = type === 'mate' && value <= 0 ? 1 - value : -value;
  return { score: { type, value: parentValue }, depth: reply.depth + 1, pv: [code, ...reply.pv] };
}

export function rateLedger(meta, options, reply, verified = false, unrestricted = true) {
  const { move, legalMoves, terminal, phase, book, index } = meta;
  const code = tileCode(move);
  let best = options?.[0];
  const direct = options?.find(line => line.pv[0] === code);
  let played = direct ?? previousScore(code, reply);
  if (terminal) {
    played = { score: terminal === 'mate' ? { type: 'mate', value: 1 } : { type: 'cp', value: 0 },
      depth: direct?.depth ?? best?.depth ?? 0, pv: [code] };
    if (terminal === 'mate' || best?.pv[0] === code) best = played;
  }
  const depth = best && played ? Math.min(best.depth, played.depth) : null;
  const compared = depth >= (verified ? 8 : 6) && (direct || terminal || Math.abs(best.depth - played.depth) <= 4);
  const exact = terminal === 'mate' || legalMoves === 1;
  const opportunity = unrestricted && (compared || exact) && options?.length >= 2 ? heavenlyHand(move.before, options) : null;
  const grade = compared || exact ? classifyTile(best, played, unrestricted ? options?.[1] : null, opportunity?.confirmed, legalMoves) : null;
  const naturalOffer = !verified && !exact && best?.pv[0] === code && fortuneValue(best.score) >= -45 &&
    offerRoots(move.before, [best]).length > 0;
  return { ...grade, label: grade?.label ?? 'Unrated', index, move: move.san, color: move.color,
    best, played, phase, book, terminal, depth, provisional: !verified && !exact && Boolean(grade),
    sacrificeCandidate: Boolean(opportunity || naturalOffer),
    matched: Boolean(direct && best?.depth === direct.depth), exact };
}

export function ledgerPriority(entry) {
  if (entry.exact) return 0;
  if (entry.sacrificeCandidate) return 9;
  if (entry.label === 'Unrated') return 8;
  if (entry.best?.score.type === 'mate' || entry.played?.score.type === 'mate') return 10;
  const severity = { Blunder: 7, Miss: 7, Mistake: 5, Inaccuracy: 3, Great: 3 }[entry.label] ?? 0;
  const gap = (entry.played && entry.best) ? fortuneValue(entry.played.score) - fortuneValue(entry.best.score) : 0;
  return severity + (!entry.matched && gap >= 45 ? 4 : 0);
}

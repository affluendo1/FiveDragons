import { sacrificeLedger } from './tile-ledger.js';
import { classifyTile, expectedScore, fortuneLoss, fortuneValue } from './fortune.js';
import {discoveredResource, decisionProof, immediateDanger, investment, reliable, legalLine} from './decision-proof.js';
import { tileCode } from './hand.js';
import { offerRoots } from './tile-offers.js';
import { readWind } from './open-wall.js';

import { criticalOpportunity, grading52, lostPositionQuality, potentialGreatCandidate, potentialTacticalConversion } from './critical-opportunity.js';

export const ledgerMethod = grading52;

// New rare grades require a direct, unrestricted and complete comparison.
// Production passes the requested width so a partial search cannot qualify.
function comparableResource(meta, lines, requested) {
  const { move } = meta;
  return !meta.book && lines.length >= 2 && lines.length === requested &&
    new Set(lines.map(line => line.pv[0])).size === lines.length &&
    lines.every((line, i) => reliable(line, 16) && line.depth === lines[0].depth &&
      line.rank === i + 1 && !line.partial && legalLine(move.before, line) &&
      (!i || fortuneValue(lines[i-1].score) >= fortuneValue(line.score))) &&
    lines[0].pv[0] === move.lan;
}

const budgets = {
  fast: [70, 13, 290, .24],
  auto: [90, 15, 490, .30],
  balanced: [150, 16, 850, .36],
  deep: [220, 18, 1500, .43],
};

export function ledgerBudget(pavilion) {
  const [quickTime, quickDepth, verifyTime, share] = budgets[pavilion.mode] ??
    [Math.min(240, pavilion.seconds * 40), Math.min(18, pavilion.depth), Math.min(1800, pavilion.seconds * 180), .4];
  return { quickTime, quickDepth, verifyTime, share };
}

export function previousScore(code, reply) {
  if (!reliable(reply,0)) return undefined;
  const { type, value } = reply.score;
  // A losing mate count shrinks when the player who can mate makes a move.
  const parentValue = type === 'mate' && value <= 0 ? 1 - value : -value;
  const wdl = reply.score.wdl && [...reply.score.wdl].reverse();
  return { score: { type, value: parentValue, ...(wdl ? { wdl } : {}) }, depth: reply.depth + 1, pv: [code, ...reply.pv] };
}

function materialEdge(fen, line) {
  return line?.pv.length >= 2 ? readWind(fen, line.pv, Math.min(6, line.pv.length - line.pv.length % 2)).material : 0;
}

export function rateLedger(meta, options, reply, verified = false, unrestricted = true, requested = options?.length) {
  const { move, legalMoves, terminal, phase, book, index, sparse, rating } = meta;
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
  const compared = reliable(best,0) && reliable(played,0) && depth >= (verified ? 8 : 6) && (direct || terminal || Math.abs(best.depth - played.depth) <= 4);
  const exact = terminal === 'mate' || legalMoves === 1;
  const beforeChance = best && expectedScore(best.score, rating);
  const afterChance = played && expectedScore(played.score, rating);
  const decided = (beforeChance <= .08 && afterChance <= .09) || (beforeChance >= .92 && afterChance >= .89);
  const loss = compared ? fortuneLoss(best.score, played.score) : Infinity;
  const danger=immediateDanger(move,legalMoves,terminal);
  const runner=unrestricted?options?.[1]:null;
  const matched=Boolean(direct && best?.depth===direct.depth);
  const second=best?.pv[0]===code?runner:best;
  const needsProof=verified && matched && !exact && (loss>12 ||
    runner && fortuneLoss(best.score,runner.score)>=125);
  const witness=(needsProof || danger) && best ? decisionProof(move,best,played,runner,danger) : {};
  // A legal mate in one can settle the played branch even when a timed
  // search only returned the safer alternative. Keep raw engine scores intact.
  if(witness.immediateMate && (!matched || !reliable(played,10) || played.score.type!=='mate'||played.score.value!==-1)){
    played={pv:[code,danger],depth:best.depth,score:{type:'mate',value:-1},legalProof:true};
  }
  const sound=matched && compared && !exact && !danger && loss<=35 &&
    beforeChance>=.42 && afterChance>=.42 && beforeChance-afterChance<=.04;
  let proof;
  if(sound)try{ proof=sacrificeLedger(move.before,played.pv); }catch{ /* reject stale PV */ }
  const supported=verified && sound && proof && !(best.rank>1) && reliable(best,15) && reliable(second,15) && legalLine(move.before,second) && second.depth===best.depth &&
    (best.pv[0]!==code || unrestricted && second.pv[0]!==code && fortuneLoss(best.score,second.score)>=115);
  const mechanism=supported && investment(move.before,played);
  const eligible = () => verified && matched && unrestricted && !terminal && legalMoves > 1 &&
    comparableResource(meta, options, requested);
  if (!witness.resource && needsProof && sound && best === direct && runner &&
      best.score.type === 'cp' && runner.score.type === 'cp' && !decided &&
      fortuneLoss(best.score, runner.score) >= 125 && beforeChance - expectedScore(runner.score, rating) >= .12 &&
      move.captured && !(meta.previous?.captured && meta.previous.to === move.to) &&
      eligible() && discoveredResource(move)) witness.resource = 'capture-and-discovered-threat';
  const exceptional=Boolean(mechanism && (mechanism === 'forced-king-decoy' ?
    best === direct && second.score.type === 'cp' && second.score.value < 350 && eligible() : !decided ||
    mechanism==='opened-line-recovery' && fortuneValue(best.score)<500 ||
    mechanism==='forced-clearance' && second.score.type==='cp' && second.score.value<350));
  const playedMaterial=compared && !decided && best.pv[0]!==code?materialEdge(move.before,played):0;
  const grade=compared || exact || witness.immediateMate ? classifyTile(best,played,runner,exceptional,legalMoves,
    {rating,...witness,investment:mechanism,materialLoss:-playedMaterial}):null;
  const context = { verified: verified && matched && compared && !exact && !danger, unrestricted,
    requested, decided, resource: witness.resource };
  const critical = lostPositionQuality(meta, options, grade, context) ?? criticalOpportunity(meta, options, grade, context);
  const finalGrade = critical.label ?? grade?.label;
  const naturalOffer = !verified && !exact && reliable(played,6) && (!decided || fortuneValue(played.score)<500 || played.score.type==='mate') &&
    fortuneValue(played.score) >= -85 && offerRoots(move.before, [played]).length > 0;
  const separation = unrestricted && options?.[1] && best ? Math.max(0, beforeChance - expectedScore(options[1].score, rating)) : null;
  const verifyChoice = !verified && !exact && potentialGreatCandidate(meta, best, runner, separation);
  const verifyTacticalChoice = !verified && !exact && potentialTacticalConversion(meta, best, runner);
  const verifyGain=!verified && decided && reliable(best,8) && reliable(played,8) &&
    best.score.type==='cp' && (best.score.value>=120 && loss>=150 || beforeChance<=.08 && loss>=240) && best.pv[0]!==code;
  const weight = decided ? sparse ? .04 : .38 : 1;
  const label=book && !terminal && ['Best','Good','Excellent'].includes(finalGrade) ? 'Book' : finalGrade ?? 'Unrated';
  return { ...grade, label, critical, index, move: move.san, color: move.color,
    best, played, phase, book, terminal, depth:played?.legalProof?best.depth:depth, beforeChance,
    afterChance:played?.legalProof?0:afterChance, sparse, provisional: !verified && !exact && Boolean(grade) && !witness.immediateMate,
    ...(verifyChoice && { verifyChoice: true }), ...(verifyTacticalChoice && { verifyTacticalChoice: true }), ...(verifyGain && {verifyGain:true}),
    ...(danger && !witness.immediateMate && {verifyDanger:true}),
    ...(exceptional && {investment:mechanism}),
    ...(grade?.opportunity==='material' && {transaction:witness.transaction}),
    sacrificeCandidate: Boolean(proof || naturalOffer), weight, decided,
    alternativeCount: options?.length ?? 0, constrained: !unrestricted,
    separation, ...(label === 'Great' && { runnerUp: options[1] }),
    exceptional, matched:matched&&!played?.legalProof, exact,
    playedSource: terminal ? 'terminal-board' : played?.legalProof ? 'legal-mate-reply'
      : direct ? 'root-search' : played ? 'reconstructed-child' : 'unavailable' };
}

// The scheduler version invalidates derived in-session/engine-cache reports,
// while compatible saved snapshots remain available until explicitly reanalysed.
export const verificationMethod = '5-bounded-opportunities';

export function verificationAllowance(time, manual = false) {
  let remaining = time * (manual ? 2 : 1) + Math.min(430, time);
  return requested => {
    const granted = Math.min(remaining, requested);
    remaining -= granted;
    return granted;
  };
}

export function verificationPriority(entry) {
  if (entry.exact) return { priority: 0, reason: 'exact' };
  if (entry.verifyDanger || entry.immediateMate || entry.best?.score.type === 'mate' && entry.best.score.value === 1)
    return { priority: 15, reason: 'mate-danger' };
  if (entry.verifyTacticalChoice) return { priority: 11, reason: 'forcing-conversion' };
  if (entry.verifyGain) return { priority: 8, reason: 'conversion-loss' };
  if (entry.verifyChoice) return { priority: 4, reason: 'exceptional-choice' };
  if (entry.label === 'Book') return { priority: 0, reason: 'book' };
  if (entry.sacrificeCandidate) return { priority: 9, reason: 'investment' };
  if (entry.label === 'Unrated') return { priority: 12, reason: 'insufficient-comparison' };
  if (entry.decided) return { priority: 0, reason: 'decided' };
  if (entry.best?.score.type === 'mate' || entry.played?.score.type === 'mate')
    return { priority: 10, reason: 'mate-score' };

  const severity = { Blunder: 7, Miss: 7, Mistake: 5, Inaccuracy: 3, Great: 3 }[entry.label] ?? 0;
  if (!entry.matched && reliable(entry.best, 0) && reliable(entry.played, 0) &&
      entry.best.score.type === 'cp' && entry.played.score.type === 'cp') {
    const gap = fortuneValue(entry.best.score) - fortuneValue(entry.played.score);
    if (gap >= 45) return { priority: severity + 4, reason: 'unmatched-loss', gap };
    if (gap <= -45) return { priority: severity + 4, reason: 'inconsistent-scores', gap };
  }
  return { priority: severity, reason: severity ? 'grade-severity' : 'routine' };
}

export function ledgerPriority(entry) {
  return verificationPriority(entry).priority;
}

export function verificationCandidates(entries, share) {
  const limit = Math.max(4, Math.ceil(entries.length * share));
  const ranked = entries.map((entry, index) => ({ index, ...verificationPriority(entry) }))
    .filter(entry => entry.priority > 0)
    .sort((a, b) => b.priority - a.priority || a.index - b.index);
  if (limit < 8) return ranked.slice(0, limit);
  const protectedChecks = ranked.filter(candidate => candidate.priority >= 9).slice(0, limit);
  const remaining = limit - protectedChecks.length;
  const candidates = ranked.filter(candidate => candidate.priority < 9);
  // Use part of the existing budget on credible unrestricted comparisons.
  // Mate and other high-priority verification retain their places.
  const choices = candidates.filter(candidate => candidate.reason === 'exceptional-choice')
    .sort((a, b) => (entries[b.index].separation ?? 0) - (entries[a.index].separation ?? 0) || a.index - b.index)
    .slice(0, Math.min(remaining, Math.floor(limit / 4)));
  const ordered = [...new Set([...choices, ...candidates])];
  return [...protectedChecks, ...ordered.slice(0, remaining)];
}

export function confirmMatingRuns(entries) {
  const changes = new Map();
  for (let index = 0; index < entries.length; index++) {
    const mistake = entries[index];
    const before = mistake.best?.score;
    const after = mistake.played?.score;
    if (['Forced','Brilliant','Great'].includes(mistake.label) || mistake.beforeChance < .12 ||
        mistake.provisional || mistake.matched === false || mistake.immediateMate || mistake.best?.bound || mistake.played?.bound ||
        before?.bound || after?.bound || before?.type !== 'cp' || Math.abs(before.value) > 125 ||
        after?.type !== 'mate' || after.value < -3 || after.value >= -1) continue;
    const distance = -after.value;
    const attack = [];
    let remaining = distance;
    for (let turn = 0; turn < distance; turn++) {
      const offset = index + 1 + turn * 2;
      const entry = entries[offset];
      const score = entry?.played?.score;
      if (entry?.color === mistake.color || score?.type !== 'mate' ||
          score.value < 1 || score.value > remaining) break;
      const best = entry.best?.score;
      if (best?.type === 'mate' && best.value > 0 && score.value > best.value) break;
      attack.push(offset);
      if (entry.terminal === 'mate') {
        changes.set(index, { ...mistake, label: 'Catastrophe', mateRun: distance });
        for(const ply of attack)if(!['Forced','Brilliant','Great'].includes(entries[ply].label))
          changes.set(ply,{...entries[ply],label:'Best'});
        break;
      }
      remaining = score.value - 1;
    }
  }
  return changes.size ? entries.map((entry, index) => changes.get(index) ?? entry) : entries;
}

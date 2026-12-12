import { decisionMessage } from './coach-decision.js';
import { displayFortune, fortuneValue } from './fortune.js';
import { pearlLine, tileCode } from './hand.js';
import { readWind, tilePurpose } from './open-wall.js';
import { tileIdea } from './tile-ideas.js';
import { sacrificeLedger } from './tile-ledger.js';
import { tileNames } from './tile-table.js';

export const ledgerLabels = ['Brilliant', 'Great', 'Best', 'Excellent', 'Good', 'Forced', 'Inaccuracy', 'Mistake', 'Miss', 'Blunder'];
export const phaseNames = ['Opening', 'Middlegame', 'Endgame'];

export function handPhase(hand) {
  const weights = { n: 3, b: 3, r: 5, q: 9 };
  const material = hand.board().flat().reduce((total, piece) => total + (weights[piece?.type] ?? 0), 0);
  if (material <= 24) return 'Endgame';
  return Number(hand.fen().split(' ')[5]) <= 10 ? 'Opening' : 'Middlegame';
}

export const accuracyMethod = 'outcome-3';
export const ratingMethod = 'performance-3';

function scoredEntries(entries) {
  return entries.filter(entry => entry.label !== 'Forced' && entry.label !== 'Book' && Number.isFinite(entry.pointLoss));
}

function decisionWeight(entry) {
  const distinction = Math.min(1, (entry.separation ?? 0) / .22);
  if (entry.decided) return entry.sparse ? 0 : distinction * .3;
  return .8 + distinction * .65 + Math.min(.55, (entry.pointLoss ?? 0) * 1.7);
}

function moveAccuracy(entry, competitive) {
  return 100 * Math.exp(-(competitive ? 4.6 : 6) * Math.max(0, entry.pointLoss) -
    1.5 * Math.max(0, entry.conversionLoss ?? 0));
}

export function ledgerAccuracy(entries, competitive = false) {
  let sum = 0, mean = 0, harmonic = 0;
  for (const entry of scoredEntries(entries)) {
    const weight = competitive ? decisionWeight(entry) : entry.weight ?? 1;
    if (!weight) continue;
    const score = moveAccuracy(entry, competitive);
    sum += weight;
    mean += weight * score;
    harmonic += weight / (score + 18);
  }
  return sum ? Math.max(0, Math.min(100, .8 * mean / sum + .2 * (sum / harmonic - 18))).toFixed(1) : null;
}

const ratingOrNull = value => +value >= 100 && +value <= 3500 ? +value : null;

export function performanceContext(headers, side) {
  const white = side === 'w';
  return {
    player: headers[white ? 'WhiteElo' : 'BlackElo'],
    opponent: headers[white ? 'BlackElo' : 'WhiteElo'],
    result: headers.Result === '1/2-1/2' ? .5 :
      headers.Result === '1-0' ? Number(white) : headers.Result === '0-1' ? Number(!white) : null,
    seconds: /^(\d+)(?:\+\d+)?$/.test(headers.TimeControl ?? '') ? Number(headers.TimeControl.split('+')[0]) : null,
  };
}

export function ledgerPerformance(entries, context) {
  const { player, opponent, result, seconds } = typeof context === 'number' ? { opponent: context } : context ?? {};
  const own = ratingOrNull(player), other = ratingOrNull(opponent);
  if (own === null && other === null) return null;
  const decisions = scoredEntries(entries).filter(entry => entry.index >= 5 && entry.best && decisionWeight(entry) >= .5);
  if (decisions.length < 8) return null;
  const weights = decisions.map(entry => decisionWeight(entry));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const sample = total ** 2 / weights.reduce((sum, weight) => sum + weight ** 2, 0);
  const quality = +ledgerAccuracy(decisions, true);
  const anchor = .7 * (own ?? other) + .3 * (other ?? own);
  const expectedQuality = 65 + .009 * (anchor - 800) + (seconds < 180 && seconds !== null ? -5 : seconds >= 1200 ? 3 : 0);
  const confidence = sample / (sample + 12);
  const expectedResult = own !== null && other !== null ? 1 / (1 + 10 ** ((other - own) / 400)) : .5;
  const resultSignal = Number.isFinite(result) ? 335 * (result - expectedResult) : 0;
  const center = anchor + confidence * (1050 * Math.tanh((quality - expectedQuality) / 26) + resultSignal);
  const uncertainty = 240 + 220 * Math.sqrt(8 / sample) + (own === null || other === null ? 100 : 0);
  const round = value => Math.max(100, Math.min(3500, Math.round(value / 50) * 50));
  return { estimate: round(center), low: round(center - uncertainty), high: round(center + uncertainty), decisions: decisions.length };
}

export function gradeReason(entry, move, pinned = false) {
  const reason=!pinned && decisionMessage(entry,move);
  if(reason)return reason.text;
  if (!pinned && entry?.label === 'Catastrophe') {
    const attacker = entry.color === 'w' ? 'Black' : 'White';
    return 'This gave ' + attacker + ' a mating line in ' + entry.mateRun + '.';
  }
  if (entry?.terminal && !pinned) {
    if (entry.terminal === 'mate') return 'This move delivers checkmate.';
    if (entry.terminal === 'stalemate') return 'The opponent has no legal move and their king is outside check, so the game is drawn.';
    return 'This position is drawn by ' + entry.terminal + '.';
  }
  if (entry?.label === 'Forced') return 'This was the only legal move.';
  if (!entry?.best || !entry.played || entry.label === 'Unrated') return 'Stockfish didn’t reach sufficient depth for a reliable comparison. ' + (tileIdea(move)?.detail ?? tilePurpose(move));
  const best = readWind(move.before, entry.best.pv, 6);
  const played = pinned ? best : readWind(move.before, entry.played.pv, 6);
  const first = played.moves[0] ?? move;
  const alternative = best.moves[0];
  const evaluation = displayFortune((pinned ? entry.best : entry.played).score);
  const reply = played.moves[1];
  const score = (pinned ? entry.best : entry.played).score;
  const idea = tileIdea(first);
  const replyIdea = tileIdea(reply);
  const purpose = idea?.detail ?? tilePurpose(first);
  if (score.type === 'mate') {
    const attacker = score.value > 0 ? move.color : move.color === 'w' ? 'b' : 'w';
    const sequence = played.moves.filter(tile => tile.color === attacker && /[+#]$/.test(tile.san)).slice(0, 3).map(tile => tile.san).join(', ');
    const consequence = score.value > 0 ? 'This forces mate in ' + score.value : 'This leaves the opponent a forced mate in ' + Math.abs(score.value);
    return consequence + (sequence ? ' with the checks ' + sequence : reply ? ' after ' + reply.san : '') + '.';
  }
  if (!pinned && entry.label === 'Miss' && alternative) {
    if (entry.best.score.type === 'mate') return alternative.san + ' forces mate in ' + entry.best.score.value +
      '. ' + first.san + ' lets that chance slip.';
    if (entry.opportunity === 'drawing-checks') return alternative.san + ' keeps the evaluation near equal with a sequence of checks. ' +
      first.san + ' gives up that defensive resource.';
    const gain = best.captures.find(tile => tile.color === move.color);
    return alternative.san + ' could turn the position into a winning advantage' +
      (gain ? ' by taking the ' + tileNames[gain.captured] + ' on ' + gain.to + ' in the main line.' : '.') +
      ' After ' + first.san + ' the engine evaluates the position at ' + evaluation + '.';
  }
  const offer = sacrificeLedger(move.before, entry.acceptance && !pinned
    ? [tileCode(first), ...entry.acceptance] : (pinned ? entry.best : entry.played).pv);
  if (offer && (entry.label === 'Brilliant' || (fortuneValue(score) >= -45 && offer.checks.length >= 2))) {
    const target = tileNames[offer.accepted.captured];
    const exposed = offer.accepted.to !== first.to ? ' leaves the ' + target + ' on ' + offer.accepted.to + ' exposed' :
      ' offers the ' + target + ' on ' + offer.accepted.to;
    const reply = offer.replies[0];
    return first.san + exposed + '. After ' + offer.accepted.san + ', ' +
      (offer.checks.length >= 2 ? offer.checks.slice(0, 3).map(check => check.san).join(', ') +
        ' keep the checks going and the engine evaluates the line at ' + evaluation + '.'
        : (reply ? reply.san + ' is the follow-up in the engine line.' : 'the engine finds compensation.'));
  }
  const materialLoss = played.captures.find(tile => tile.color !== move.color);
  const materialGain = played.captures.find(tile => tile.color === move.color);
  const length = Math.min(best.moves.length, played.moves.length, 6);
  const horizon = length - length % 2;
  const bestBalance = horizon ? readWind(move.before, entry.best.pv, horizon).material : 0;
  const playedBalance = horizon ? readWind(move.before, (pinned ? entry.best : entry.played).pv, horizon).material : 0;
  const difference = bestBalance - playedBalance;
  if (!pinned && difference >= 2 && playedBalance <= -2 && materialLoss && played.moves.indexOf(materialLoss) < horizon && (entry.pointLoss ?? 0) >= .05) {
    const followup = played.moves[played.moves.indexOf(materialLoss) + 1];
    const exchangedQueens = materialLoss.captured === 'q' && followup?.captured === 'q' && materialLoss.to === followup.to;
    const later = exchangedQueens && played.moves.slice(played.moves.indexOf(followup) + 1, horizon)
      .find(tile => tile.captured && tile.color !== move.color);
    if (exchangedQueens && later) return materialLoss.san + ' and ' + followup.san + ' exchange queens evenly. ' +
      later.san + ' later takes the ' + tileNames[later.captured] + ' on ' + later.to + '. Over ' + horizon +
      ' plies that line loses ' + Math.abs(playedBalance) + ' material points.' +
      (alternative && alternative.san !== first.san ? ' ' + alternative.san + ' avoids that sequence.' : '');
    const response = followup?.captured && followup.to === materialLoss.to ? ' Even after ' + followup.san + ', the' : ' The';
    return materialLoss.san + ' takes the ' + tileNames[materialLoss.captured] + ' on ' + materialLoss.to + '.' + response +
      ' first ' + horizon + ' plies of this line lose ' + Math.abs(playedBalance) + ' material points.' +
      (alternative && alternative.san !== first.san ? ' ' + alternative.san + ' keeps more material in its main line.' : '');
  }
  if (!pinned && replyIdea && (entry.pointLoss ?? 0) >= .05) return reply.san + ' is the critical reply. ' + replyIdea.detail;
  if (playedBalance >= 2 && materialGain && played.moves.indexOf(materialGain) < horizon) {
    return materialGain.san + ' starts a material gain. The first ' + horizon + ' plies gain ' + playedBalance + ' material points.';
  }
  if (alternative && alternative.san !== first.san && !pinned) {
    const bestIdea = tilePurpose(alternative);
    if (entry.label === 'Best') return [purpose, first.san + ' and ' + alternative.san + ' evaluate nearly the same.'].filter(Boolean).join(' ');
    if (bestIdea) return [purpose, alternative.san + ' is the stronger line. ' + bestIdea].filter(Boolean).join(' ');
  }
  if (first.captured && reply?.captured && reply.to === first.to && Math.abs(playedBalance) < 1 &&
      ['Best', 'Great', 'Excellent', 'Good'].includes(entry.label)) {
    return first.san + ' and ' + reply.san + ' exchange material evenly in the shown line. The position evaluates at ' + evaluation + '.';
  }
  if (purpose) return purpose;
  if (alternative && alternative.san !== first.san && !pinned) return alternative.san + ' evaluates at ' +
    displayFortune(entry.best.score) + ' for the mover. ' + first.san + (reply ? ' allows ' + reply.san + ' and' : '') +
    ' evaluates at ' + evaluation + '.';
  return (reply ? reply.san + ' is the strongest reply found. ' : '') + 'The position evaluates at ' + evaluation + ' for the mover.';
}

export function reviewArrows(entry, move, pinned = false) {
  if (!entry || !move) return [];
  const played = tileCode(move);
  const preferred = entry.best?.pv[0];
  const alternative = preferred && preferred !== played && entry.label !== 'Best'
    ? pearlLine(move.before, [preferred])[0] : null;
  const best = alternative && { ...alternative, label: 'B', role: 'Best alternative', tone: 'best' };
  if (pinned) return best ? [{ ...best, selected: true }] : [];
  const tone = ['Blunder', 'Catastrophe'].includes(entry.label) ? 'blunder' :
    ['Mistake', 'Miss', 'Inaccuracy'].includes(entry.label) ? 'bad' : 'good';
  const arrows = [{ code: played, san: move.san, label: 'P', role: 'Played', tone, selected: true }];
  if (best) arrows.push(best);
  const replyCode = entry.played?.pv[0] === played ? entry.played.pv[1] : null;
  const reply = replyCode && pearlLine(move.after, [replyCode])[0];
  if (reply) arrows.push({ ...reply, label: 'R', role: 'Opponent reply', tone: 'alt' });
  return arrows;
}

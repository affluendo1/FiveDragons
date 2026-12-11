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

const gradeCeilings = { Inaccuracy: 82, Mistake: 58, Miss: 64, Blunder: 30, Catastrophe: 30 };

function scoredEntries(entries) {
  return entries.filter(entry => entry.label !== 'Forced' && Number.isFinite(entry.pointLoss));
}

export function ledgerAccuracy(entries, competitive = false) {
  const scores = scoredEntries(entries).filter(entry => !competitive || !entry.decided);
  if (!scores.length) return null;
  let sum = 0, mean = 0, harmonic = 0;
  for (const entry of scores) {
    const weight = entry.weight ?? 1;
    const score = Math.min(Math.max(0, 104 * Math.exp(-Math.max(0, entry.pointLoss) * 4.05) - 4),
      gradeCeilings[entry.label] ?? 100);
    sum += weight;
    mean += weight * score;
    harmonic += weight / (score + 18);
  }
  return Math.max(0, .7 * mean / sum + .3 * (sum / harmonic - 18)).toFixed(1);
}

export function ledgerPerformance(entries, opponentRating) {
  if (!(opponentRating >= 100 && opponentRating <= 3500)) return null;
  const decisions = scoredEntries(entries).filter(entry => entry.index >= 9 && !entry.decided && entry.best);
  if (decisions.length < 8) return null;
  const average = decisions.reduce((total, entry) => total + entry.pointLoss, 0) / decisions.length;
  // An experimental performance band against the recorded opponent. This is a broad comparison,
  // since a game's quality scores are not a calibrated win probability against people.
  const center = opponentRating + 260 * Math.tanh((.075 - average) / .075);
  const uncertainty = 300 + 180 * Math.sqrt(8 / decisions.length);
  const round = value => Math.max(100, Math.min(3500, Math.round(value / 50) * 50));
  return { estimate: round(center), low: round(center - uncertainty), high: round(center + uncertainty), decisions: decisions.length };
}

export function gradeReason(entry, move, pinned = false) {
  if (!pinned && entry?.label === 'Catastrophe') {
    const attacker = entry.color === 'w' ? 'Black' : 'White';
    return 'From a roughly equal position, this gave ' + attacker + ' a forced mate in ' + entry.mateRun + ', which they found.';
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

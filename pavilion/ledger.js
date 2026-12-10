import { displayFortune, fortuneValue } from './fortune.js';
import { pearlLine, tileCode } from './hand.js';
import { readWind, tilePurpose } from './open-wall.js';
import { tileIdea } from './tile-ideas.js';
import { tileNames } from './tile-table.js';

export const ledgerLabels = ['Brilliant', 'Great', 'Best', 'Excellent', 'Good', 'Forced', 'Inaccuracy', 'Mistake', 'Miss', 'Blunder'];
export const phaseNames = ['Opening', 'Middlegame', 'Endgame'];

export function handPhase(hand) {
  const weights = { n: 3, b: 3, r: 5, q: 9 };
  const material = hand.board().flat().reduce((total, piece) => total + (weights[piece?.type] ?? 0), 0);
  if (material <= 24) return 'Endgame';
  return Number(hand.fen().split(' ')[5]) <= 10 ? 'Opening' : 'Middlegame';
}

const gradeCeilings = { Inaccuracy: 82, Mistake: 58, Miss: 64, Blunder: 30 };

export function ledgerAccuracy(entries) {
  const scores = entries
    .filter(entry => entry.label !== 'Forced' && Number.isFinite(entry.pointLoss))
    .map(entry => {
      const score = Math.max(0, 104 * Math.exp(-Math.max(0, entry.pointLoss) * 4.05) - 4);
      return Math.min(score, gradeCeilings[entry.label] ?? 100);
    });
  if (!scores.length) return null;
  const mean = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  const guardedMean = scores.length / scores.reduce((sum, score) => sum + 1 / (score + 18), 0) - 18;
  return Math.max(0, .7 * mean + .3 * guardedMean).toFixed(1);
}

export function ledgerPerformance(entries) {
  const measured = entries.filter(entry => entry.index >= 9 && entry.label !== 'Forced' &&
    Number.isFinite(entry.pointLoss) && entry.best && Math.abs(fortuneValue(entry.best.score)) < 750);
  if (measured.length < 8) return null;
  const losses = measured.map(entry => entry.pointLoss);
  const mean = losses.reduce((total, loss) => total + loss, 0) / losses.length;
  const serious = losses.filter(loss => loss >= .12).length / losses.length;
  const sampleWeight = measured.length / (measured.length + 10);
  const estimate = 2400 - 8700 * mean - 800 * serious;
  return Math.round(Math.max(200, Math.min(2800, 1450 + (estimate - 1450) * sampleWeight)) / 50) * 50;
}

export function gradeReason(entry, move, pinned = false) {
  if (entry?.terminal && !pinned) {
    if (entry.terminal === 'mate') return 'This delivers checkmate. The king has no legal escape, block or capture.';
    if (entry.terminal === 'stalemate') return 'The opponent has no legal move and their king is outside check, so the game is drawn.';
    return 'This position is drawn by ' + entry.terminal + '.';
  }
  if (entry?.label === 'Forced') return 'This was the only legal move. Forced moves are excluded from accuracy.';
  if (!entry?.best || !entry.played) return 'Stockfish didn’t reach sufficient depth for a reliable comparison. ' + tilePurpose(move);
  const best = readWind(move.before, entry.best.pv, 6);
  const played = pinned ? best : readWind(move.before, entry.played.pv, 6);
  const first = played.moves[0] ?? move;
  const alternative = best.moves[0];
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
    return alternative.san + ' forces mate in ' + entry.best.score.value + '. ' + first.san + ' gives the king a way out of that mating line.';
  }
  if (!pinned && entry.label === 'Brilliant') {
    if (entry.acceptance) {
      const [capture, answer, defence, followup] = readWind(move.after, entry.acceptance, 4).moves;
      if (capture && answer) return 'If ' + capture.san + ' accepts the ' + tileNames[capture.captured] + ', ' +
        answer.san + ' is the key reply.' + (defence && followup ? ' The continuation is ' + defence.san + ' ' + followup.san + '.' : '');
    }
    return 'The sacrifice draws the opponent into ' + (reply?.san ?? 'the shown reply') +
      '. The continuation ' + played.moves.slice(2, 5).map(tile => tile.san).join(' ') + ' keeps the sacrifice viable.';
  }
  const materialLoss = played.captures.find(tile => tile.color !== move.color);
  const materialGain = played.captures.find(tile => tile.color === move.color);
  const difference = best.material - played.material;
  if (!pinned && difference >= 2 && played.material <= -2 && materialLoss && (entry.pointLoss ?? 0) >= .05) {
    const followup = played.moves[played.moves.indexOf(materialLoss) + 1];
    const response = followup?.captured && followup.to === materialLoss.to ? ' Even after ' + followup.san + ', the' : ' The';
    return materialLoss.san + ' takes the ' + tileNames[materialLoss.captured] + ' on ' + materialLoss.to + '.' + response +
      ' shown exchanges lose ' + Math.abs(played.material) + ' material points.' +
      (alternative && alternative.san !== first.san ? ' ' + alternative.san + ' keeps more material in its main line.' : '');
  }
  if (!pinned && replyIdea && (entry.pointLoss ?? 0) >= .05) return reply.san + ' is the critical reply. ' + replyIdea.detail;
  if (played.material >= 2 && materialGain) {
    return materialGain.san + ' starts a material gain. The shown line leaves you up ' + played.material + ' points from the exchanges.';
  }
  if (alternative && alternative.san !== first.san && !pinned) {
    const bestIdea = tilePurpose(alternative);
    if (entry.label === 'Best') return [purpose, first.san + ' and ' + alternative.san + ' evaluate nearly the same.'].filter(Boolean).join(' ');
    if (bestIdea) return [purpose, alternative.san + ' is the stronger line. ' + bestIdea].filter(Boolean).join(' ');
  }
  if (purpose) return purpose;
  if (reply) return 'After ' + first.san + ', ' + reply.san + ' is the strongest reply found. The evaluated line is ' +
    displayFortune(score) + ' for the mover. A specific tactical cause was not identified.';
  return 'The evaluated line is ' + displayFortune(score) + ' for the mover.';
}

export function reviewArrows(entry, move, pinned = false) {
  if (!entry || !move) return [];
  const played = tileCode(move);
  const preferred = entry.best?.pv[0];
  const alternative = preferred && preferred !== played && entry.label !== 'Best'
    ? pearlLine(move.before, [preferred])[0] : null;
  const best = alternative && { ...alternative, label: 'B', role: 'Best alternative', tone: 'best' };
  if (pinned) return best ? [{ ...best, selected: true }] : [];
  const tone = entry.label === 'Blunder' ? 'blunder' :
    ['Mistake', 'Miss', 'Inaccuracy'].includes(entry.label) ? 'bad' : 'good';
  const arrows = [{ code: played, san: move.san, label: 'P', role: 'Played', tone, selected: true }];
  if (best) arrows.push(best);
  const replyCode = entry.played?.pv[0] === played ? entry.played.pv[1] : null;
  const reply = replyCode && pearlLine(move.after, [replyCode])[0];
  if (reply) arrows.push({ ...reply, label: 'R', role: 'Opponent reply', tone: 'alt' });
  return arrows;
}

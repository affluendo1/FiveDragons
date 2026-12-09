import { displayFortune } from './fortune.js';
import { pearlLine, tileCode } from './hand.js';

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

export function gradeReason(entry, move) {
  if (entry?.label === 'Forced') return 'This was the only legal move. Forced moves are excluded from accuracy.';
  if (!entry?.best || !entry.played) return 'Stockfish didn’t reach sufficient depth to grade this move.';
  const best = pearlLine(move.before, entry.best.pv.slice(0, 3));
  const played = pearlLine(move.before, entry.played.pv.slice(0, 3));
  const alternative = best[0]?.san;
  const reply = played[1]?.san;
  const score = entry.played.score;
  if (move.san.endsWith('#')) return 'This move delivers checkmate.';
  if (score.type === 'mate' && score.value < 0 && entry.best.score.type !== 'mate') {
    return 'This allows the opponent to force mate in ' + Math.abs(score.value) + (reply ? ', starting with ' + reply : '') + '.';
  }
  if (entry.label === 'Miss' && alternative) {
    return alternative + ' forces mate in ' + entry.best.score.value + '. The played move gives up that forcing line.';
  }
  if (entry.label === 'Brilliant') return 'Stockfish finds that the material sacrifice holds up' +
    (reply ? ' even after ' + reply : '') + '. It keeps the stronger continuation.';
  if (entry.best.pv[0] === entry.played.pv[0]) {
    const effect = move.promotion ? 'The pawn promotes.'
      : move.isKingsideCastle() || move.isQueensideCastle() ? 'Castling moves the king toward safety and brings the rook out.'
      : move.captured ? 'The move captures material.' : move.san.endsWith('+') ? 'The move gives check.' : '';
    if (entry.label === 'Great') return 'This move preserves a clear advantage over the next engine choice.' + (effect ? ' ' + effect : '');
    if (score.type === 'mate' && score.value > 0) return 'Stockfish finds a forced mate in ' + score.value + ' with this move.';
    return (effect ? effect + ' ' : '') + 'Stockfish ranks this first' + (reply ? ' against ' + reply : '') + '.';
  }
  if (!alternative) return 'Stockfish compared this move with its preferred continuation.';
  if (entry.label === 'Best') return move.san + ' is effectively level with ' + alternative + ' at this search depth.';
  if (entry.pointLoss < .075) return 'This stays close to ' + alternative + ', Stockfish’s first choice' +
    (reply ? ', after the reply ' + reply : '') + '.';
  if (reply && played[1]?.san.includes('x')) {
    return 'The engine replies with the capture ' + reply + '. Stockfish prefers ' + alternative +
      ' (' + displayFortune(entry.best.score) + ' instead of ' + displayFortune(score) + ' for the mover).';
  }
  return alternative + ' keeps ' + displayFortune(entry.best.score) + ' for the mover. After ' +
    move.san + (reply ? ' ' + reply : '') + ', the engine gives ' + displayFortune(score) + '.';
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

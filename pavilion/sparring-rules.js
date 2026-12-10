import { tileCode } from './hand.js';
import { tileWorth } from './seats-bar.js';

export function queuedSteps(hand, from, side) {
  const piece = hand.get(from);
  if (piece?.color !== side) return [];
  const result = [];
  const f = from.charCodeAt(0);
  const r = Number(from[1]);
  for (const file of 'abcdefgh') for (let rank = 1; rank <= 8; rank++) {
    const to = file + rank;
    const dx = file.charCodeAt(0) - f;
    const dy = rank - r;
    const x = Math.abs(dx), y = Math.abs(dy);
    if ((!x && !y) || hand.get(to)?.color === side) continue;
    const step = side === 'w' ? 1 : -1;
    const moves = {
      p: (dy === step && x <= 1) || (!x && dy === step * 2 && r === (side === 'w' ? 2 : 7)),
      n: x * y === 2, b: x === y, r: !x || !y, q: x === y || !x || !y,
      k: Math.max(x, y) === 1 || (from === (side === 'w' ? 'e1' : 'e8') && x === 2 && !y),
    };
    if (!moves[piece.type]) continue;
    const promotion = piece.type === 'p' && (rank === 1 || rank === 8) ? 'q' : undefined;
    result.push({ from, to, color: side, piece: piece.type, promotion });
  }
  return result;
}

export function resolveQueued(hand, move) {
  if (!move) return null;
  return hand.moves({ square: move.from, verbose: true }).find(candidate => tileCode(candidate) === tileCode(move)) ?? null;
}

export function clockText(milliseconds) {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

export function canMateOnTime(hand, side) {
  const pieces = hand.board().flat().filter(Boolean);
  const own = pieces.filter(piece => piece.color === side && piece.type !== 'k');
  const other = pieces.filter(piece => piece.color !== side && piece.type !== 'k');
  if (!own.length) return false;
  if (own.some(piece => tileWorth[piece.type] === 1 || tileWorth[piece.type] >= 5)) return true;
  if (own.every(piece => piece.type === 'b')) {
    const color = piece => (piece.square.charCodeAt(0) + Number(piece.square[1])) % 2;
    if (other.every(piece => piece.type === 'b' && color(piece) === color(own[0])) &&
        own.every(piece => color(piece) === color(own[0]))) return false;
  }
  return own.length > 1 || other.length > 0;
}

import { Chess } from 'chess.js';
import { tileWorth } from './seats-bar.js';

export function captureValue(move) {
  return (tileWorth[move.captured] ?? 0) + (move.promotion ? tileWorth[move.promotion] - 1 : 0);
}

export function exposedTile(before, after, move, square) {
  return square === move.to || !before.isAttacked(square, after.turn()) ||
    (before.attackers(square, move.color).includes(move.from) && !after.attackers(square, move.color).includes(move.to));
}

export function sacrificeLedger(fen, pv) {
  if (pv.length < 2) return null;
  const hand = new Chess(fen);
  let offer, accepted;
  try {
    offer = hand.move(pv[0]);
    accepted = hand.move(pv[1]);
  } catch { return null; }
  if (!accepted.captured) return null;
  const square = accepted.isEnPassant() ? accepted.to[0] + accepted.from[1] : accepted.to;
  if (!exposedTile(new Chess(offer.before), new Chess(offer.after), offer, square)) return null;
  const given = captureValue(accepted) - captureValue(offer);
  if (given < 2) return null;
  const replies = [];
  let balance = -given;
  for (const code of pv.slice(2, 8)) {
    if (hand.isGameOver()) break;
    let move;
    try { move = hand.move(code); } catch { break; }
    replies.push(move);
    balance += (move.color === offer.color ? 1 : -1) * captureValue(move);
  }
  const recapture = replies[0];
  if (recapture?.to === accepted.to && captureValue(recapture) >= given - 1) return null;
  const checks = replies.filter(move => move.color === offer.color && /[+#]$/.test(move.san));
  return { offer, accepted, given, balance, checks, replies };
}

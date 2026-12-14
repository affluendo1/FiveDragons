import { Chess } from 'chess.js';
import { captureValue } from './tile-ledger.js';

const limit = 8;

// All conclusions describe the supplied sample. The endpoint is never a
// claim about the best defence or a completed exchange in the actual game.
export function replayContinuation(fen, pv, width = limit) {
  if (!pv?.length) return null;
  const board = new Chess(fen);
  const steps = [];
  let material = 0;
  const mover = board.turn();
  try {
    for (const code of pv.slice(0, Math.min(limit, width))) {
      const move = board.move(code);
      if (move.lan !== code) return null;
      material += (move.color === mover ? 1 : -1) * captureValue(move);
      steps.push({ move, material, check: board.isCheck(), mate: board.isCheckmate() });
    }
  } catch { return null; }
  const last = steps.at(-1);
  if (!last) return null;
  const recapture = immediateRecapture(last.move, board);
  return { steps, material, recapture, mate: last.mate };
}

export function immediateRecapture(move, board = new Chess(move.after)) {
  if (!move.captured || !board.isAttacked(move.to, board.turn())) return null;
  return board.moves({ verbose: true }).find(reply => reply.to === move.to && reply.captured) ?? null;
}

export function compareContinuations(fen, preferred, played) {
  let width = Math.min(6, preferred.length, played.length);
  if (width < 2) return null;
  let preferredLine = replayContinuation(fen, preferred, width);
  let playedLine = replayContinuation(fen, played, width);
  if (!preferredLine || !playedLine) return null;
  const extend = Math.min(limit, preferred.length, played.length);
  if (extend > width && (preferredLine.recapture || playedLine.recapture)) {
    const extendedPreferred = replayContinuation(fen, preferred, extend);
    const extendedPlayed = replayContinuation(fen, played, extend);
    if (extendedPreferred && extendedPlayed) {
      preferredLine = extendedPreferred;
      playedLine = extendedPlayed;
      width = extend;
    }
  }
  const difference = preferredLine.material - playedLine.material;
  return { preferredLine, playedLine, width, difference,
    materialContrast: difference >= 2 && !preferredLine.recapture && !playedLine.recapture };
}

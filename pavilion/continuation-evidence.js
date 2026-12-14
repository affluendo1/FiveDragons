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

// Credit the maximal uninterrupted capture chain once, on its closing ply.
export function recordedSquareExchange(history, move, following) {
  if (!move.captured || move.promotion || move.isEnPassant() ||
      following?.captured && following.to === move.to) return null;
  const chain = [move];
  for (let index = history.length - 1; index >= 0; index--) {
    const previous = history[index];
    if (!previous.captured || previous.to !== move.to) break;
    if (previous.promotion || previous.isEnPassant() || previous.after !== chain[0].before || chain.length === limit) return null;
    chain.unshift(previous);
  }
  if (chain.length < 2) return null;
  const replay = replayContinuation(chain[0].before, chain.map(step => step.lan));
  if (!replay || replay.recapture || replay.steps.some(({ move: actual }, i) =>
    actual.before !== chain[i].before || actual.after !== chain[i].after || actual.captured !== chain[i].captured)) return null;
  return { ...replay, actor: chain[0].color, scope: 'recorded' };
}

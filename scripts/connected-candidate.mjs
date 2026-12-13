// Offline classification trials. The runtime classifier does not import these.
import { Chess } from 'chess.js';
import { reliable, legalLine } from '../pavilion/decision-proof.js';
import { expectedScore, fortuneLoss } from '../pavilion/fortune.js';

export function quietFork(before, candidate) {
  try {
    const board = new Chess(before);
    const move = board.move(candidate);
    if (move.captured || board.inCheck()) return null;
    const prior = new Chess(before);
    const targets = board.board().flat().filter(piece => piece && piece.color !== move.color &&
      'nbrq'.includes(piece.type) && board.attackers(piece.square, move.color).includes(move.to) &&
      !prior.attackers(piece.square, move.color).includes(move.from));
    return targets.length >= 2 ? { type: 'quiet-fork', targets: targets.map(({ type, square }) => ({ type, square })) } : null;
  } catch {
    return null;
  }
}

function captureAndDiscoveredThreat(move, best) {
  if (!'nbrq'.includes(move.captured ?? '') || !move.captured || best.pv[0] !== move.lan ||
      !legalLine(move.before, best)) return false;
  const prior = new Chess(move.before), after = new Chess(move.after);
  // A routine exchange is insufficient even when PV rank separation is large.
  if (after.moves({ verbose: true }).some(reply => reply.captured && reply.to === move.to)) return false;
  return after.board().flat().some(piece => {
    if (!piece || piece.color === move.color || !'rq'.includes(piece.type)) return false;
    const attackers = after.attackers(piece.square, move.color);
    const old = prior.attackers(piece.square, move.color);
    return attackers.includes(move.to) && !old.includes(move.from) &&
      attackers.some(square => square !== move.to && !old.includes(square) && 'brq'.includes(after.get(square)?.type));
  });
}

export function candidateLabel(entry, meta, field, { separation = 125, viable = .12 } = {}) {
  if (entry.label === 'Catastrophe' && Number.isFinite(entry.beforeChance) && entry.beforeChance < viable)
    return { label: 'Blunder', reason: 'baseline-already-lost' };

  const [best, second] = field ?? [];
  if (entry.label === 'Best' && entry.matched && entry.constrained === false && !entry.provisional &&
      !entry.exact && !entry.terminal &&
      reliable(best, 16) && reliable(second, 16) && best.rank === 1 && second.rank === 2 && best.depth === second.depth &&
      second.pv[0] !== best.pv[0] && best.score.type === 'cp' && second.score.type === 'cp' &&
      fortuneLoss(best.score, second.score) >= separation &&
      expectedScore(best.score, meta.rating) - expectedScore(second.score, meta.rating) >= .12 &&
      legalLine(meta.move.before, second) && captureAndDiscoveredThreat(meta.move, best))
    return { label: 'Great', reason: 'capture-and-discovered-threat' };

  return { label: entry.label, reason: 'released' };
}

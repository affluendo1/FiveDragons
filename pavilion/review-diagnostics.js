import { hash32 } from './coach-timeline.js';

const enabled = import.meta.env?.DEV === true && typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('review-debug') === '1';

// Local, opt-in diagnostic data. No headers, full move history, URLs, PGNs or network output.
export const reviewDiagnostics = enabled ? createReviewDiagnostics() : null;
if (enabled) window.bestMoveReviewDiagnostics = reviewDiagnostics.read;

export function createReviewDiagnostics(limit = 512) {
  const events = [];
  let serial = 0;
  return {
    next: () => ++serial,
    record(event) {
      events.push(event);
      if (events.length > limit) events.shift();
    },
    read: () => structuredClone(events),
  };
}

export function reviewSearchDetails({ id, review, fen, position, count, depth, time, roots, lane, engine, hash, threads }) {
  return {
    kind: 'search', id, review, ply: position.gameIndex,
    position: fen, root: position.root, prefix: hash32(position.tiles.join(' ')).toString(16),
    perspective: 'root-side-to-move', engine, lane, hash, threads,
    requested: { depth, time, count, scope: roots ? 'restricted' : 'unrestricted', roots },
  };
}

export function scoreDetails(line) {
  if (!line) return null;
  return {
    rank: line.rank, depth: line.depth, nodes: line.nodes, score: line.score,
    bound: line.bound ?? line.score?.bound, legalProof: line.legalProof,
    pv: line.pv?.slice(0, 16),
  };
}

export function reviewDecisionDetails(entry) {
  if (!entry) return null;
  const { index, color, label, phase, depth, matched, constrained, provisional, exact, decided, verifyDanger, verifyGain, verifyChoice, verifyTacticalChoice, sacrificeCandidate,
    loss, pointLoss, materialLoss, opportunity, critical, resource, investment, immediateMate, mateRun, playedSource } = entry;
  return {
    index, color, label, phase, depth, matched, constrained, provisional, exact, decided, verifyDanger, verifyGain, verifyChoice, verifyTacticalChoice, sacrificeCandidate,
    loss, pointLoss, materialLoss, opportunity, critical, resource, investment, immediateMate, mateRun,
    perspective: 'mover', comparison: {
      playedSource: playedSource ?? 'unknown',
      depthDifference: Number.isInteger(entry.best?.depth) && Number.isInteger(entry.played?.depth)
        ? entry.best.depth - entry.played.depth : null,
      rootScope: constrained === true ? 'restricted' : constrained === false ? 'unrestricted' : 'unknown',
    }, best: scoreDetails(entry.best), played: scoreDetails(entry.played),
    tactical: entry.tactical?.slice(0, 6).map(event => ({
      mechanism: event.mechanism, status: event.status, lifecycle: event.lifecycle,
      beneficiary: event.beneficiary, move: event.move, payoff: event.payoff,
    })),
  };
}

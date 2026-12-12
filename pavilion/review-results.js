import { describePiece, reviewEpisodes } from './chess-evidence.js';
import { tileCode } from './hand.js';
import { openingKey } from './openings.js';
import { accuracyMethod, ledgerAccuracy, ledgerPerformance, performanceContext, phaseNames, ratingMethod } from './ledger.js';
import { confirmMatingRuns, ledgerMethod } from './ledger-pass.js';
import { decisionSwing, reviewError, reviewGrade } from './review-trail.js';
import { fortuneValue } from './fortune.js';

export const tacticalReviewVersion = 4;

export function entryTactics(entry, move, following, previous) {
  return reviewEpisodes(entry, move, following, previous).map(episode => episodeFact(episode, move));
}

export function episodeFact(episode, move) {
  const { connection } = episode;
  const motif = episode.rootMotifs[0];
  const mating = Boolean(episode.engineMate || episode.mate);
  const preview = episode.engineMate && !episode.mate ? 'The search finds a mating attack starting with ' + episode.move.san + '.' : '';
  const victim = connection?.victim;
  const scope = connection?.status ?? (motif?.status === 'forced' ? 'bounded' :
    motif?.status === 'verified' ? 'verified' : episode.status);
  return {
    rootFen: move.before, source: episode.source, trigger: episode.trigger,
    ...(episode.forkProof?.checked && { boundedReplies: episode.forkProof.checked }),
    lifecycle: episode.lifecycle, status: scope, beneficiary: episode.lifecycle === 'refuted' ? (move.color === 'w' ? 'b' : 'w') : episode.beneficiary,
    title: connection?.mechanism === 'abandoned-defence' ? 'Defender moved away' :
      episode.lifecycle === 'refuted' ? 'Tactical idea refuted' :
        motif?.headline ?? (mating ? 'Mating opportunity' : 'Material tactic'),
    motifs: [...new Set(episode.rootMotifs.map(item => item.id))],
    mating, move: episode.move.san, continuation: episode.continuation.slice(0, 16),
    endKey: openingKey(episode.steps[connection?.payoffIndex ?? episode.trigger + 2]?.move.after ?? episode.result),
    detail: connection?.detail ?? (preview || motif?.explanation || ''),
    warm: connection?.warm, spectator: connection?.spectator,
    brief: connection?.brief ?? (preview || motif?.explanation || ''),
    mechanism: connection?.mechanism ?? motif?.id,
    target: connection?.target, attacker: (connection?.attacker ?? motif?.attackers[0]) &&
      describePiece(connection?.attacker ?? motif.attackers[0]), defender: connection?.defender && describePiece(connection.defender),
    targets: victim ? describePiece(victim) : motif?.targets.map(describePiece).join(' and ') || undefined, reply: connection?.reply ?? episode.steps[episode.trigger + 1]?.move.san,
    payoff: connection?.payoff, payoffSquare: connection?.payoffSquare, payoffIndex: connection?.payoffIndex,
    avoidedMove: episode.avoidedMove, links: connection?.links, contrast: connection?.contrast,
    material: episode.gainsMaterial ? episode.material.balance : undefined,
  };
}

export function tacticalContinuation(events, index, moves, { recorded = true, start = 0 } = {}) {
  const move = moves[index];
  if (!move) return null;
  for (let i = index - 2; i >= Math.max(start, index - 8); i--) {
    for (const event of events(i) ?? []) {
      if (recorded ? event.lifecycle !== 'executed' : event.lifecycle !== 'created') continue;
      if (!Array.isArray(event.continuation) || event.rootFen !== moves[i]?.before || event.continuation.length < index - i + 1 ||
          event.payoff !== move.san || event.payoffIndex !== index - i || !event.payoff || !event.payoffSquare || !event.links?.length ||
          !event.continuation.slice(0, index - i + 1).every((code, offset) => moves[i + offset] &&
            tileCode(moves[i + offset]) === code)) continue;
      const source = moves[i];
      const recovery = ['discovered-recovery', 'temporary-sacrifice', 'promotion-recovery'].includes(event.mechanism);
      // A mating finish keeps its own terminal reason. A capture links back to the exact earlier position.
      if (event.mating || !move.captured) continue;
      const elapsed = source.before.split(' ')[5] + (source.color === 'w' ? '. ' : '… ') + source.san;
      const initiator = recorded ? elapsed : source.san;
      return { rootFen: move.before, continuation: event.continuation.slice(0, index - i + 1), lifecycle: 'continued', status: 'verified', mechanism: event.mechanism, title: event.title, beneficiary: event.beneficiary,
        motifs: event.motifs, move: move.san, priorMove: initiator, continuedFrom: i + 1, endKey: event.endKey, payoff: move.san,
        payoffSquare: event.payoffSquare,
        brief: move.san + (recovery ? ' recovers the material offered with ' : ' follows through on ') + initiator + '.',
        detail: move.san + (recovery ? ' recovers the material offered with ' : ' completes the line begun with ') +
          initiator + ', this time on ' + event.payoffSquare + '.' };
    }
  }
  return null;
}

export function enrichTacticalReview(entries, tiles) {
  const reviewed = entries.map((entry, index) => {
    const { tactical: _previous, ...base } = entry;
    const tactical = entryTactics(base, tiles[index], tiles.slice(index + 1, index + 9), tiles[index - 1]);
    return tactical.length ? { ...base, tactical } : base;
  });
  // The first map creates the fresh evidence. Derive history from that same version.
  return reviewed.map((entry, index) => {
    const continued = tacticalContinuation(i => reviewed[i]?.tactical, index, tiles);
    if (!continued) return entry;
    return { ...entry, tactical: [...(entry.tactical ?? []).filter(item => item.lifecycle !== 'continued'), continued] };
  });
}

export function finalReview(entries, headers, tiles = []) {
  const reviewed = enrichTacticalReview(confirmMatingRuns(entries), tiles);
  const sides = ['w', 'b'].map(color => {
    const moves = reviewed.filter(entry => entry.color === color);
    const counts = {};
    for (const move of moves) {
      const label = reviewGrade(move);
      counts[label] = (counts[label] ?? 0) + 1;
    }
    return {
      accuracy: ledgerAccuracy(moves),
      competitive: ledgerAccuracy(moves, true),
      performance: ledgerPerformance(moves, performanceContext(headers, color)),
      phases: Object.fromEntries(phaseNames.map(phase => [phase, ledgerAccuracy(moves.filter(move => move.phase === phase))])),
      counts,
    };
  });
  const pivotal = reviewed.filter(entry => (!entry.decided || ['Catastrophe','Miss'].includes(entry.label)) && reviewError.has(entry.label))
    .sort((a, b) => decisionSwing(b) - decisionSwing(a));
  const strong = reviewed.find(entry => entry.label === 'Brilliant') ?? reviewed.find(entry => entry.label === 'Great');
  const turning = pivotal.find(entry => entry.best && entry.played && fortuneValue(entry.best.score) > 70 &&
    fortuneValue(entry.played.score) < -70);
  const catastrophe = pivotal.find(entry => entry.label === 'Catastrophe');
  const highlights = [['Strong decision', strong], ['Catastrophe', catastrophe], ['Costly error', pivotal.find(entry => entry !== catastrophe)],
    ['Advantage reversed', turning]].filter(([, entry], index, picks) => entry &&
      !picks.slice(0, index).some(([, previous]) => previous === entry))
    .slice(0, 3).map(([label, entry]) => ({ label, index: entry.index }));
  return { entries: reviewed, sides, highlights, versions: { classification: ledgerMethod, accuracy: accuracyMethod, rating: ratingMethod, tactical: tacticalReviewVersion } };
}

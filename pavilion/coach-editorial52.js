import { Chess } from 'chess.js';
import { createEditorialSession, interpolateEditorial } from './coach-editorial.js';
import { refinementFacts, refinementCopy } from './coach-refinement.js';
import { replayContinuation } from './continuation-evidence.js';
import { coachPiecePhrase } from './coach-semantics.js';
import { endingEvidence } from './coach-v3-facts.js';
import { reliable } from './decision-proof.js';

const roles = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const side = color => color === 'w' ? 'White' : 'Black';
const other = color => color === 'w' ? 'b' : 'w';
const adverse = new Set(['Inaccuracy','Mistake','Miss','Blunder','Catastrophe']);
const list = new Intl.ListFormat('en');
const namedMates = ['hook','morphy','greco','swallows-tail','damiano','lolli','arabian','anastasia',
  'epaulette','ladder','dovetail','boden','suffocation','two-bishop','bishop-knight','queen-knight',
  'queen-bishop','pawn','back-rank','smothered'].map(name => 'named-' + name + '-mate');

export const bible52Routes = [...namedMates, 'named-queen-bishop-mate-guard', 'named-queen-knight-mate-guard',
  'great-pawn-capture','great-choice','great-evasion','great-competing-recapture','great-saving',
  'missed-advantage','missed-defence','decided-quality','exposed-attacker','queen-for-rook',
  'bounded-comparison','bounded-check-exchange','bounded-played-exchange',
  'fork-check','forcing-tactical-conversion','capture-discovered-check','recorded-fork-payoff-recapture',
  'ledger-equal','ledger-favourable','ledger-unfavourable','local-success-losing','rook-for-queen',
  'development-contact','development-castling','bishop-diagonal','passed-pawn-distance','passed-pawn-continuity',
  'promotion-queen','promotion-rook','promotion-bishop','promotion-knight','underpromotion-comparison',
  'sampled-mate','sampled-mate-abandonment'];

const describeMove = move => side(move.color) + (move.isKingsideCastle() || move.isQueensideCastle() ? ' castles' :
  move.captured ? ' takes a ' + roles[move.captured] + ' with the ' + roles[move.piece] :
  /[+#]$/u.test(move.san) ? ' gives check by moving the ' + roles[move.piece] : ' moves the ' + roles[move.piece]);
const samplePayoff = (balance, color) => (balance ? side(balance > 0 ? color : other(color)) + ' gains ' +
  Math.abs(balance) + ' material ' + (Math.abs(balance) === 1 ? 'point' : 'points') :
  'neither player gains material') + ' within this exchange';

function replyClause(reply) {
  if (!reply) return null;
  return reply.captured ? side(reply.color) + ' can take the ' + roles[reply.captured] + ' with a ' + roles[reply.piece] :
    'One possible reply is that ' + describeMove(reply);
}

function sampleActions(line, first) {
  const captures = line.steps.slice(first + 1).filter(step => step.move.captured).slice(0, 3);
  return [describeMove(line.steps[first].move), ...captures.map(step => describeMove(step.move))].join(', then ');
}

export function bible52Projections(move, entry, prefix, following, message, viewer) {
  const f = refinementFacts(move, entry, prefix, following);
  return project(move, entry, f, message, viewer);
}

function project(move, entry, f, message, viewer) {
  const projections = [];
  const add = (route, args = {}) => projections.push({ route, args });
  const phrase = p => coachPiecePhrase({ role: p.type, color: p.color }, viewer, move.color);
  const piece = phrase({ type: move.piece, color: move.color });
  const { comparison, fork, discoveredCheck, recordedExchange } = f;
  const path = entry?.critical?.pathway;
  const checkedEntry = entry?.matched && !entry.provisional && entry.move === move.san && entry.color === move.color;

  if (f.mate) {
    const checker = f.mate.attackers[0], partner = f.mate.attackers[1];
    if (['queen-bishop-mate','queen-knight-mate'].includes(f.mate.id) && checker && partner) {
      const after = new Chess(move.after), [king] = f.mate.targets;
      const distance = Math.max(Math.abs(checker.square.charCodeAt(0) - king.square.charCodeAt(0)),
        Math.abs(Number(checker.square[1]) - Number(king.square[1])));
      if (distance === 1 && after.attackers(checker.square, move.color).includes(partner.square))
        add('named-' + f.mate.id + '-guard');
    }
    if (namedMates.includes('named-' + f.mate.id)) add('named-' + f.mate.id);
    return projections;
  }
  if (recordedExchange) {
    const captures = color => list.format(recordedExchange.steps.filter(s => s.move.color === color)
      .map(s => 'a ' + roles[s.move.captured]));
    const delta = recordedExchange.actor === move.color ? recordedExchange.material : -recordedExchange.material;
    if (delta > 0 && adverse.has(entry?.label)) return projections;
    const args = { prior_event_clause: 'White took ' + captures('w') + ', while Black took ' + captures('b'),
      actual_payoff_clause: samplePayoff(delta, move.color) };
    const mine = recordedExchange.steps.filter(s => s.move.color === move.color).map(s => s.move.captured).join('');
    const theirs = recordedExchange.steps.filter(s => s.move.color !== move.color).map(s => s.move.captured).join('');
    if (delta > 0 && checkedEntry && reliable(entry.played, 14) && entry.played.pv[0] === move.lan &&
        (entry.played.score.type === 'cp' ? entry.played.score.value <= -350 : entry.played.score.value < 0))
      add('local-success-losing', args);
    if (mine === 'q' && theirs === 'r') add('rook-for-queen', args);
    add(delta > 0 ? 'ledger-favourable' : delta < 0 ? 'ledger-unfavourable' : 'ledger-equal', args);
    return projections;
  }
  if (f.forkCapture && !f.rookForQueen) {
    const reply = f.forkCapture;
    const engine = checkedEntry && reliable(entry.played, 12) && entry.played.pv[0] === move.lan &&
      replayContinuation(move.before, entry.played.pv, 2)?.steps[1];
    const distinction = engine?.check && engine.move.piece === 'q' && engine.move.lan !== reply.lan ?
      ', while the searched line starts with a different reply, a queen check' : '';
    add('exposed-attacker', { conditional_reply_clause: 'In the game, ' + side(reply.color) + ' stopped the fork by taking the ' +
      roles[move.piece] + ' with a ' + roles[reply.piece] + distinction });
    return projections;
  }
  if (f.rookForQueen) return []; // The proposed route asserts a mating threat the holdout does not prove.
  const mateSample = f.matingSample;
  if (mateSample && !adverse.has(entry?.label)) {
    const board = new Chess(mateSample.steps.at(-1).move.after);
    const [king] = board.findPiece({ type:'k', color:board.turn() });
    const checkers = board.attackers(king,mateSample.winner);
    const names = list.format(checkers.map(square => 'a ' + roles[board.get(square).type]));
    const args = { conditional_payoff_clause: 'In the searched line, ' + side(mateSample.winner) + ' mates in ' +
      mateSample.distance + ', with the last check delivered by ' + names };
    if (message?.recordEnding?.terminationReason === 'abandonment') add('sampled-mate-abandonment',
      { ...args, finish_clause: 'The game record lists abandonment' });
    if (!f.promotion) add('sampled-mate', args);
  }
  if (f.promotion) {
    const { role, alternatives } = f.promotion;
    if (role !== 'q' && alternatives) add('underpromotion-comparison', {
      verified_observation_clause: side(move.color) + ' promotes the pawn to a ' + roles[role],
      conditional_payoff_clause: 'The engine shows mate in ' + alternatives.playedMate + ' with the ' + roles[role] +
        ' and mate in ' + alternatives.alternativeMate + ' with the ' + roles[alternatives.alternativeRole],
    });
    add('promotion-' + roles[role]);
    return projections;
  }
  if (checkedEntry && adverse.has(entry?.label) && comparison) {
    const c = comparison.continuation;
    const reply = c?.playedLine.steps[1]?.move, answer = c?.playedLine.steps[2]?.move;
    if (move.piece === 'q' && !move.captured && reply?.piece === 'r' && reply.captured === 'q' && reply.to === move.to &&
        answer?.captured === 'r' && !answer.promotion && answer.to === move.to && !new Chess(answer.after).moves({verbose:true})
          .some(next => next.to === answer.to && next.captured)) {
      add('queen-for-rook', { conditional_reply_clause: replyClause(reply),
        conditional_payoff_clause: 'If the rook is recaptured, ' + samplePayoff(-4, move.color) });
    }
    if (c?.materialContrast && reply) {
      const args = { conditional_reply_clause: 'In the preferred sample, ' + sampleActions(c.preferredLine, 0),
        conditional_payoff_clause: 'In the preferred sample, ' + samplePayoff(c.preferredLine.material, move.color) +
          ', while in the played sample ' + samplePayoff(c.playedLine.material, move.color) };
      if (c.playedLine.steps[1].check) add('bounded-check-exchange', { ...args,
        conditional_reply_clause: 'In the played sample, ' + sampleActions(c.playedLine, 1) });
      add('bounded-comparison', args);
    } else if (reply?.captured && c?.playedLine.material <= -2 && !c.playedLine.recapture && c.preferredLine.recapture &&
        c.playedLine.steps.filter(s => s.move.captured).length >= 3) {
      add('bounded-played-exchange', { conditional_reply_clause: replyClause(reply),
        conditional_payoff_clause: 'In the played sample, ' + samplePayoff(c.playedLine.material, move.color) });
    }
    const args = { alternative_action_clause: 'The preferred line begins when ' + describeMove(comparison.alternative) };
    if (entry.label === 'Miss' && path === 'missed-advantage') add('missed-advantage', args);
    if (entry.label === 'Miss' && path === 'missed-drawing-chance') add('missed-defence', args);
    if (path === 'lost-position-deterioration') add('decided-quality');
    return projections;
  }
  if (adverse.has(entry?.label)) return projections;
  if (fork && discoveredCheck) {
    const combined = phrase(discoveredCheck.attackers[0]) + ' gives check while ' +
      piece + ' attacks ' + list.format(fork.targets.map(phrase));
    const witness = checkedEntry && entry.label === 'Great' && path === 'forcing-tactical-conversion' &&
      replayContinuation(move.before, entry.played.pv, 4);
    const take = witness?.steps?.[2]?.move;
    if (take?.captured === 'q' && take.from === move.to && witness.material >= 5) {
      const reply = 'The check has to be answered first. In the searched sample, ' + describeMove(witness.steps[1].move);
      const payoff = 'The attacking ' + roles[move.piece] + ' can then take the queen';
      add('forcing-tactical-conversion', {
        verified_observation_clause: combined,
        conditional_reply_clause: combined + '. ' + reply,
        conditional_payoff_clause: message?.personality === 'enthusiastic' ? reply + '. ' + payoff :
          message?.personality === 'uninterested' ? combined + '. ' + reply + '. ' + payoff : payoff,
      });
    }
    add('fork-check', { verified_observation_clause: combined });
  }
  if (discoveredCheck && move.captured === 'q') add('capture-discovered-check',
    { verified_observation_clause: phrase(discoveredCheck.attackers[0]) + ' is the piece giving check' });
  if (f.payoff?.recapture) add('recorded-fork-payoff-recapture', {
    prior_event_clause: 'The ' + roles[f.payoff.opening.piece] + ' attacked the target on its earlier move',
    current_event_clause: describeMove(move),
    conditional_reply_clause: replyClause(f.payoff.recapture),
  });
  const great = { 'important-pawn-capture': 'great-pawn-capture', 'important-choice': 'great-choice',
    'important-material': 'great-choice', 'important-conversion': 'great-choice',
    'only-saving': 'great-saving', 'important-evasion': 'great-evasion', 'important-recapture-choice': 'great-competing-recapture' };
  if (checkedEntry && entry.label === 'Great' && entry.constrained === false && great[path] &&
      (path !== 'important-evasion' || new Chess(move.before).isCheck())) add(great[path]);
  if (f.advance) {
    const ranks = 'zero one two three four'.split(' ')[f.advance.ranks];
    const args = { verified_observation_clause: 'The pawn is ' + ranks + (ranks === 'one' ? ' rank' : ' ranks') + ' from promotion' };
    if (f.advance.earlierAdvances) add('passed-pawn-continuity', args);
    add('passed-pawn-distance', args);
  }
  if (f.development?.opensCastlingPath) add('development-castling', { piece_np: piece });
  if (f.development?.contacts?.length) {
    const target = f.development.contacts[0];
    const effect = target.role ? (target.color === move.color ? ' supports ' : ' attacks ') +
      phrase({ type: target.role, color: target.color }) + ' in the centre' : ' covers a new square in the centre';
    add('development-contact', { piece_np: piece, verified_observation_clause: piece + effect });
  }
  if (f.bishopDiagonal) add('bishop-diagonal');
  return projections;
}

// The existing selector retains all legacy proof and delivery rules. The
// new routes must have an exact compatible ordinary/Explain pair.
export function createEditorial52Session(packet, context) {
  const legacy = createEditorialSession(packet, context);
  const { moves, entries, messages, headers, viewer, voice, recordedThrough = moves.length } = context;
  const groups = new Map(packet.newGroups.map(group => [group.route, group]));
  const selected = [];
  const facts = [];
  function factsAt(index) {
    const following = index + 1 < recordedThrough ? moves[index + 1] : undefined;
    return facts[index] ??= refinementFacts(moves[index], entries[index], moves.slice(0, index), following);
  }
  const normal = text => text.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/gu, ' ').trim();
  function choose(index) {
    const move = moves[index], entry = entries[index], original = messages[index];
    const message = original && headers && index + 1 === moves.length && moves.length === recordedThrough ?
      { ...original, recordEnding:endingEvidence(move, headers).fields } : original;
    if (!move || index >= recordedThrough || !message || message.silent || message.absence ||
        entry?.label === 'Unrated' || !['both','w','b'].includes(viewer)) return null;
    for (const {route, args} of project(move, entry, factsAt(index), message, viewer)) {
      if (route === 'named-smothered-mate' && move.promotion && voice === 'enthusiastic') continue;
      const group = groups.get(route);
      const pairs = group?.pairs.filter(p => p.ordinary.voice === voice) ?? [];
      for (const {ordinary, explain} of pairs) {
        const first = interpolateEditorial(ordinary, args), detail = interpolateEditorial(explain, args);
        const excited = first?.includes('!') || detail?.includes('!');
        if (!first || !detail || normal(first) === normal(detail) || excited &&
            (voice !== 'enthusiastic' || viewer !== 'both' && viewer !== move.color ||
            !/^(named-|promotion-|underpromotion|fork-check|capture-discovered-check|forcing-tactical)/u.test(route) ||
            selected.slice(-4).some(item => item?.ordinary.text.includes('!')))) continue;
        const pick = (row, text) => ({ id: row.candidate_id, text, scenario: row.scenario, projection: route,
          group: route, claims: row.claims, rowFingerprint: row.rowFingerprint, activation: packet.activation,
          fingerprint: packet.fingerprint, catalogueFingerprint: packet.catalogueFingerprint,
          ordinaryId: ordinary.candidate_id, scope: row.scope, viewer, branch: 'recorded', ply: index + 1 });
        return { ordinary: pick(ordinary, first), explain: pick(explain, detail) };
      }
    }
    return null;
  }
  function at(index) {
    for (let i = selected.length; i <= index && i < moves.length; i++) selected.push(choose(i));
    return selected[index];
  }
  function legacyAvailable(index) {
    const move = moves[index];
    if (!move || index >= recordedThrough) return true;
    return !refinementCopy(move, entries[index], factsAt(index), viewer, voice).force;
  }
  return {
    at: index => at(index)?.ordinary ?? (legacyAvailable(index) ? legacy.at(index) : null),
    explain: index => at(index)?.explain ?? (legacyAvailable(index) && legacy.at(index) ? legacy.explain(index) : null),
  };
}

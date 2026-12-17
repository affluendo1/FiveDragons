import { Chess } from 'chess.js';
import { coachProposition, naturalCoachArguments, coachPiecePhrase } from './coach-semantics.js';
import { inspectMove } from './chess-evidence.js';
import { isPassed } from './coach-board.js';
import { centralSquares } from './coach-positional-evidence.js';
import { createPieceHistory } from './piece-history.js';
import { hash } from './coach-wording.js';
import { conversationalCoach, neutralCoaching, safeProse } from './coach-language.js';

const adverse = new Set(['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe']);
const outcomes = new Set(['checkmate', 'stalemate', 'dead-material']);
const tokens = /\{([a-z_]+)\}/gu;
const bishopHomes = { w: ['c1', 'f1'], b: ['c8', 'f8'] };
const distance = (a, b) => Math.max(Math.abs(a.charCodeAt(0) - b.charCodeAt(0)), Math.abs(a[1] - b[1]));
const centralKnightHomes = { w: ['b1', 'g1'], b: ['b8', 'g8'] };
const norm = text => text.toLocaleLowerCase('en').match(/[\p{L}\p{N}’']+/gu)?.join(' ') ?? '';

function nearby(left, right) {
  if (left === right) return true;
  const words = new Set(left.split(' ')), other = new Set(right.split(' '));
  if (Math.min(words.size, other.size) < 6) return false;
  const shared = [...words].filter(word => other.has(word)).length;
  return shared / (words.size + other.size - shared) >= .85;
}

export function interpolateEditorial(row, args) {
  if (!row.required_slots.every(slot => typeof args[slot] === 'string' && args[slot].trim())) return null;
  const text = row.template.replace(tokens, (_, slot, offset, template) => {
    const argument = args[slot], before = template.slice(0, offset).trimEnd();
    return !before || /[.!?]$/u.test(before) ? argument[0].toUpperCase() + argument.slice(1) : argument;
  });
  return safeProse(text) ? text : null;
}

// An authored profile asks for an independently checked natural argument set.
// The frame contains only the replayed position and the exact recorded or trial prefix.
export function editorialArguments(profile, frame, viewer) {
  const { move, before, after, fact, recapture, findings, allowedQuiet, firstMove } = frame;
  const role = move.piece, own = move.color, kind = fact?.kind;
  const phrase = piece => coachPiecePhrase({ role: piece.role ?? piece.type, color: piece.color }, viewer, own);
  const piece = () => phrase({ role, color: own });
  const gained = square => after.attackers(square, own).includes(move.to) && !before.attackers(square, own).includes(move.from);
  const checkFact = name => kind === name ? naturalCoachArguments(fact, viewer) : null;
  const pin = subtype => findings().find(finding => finding.id === 'pin' && finding.subtype === subtype &&
    finding.attackers[0].square === move.to && finding.targets[0].color !== own);
  const ray = (attacker, target) => {
    const x = target.charCodeAt(0) - attacker.charCodeAt(0), y = Number(target[1]) - Number(attacker[1]);
    if ((!x && !y) || x && y && Math.abs(x) !== Math.abs(y)) return false;
    const dx = Math.sign(x), dy = Math.sign(y);
    for (let f = attacker.charCodeAt(0) + dx, r = Number(attacker[1]) + dy;
      String.fromCharCode(f) + r !== target; f += dx, r += dy) {
      if (String.fromCharCode(f) + r === move.from) return true;
    }
    return false;
  };

  const enemy = after.turn();
  const friendlyPawn = filter => after.findPiece({ type: 'p', color: own }).find(square => square !== move.to && gained(square) && filter(square));
  const retainsGuard = square => before.attackers(square, own).some(from =>
    from !== move.from && from !== move.to && after.attackers(square, own).includes(from));
  const pawnArgument = square => ({ target_np: phrase({ role: 'p', color: own, square }) });
  const checkers = () => after.attackers(after.findPiece({ type: 'k', color: enemy })[0], own);
  const quiet = allowedQuiet && !move.captured && !after.isCheck();

  switch (profile) {
    case 'defend-the-priest': {
      if (!frame.acknowledge || fact || move.captured || move.promotion || before.isCheck() ||
          after.isCheck() || after.isGameOver() || move.isKingsideCastle() || move.isQueensideCastle()) return null;
      return { piece_np: piece(), role_np: { p:'pawn', n:'knight', b:'bishop', r:'rook', q:'queen', k:'king' }[role],
        reply_side: enemy === 'w' ? 'White' : 'Black' };
    }
    case 'double-check': return after.isCheck() && !after.isCheckmate() && checkers().length === 2 ? {} : null;
    case 'double-check-mate': return kind === 'checkmate' && checkers().length === 2 ? {} : null;
    case 'promotion-check': return move.promotion && after.isCheck() && !after.isCheckmate() &&
      checkers().includes(move.to) ? { piece_np: phrase({ role: move.promotion, color: own }) } : null;
    case 'forced-king': return role === 'k' && before.isCheck() && before.moves().length === 1 ? {} : null;
    case 'connected-rooks': return !move.captured && kind === 'connected-rooks' ? {} : null;
    case 'develops-and-defends-pawn':
    case 'bishop-development': {
      const homes = role === 'b' ? bishopHomes[own] : role === 'n' ? centralKnightHomes[own] : [];
      if (!quiet || !firstMove || !homes.includes(move.from) || move.from[1] === move.to[1] ||
          profile === 'bishop-development' && role !== 'b') return null;
      const target = friendlyPawn(square => profile === 'bishop-development' || centralSquares.includes(square));
      if (!target) return null;
      return { ...pawnArgument(target), attacker_np: piece(), piece_np: piece(), retainedGuard: retainsGuard(target) };
    }
    case 'extra-pawn-guard':
    case 'new-pawn-guard': {
      if (!quiet || role !== 'p' || move.promotion) return null;
      const target = friendlyPawn(square => profile === 'new-pawn-guard' || retainsGuard(square));
      return target ? { ...pawnArgument(target), attacker_np: piece() } : null;
    }
    case 'king-support':
    case 'king-approaches-passer': {
      if (!quiet || role !== 'k' || before.isCheck() || after.board().flat().filter(Boolean).length > 7) return null;
      if (profile === 'king-support') {
        const target = friendlyPawn(() => true);
        return target ? pawnArgument(target) : null;
      }
      const passers = after.findPiece({ type: 'p', color: enemy }).filter(square =>
        isPassed(after, { type: 'p', color: enemy, square }));
      const [target] = passers;
      return passers.length === 1 && distance(move.to, target) < distance(move.from, target) &&
        !after.moves({ verbose: true }).some(reply => reply.from === target && reply.promotion) ? { target_np: phrase({ role: 'p', color: enemy }) } : null;
    }
    case 'fork': case 'checkmate': case 'passed-pawn': case 'central-control': return checkFact(profile);
    case 'stalemate': case 'dead-material': return kind === profile ? {} : null;
    case 'recapture': return kind === 'recapture' && recapture ? {} : null;
    case 'knight-recapture-pawn': return kind === 'recapture' && recapture && role === 'n' && move.captured === 'p' ? {} : null;
    case 'bishop-recapture-knight': return kind === 'recapture' && recapture && role === 'b' && move.captured === 'n' ? {} : null;
    case 'knight-captures-queen': return kind === 'capture' && role === 'n' && move.captured === 'q' ? {} : null;
    case 'castle': return kind === 'castle' && (move.isKingsideCastle() || move.isQueensideCastle()) ? {} : null;
    case 'interposition': return kind === 'block-check' ? { piece_np: piece() } : null;
    case 'block-passer': return kind === 'blocks-passer' ? { defender_np: piece() } : null;
    case 'opposition': return kind === 'opposition' ? {} : null;
    case 'central-pawn-advance': return allowedQuiet && role === 'p' && !move.captured && !move.promotion &&
      centralSquares.some(gained) ? { piece_np: piece() } : null;
    case 'knight-development': return allowedQuiet && firstMove && role === 'n' && !move.captured && centralKnightHomes[own].includes(move.from) &&
      centralSquares.some(gained) ? { piece_np: piece() } : null;
    case 'open-file': case 'semi-open-file': case 'rook-open-entry': {
      if (kind !== 'rook-file' || fact.open !== (profile !== 'semi-open-file')) return null;
      if (profile !== 'rook-open-entry') return {};
      const emptyReach = (board, from) => board.findPiece({ type: 'r', color: own }).includes(from) &&
        Array.from({ length: 8 }, (_, index) => from[0] + (index + 1)).filter(square =>
          !board.get(square) && board.attackers(square, own).includes(from)).length;
      return emptyReach(after, move.to) > emptyReach(before, move.from) ? { piece_np: piece() } : null;
    }
    case 'opens-bishop': case 'bishop-access': {
      if (role !== 'p' || move.captured || after.get(move.from) || !allowedQuiet && kind !== 'opens-bishop') return null;
      // The ray must reach a newly accessible empty square beyond the vacated pawn.
      const bishop = before.attackers(move.from, own).find(square => before.get(square)?.type === 'b' &&
        Array.from({ length: 8 }, (_, j) => String.fromCharCode(97 + j)).some(file =>
          Array.from({ length: 8 }, (_, j) => file + (j + 1)).some(target => !after.get(target) &&
            after.attackers(target, own).includes(square) && !before.attackers(target, own).includes(square) &&
            ray(square, target))));
      return bishop ? { piece_np: phrase({ role: 'b', color: own }) } : null;
    }
    case 'absolute-pin': case 'relative-pin': case 'skewer': {
      const witness = profile === 'skewer' ? findings().find(item => item.id === 'skewer') : pin(profile.split('-')[0]);
      if (!witness || kind && !['pin-to-king', 'piece-mobility', 'new-attack', 'central-control'].includes(kind)) return null;
      const [front, back] = witness.targets;
      return { piece_np: phrase(front), target_np: phrase(back), attacker_np: phrase(witness.attackers[0]) };
    }
    case 'discovered-attack': case 'discovered-check': {
      if (profile === 'discovered-attack' ? kind !== 'discovered-pressure' : kind !== 'check') return null;
      const witness = findings().find(item => item.id === profile && ray(item.attackers[0].square, item.targets[0].square));
      return witness ? { attacker_np: phrase(witness.attackers[0]), target_np: phrase(witness.targets[0]) } : null;
    }
    case 'capture-double-queen': return kind === 'capture' && role === 'n' && move.captured === 'b' &&
      fact.queenPressure?.attackers.length === 2 && fact.queenPressure.attackers.some(p => p.role === 'q' && p.relation === 'discovered') &&
      fact.queenPressure.attackers.some(p => p.role === 'n' && p.relation === 'direct') ? {} : null;
    case 'continued-queen-pressure': return kind === 'persistent-queen-attacks' ? {} : null;
    case 'queen-abandons-bishop': return kind === 'lost-defence' && fact.defender?.role === 'q' &&
      fact.target?.role === 'b' && fact.capturer?.role === 'n' ? {} : null;
    case 'abandoned-defender': return kind === 'lost-defence' && fact.defender && fact.capturer && fact.target ?
      { defender_np: phrase(fact.defender), attacker_np: phrase(fact.capturer), target_np: phrase(fact.target) } : null;
    default: return null;
  }
}

const quietKinds = new Set(['central-control', 'opens-bishop', 'adds-pawn-guard', 'pawn-chain', 'piece-mobility', 'clears-castling', 'king-near-passer', 'connected-rooks', 'bishop-development']);
const mistakeProofs = new Set(['queen-abandons-bishop', 'abandoned-defender', 'continued-queen-pressure']);
const priority = ['double-check-mate', 'checkmate', 'stalemate', 'dead-material', 'queen-abandons-bishop', 'abandoned-defender',
  'capture-double-queen', 'continued-queen-pressure', 'forced-king', 'interposition', 'double-check', 'promotion-check', 'discovered-check', 'fork', 'absolute-pin',
  'skewer', 'relative-pin', 'discovered-attack', 'castle', 'knight-captures-queen', 'knight-recapture-pawn',
  'bishop-recapture-knight', 'recapture', 'block-passer', 'passed-pawn', 'opposition', 'rook-open-entry', 'open-file',
  'semi-open-file', 'connected-rooks', 'king-support', 'king-approaches-passer', 'develops-and-defends-pawn',
  'bishop-development', 'extra-pawn-guard', 'new-pawn-guard', 'knight-development', 'central-pawn-advance', 'bishop-access', 'opens-bishop', 'central-control', 'defend-the-priest'];

export function createEditorialSession(packet, { root, moves, entries, messages, viewer, voice, recordedThrough = moves.length }) {
  const history = createPieceHistory(root, moves, { recordedThrough });
  const pool = packet.groups.filter(group => group.ordinary.some(row => row.voice === voice))
    .sort((left, right) => priority.indexOf(left.projection) - priority.indexOf(right.projection));
  const ordinary = [], delivered = [], details = new Map();
  const moved = new Set();
  const development = moves.map((_, index) => {
    const event = history.moveAt(index + 1);
    const move = moves[index];
    if (move.piece !== event.previousRole || move.from !== event.from || move.to !== event.to ||
        move.color !== event.piece.color || move.captured !== event.capture?.piece.role)
      throw Error('Move metadata diverges from legal replay');
    const first = !moved.has(event.piece.id);
    moved.add(event.piece.id);
    if (event.rook) moved.add(event.rook.piece.id);
    return first;
  });
  const strong = new Set(['checkmate', 'double-check-mate', 'double-check', 'discovered-check', 'promotion-check', 'stalemate', 'capture-double-queen']);

  function options(index, explicit, fixed) {
    const move = moves[index], entry = entries[index], message = messages[index];
    if (!move || !['w','b','both'].includes(viewer) || !explicit && (!message || message.silent || message.absence || message.recordEnding || message.events?.length)) return [];
    const branch = index < recordedThrough ? 'recorded' : 'experimental';
    const fact = coachProposition(move, { entry, previous: moves[index - 1], branch });
    const before = new Chess(move.before), after = new Chess(move.after);
    const isAdverse = adverse.has(entry?.label);
    const decisive = ['king-decoy', 'allows-mate', 'missed-immediate-mate', 'missed-material', 'alternative-fork', 'escape-contrast',
      'exposed-capture', 'mate-distance', 'sampled-mate', 'possible-fork', 'reply-pin', 'alternative-pin'].includes(fact?.kind);
    if (decisive) return [];
    const recapture = fact?.kind === 'recapture' && history.evidenceAt(index + 1).recaptureAt(index + 1);
    const allowedQuiet = !isAdverse && (!fact || quietKinds.has(fact.kind));
    let motif;
    const frame = { move, before, after, fact, recapture, allowedQuiet, firstMove: development[index],
      findings: () => motif ??= inspectMove(move, before, after) };
    for (const group of pool) {
      if (fixed && group.group !== fixed.group || group.branch !== branch ||
          (group.fallback ? explicit || !group.classification.includes(entry?.label) :
            group.classification && entry?.label !== group.classification) ||
          outcomes.has(fact?.kind) && group.projection !== fact.kind &&
            !(fact.kind === 'checkmate' && group.projection === 'double-check-mate') ||
          isAdverse && !group.fallback && !mistakeProofs.has(group.projection) && !outcomes.has(fact?.kind)) continue;
      const rows = (explicit ? group.explain : group.ordinary).filter(row => row.voice === voice);
      if (!rows.length || !explicit && !group.fallback && !group.explain.some(row => row.voice === voice)) continue;
      if (group.fallback) {
        if (fact || entry.terminal || !message.text || message.personality !== voice ||
            entry.move !== move.san || entry.color !== move.color) continue;
        frame.acknowledge = conversationalCoach(message, { move, entry, previous: moves[index - 1], viewer, branch }).text === neutralCoaching;
      }
      const args = editorialArguments(group.projection, frame, viewer);
      if (!args) continue;
      const seriousDefenceLoss = ['Miss', 'Blunder'].includes(entry?.label) &&
        ['queen-abandons-bishop', 'abandoned-defender'].includes(group.projection) &&
        ['q', 'r', 'b', 'n'].includes(fact?.target?.role);
      const salience = (strong.has(group.projection) || seriousDefenceLoss) &&
        (viewer === 'both' || viewer === move.color);
      const recentStrong = ordinary.slice(Math.max(branch === 'recorded' ? 0 : recordedThrough, index - 4), index)
        .some(previous => previous?.text.includes('!'));
      // Use the same gate for counterpart discovery and explicit requests. Opening
      // Explain never records intensity or changes the later ordinary timeline.
      const usable = (row, text) => text && (row.candidate_id !== group.retainedGuardId || args.retainedGuard) &&
        (!text.includes('!') || voice === 'enthusiastic' && salience && (!recentStrong || fact?.kind === 'checkmate')) &&
        (!fixed || row.scope === fixed.scope && (!fixed.links ? norm(text) !== norm(fixed.text) :
          fixed.links.includes(row.candidate_id) && !nearby(norm(text), norm(fixed.text)))) &&
        (entry?.label !== 'Unrated' && entry || !/\b(?:nice|great|excellent|brilliant|best|good)\b/iu.test(text));
      const distinctDetails = explicit ? [] : group.explain.filter(row => row.voice === voice)
        .map(row => ({ row, scope: row.scope, text: interpolateEditorial(row, args) }))
        .filter(detail => usable(detail.row, detail.text));
      const lines = rows.map(row => ({ row, text: interpolateEditorial(row, args) })).filter(item => usable(item.row, item.text) &&
        (group.fallback || explicit || distinctDetails.some(detail => detail.scope === item.row.scope && (!item.row.links ? norm(detail.text) !== norm(item.text) :
          item.row.links.includes(detail.row.candidate_id) && !nearby(norm(detail.text), norm(item.text))))));
      if (!lines.length) continue;
      const arrows = [{ code: move.lan, tone: 'best', label: 'P', role: 'Played', san: move.san }];
      if (group.projection === 'fork') {
        for (const target of fact.targets) arrows.push({
          code: move.to + target.square, tone: 'best', label: 'A', role: 'Attacks', san: target.square,
        });
      } else if (group.projection.startsWith('double-check')) {
        const king = after.findPiece({ type: 'k', color: after.turn() })[0];
        for (const from of after.attackers(king, move.color)) arrows.push({
          code: from + king, tone: 'best', label: 'A', role: 'Checks', san: king });
      } else if (group.projection === 'capture-double-queen') {
        for (const attacker of fact.queenPressure.attackers) arrows.push({ code: attacker.square + fact.queenPressure.target.square,
          tone: 'best', label: 'A', role: 'Attacks', san: fact.queenPressure.target.square });
      }
      return lines.map(({ row, text }) => ({ text, id: row.candidate_id, scenario: row.scenario, arrows,
        group: group.group, projection: group.projection, fingerprint: packet.fingerprint, claims: row.claims,
        rowFingerprint: row.rowFingerprint, catalogueFingerprint: packet.catalogueFingerprint, activation: packet.activation,
        scope: row.scope, links: row.links, viewer, branch, ply: index + 1,
        evidenceId: [packet.fingerprint, group.group, history.root, ...moves.slice(0, index + 1).map(m => m.lan)].join(' '),
        ordinaryId: fixed?.id ?? null }));
    }
    return [];
  }

  function choose(index, explicit, fixed) {
    const prior = explicit ? [] : delivered;
    const candidates = options(index, explicit, fixed);
    const recent = prior.slice(-8);
    const weight = item => {
      const key = norm(item.text);
      const repeatedPrompt = item.projection === 'defend-the-priest' &&
        ordinary.slice(-8).some(previous => previous?.id === item.id);
      return (repeatedPrompt ? 100 : 0) + 100 * recent.filter(other => nearby(other, key)).length +
        prior.filter(other => other === key).length + hash(item.evidenceId + viewer + voice + item.id);
    };
    return candidates.map(item => ({ item, score: weight(item) })).sort((a, b) => a.score - b.score)[0]?.item ?? null;
  }

  function at(index) {
    for (let i = ordinary.length; i <= index && i < moves.length; i++) {
      const chosen = choose(i, false);
      ordinary.push(chosen);
      if (chosen) delivered.push(norm(chosen.text));
    }
    return ordinary[index] ?? null;
  }
  return {
    at,
    explain(index) {
      if (!details.has(index)) details.set(index, choose(index, true, at(index)));
      return details.get(index);
    },
  };
}

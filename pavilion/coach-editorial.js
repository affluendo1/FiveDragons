import { Chess } from 'chess.js';
import { coachProposition, naturalCoachArguments, coachPiecePhrase } from './coach-semantics.js';
import { inspectMove } from './chess-evidence.js';
import { centralSquares } from './coach-positional-evidence.js';
import { createPieceHistory } from './piece-history.js';
import { hash } from './coach-wording.js';
import { safeProse } from './coach-language.js';

const adverse = new Set(['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe']);
const outcomes = new Set(['checkmate', 'stalemate', 'dead-material']);
const tokens = /\{([a-z_]+)\}/gu;
const centralKnightHomes = { w: ['b1', 'g1'], b: ['b8', 'g8'] };
const norm = text => text.toLocaleLowerCase('en').match(/[\p{L}\p{N}’']+/gu)?.join(' ') ?? '';

function nearby(left, right) {
  if (left === right) return true;
  const words = new Set(left.split(' ')), other = new Set(right.split(' '));
  if (Math.min(words.size, other.size) < 6) return false;
  const shared = [...words].filter(word => other.has(word)).length;
  return shared / (words.size + other.size - shared) >= .85;
}

function interpolate(row, args) {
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
  const { move, before, after, fact, recapture, findings, allowedQuiet } = frame;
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

  switch (profile) {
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
    case 'knight-development': return allowedQuiet && role === 'n' && !move.captured && centralKnightHomes[own].includes(move.from) &&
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

const quietKinds = new Set(['central-control', 'opens-bishop', 'adds-pawn-guard', 'pawn-chain', 'piece-mobility', 'clears-castling']);
const mistakeProofs = new Set(['queen-abandons-bishop', 'abandoned-defender', 'continued-queen-pressure']);
const priority = ['checkmate', 'stalemate', 'dead-material', 'queen-abandons-bishop', 'abandoned-defender',
  'capture-double-queen', 'continued-queen-pressure', 'interposition', 'discovered-check', 'fork', 'absolute-pin',
  'skewer', 'relative-pin', 'discovered-attack', 'castle', 'knight-captures-queen', 'knight-recapture-pawn',
  'bishop-recapture-knight', 'recapture', 'block-passer', 'passed-pawn', 'opposition', 'rook-open-entry', 'open-file',
  'semi-open-file', 'knight-development', 'central-pawn-advance', 'bishop-access', 'opens-bishop', 'central-control'];

export function createEditorialSession(packet, { root, moves, entries, messages, viewer, voice, recordedThrough = moves.length }) {
  const history = createPieceHistory(root, moves, { recordedThrough });
  const pool = packet.groups.filter(group => group.ordinary.some(row => row.voice === voice))
    .sort((left, right) => priority.indexOf(left.projection) - priority.indexOf(right.projection));
  const ordinary = [], delivered = [], details = new Map();

  function options(index, explicit, fixed) {
    const move = moves[index], entry = entries[index], message = messages[index];
    if (!move || !explicit && (!message || message.silent || message.absence || message.recordEnding || message.events?.length)) return [];
    const branch = index < recordedThrough ? 'recorded' : 'experimental';
    const fact = coachProposition(move, { entry, previous: moves[index - 1], branch });
    const before = new Chess(move.before), after = new Chess(move.after);
    const isAdverse = adverse.has(entry?.label);
    const decisive = ['allows-mate', 'missed-immediate-mate', 'missed-material', 'alternative-fork', 'escape-contrast',
      'exposed-capture', 'mate-distance', 'sampled-mate', 'possible-fork', 'reply-pin', 'alternative-pin'].includes(fact?.kind);
    if (decisive) return [];
    const recapture = fact?.kind === 'recapture' && history.evidenceAt(index + 1).recaptureAt(index + 1);
    const allowedQuiet = !isAdverse && (!fact || quietKinds.has(fact.kind));
    let motif;
    const frame = { move, before, after, fact, recapture, allowedQuiet,
      findings: () => motif ??= inspectMove(move, before, after) };
    for (const group of pool) {
      if (fixed && group.group !== fixed.group || group.branch !== branch ||
          outcomes.has(fact?.kind) && group.projection !== fact.kind ||
          isAdverse && !mistakeProofs.has(group.projection) && !outcomes.has(fact?.kind)) continue;
      const rows = (explicit ? group.explain : group.ordinary).filter(row => row.voice === voice);
      if (!rows.length || !explicit && !group.explain.some(row => row.voice === voice)) continue;
      const args = editorialArguments(group.projection, frame, viewer);
      if (!args) continue;
      const lines = rows.map(row => ({ row, text: interpolate(row, args) })).filter(item => item.text && item.text !== fixed?.text &&
        (entry?.label !== 'Unrated' && entry || !/\b(?:nice|great|excellent|brilliant|best|good)\b/iu.test(item.text)));
      if (!lines.length) continue;
      const arrows = [{ code: move.lan, tone: 'best', label: 'P', role: 'Played', san: move.san }];
      if (group.projection === 'fork') {
        for (const target of after.board().flat().filter(piece => piece && piece.color !== move.color &&
            fact.targets.some(target => target.role === piece.type) && after.attackers(piece.square, move.color).includes(move.to) &&
            !before.attackers(piece.square, move.color).includes(move.from))) {
          arrows.push({ code: move.to + target.square, tone: 'best', label: 'A', role: 'Attacks', san: target.square });
        }
      } else if (group.projection === 'capture-double-queen') {
        for (const attacker of fact.queenPressure.attackers) arrows.push({ code: attacker.square + fact.queenPressure.target.square,
          tone: 'best', label: 'A', role: 'Attacks', san: fact.queenPressure.target.square });
      }
      return lines.map(({ row, text }) => ({ text, id: row.candidate_id, scenario: row.scenario, arrows,
        group: group.group, projection: group.projection, fingerprint: packet.fingerprint, claims: row.claims,
        scope: row.scope, viewer, branch, ply: index + 1,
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
      return 100 * recent.filter(other => nearby(other, key)).length +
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

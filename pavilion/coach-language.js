import { Chess } from 'chess.js';

const names = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const sides = { w: 'White', b: 'Black' };
// Coordinate tokens are excluded as well. Word boundaries protect ordinary
// text such as "a pawn", "checkmate", and normal words containing a digit.
const square = '[a-hA-H][1-8]';
const piece = '[KQRBNP♔♕♖♗♘♙♚♛♜♝♞♟]';
const move = '(?:[O0o](?:[- ]?[O0o]){1,2}|(?:' + piece + '?)(?:' + square + '|[a-hA-H1-8])?' +
  '(?:[-x:×]?)' + square + '(?:=?[QRBNqrbn])?(?:[+#]{1,2})?)';
const notation = new RegExp('(?<![\\p{L}\\p{N}_])' + move + '(?![\\p{L}\\p{N}_])', 'u');

export function containsChessNotation(text) {
  if (typeof text !== 'string') return false;
  return notation.test(text.normalize('NFKC').replace(/[\u00ad\u200b-\u200f\u2060\ufeff]/gu, '')
    .replace(/[\u2010-\u2015\u2212]/gu, '-'));
}

const neutral = 'I don’t have a clear explanation for this position yet.';
const other = side => side === 'w' ? 'b' : 'w';

function subject(color, viewer) {
  return viewer === color ? 'You' : viewer === other(color) ? 'Your opponent' : sides[color];
}

function possessor(color, viewer, actorColor = null) {
  return viewer === color ? 'your' : viewer === other(color) ? 'your opponent’s' :
    actorColor === color ? 'the' : sides[color] + '’s';
}

function legalContinuation(fen, code) {
  if (!fen || !code) return null;
  try {
    const board = new Chess(fen);
    const played = board.move(code);
    return { board, played, mate: board.isCheckmate() };
  } catch {
    return null;
  }
}

function newThreats(fen, continuation) {
  const { board, played } = continuation;
  const before = new Chess(fen);
  return board.board().flat().filter(piece => piece && piece.color !== played.color &&
    'nbrq'.includes(piece.type) && board.attackers(piece.square, played.color).includes(played.to) &&
    !before.attackers(piece.square, played.color).includes(played.from));
}

function threatText(fen, continuation, viewer, past) {
  if (!continuation || continuation.played.captured) return null;
  const targetNames = [...new Set(newThreats(fen, continuation).map(piece => names[piece.type]))];
  if (targetNames.length < 2) return null;
  const { color, piece } = continuation.played;
  return subject(color, viewer) + (past ? ' could have used ' : ' could use ') +
    possessor(color, viewer, color) + ' ' + names[piece] + ' to attack the ' + targetNames.slice(0, 2).join(' and ') + ' at once.';
}

function describe(move, entry, previous, viewer, voice) {
  if (!move) return neutral;
  const actor = subject(move.color, viewer);
  const you = viewer === move.color;
  const opponent = other(move.color);
  if (move.san.endsWith('#')) return actor + (you ? ' delivered checkmate.' : ' delivers checkmate.');
  if (entry?.played?.pv?.[0] === move.lan && legalContinuation(move.after, entry.immediateMate)?.mate) {
    return (voice === 'enthusiastic' && you ? 'Oops! ' : '') +
      actor + (you ? ' left ' : ' leaves ') + possessor(move.color, viewer, move.color) + ' king open to immediate checkmate.';
  }
  if (move.promotion && names[move.promotion]) {
    const role = names[move.promotion];
    const capture = names[move.captured];
    const action = capture ? (you ? ' captured ' : ' captures ') + 'the ' + capture + ' and' : '';
    return actor + action + (you ? ' promoted ' : ' promotes ') + possessor(move.color, viewer, move.color) + ' pawn to a ' + role + '.';
  }
  const adverse = ['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe'].includes(entry?.label);
  const reply = adverse && entry?.played?.pv?.[0] === move.lan
    ? legalContinuation(move.after, entry.played.pv[1]) : null;
  const queenTrade = reply?.played.captured === 'q' && reply.played.piece === 'q' &&
    reply.board.moves({ verbose: true }).some(response => response.to === reply.played.to && response.captured === 'q');
  if (reply?.played.captured === 'q' && !queenTrade)
    return subject(opponent, viewer) + ' could take ' + possessor(move.color, viewer) + ' queen here.';
  if (reply?.played.captured && reply.played.to !== move.to) {
    const before = new Chess(move.before), after = new Chess(move.after);
    if (before.attackers(reply.played.to, move.color).includes(move.from) &&
        !after.attackers(reply.played.to, move.color).length) {
      return actor + (you ? ' left ' : ' leaves ') + possessor(move.color, viewer, move.color) + ' ' +
        names[reply.played.captured] + ' undefended.';
    }
  }
  const replyThreat = threatText(move.after, reply, viewer, false);
  if (replyThreat) return replyThreat;
  if (adverse && entry?.matched && !entry.provisional && entry.best?.pv?.[0] !== move.lan) {
    const alternative = threatText(move.before, legalContinuation(move.before, entry.best?.pv?.[0]), viewer, true);
    if (alternative) return alternative;
  }
  if (move.captured && names[move.captured]) {
    const recapture = previous?.captured && previous.after === move.before && previous.to === move.to &&
      previous.color === opponent;
    const capture = actor + (recapture ? (you ? ' recaptured ' : ' recaptures ') : (you ? ' captured ' : ' captures ')) +
      'the ' + names[move.captured];
    const continuation = legalContinuation(move.before, move.lan);
    if (continuation && newThreats(move.before, continuation).some(piece => piece.type === 'q'))
      return capture + (you ? ' and put ' : ' and puts ') + possessor(opponent, viewer) + ' queen under pressure.';
    return capture + '.';
  }
  if (move.isKingsideCastle?.() || move.isQueensideCastle?.())
    return actor + (you ? ' castled and brought ' : ' castles and brings ') +
      possessor(move.color, viewer, move.color) + ' rook closer to the centre.';
  if (move.san.endsWith('+')) return actor + (you ? ' gave ' : ' gives ') + 'check.';
  return neutral;
}

// The candidate applies this after legacy selection/composition. It never edits
// an approved string in place or converts SAN into a claim about chess.
export function conversationalCoach(dialogue, { move, entry, previous, viewer = 'both' } = {}) {
  if (!dialogue) return dialogue;
  const original = dialogue.silent ? '' : dialogue.text ?? '';
  const replaced = containsChessNotation(original);
  const candidate = replaced ? describe(move, entry, previous, viewer, dialogue.personality) : original;
  const text = containsChessNotation(candidate) ? neutral : candidate;
  const events = dialogue.events?.filter(event => !containsChessNotation(event.text));
  return {
    ...dialogue, text, events,
    ...(replaced && { id: 'plain-coach-candidate', scenario: 'plain-coach-candidate' }),
    ...(dialogue.trace && { trace: { ...dialogue.trace, rendered: text,
      ...(replaced && { languageFallback: 'notation in composed commentary' }) } }),
  };
}

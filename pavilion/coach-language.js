import { Chess } from 'chess.js';
import { recaptures } from './coach-board.js';
import { coachPiecePhrase, coachProposition, explainQueenPressure, realiseCoachProposition } from './coach-semantics.js';

const exchangeRoles = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen' };

// Coordinate tokens are excluded as well. Word boundaries protect ordinary
// text such as "a pawn", "checkmate", and normal words containing a digit.
const square = '[a-hA-H][1-8]';
const piece = '[KQRBNPkqrbnp♔♕♖♗♘♙♚♛♜♝♞♟]';
const move = '(?:[O0o](?:[- ]?[O0o]){1,2}|(?:' + piece + '?)(?:' + square + '|[a-hA-H1-8])?' +
  '(?:[-x:×]?)' + square + '(?:=?[QRBNqrbn])?(?:[+#]{1,2})?)';
const notation = new RegExp('(?<![\\p{L}\\p{N}_])' + move + '(?![\\p{L}\\p{N}_])', 'u');

export function containsChessNotation(text) {
  if (typeof text !== 'string') return false;
  const normalised = text.normalize('NFKC').replace(/[\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/gu, '')
    .replace(/[\u2010-\u2015\u2212]/gu, '-');
  return notation.test(normalised) || /[♔-♟]|(?:^|\s)\d+\s*(?:\.{1,3}|…)(?=\s|$|[A-Za-z♔-♟])|\b(?:move|ply)\s+\d+\b/iu.test(normalised);
}

export const neutralCoaching = 'I don’t have a clear explanation for this position yet.';
export const safeProse = text => !containsChessNotation(text) && !/[<>]|&(?:#|[a-z]+;)/iu.test(text);
const priority = new Set(['king-decoy', 'checkmate', 'allows-mate', 'lost-defence', 'fork', 'missed-immediate-mate', 'escape-contrast',
  'missed-material', 'exposed-capture', 'block-check', 'takes-checker', 'only-move', 'countercheck', 'pin-to-king',
  'discovered-pressure', 'possible-fork', 'alternative-fork', 'persistent-queen-attacks']);
const gradeCauseKinds = new Set(['checkmate', 'stalemate', 'dead-material', 'allows-mate', 'missed-immediate-mate',
  'missed-material', 'escape-contrast', 'exposed-capture', 'alternative-fork', 'alternative-pin', 'mate-distance',
  'lost-defence', 'possible-fork', 'queen-capture-reply']);
const onBoardKinds = new Set(['king-decoy', 'recapture', 'queen-capture-reply', 'check', 'opens-king-steps', 'king-keeps-pawn-cover', 'flank-passer-can-advance',
  'rook-backs-pawn', 'frees-bishop-development', 'covers-attacked-piece', 'develops-with-cover', 'makes-room-for-rook']);
const adverseLabels = new Set(['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe']);
const routine = /^(?:grade-only-.*|board-quiet(?:-.*)?|board-grade-factual|position-literal|quiet-evidence)$/;
const isPriority = fact => priority.has(fact?.kind) ||
  fact?.kind === 'capture' && (fact.captured.role === 'q' || fact.queenAttacked) ||
  fact?.kind === 'recapture' && fact.captured.role !== 'p';

function naturalRecordEnding(ending) {
  if (ending?.id === 'last-move-incomplete') return 'The supplied game record ends here.';
  if (ending?.id === 'last-move-unknown') return 'The result is recorded. The reason the game ended is unknown.';
  if (ending?.id === 'last-move-agreement') return 'The players agreed to a draw.';
  if (ending?.id === 'resignation' && ['White', 'Black'].includes(ending.resigningColor))
    return ending.resigningColor + ' resigned.';
  if (ending?.id === 'last-move-timeout' && ['White', 'Black'].includes(ending.timedOutColor))
    return ending.timedOutColor + ' ran out of time.';
  if (ending?.id === 'last-move-adjudication' && ['adjudication', 'abandonment'].includes(ending.terminationReason))
    return 'The game record lists ' + ending.terminationReason + ' as the reason it ended.';
  return null;
}

export function conversationalCoach(dialogue, { move, entry, previous, viewer = 'both', branch } = {}) {
  if (!dialogue) return dialogue;
  const original = dialogue.silent ? '' : dialogue.text ?? '';
  const protectedDelivery = dialogue.silent || dialogue.absence && dialogue.absence !== 'return-terminal';
  const proposition = protectedDelivery ? null : coachProposition(move, { entry, previous, branch });
  const unsafe = !safeProse(original);
  const spoken = proposition && (unsafe || !original || !dialogue.absence && !dialogue.tacticalKey && !dialogue.events?.length &&
    (isPriority(proposition) || routine.test(dialogue.scenario))) &&
    realiseCoachProposition(proposition, viewer, dialogue.personality);
  const replacement = spoken && safeProse(spoken);
  const announcement = dialogue.absence === 'return-terminal' && safeProse(dialogue.absenceAnnouncement)
    ? dialogue.absenceAnnouncement : null;
  const text = replacement ? [announcement, spoken].filter(Boolean).join(' ') :
    unsafe ? announcement || neutralCoaching : original;
  const changed = text !== original;
  let events = dialogue.events?.filter(event => safeProse(event.text));
  const ending = changed && !protectedDelivery && naturalRecordEnding(dialogue.recordEnding);
  if (ending && !events?.some(event => event.text === ending))
    events = [...events ?? [], { scenario: dialogue.recordEnding.id, text: ending }];
  const materialDetail = Boolean(proposition?.target || proposition?.queenAttacked || proposition?.priorCapture || proposition?.check ||
    proposition?.replies === 1 || proposition?.checker);
  return {
    ...dialogue, text, events,
    ...(replacement && { semantic: { kind: proposition.kind, scope: proposition.scope, materialDetail } }),
    ...(changed && { id: 'plain-coach-candidate', scenario: 'plain-coach-candidate' }),
    ...(dialogue.trace && { trace: { ...dialogue.trace, rendered: text,
      ...(changed && { languageFallback: unsafe ? 'unsafe ordinary prose' : 'prioritised chess proposition' }),
      ...(proposition && { naturalProposition: proposition }) } }),
  };
}

function observedExchangeText(exchange, voice) {
  const captures = color => exchange.captures.filter(capture => capture.by === color)
    .map(capture => 'a ' + exchangeRoles[capture.role]).join(' and ');
  const value = Math.abs(exchange.netWhite);
  const result = value ? (exchange.netWhite > 0 ? 'White' : 'Black') + ' gained ' + value +
    ' ' + (value === 1 ? 'point' : 'points') + ' of material' : 'Material was even';
  if (voice === 'uninterested') return result + ' over those four captures.';
  return 'Across those four recorded captures, White took ' + captures('w') + ' and Black took ' + captures('b') +
    '. ' + result + ' over that sequence.';
}

function recaptureReply(move) {
  return recaptures(move).length ? 'The other side can take back immediately.' :
    'The other side has no immediate recapture.';
}

function explainRecapture(proposition, move, viewer) {
  if (proposition?.kind !== 'recapture' || !proposition.priorCapture) return null;
  const earlier = coachPiecePhrase(proposition.priorCapture, viewer, proposition.actor);
  const taker = coachPiecePhrase(proposition.captured, viewer, proposition.actor);
  const mover = coachPiecePhrase(proposition.mover, viewer, proposition.actor);
  return mover[0].toUpperCase() + mover.slice(1) + ' takes ' + taker + ', which just captured ' + earlier + '. ' + recaptureReply(move);
}

function explainReply(proposition, move, viewer) {
  if (!['king-decoy', 'queen-capture-reply', 'check', 'allows-mate'].includes(proposition?.kind)) return null;
  const board = new Chess(move.after), side = board.turn();
  if (proposition.kind === 'king-decoy') {
    const role = exchangeRoles[proposition.mover.role], finish = exchangeRoles[proposition.finish.role];
    return 'The king has to take the ' + role + '. From there, the ' + finish + ' can give checkmate immediately.';
  }
  if (proposition.reply) {
    let reply;
    try { reply = board.move(proposition.reply); } catch { return null; }
    const attacker = coachPiecePhrase({ role: reply.piece, color: side }, viewer, move.color);
    const piece = attacker[0].toUpperCase() + attacker.slice(1);
    if (proposition.kind === 'queen-capture-reply' && reply.captured === 'q')
      return piece + ' can take the queen in one move. ' + recaptureReply(reply);
    if (proposition.kind === 'allows-mate' && board.isCheckmate())
      return piece + ' can give checkmate immediately. That check leaves no legal reply.';
    return null;
  }
  if (proposition.kind !== 'check' || !board.isCheck()) return null;
  const escapes = new Set(board.moves({ verbose: true }).map(reply =>
    reply.piece === 'k' ? 'a king move' : reply.captured ? 'a capture' : 'a block'));
  if (!escapes.size) return null;
  if (escapes.size === 1) return 'Only ' + [...escapes][0] + ' can answer this check.';
  return 'The check can be answered by ' + new Intl.ListFormat('en', { type: 'disjunction' }).format(escapes) + '.';
}

export function explainObservedMove(move, viewer = 'both') {
  if (!move) return null;
  const before = new Chess(move.before);
  let played;
  try { played = before.move(move.lan); } catch { return null; }
  if (played.after !== move.after) return null;
  const own = played.color, opponent = before.turn();
  const piece = coachPiecePhrase({ role: played.promotion ?? played.piece, color: own }, viewer, own);
  const lead = piece[0].toUpperCase() + piece.slice(1);
  const start = new Chess(played.before);
  const oldCoverage = start.board().flat().filter(Boolean);
  if (played.captured) {
    const captured = coachPiecePhrase({ role: played.captured, color: opponent }, viewer, own);
    return { kind: 'legal-capture', text: lead + ' removes ' + captured + '. ' + recaptureReply(played) };
  }
  if (start.isCheck()) return { kind: 'legal-escape', text: 'This move gets the king out of check.' };
  if (before.isCheck()) return { kind: 'legal-check', text: 'This move gives check, so the reply must deal with the threat to the king.' };
  const contacts = oldCoverage.filter(target => target.square !== played.from && target.type !== 'k' &&
    before.get(target.square)?.color === target.color && !start.attackers(target.square, own).includes(played.from) &&
    before.attackers(target.square, own).includes(played.to));
  if (contacts.length === 1) {
    const [target] = contacts;
    return { kind: 'geometric-contact', text: lead + ' now ' + (target.color === own ? 'backs up ' : 'attacks ') +
      coachPiecePhrase({ role: target.type, color: target.color }, viewer, own) + '.' };
  }
  const files = 'abcdefgh';
  const reach = board => {
    const from = board === start ? played.from : played.to;
    return [...files].flatMap(file => Array.from({ length: 8 }, (_, index) => file + (index + 1)))
      .filter(square => board.attackers(square, own).includes(from));
  };
  const old = reach(start), current = reach(before), added = current.filter(square => !old.includes(square));
  const flank = square => /[abc]/u.test(square[0]) ? 'queenside' : /[fgh]/u.test(square[0]) ? 'kingside' : 'centre';
  if (played.piece === 'p' && !played.promotion) {
    const advance = Math.abs(Number(played.to[1]) - Number(played.from[1]));
    const zone = flank(played.to);
    const where = zone === 'centre' ? ' in the centre' : ' on the ' + zone;
    const ranks = played.color === 'w' ? 8 - Number(played.to[1]) : Number(played.to[1]) - 1;
    return { kind: 'pawn-advance', text: lead + ' advances ' + (advance === 2 ? 'two ranks' : 'one rank') + where +
      (ranks <= 2 ? '. It is ' + (ranks === 1 ? 'one rank' : 'two ranks') + ' from promotion.' :
        added.length === 1 ? ' and covers a new square ahead of it.' : added.length > 1 ? ' and shifts its coverage forward.' : '.') };
  }
  const centres = ['d4', 'd5', 'e4', 'e5'];
  if (added.some(square => centres.includes(square))) return { kind: 'new-centre-reach',
    text: lead + ' now covers a new square in the centre. That changes which central moves it can support or challenge.' };
  const difference = current.length - old.length;
  if (difference) return { kind: 'coverage-change', text: lead + ' now covers ' + Math.abs(difference) + ' ' +
    (difference > 0 ? 'more' : 'fewer') + (Math.abs(difference) === 1 ? ' square.' : ' squares.') +
    ' That describes its reach on the board.' };
  const shift = flank(played.to);
  if (flank(played.from) !== shift && shift !== 'centre' && added.some(square => flank(square) === shift))
    return { kind: 'flank-activity', text: lead + ' moves toward the ' + shift + ' and covers new squares there.' };
  return { kind: 'unresolved', text: lead + ' changes position. There is no clear tactical or positional consequence in the available evidence.' };
}

export function conversationalExplanation(dialogue, { source, moves, step, recordedExchange },
    { viewer, entry, previous, branch, explicit = false }) {
  const move = moves[step - 1];
  // Explicit requests are separate from the ordinary voice's absence schedule.
  const canSpeak = explicit || !dialogue.silent && !dialogue.absence;
  const exchange = source === 'recorded' && recordedExchange?.kind === 'recorded-queen-exchange' &&
    recordedExchange.start === moves[0]?.before && recordedExchange.end === moves.at(-1)?.after &&
    recordedExchange.codes.length === moves.length &&
    recordedExchange.codes.every((code, index) => code === moves[index].lan) && recordedExchange;
  const anchor = exchange ? step === moves.length : step === 1 && source !== 'alternative';
  const proposition = move && canSpeak && coachProposition(move, {
    entry: anchor ? entry : undefined, previous: step > 1 ? moves[step - 2] : previous,
    branch: branch ?? (source === 'recorded' ? 'recorded' : source === 'experimental' ? 'experimental' : 'illustrated'),
  });
  const legacy = anchor && safeProse(dialogue.text) ? dialogue.text : null;
  const recapture = explicit && explainRecapture(proposition, move, viewer);
  const deeper = explainQueenPressure(proposition, viewer);
  const reply = explicit && explainReply(proposition, move, viewer);
  const realised = proposition && realiseCoachProposition(proposition, viewer, dialogue.personality);
  const observation = realised && safeProse(realised) ? realised : null;
  const history = anchor && exchange && canSpeak &&
    observedExchangeText(exchange, dialogue.personality);
  const extra = explicit && proposition?.kind === 'flank-passer-can-advance' ?
    'No opposing pawn is ahead of it on its file or either neighbouring file.' : null;
  const verified = explicit && canSpeak && (!observation || proposition?.kind === 'capture' && !proposition.target &&
    !proposition.queenAttacked && !proposition.check) ? explainObservedMove(move, viewer) : null;
  const missingGradeReason = Boolean(explicit && anchor && adverseLabels.has(entry?.label) &&
    !history && !gradeCauseKinds.has(proposition?.kind));
  const originalFact = verified?.kind !== 'unresolved' && verified?.text;
  const spoken = history || deeper || recapture || reply || originalFact ||
    (observation && extra ? observation + ' ' + extra : null) ||
    (isPriority(proposition) || explicit ? observation : null) || legacy || observation || verified?.text || '';
  const explained = spoken && missingGradeReason && verified?.kind !== 'unresolved' ?
    spoken + ' This shows what the move does. The reason for the grade is still unclear.' : spoken;
  const scoped = !anchor && source !== 'recorded' && /^(You|Your|Moving|The|White|Black)\b/.test(explained);
  const candidate = scoped ? 'In this line, ' + explained.replace(/^(You|Your|Moving|The)\b/,
    subject => subject.toLowerCase()) : explained;
  const text = canSpeak && safeProse(candidate) ? candidate : '';
  return {
    ...dialogue, text,
    events: anchor && !dialogue.silent && !dialogue.absence ? dialogue.events?.filter(event => safeProse(event.text)) : undefined,
    ...(dialogue.trace && { trace: { ...dialogue.trace, rendered: text, naturalProposition: proposition || null,
      explanationLimitation: missingGradeReason ? 'grade-cause-unverified' : null,
      explanationProof: history ? 'recorded-queen-exchange' : recapture ? 'immediate-recapture' :
        originalFact ? verified.kind : observation ? proposition.kind : verified?.kind ?? null } }),
  };
}

// Local fallback proofs describe the actual move. Keep the visible board on
// that position and leave engine alternatives available through Show line.
export function explainOnPlayedBoard(move, entry, previous) {
  return onBoardKinds.has(coachProposition(move, { entry, previous })?.kind);
}

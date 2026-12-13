import { coachProposition, explainQueenPressure, realiseCoachProposition } from './coach-semantics.js';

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
const priority = new Set(['checkmate', 'allows-mate', 'lost-defence', 'fork', 'missed-immediate-mate', 'escape-contrast',
  'missed-material', 'exposed-capture', 'block-check', 'takes-checker', 'only-move', 'countercheck', 'pin-to-king',
  'discovered-pressure', 'possible-fork', 'alternative-fork', 'persistent-queen-attacks']);
const routine = /^(?:grade-only-.*|board-quiet(?:-.*)?|board-grade-factual|position-literal|quiet-evidence)$/;
const isPriority = fact => priority.has(fact?.kind) ||
  fact?.kind === 'capture' && (fact.captured.role === 'q' || fact.queenAttacked);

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
  const materialDetail = Boolean(proposition?.target || proposition?.queenAttacked || proposition?.exchanged || proposition?.check ||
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

export function conversationalExplanation(dialogue, { source, moves, step, recordedExchange }, { viewer, entry, previous }) {
  const move = moves[step - 1];
  const exchange = source === 'recorded' && recordedExchange?.kind === 'recorded-queen-exchange' &&
    recordedExchange.start === moves[0]?.before && recordedExchange.end === moves.at(-1)?.after &&
    recordedExchange.codes.length === moves.length &&
    recordedExchange.codes.every((code, index) => code === moves[index].lan) && recordedExchange;
  const anchor = exchange ? step === moves.length : step === 1 && source !== 'alternative';
  const proposition = move && !dialogue.silent && !dialogue.absence && coachProposition(move, {
    entry: anchor ? entry : undefined, previous: step > 1 ? moves[step - 2] : previous,
    branch: anchor || source === 'recorded' ? 'recorded' : 'illustrated',
  });
  const legacy = anchor && safeProse(dialogue.text) ? dialogue.text : null;
  const deeper = explainQueenPressure(proposition, viewer);
  const observation = proposition && realiseCoachProposition(proposition, viewer, dialogue.personality);
  const history = anchor && exchange && !dialogue.silent && !dialogue.absence &&
    observedExchangeText(exchange, dialogue.personality);
  const spoken = history || deeper || (isPriority(proposition) ? observation : null) || legacy || observation || '';
  const scoped = !anchor && source !== 'recorded' && /^(You|Your|Moving|The|White|Black)\b/.test(spoken);
  const candidate = scoped ? 'In this line, ' + spoken.replace(/^(You|Your|Moving|The)\b/,
    subject => subject.toLowerCase()) : spoken;
  const text = !dialogue.silent && safeProse(candidate) ? candidate : '';
  return {
    ...dialogue, text,
    events: anchor ? dialogue.events?.filter(event => safeProse(event.text)) : undefined,
    ...(dialogue.trace && { trace: { ...dialogue.trace, rendered: text, naturalProposition: proposition || null } }),
  };
}

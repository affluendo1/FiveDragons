import { coachProposition, explainQueenPressure, realiseCoachProposition } from './coach-semantics.js';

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

const neutral = 'I don’t have a clear explanation for this position yet.';
export const safeProse = text => !containsChessNotation(text) && !/[<>]|&(?:#|[a-z]+;)/iu.test(text);

export function conversationalCoach(dialogue, { move, entry, previous, viewer = 'both', branch } = {}) {
  if (!dialogue) return dialogue;
  const original = dialogue.silent ? '' : dialogue.text ?? '';
  const proposition = dialogue.silent ? null : coachProposition(move, { entry, previous, branch });
  const unsafe = !safeProse(original);
  const salient = ['checkmate', 'allows-mate', 'lost-defence', 'fork'].includes(proposition?.kind) ||
    proposition?.kind === 'capture' && (proposition.captured.role === 'q' || proposition.queenAttacked);
  const replaced = unsafe || Boolean(salient && !dialogue.absence);
  const candidate = replaced && proposition ? realiseCoachProposition(proposition, viewer, dialogue.personality) : original;
  const text = candidate && !safeProse(candidate) ? neutral : candidate ?? neutral;
  const events = dialogue.events?.filter(event => safeProse(event.text));
  return {
    ...dialogue, text, events,
    ...(replaced && { id: 'plain-coach-candidate', scenario: 'plain-coach-candidate' }),
    ...(dialogue.trace && { trace: { ...dialogue.trace, rendered: text,
      ...(replaced && { languageFallback: unsafe ? 'unsafe ordinary prose' : 'prioritised chess proposition' }),
      ...(proposition && { naturalProposition: proposition }) } }),
  };
}

export function conversationalExplanation(dialogue, { source, moves, step }, { viewer, entry, previous }) {
  const move = moves[step - 1];
  const anchor = step === 1 && source !== 'alternative';
  const proposition = move && !dialogue.silent && !dialogue.absence && coachProposition(move, {
    entry: anchor ? entry : undefined, previous: step > 1 ? moves[step - 2] : previous,
    branch: anchor || source === 'recorded' ? 'recorded' : 'illustrated',
  });
  const legacy = anchor && safeProse(dialogue.text) ? dialogue.text : null;
  const deeper = explainQueenPressure(proposition, viewer);
  const observation = proposition && realiseCoachProposition(proposition, viewer, dialogue.personality);
  const spoken = deeper || legacy || observation || '';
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

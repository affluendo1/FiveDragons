import { history } from './coach-diversity.js';
import { evidenceLines } from './coach-evidence-lines.js';
import catalogue from './coach-lines.json' with { type: 'json' };
import { positionLines } from './coach-context-lines.js';

export const spectator = 'uninterested-but-interested';
const voiceIndex = { enthusiastic: 0, analytical: 1, uninterested: 2 };
const fieldsPattern = /\{(\w+)\}/g;
const meta = [...catalogue.metaPatterns, 'the engine approves', 'classification', 'the legal move generator',
  'engine agrees', 'in the played branch', 'mover relative', 'causal mechanism', 'the search prefers',
  'the checked material balance', 'invent a dramatic reason'].map(normal);
const evaluation = /[+−-]\d+\.\d+|\bcentipawns?\b|\bM\d+\b/i;
const optionalFamilies = new Set(['capture', 'only-choice']);
const guards = {
  reaction: state => state.reaction || state.boundary,
  quiet: state => state.quiet,
  opening: (_state, fields) => Boolean(fields.openingPoint),
  comparison: (state, fields) => state.comparison && fields.best && fields.best !== fields.move,
  fallback: state => state.fallback,
  actualReply: (state, fields) => fields.reply && fields.reply === state.actualReply,
  afterMate: (_state, fields) => Number(fields.afterMateDistance) > 0,
  ubiDrawClaimAvailableNotEnded: state => state.claimOpen,
  ubiPreviousBlunderOpportunityMissed: state => state.gift,
};

function normal(text) {
  return text.toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function shapeOf(text) {
  const masked = text.replaceAll(fieldsPattern, ' field ').replace(/\b(?:[KQRBN])?[a-h][1-8](?:=[QRBN])?[+#]?\b/g, ' san ')
    .replace(/\b\d+\b/g, ' number ');
  return normal(masked);
}

export function safeWording(text) {
  const value = normal(text);
  return !/[{}]/.test(text) && !evaluation.test(text) && !meta.some(phrase => value.includes(phrase));
}

function render(evidence, variant, voice) {
  const [id, , perspective, humour, template, tokens, delivery, families = [], quietDeadpan] = variant;
  if (tokens.some(token => {
    const value = evidence.fields[token];
    return !['number', 'string'].includes(typeof value) || !String(value).trim() || !safeWording(String(value));
  })) return null;
  // Some legacy templates add the square to an already qualified checker.
  const form = evidence.fields.checker?.endsWith(' on ' + evidence.fields.checkerSquare)
    ? template.replace('{checker} on {checkerSquare}', '{checker}') : template;
  const text = form.replaceAll(fieldsPattern, (_, key, offset) => {
    const value = String(evidence.fields[key]);
    return offset === 0 && /^(?:a |an |the )/.test(value) ? value[0].toUpperCase() + value.slice(1) : value;
  });
  if (!text.trim() || !safeWording(text) || isRedundantTemplate(template, evidence)) return null;
  const movementNarration = /\bmoves? the \w+ from [a-h][1-8] to [a-h][1-8]\b/i.test(text);
  if (movementNarration && (evidence.id.startsWith('grade-only-') || /[a-h][1-8][.!]?$/.test(text))) return null;
  const shape = shapeOf(template);
  return {
    id, scenario: evidence.id, perspective, personality: voice, humour, delivery, quietDeadpan, text, shape,
    opening: shape.split(' ').slice(0, 3).join(' '), canonical: normal(text),
    generic: !tokens.length && ['minimal', 'reaction'].includes(delivery),
    families: families.filter(family => !family.startsWith('shape:') && !optionalFamilies.has(family)),
  };
}

export function isRedundantTemplate(template, evidence) {
  if (evidence.id.startsWith('first-move-')) {
    return !template.includes('{openingPoint}') || /\{(?:boardAction|playedAction|from|dest|to)\}/.test(template);
  }
  const literal = template.includes('{from}') && /\{(?:dest|to)\}/.test(template);
  if (literal && !/\{(?:squares|target|best|reply|followup|recovery|openingPoint|kingSquare|effect|defended|payoff)\}/.test(template)) return true;
  if (['board-quiet', 'board-quiet-king', 'board-quiet-pawn', 'position-literal', 'board-grade-factual', 'simple-capture'].includes(evidence.id) &&
      /\{(?:boardAction|playedAction|from|dest|to)\}|\b(?:moves?|starts?) (?:the |with )?\{move\}/i.test(template)) return true;
  return /^(?:\{numberedMove\}|\{move\}|\{boardAction\}|\{grade\})[.!]?$/i.test(template.trim());
}

export function choicesFor(evidence, actor, voice, state = {}) {
  const choices = [];
  for (const variant of catalogue.pools[evidence.id] ?? []) {
    const [id, personality, perspective, humour, , tokens, delivery, , , required] = variant;
    const reason = personality !== voice ? 'voice/slot' :
      perspective !== 'shared' && perspective !== actor ? 'actor perspective' :
      humour && !state.humour && voice !== spectator ? 'humour guard' :
      voice === 'enthusiastic' && delivery === 'reaction' && !state.reaction && !state.boundary ? 'reaction guard' :
      !required.every(guard => guard.startsWith('proof:') ? evidence.proof === guard.slice(6) :
        guards[guard]?.(state, evidence.fields)) ? 'unsupported proof' : null;
    const choice = !reason && render(evidence, variant, voice);
    if (choice) choices.push(choice);
    else if (state.diagnostics?.length < 24) {
      const missing = tokens.find(key => evidence.fields[key] == null);
      state.diagnostics.push({ id, reason: reason || (missing ? 'missing field ' + missing : 'redundant or unsafe wording') });
    }
  }
  if (choices.length) return choices;
  const pool = evidenceLines[evidence.id]?.[voice];
  if (pool) return pool.map((template, i) => {
    const tokens = [...template.matchAll(fieldsPattern)].map(([, field]) => field);
    return render(evidence, [evidence.id + '/' + voice + '/' + i, voice, 'shared', false, template, tokens, 'observation'], voice);
  }).filter(Boolean);
  const template = voice === spectator ? spectatorFallback[evidence.id] : positionLines[evidence.id]?.[voiceIndex[voice]];
  if (!template) return [];
  const tokens = [...template.matchAll(fieldsPattern)].map(([, field]) => field);
  const local = render(evidence, [evidence.id + '/' + voice, voice, 'shared', false, template, tokens, 'observation'], voice);
  return local ? [local] : [];
}

// Literal fallbacks for preview and rare positions without a matching authored spectator pool.
const spectatorFallback = {
  'grade-only-blunder': '{move}. Well, that was a thoroughly avoidable bit of drama. I was having quite a pleasant time.',
  'grade-only-miss': '{move}. I was ready to celebrate that opportunity. Apparently the festivities will have to wait.',
  'position-preview': 'Here comes {best}. Let’s see where this alternative takes us.',
  'position-literal': '{move}. Let’s see what the other side does with that.',
  'last-move-unknown': 'That’s where the record stops. We have the result, though I’d have liked an ending.',
};

export function hash(value) {
  let result = 2166136261;
  for (const letter of value) result = Math.imul(result ^ letter.charCodeAt(0), 16777619);
  return (result >>> 0) / 0x100000000;
}

const sharedFamily = (a, b) => a.families.some(family => b.families.includes(family));

export function repeatPenalty(choice, ledger) {
  const recent = ledger.slice(-24);
  return (
    (recent.some(previous => previous.canonical === choice.canonical) ? 110 : 0) +
    (recent.slice(-16).some(previous => previous.shape === choice.shape) ? 65 : 0) +
    (recent.slice(-5).some(previous => previous.opening === choice.opening) ? 9 : 0) +
    (recent.slice(-6).some(previous => sharedFamily(choice, previous)) ? 9 : 0) +
    (recent.slice(-12).filter(previous => sharedFamily(choice, previous)).length >= 2 ? 8 : 0) +
    (choice.generic && ledger.some(previous => previous.canonical === choice.canonical) ? 20 : 0) +
    (choice.humour && ledger.some(previous => previous.humour && previous.shape === choice.shape) ? 120 : 0) +
    (choice.quietDeadpan && ledger.filter(previous => previous.quietDeadpan && sharedFamily(choice, previous)).length >= 2 ? 45 : 0)
  );
}

export function selectWording(choices, seed, ledger = [], desired = '') {
  let winner;
  let highest = -Infinity;
  const seen=history(ledger);
  for (const choice of choices) {
    const spectatorLength = choice.personality === spectator ? Math.min(6, (choice.text.split(/\s+/).length - 10) * 1.7) : 0;
    const score = hash(seed + '/' + choice.id) * 7 + (choice.perspective === 'shared' ? 0 : 8) +
      spectatorLength + (choice.delivery === desired ? 17 : 0) - repeatPenalty(choice, ledger) - seen.cost(choice.id,choice.text);
    if (score > highest) {
      highest = score;
      winner = choice;
    }
  }
  return winner && seen.ids.has(winner.id) ? {...winner,reuse:'legacy pool exhausted'} : winner;
}

export function composeWording(line, notes, ledger) {
  const distinct = notes.find(note => note && !normal(line.text).includes(note.canonical) &&
    !ledger.slice(-6).some(previous => previous.canonical.includes(note.canonical) || previous.note?.shape === note.shape));
  if (!distinct || history(ledger).ids.has(distinct.id)) return line;
  const text = line.text + ' ' + distinct.text;
  const canonical = normal(text);
  if (!safeWording(text) || ledger.slice(-24).some(previous => previous.canonical === canonical)) return line;
  return { ...line, text, canonical, note: distinct,
    families: [...new Set([...line.families, ...distinct.families])] };
}

import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { Chess } from 'chess.js';
import { readFileSync, statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { containsChessNotation, safeProse } from '../pavilion/coach-language.js';
import { coachProposition, naturalCoachArguments } from '../pavilion/coach-semantics.js';
import { centralSquares } from '../pavilion/coach-positional-evidence.js';
import { createPieceHistory } from '../pavilion/piece-history.js';
import { hash } from '../pavilion/coach-wording.js';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const schema = read('../docs/bible51-editorial-exchange.schema.json');
const capabilities = read('../docs/bible51-capabilities.json');
const manifest = read('../coach-dialogue/v5-scenario-manifest.json');
const original = read('../coach-dialogue/phase5/dialogue-library-v5.json');
const scenarios = new Map(manifest.scenarios.map(row => [row.id, row]));
const lineage = new Map(original.variants.map(row => [row.id, row]));
const ordinary = new Set(['ordinary', 'experimental', 'ordinary-announcement']);
const tokenSyntax = /\{([a-z_]+)\}/gu;

function checkShape(value, rules, at, errors) {
  const type = Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value;
  if (rules.type && type !== rules.type) { errors.push(at + ': expected ' + rules.type); return; }
  if (Object.hasOwn(rules, 'const') && value !== rules.const) errors.push(at + ': unexpected constant');
  if (rules.enum && !rules.enum.includes(value)) errors.push(at + ': invalid value');
  if (type === 'string') {
    if (rules.pattern && !new RegExp(rules.pattern, 'u').test(value)) errors.push(at + ': invalid pattern');
    if (value.length < rules.minLength) errors.push(at + ': empty text');
  }
  if (type === 'array') {
    if (value.length < rules.minItems) errors.push(at + ': too few items');
    value.forEach((item, index) => checkShape(item, rules.items, at + '[' + index + ']', errors));
    if (rules.uniqueItems && new Set(value).size !== value.length) errors.push(at + ': duplicate items');
  }
  if (type === 'object') {
    for (const key of rules.required) if (!Object.hasOwn(value, key)) errors.push(at + ': missing ' + key);
    for (const [key, item] of Object.entries(value)) {
      if (!Object.hasOwn(rules.properties, key)) errors.push(at + ': unknown property ' + key);
      else checkShape(item, rules.properties[key], at + '.' + key, errors);
    }
  }
}

function matchingSet(left, right) {
  return left.length === right.length && left.every(item => right.includes(item));
}

function profilesFor(row) {
  return capabilities.routes.filter(route => ['scenario', 'surface', 'slot', 'scope'].every(key => route[key] === row[key]) &&
    route.voices.includes(row.voice));
}

const profileFor = row => profilesFor(row).find(profile => matchingSet(row.claims, profile.claims));

function assess(row, seen) {
  const errors = [];
  if (seen.has(row.candidate_id)) errors.push('duplicate candidate ID');
  seen.add(row.candidate_id);
  const scenario = scenarios.get(row.scenario);
  if (!scenario?.slots.includes(row.slot) || !manifest.voices.includes(row.voice))
    errors.push('scenario, voice or slot absent from the v5 manifest');
  if (!scenario?.confidence.includes(row.scope)) errors.push('scope absent from the original route');
  for (const id of row.source_ids) {
    const source = lineage.get(id);
    if (!source || ['scenario', 'voice', 'slot'].some(key => source[key] !== row[key]))
      errors.push('incompatible canonical lineage ' + id);
  }
  const tokens = [...new Set([...row.template.matchAll(tokenSyntax)].map(match => match[1]))];
  const literal = row.template.replace(tokenSyntax, ' ');
  if (!matchingSet(tokens, row.required_slots) || /[{}]/u.test(literal)) errors.push('template tokens do not match required_slots');
  if (!row.template.trim() || /[<>]|&(?:#|[a-z]+;)/iu.test(row.template)) errors.push('template must be plain text');
  if (ordinary.has(row.surface) && containsChessNotation(literal)) errors.push('ordinary template contains notation');

  const route = profileFor(row);
  const pending = [];
  if (!route && profilesFor(row).some(profile => profile.status === 'supported'))
    errors.push('declared claims do not match a route profile');
  if (route?.status !== 'supported') pending.push('no supported projection for exact route and scope');
  if (route?.status === 'supported') {
    if (!route.required.every(slot => row.required_slots.includes(slot)))
      errors.push('missing required natural slots for the route');
    if (!row.required_slots.every(slot => route.required.includes(slot) || route.optional.includes(slot)))
      errors.push('unsupported natural slots for the route');
    if (!matchingSet(row.positive_fixtures, route.positiveFixtures) || !matchingSet(row.negative_fixtures, route.negativeFixtures))
      pending.push('exact positive and negative fixtures need review');
  }
  if (row.status !== 'compatible') pending.push('candidate is held by the writing track');
  return { id: row.candidate_id, status: errors.length ? 'rejected' : pending.length ? 'quarantined' : 'eligible-for-editorial-review',
    errors, pending };
}

export function inspectBible51Exchange(bytes) {
  if (Buffer.byteLength(bytes) > 8 * 1024 * 1024) throw new RangeError('Editorial exchange exceeds 8 MiB');
  const hash = createHash('sha256').update(bytes).digest('hex');
  let envelope;
  try { envelope = JSON.parse(bytes); } catch { return { hash, activation: 'disabled', errors: ['invalid JSON'], rows: [] }; }
  const errors = [];
  checkShape(envelope, schema, 'exchange', errors);
  const seen = new Set();
  return { hash, activation: 'disabled', errors, rows: errors.length ? [] : envelope.candidates.map(row => assess(row, seen)) };
}

function projectFixture(row, proposition, viewer, context) {
  if (!['w', 'b', 'both'].includes(viewer) || !['recorded', 'experimental'].includes(proposition?.branch) ||
      row.scope !== proposition.scope || row.surface !== (proposition.branch === 'recorded' ? 'ordinary' : 'experimental')) return null;
  const scenario = {
    fork: 'tactical.fork', checkmate: 'mate.checkmate',
    'central-control': 'position.central-control', 'passed-pawn': 'promotion.passed-pawn', recapture: 'delivery.first-move-purpose',
  }[proposition?.kind];
  if (row.scenario !== scenario) return null;
  const basis = proposition.basis;
  if (typeof basis?.before !== 'string' || typeof basis?.move !== 'string') return null;
  try {
    if (proposition.kind === 'recapture') {
      const { root, moves, recordedThrough = moves?.length } = context ?? {};
      const through = moves?.length;
      if (typeof root !== 'string' || !through || !moves.every(move => typeof move?.lan === 'string')) return null;
      const history = createPieceHistory(root, moves, { recordedThrough });
      const witness = history.evidenceAt(through).recaptureAt(through);
      const move = moves.at(-1);
      const replayed = coachProposition(move, { previous: moves.at(-2), branch: proposition.branch });
      return witness?.current.origin === proposition.branch && witness.current.piece.color === proposition.actor &&
        isDeepStrictEqual(replayed, proposition) ? {} : null;
    }
    const board = new Chess(basis.before);
    const played = board.move(basis.move);
    const replayed = coachProposition(played, { branch: proposition.branch, entry: context?.entry });
    if (!isDeepStrictEqual(replayed, proposition)) return null;
    if (row.claims.includes('pawn-gains-central-attack')) {
      const before = new Chess(basis.before);
      if (played.piece !== 'p' || played.captured || played.promotion || !centralSquares.some(square =>
        board.attackers(square, played.color).includes(played.to) && !before.attackers(square, played.color).includes(played.from))) return null;
      return { piece_np: viewer === played.color ? 'your pawn' : viewer === 'both' ? 'the pawn' : 'your opponent’s pawn' };
    }
    return naturalCoachArguments(replayed, viewer);
  } catch { return null; }
}

function renderProjected(row, proposition, viewer, context) {
  const args = projectFixture(row, proposition, viewer, context);
  if (!args || !row.required_slots.every(slot => typeof args[slot] === 'string' && args[slot].trim())) return null;
  const rendered = row.template.replace(tokenSyntax, (_, slot, offset, template) => {
    const preceding = template.slice(0, offset).trimEnd();
    const argument = args[slot];
    return !preceding || /[.!?]$/u.test(preceding) ? argument[0].toUpperCase() + argument.slice(1) : argument;
  });
  return safeProse(rendered) ? rendered : null;
}

// Offline rehearsal only. No approval is inferred and no runtime bank is emitted.
export function prepareBible51Preview(bytes) {
  const report = inspectBible51Exchange(bytes);
  const eligible = new Set(report.rows.filter(row => row.status === 'eligible-for-editorial-review').map(row => row.id));
  const rows = report.errors.length ? [] : JSON.parse(bytes).candidates.filter(row => eligible.has(row.candidate_id));
  // A duplicated ID is ambiguous even if its first occurrence qualified.
  const counts = new Map();
  for (const row of rows) counts.set(row.candidate_id, (counts.get(row.candidate_id) ?? 0) + 1);
  return (proposition, viewer, voice, { context, recent = [] } = {}) => {
    const ranked = rows.filter(row => row.voice === voice && counts.get(row.candidate_id) === 1)
      .map(row => ({ row, text: renderProjected(row, proposition, viewer, context) })).filter(option => option.text);
    const words = text => text.toLocaleLowerCase('en').match(/[\p{L}\p{N}’']+/gu)?.join(' ');
    const recentText = new Set(recent.slice(-8).map(words));
    const usage = new Map();
    for (const text of recent.map(words)) usage.set(text, (usage.get(text) ?? 0) + 1);
    const seed = JSON.stringify([report.hash, proposition?.basis, context?.root, context?.moves?.map(move => move.lan), voice, viewer]);
    const sorted = ranked.map(({ row, text }) => ({ id: row.candidate_id, text, claims: row.claims,
      score: Number(recentText.has(words(text))), usage: usage.get(words(text)) ?? 0, rank: hash(seed + row.candidate_id) }));
    sorted.sort((a, b) => a.score - b.score || a.usage - b.usage || a.rank - b.rank || a.id.localeCompare(b.id));
    const choice = sorted[0];
    return choice ? { id: choice.id, text: choice.text, claims: choice.claims, fingerprint: report.hash } : null;
  };
}

export function renderBible51Fixture(row, proposition, viewer, context) {
  if (!row) return null;
  const envelope = JSON.stringify({ contract: capabilities.contract, source_commit: capabilities.source_commit, candidates: [row] });
  return prepareBible51Preview(envelope)(proposition, viewer, row.voice, { context })?.text ?? null;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const file = process.argv[2];
  if (!file) throw new Error('Usage: node scripts/bible51-candidate.mjs <exchange.json>');
  if (statSync(file).size > 8 * 1024 * 1024) throw new RangeError('Editorial exchange exceeds 8 MiB');
  const report = inspectBible51Exchange(readFileSync(file));
  console.log(JSON.stringify(report, null, 2));
  if (report.errors.length || report.rows.some(row => row.status === 'rejected')) process.exitCode = 1;
}

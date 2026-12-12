import { readFileSync, writeFileSync } from 'node:fs';
import { isRedundantTemplate } from '../pavilion/coach-wording.js';

const dir = new URL('../coach-dialogue/', import.meta.url);
const concepts = JSON.parse(readFileSync(new URL('v5-concepts.json', dir)));
const voices = ['enthusiastic', 'analytical', 'uninterested', 'uninterested-but-interested'];
const fields = {
  move: 'Legal SAN of the initiating move or the active move under review.',
  openingName: 'Verified opening label at the active ply, from the versioned dataset and active branch history.',
  eco: 'ECO from the matching source row, omitted for a family-only match.',
  attacker: 'Piece type and square from a selected motif. It is an observed board relationship.',
  targets: 'Named pieces or squares from the same motif and step, in natural list form.',
  reply: 'SAN of one legal reply in the demonstrated branch.',
  payoff: 'A bounded consequence supported by the status, with scope restricted to the illustrated line if conditional.',
  tacticalDetail: 'Deduplicated position-specific explanation using the primary evidence and documented continuation.',
  best: 'Legal SAN of a distinct engine-supported alternative from the same root.',
  grade: 'Final displayed classification. Alone, it supports a reaction but no causal claim.',
  observation: 'Human-readable position feature verified from the actual board, with no inference of outcome.',
  turningMove: 'Move number and SAN of a qualifying narrative event.',
  beneficiary: 'White or Black as supported by the episode or narrative evidence.',
  relationship: 'One of advantage, equaliser, reversal or documented chronological connection.',
  result: 'Recorded or board-verified result. Evaluation cannot overwrite it.',
  finish: 'Verified terminal rule or documented PGN termination, supplied only when consistent.',
};
const common = {
  evidence: ['move'], required: ['move'], optional: ['attacker', 'targets', 'reply', 'payoff', 'beneficiary'],
  claims: ['Name the supported move or board relationship', 'Explain the payoff within the verified scope'],
  prohibited: ['Predict an unavoidable outcome from a single variation', 'Assign player intent'],
  fallback: 'Use the closest supported explanation or a brief natural reaction.',
  phases: ['Opening', 'Middlegame', 'Endgame'],
  lifecycle: ['available', 'created', 'executed', 'missed', 'allowed', 'prevented'],
};
const families = {
  tactical: { slots: ['primary', 'secondary', 'continuation', 'consequence'], coverage: 3 },
  mate: { slots: ['primary', 'consequence', 'closing'], coverage: 2 },
  promotion: { slots: ['primary', 'consequence'], coverage: 2 },
  defence: { slots: ['primary', 'continuation', 'consequence'], coverage: 2 },
  position: { slots: ['primary', 'secondary'], evidence: ['observation'], required: ['observation'], coverage: 3 },
  endgame: { slots: ['primary', 'consequence'], evidence: ['observation'], required: ['observation'], coverage: 2 },
  lifecycle: { slots: ['continuation', 'consequence'], coverage: 2 },
  grade: { slots: ['reaction'], evidence: ['grade'], required: [], coverage: 4,
    claims: ['React to the final grade', 'Use supplied evidence for an actual reason'] },
  opening: { slots: ['opening'], evidence: ['openingName'], required: ['openingName'], optional: ['eco', 'observation'],
    claims: ['Name the verified opening or reached variation'],
    prohibited: ['Invent a plan, historical detail or trap from an opening name', 'Claim that a named move earned the Book grade'],
    fallback: 'Leave the opening unannounced until a new identity is verified and no critical event takes precedence.',
    phases: ['Opening', 'Middlegame'], lifecycle: [], coverage: 2 },
  narrative: { slots: ['character', 'turning-point', 'transition', 'closing'],
    evidence: ['relationship'], required: [], optional: ['turningMove', 'beneficiary', 'result', 'finish', 'openingName'],
    claims: ['Describe supported events chronologically', 'Keep the recorded result distinct from final evaluation'],
    prohibited: ['Infer timeout, agreement or resignation from the result alone', 'Use a hypothetical variation as recorded play'], coverage: 3 },
  delivery: { slots: ['primary', 'reaction', 'comparison', 'closing'], coverage: 3 },
};
const fixtures = {
  'tactical.temporary-sacrifice': ['tests/fixtures/intelligence/nd3.pgn#22', 'Kd1 declines Bxd3 and earns no recovery claim.'],
  'tactical.discovered-attack': ['tests/fixtures/intelligence/nd3.pgn#22', 'Do not describe Bxg1 as forced.'],
  'tactical.fork': ['tests/fixtures/analysis-benchmark.pgn#26', 'A geometric fork with a defensive reply is conditional.'],
  'mate.checkmate': ['tests/fixtures/analysis-cases/fools-mate.pgn', 'Qh4# is not a back-rank checkmate.'],
  'mate.fools-mate': ['tests/fixtures/analysis-cases/fools-mate.pgn', 'A superficially similar mating position reached late is no Fool’s mate.'],
  'opening.identified': ['1. c4 e6 2. Nc3 Nf6 3. d4 d5', 'An unmatched FEN import alone supplies no opening.'],
  'opening.variation': ['1. d4 d5 2. c4 e6 3. Nc3 Nf6', 'Rewind before 3…Nf6 to remove the deeper variation.'],
  'lifecycle.missed': ['tests/fixtures/analysis-cases/missed-short-mate.pgn', 'An equivalently strong move does not miss an opportunity.'],
  'narrative.termination-contradiction': ['[Result "1-0"] 1. f3 e5 2. g4 Qh4# 1-0', 'Do not infer resignation or change the recorded result.'],
  'delivery.first-move-purpose': ['1. Nf3', 'Exclude “Nf3 moves the knight from g1 to f3”.'],
};
const overrides = {
  'tactical.temporary-sacrifice': { evidence: ['move', 'reply', 'payoff'], required: ['move', 'reply', 'payoff'], confidence: ['conditional', 'verified'] },
  'tactical.fork': { evidence: ['move', 'attacker', 'targets'], required: ['attacker', 'targets'], confidence: ['geometric', 'conditional', 'forced'] },
  'tactical.discovered-attack': { evidence: ['move', 'attacker', 'targets'], required: ['attacker', 'targets'] },
  'mate.checkmate': { confidence: ['verified'] },
  'mate.engine-mate': { confidence: ['engine-supported', 'conditional'], prohibited: ['Describe a searched mate as a played checkmate'] },
  'opening.identified': { confidence: ['verified'] },
  'opening.variation': { confidence: ['verified'] },
  'delivery.tactical-connection': { evidence: ['tacticalDetail'], required: ['tacticalDetail'] },
  'delivery.quiet-evidence': { evidence: [], required: [], prohibited: ['Invent a purpose', 'Repeat the SAN as a literal move description'] },
  'delivery.alternative-line': { evidence: ['best'], required: ['best'], confidence: ['engine-supported', 'conditional'] },
};
const scenarios = Object.entries(concepts).flatMap(([family, levels]) =>
  Object.entries(levels).flatMap(([status, labels]) => labels.split(', ').map(concept => {
    const id = family + '.' + concept;
    const { evidence, required, optional, slots, confidence, claims, prohibited, fallback, phases, lifecycle, coverage } = {
      ...common, confidence: ['legal', 'geometric', 'conditional', 'engine-supported', 'verified'],
      ...families[family], ...overrides[id],
    };
    return {
      id, name: concept.replaceAll('-', ' ').replace(/^./, letter => letter.toUpperCase()), family, concept, subtype: concept,
      status, evidence, required, optional: optional.filter(key => !required.includes(key)), confidence,
      classifications: family === 'grade' ? [concept] : [], phases, lifecycle,
      claims, prohibited, slots, priority: family === 'grade' || family === 'delivery' ? 'fallback' : family === 'opening' ? 'quiet' : 'evidence',
      personas: voices, minimumPerVoice: status === 'unsupported' || status === 'partial' ? 0 : coverage,
      repetition: family === 'opening' ? 'Once per newly reached identity.' : 'Avoid immediately reusing a claim, surface form or phrasing family.',
      fallback, positive: fixtures[id]?.[0] ?? null, negative: fixtures[id]?.[1] ?? null,
      authoring: status === 'unsupported' ? 'blocked' : status === 'partial' ? 'requires-detector-contract' :
        fixtures[id] ? 'fixture-backed' : 'requires-fixture-before-activation',
    };
  })));
const output = JSON.stringify({ version: '5-draft', voices, fields, scenarios }, null, 2) + '\n';
const path = new URL('v5-scenario-manifest.json', dir);
if (process.argv.includes('--write')) writeFileSync(path, output);
else if (readFileSync(path, 'utf8') !== output) throw new Error('V5 manifest is stale. Run npm run coach:v5:manifest.');
if (new Set(scenarios.map(scenario => scenario.id)).size !== scenarios.length ||
    scenarios.some(scenario => [...scenario.evidence, ...scenario.required, ...scenario.optional].some(field => !(field in fields)))) {
  throw new Error('V5 manifest contains duplicate IDs or unknown fields');
}

const futureBank = process.argv[2];
if (futureBank && !futureBank.startsWith('--')) {
  const bank = JSON.parse(readFileSync(futureBank, 'utf8'));
  if (bank.version !== '5' || !Array.isArray(bank.variants)) throw new Error('Expected a v5 dialogue bank');
  const seen = new Set();
  const shapes = new Set();
  for (const variant of bank.variants) {
    const { scenario: id, voice, template, slot, approved, id: variantId } = variant;
    const scenario = scenarios.find(item => item.id === id);
    if (!scenario || !voices.includes(voice) || !scenario.slots.includes(slot) || typeof approved !== 'boolean' ||
      typeof template !== 'string' || !template.trim() || !variantId || seen.has(variantId)) throw new Error('Invalid v5 variant: ' + variantId);
    seen.add(variantId);
    const tokens = new Set([...template.matchAll(/\{(\w+)\}/g)].map(([, token]) => token));
    const keys = new Set([...scenario.required, ...scenario.optional]);
    if ([...tokens].some(key => !keys.has(key)) || scenario.required.some(key => !tokens.has(key)) ||
        /[{}]/.test(template.replace(/\{\w+\}/g, '')) || isRedundantTemplate(template, { id })) {
      throw new Error('Invalid placeholders or redundant template: ' + variantId);
    }
    if (approved && ['blocked', 'requires-detector-contract'].includes(scenario.authoring)) throw new Error('Unsupported approved variant: ' + variantId);
    const shape = [id, voice, slot, template.toLowerCase().replace(/[^\p{L}\p{N}{}]+/gu, ' ').trim()].join('/');
    if (shapes.has(shape)) throw new Error('Duplicate v5 variant: ' + variantId);
    shapes.add(shape);
  }
  console.log(seen.size + ' v5 variants validated. Runtime activation requires explicit proof routing.');
}
console.log(scenarios.length + ' v5 scenario contracts');

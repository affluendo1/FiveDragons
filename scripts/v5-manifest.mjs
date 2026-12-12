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
  originalMove: 'Recorded SAN. Present only for the identical rooted replay, original slot and engine settings.',
  variantMove: 'User-entered SAN in the temporary branch. This move was not played in the recorded game.',
  relation: 'At the same exact depth with unbounded scores: stronger, weaker, near-equivalent, replayed or unresolved.',
  branchOrigin: 'Retry, continuation, or engine demonstration as recorded by the variation controller.',
  tacticStatus: 'Scope of the selected tactical assertion: geometric, legal, conditional, engine-supported, bounded, verified or unresolved. Verified means only the recorded event or legal terminal result described.',
  defender: 'Named piece and square that had the particular legal or geometric defensive duty. Omit the field when that duty has not been connected to the tactical result.',
  mechanism: 'Stable internal name of the selected tactical relationship. Prefer tacticalDetail for player-facing wording.',
  payoffMove: 'Legal SAN of the consequence in the same proven or illustrated route. Qualify conditional continuations.',
  payoffSquare: 'Square of the consequence in that same route, if applicable.',
  priorMove: 'Numbered SAN of an earlier recorded event, or SAN of a preceding move in the same experimental branch.',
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
  variation: { slots: ['primary', 'comparison', 'reaction', 'continuation'], coverage: 3,
    evidence: ['move', 'branchOrigin'], required: [], optional: ['move', 'branchOrigin', 'grade', 'best', 'reply', 'tacticalDetail'],
    claims: ['Describe the explored position or continuation', 'Use a comparison only where the engine proof is compatible'],
    prohibited: ['Credit the original player for a move in an experiment', 'Infer a forced reply from the engine demonstration', 'Compare different roots or incompatible evaluations'],
    fallback: 'Use the supported branch-specific evidence, or describe the uncertainty without inventing a verdict.',
    lifecycle: ['available', 'created', 'missed', 'allowed', 'prevented'] },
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
  'mate.ladder-mate': ['tests/intelligence-phase2.test.js#ladder-mate', 'A pair of rooks is insufficient unless the partner controls the inward escape line.'],
  'mate.arabian-mate': ['tests/intelligence-phase2.test.js#arabian-mate', 'Without the knight guarding both squares this is not an Arabian mate.'],
  'mate.anastasia-mate': ['tests/intelligence-phase2.test.js#anastasia-mate', 'One diagonal escape or a missing inward blocker removes the label.'],
  'mate.epaulette-mate': ['tests/intelligence-phase2.test.js#epaulette-mate', 'The flanks have to be blocked by the king’s own pieces.'],
  'mate.dovetail-mate': ['tests/intelligence-phase2.test.js#dovetail-mate', 'The checking queen must be protected and both reverse exits blocked.'],
  'mate.boden-mate': ['tests/intelligence-phase2.test.js#boden-mate', 'The supporting bishop must cover an otherwise available escape.'],
  'mate.scholar-mate': ['tests/intelligence-phase2.test.js#opening-specific', 'Do not infer an opening mate from the same FEN with no prior history.'],
  'mate.legal-mate': ['tests/intelligence-phase2.test.js#opening-specific', 'The queen offer must be captured and the bishop and knights must form the demonstrated mate.'],
  'mate.opera-mate': ['tests/fixtures/analysis-cases/opera.pgn', 'A rook delivering mate without this queen offer and bishop support is not this finish.'],
  'tactical.overloading': ['tests/intelligence-phase2.test.js#overload', 'The first recapture alone does not prove a second duty was exploited.'],
  'tactical.interference': ['tests/intelligence-phase2.test.js#interference', 'A move beside the line does not block it.'],
  'tactical.cross-pin': ['tests/intelligence-phase2.test.js#cross-pins', 'One ray does not prove a cross-pin.'],
  'position.outpost': ['tests/intelligence-phase2.test.js#protected', 'An adjacent attacking pawn can drive the knight away.'],
  'defence.blockade-passer': ['tests/intelligence-phase2.test.js#protected', 'An unoccupied advance square is not a blockade.'],
  'variation.stronger': ['tests/review-variation.test.js#interactive-comparisons', 'A different depth or rooted position bars the comparison.'],
  'variation.near-equivalent': ['tests/review-variation.test.js#interactive-comparisons', 'A shallow or unmatched score cannot prove equivalence.'],
  'variation.retry-original': ['scripts/review-library-interface.py', 'Retry restores the parent position, while ordinary play starts from the visible board.'],
  'variation.return-original': ['tests/review-variation.test.js#out-of-order', 'A search completing after Resume must not replace the original coach card.'],
  'delivery.first-move-purpose': ['1. Nf3', 'Exclude “Nf3 moves the knight from g1 to f3”.'],
};
const phase3Fixtures = JSON.parse(readFileSync(new URL('../tests/fixtures/intelligence/phase3-development.json', import.meta.url)));
const phase3Tests = 'tests/intelligence-phase3.test.js';
for (const [id, fen, positive, negative] of phase3Fixtures.mate) {
  fixtures['mate.' + id] = [fen + ' | ' + positive, fen + ' | ' + negative + ' does not complete this mating cage.'];
}
Object.assign(fixtures, {
  'tactical.break-pin': [phase3Tests + '#pin-break', 'Moving the king while a second absolute pin remains cannot lift the pin.'],
  'tactical.interposition': [phase3Tests + '#interposition', 'A noninterposing move cannot legally answer the check.'],
  'tactical.decoy': [phase3Tests + '#decoy', 'Truncating before the payoff establishes no defender manipulation.'],
  'tactical.desperado': [phase3Tests + '#a desperado captures', 'A capture by a piece that is not under attack is insufficient.'],
  'lifecycle.continued': ['tests/fixtures/intelligence/nd3.pgn#24', 'Kd1 instead of Bxd3 breaks the route even when Black still plays Bxg1.'],
  'lifecycle.refuted': [phase3Tests + '#a fork refuted', 'An equivalent move or a reply score attached to another root cannot refute the tactic.'],
  'endgame.distant-opposition': [phase3Tests + '#phase-three positional', 'A pawn obstructing the line or the wrong king spacing fails the geometry.'],
  'endgame.wrong-bishop-rook-pawn': [phase3Tests + '#phase-three positional', 'A bishop sharing the promotion-square colour fails the pattern.'],
  'narrative.tactical-episode': ['tests/fixtures/intelligence/nd3.pgn#24', 'The hypothetical g1 recovery does not count as recorded play if the knight offer was declined.'],
  'variation.find-preferred': [phase3Tests + '#variation comparison', 'Do not rank a candidate from constrained or shallower searches as strongest found.'],
  'variation.repeat-original-error': [phase3Tests + '#variation comparison', 'Replaying a good move does not repeat an error.'],
  'variation.improve-on-blunder': [phase3Tests + '#variation comparison', 'An improvement measured at an incompatible depth cannot support this comparison.'],
});
const linkedFields = ['tacticalDetail', 'tacticStatus', 'mechanism', 'reply', 'payoffMove', 'payoffSquare'];
const phase3Runtime = {
  ...Object.fromEntries(phase3Fixtures.mate.map(([id]) => ['mate.' + id,
    ['tactics-card', 'tactics-demonstration', 'review-coach', 'experimental-coach']])),
  'tactical.break-pin': ['tactics-card', 'review-coach', 'experimental-coach'],
  'tactical.interposition': ['tactics-card', 'review-coach', 'experimental-coach'],
  'tactical.decoy': ['tactics-card', 'tactics-demonstration', 'review-coach', 'experimental-coach'],
  'tactical.desperado': ['tactics-card', 'review-evidence'],
  'lifecycle.continued': ['review-coach', 'experimental-coach', 'review-narrative'],
  'lifecycle.refuted': ['review-coach', 'experimental-coach', 'review-narrative'],
  'endgame.distant-opposition': ['analyse-position-plans'],
  'endgame.wrong-bishop-rook-pawn': ['analyse-position-plans'],
  'narrative.tactical-episode': ['review-narrative'],
  'variation.find-preferred': ['experimental-coach'],
  'variation.repeat-original-error': ['experimental-coach'],
  'variation.improve-on-blunder': ['experimental-coach'],
  'delivery.tactical-connection': ['review-coach', 'experimental-coach', 'best-preview'],
};
const overrides = {
  'tactical.temporary-sacrifice': { evidence: ['move', 'reply', 'payoff'], required: ['move', 'reply', 'payoff'], confidence: ['conditional', 'verified'] },
  'tactical.fork': { evidence: ['move', 'attacker', 'targets'], required: ['attacker', 'targets'], confidence: ['geometric', 'conditional', 'forced'] },
  'tactical.discovered-attack': { evidence: ['move', 'attacker', 'targets'], required: ['attacker', 'targets'] },
  'mate.checkmate': { confidence: ['verified'] },
  'mate.engine-mate': { confidence: ['engine-supported', 'conditional'], prohibited: ['Describe a searched mate as a played checkmate'] },
  'opening.identified': { confidence: ['verified'] },
  'opening.variation': { confidence: ['verified'] },
  'delivery.tactical-connection': { evidence: ['tacticalDetail'], required: ['tacticalDetail'],
    optional: ['attacker', 'targets', 'payoff', 'beneficiary', ...linkedFields.filter(field => field !== 'tacticalDetail'), 'priorMove'] },
  'tactical.break-pin': { confidence: ['legal'], optional: ['attacker', 'targets', 'reply', 'payoff', 'beneficiary', ...linkedFields] },
  'tactical.interposition': { confidence: ['legal'], optional: ['attacker', 'targets', 'reply', 'payoff', 'beneficiary', ...linkedFields] },
  'tactical.decoy': { confidence: ['conditional', 'verified'], optional: ['attacker', 'targets', 'payoff', 'beneficiary', 'defender', ...linkedFields] },
  'tactical.desperado': { confidence: ['conditional'], optional: ['attacker', 'targets', 'payoff', 'beneficiary', 'defender', ...linkedFields] },
  'lifecycle.continued': { confidence: ['verified'], lifecycle: [...common.lifecycle, 'continued'],
    optional: ['attacker', 'targets', 'payoff', 'beneficiary', ...linkedFields, 'priorMove'] },
  'lifecycle.refuted': { confidence: ['conditional'], lifecycle: [...common.lifecycle, 'refuted'],
    optional: ['attacker', 'targets', 'payoff', 'beneficiary', 'defender', ...linkedFields] },
  'endgame.distant-opposition': { confidence: ['geometric'] },
  'endgame.wrong-bishop-rook-pawn': { confidence: ['geometric'] },
  'narrative.tactical-episode': { confidence: ['verified'], optional: ['turningMove', 'beneficiary', 'result', 'finish', 'openingName', 'payoffMove', 'payoffSquare'] },
  'variation.find-preferred': { confidence: ['engine-supported'], optional: ['move', 'branchOrigin', 'grade', 'best', 'reply', 'tacticalDetail', 'originalMove', 'variantMove'] },
  'variation.repeat-original-error': { confidence: ['engine-supported'], optional: ['move', 'branchOrigin', 'grade', 'best', 'reply', 'tacticalDetail', 'originalMove', 'variantMove'] },
  'variation.improve-on-blunder': { confidence: ['engine-supported'], optional: ['move', 'branchOrigin', 'grade', 'best', 'reply', 'tacticalDetail', 'originalMove', 'variantMove'] },
  'delivery.quiet-evidence': { evidence: [], required: [], prohibited: ['Invent a purpose', 'Repeat the SAN as a literal move description'] },
  'variation.enter': { evidence: ['branchOrigin'], optional: ['branchOrigin'], confidence: ['legal'] },
  'variation.retry-original': { evidence: ['branchOrigin'], optional: ['branchOrigin'], confidence: ['legal'] },
  'variation.return-original': { evidence: ['branchOrigin'], optional: ['branchOrigin'], confidence: ['legal'] },
  'variation.insufficient-evidence': { evidence: ['move'], required: ['move'], confidence: ['unresolved'] },
  'variation.stronger': { evidence: ['originalMove', 'variantMove', 'relation'], required: ['originalMove'],
    optional: ['variantMove'], confidence: ['engine-supported'], slots: ['comparison'] },
  'variation.near-equivalent': { evidence: ['originalMove', 'variantMove', 'relation'], required: ['originalMove'],
    optional: ['variantMove'], confidence: ['engine-supported'], slots: ['comparison'] },
  'tactical.overloading': { evidence: ['move', 'reply', 'payoff', 'targets'], required: ['reply','payoff'],
    confidence: ['conditional'] },
  'tactical.interference': { evidence: ['move', 'targets', 'payoff'], required: ['move','targets'],
    confidence: ['conditional'] },
  'tactical.cross-pin': { evidence: ['move', 'attacker', 'targets'], required: ['attacker','targets'],
    confidence: ['geometric'] },
  'delivery.alternative-line': { evidence: ['best'], required: ['best'], confidence: ['engine-supported', 'conditional'] },
};
for (const [id] of phase3Fixtures.mate) overrides['mate.' + id] = {
  confidence: ['verified'],
  prohibited: ['Assign the pattern from piece presence alone', 'Describe an engine continuation as the recorded game finish'],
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
      runtime: phase3Runtime[id] ?? (family === 'variation' && status === 'shared' ? ['interactive-review'] :
        family === 'mate' && status === 'shared' ? ['tactics', 'review'] :
        family === 'tactical' && status === 'shared' ? ['tactics', 'review-evidence'] : []),
      verification: family === 'variation' && ['stronger', 'near-equivalent', 'find-preferred', 'repeat-original-error', 'improve-on-blunder'].includes(concept)
        ? 'Identical rooted history and engine settings. Both exact, non-provisional centipawn scores at the same depth, at least 13.'
        : family === 'mate' && confidence.includes('verified') ? 'Confirm checkmate and its defining geometry or recorded move sequence.'
          : 'Use only the evidence and scoped confidence declared for this scenario.',
      status, evidence, required, optional: [...new Set(optional.filter(key => !required.includes(key)))], confidence,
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
  const { compileBank } = await import('./coach-compiler.mjs');
  const result = compileBank(bank);
  if (result.invalid) throw new Error('Invalid bank. Run coach:v5:stage for individual rejection reasons.');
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

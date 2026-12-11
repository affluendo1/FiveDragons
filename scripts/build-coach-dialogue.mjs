import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../coach-dialogue/', import.meta.url);
const source = readFileSync(new URL('dialogue-library-v4.2.json', root));
const bible = readFileSync(new URL('dialogue-bible-v4.2.md', root), 'utf8');
const audit = readFileSync(new URL('approved-variants.txt', root), 'utf8');
const sourceProof = /^# Source SHA-256 (\w+)$/m.exec(audit)?.[1];
if (createHash('sha256').update(source).digest('hex') !== sourceProof) {
  throw new Error('Audit the dialogue variants before building a changed source.');
}
const { version, counts, fields, scenarios, personalities, defaultPersonality, dialoguePolicy, gameSummaries, summaryFeatureDefinitions } = JSON.parse(source);
const markdownPools = [...bible.matchAll(/^### `([^`]+)`/gm)].map(([, id]) => id);
const markdownVariants = new Set([...bible.matchAll(/^- `([\w.-]+\.(?:[eau]|ubi)\.\d+)`/gm)].map(([, id]) => id));
const byId = new Map(scenarios.map(scenario => [scenario.id, scenario]));
if (byId.size !== counts.pools || new Set(markdownPools.filter(id => byId.has(id))).size !== byId.size ||
    Object.keys(fields).length !== counts.fields) throw new Error('Dialogue source counts or scenario IDs disagree.');
const allIds = new Set();
const totals = Object.fromEntries(personalities.map(voice => [voice, 0]));
for (const { id, variants } of scenarios) {
  const requiredVoices = id === 'ubi-missed-gift-after-blunder' ? ['uninterested-but-interested']
    : variants.some(variant => variant.id.includes('.42.')) ? [] : ['enthusiastic', 'analytical', 'uninterested'];
  for (const voice of requiredVoices) {
    if (!variants.some(variant => variant.personality === voice)) throw new Error('Missing ' + voice + ' in ' + id);
  }
  for (const variant of variants) {
    const tokens = [...new Set([...variant.text.matchAll(/\{(\w+)\}/g)].map(([, token]) => token))].sort();
    if (allIds.has(variant.id) || !markdownVariants.has(variant.id) || !variant.id.startsWith(id + '.') ||
        !personalities.includes(variant.personality) ||
        (variant.humour && variant.personality === 'analytical') ||
        !['shared', 'your', 'opponent'].includes(variant.perspective) ||
        tokens.some(token => !(token in fields)) ||
        tokens.join() !== [...variant.requiredFields].sort().join()) throw new Error('Invalid dialogue variant ' + variant.id);
    allIds.add(variant.id);
    totals[variant.personality]++;
  }
}
if (allIds.size !== counts.variants || allIds.size !== markdownVariants.size ||
    personalities.some(voice => totals[voice] !== counts.perPersonality[voice])) throw new Error('Dialogue variant counts disagree.');

const supportedGuards = new Map([
  ['Reaction budget applies; critical positions with available causal evidence must use that evidence.', 'reaction'],
  ['Use only if scenario verified; bare acknowledgement is a deliberate occasional reaction, not a substitute for an available critical mechanism.', 'reaction'],
  ['Routine acceptable move or harmless neutral board fact; no severe error, missed major chance, mate concession or decisive loss. Do not use if joke would imply a false purpose.', 'quiet'],
  ['Grade must be Book, Best, Excellent, Good or a neutral unrated board observation without a salient adverse event.', 'quiet'],
  ['Routine recapture; no significant material loss or tactical surprise.', 'quiet'],
  ['For a comparison, best must be a distinct legal alternative, with the claimed relationship independently established.', 'comparison'],
  ['Requires verified opening purpose.', 'opening'],
  ['Fallback only after no eligible mechanism-specific template; do not displace an available verified explanation.', 'fallback'],
  ['If referring to the actual finishing route, {reply} must equal actual next recorded move; otherwise select another line.', 'actualReply'],
  ['Distance is positive and expressed in attacker turns from the resulting board.', 'afterMate'],
  ['ubiDrawClaimAvailableNotEnded', 'ubiDrawClaimAvailableNotEnded'],
  ['ubiPreviousBlunderOpportunityMissed', 'ubiPreviousBlunderOpportunityMissed'],
]);
const evidenceGuards = new Set([
  'recordedDrawOffer', 'recordedDrawDecline', 'recordedDrawAcceptance', 'recordedResignation', 'recordedAbandonment', 'recordedTimeForfeit', 'recordedTimeDraw',
  'recordedValidDrawClaim', 'unknownDrawTermination', 'recordedAdjudication', 'lastQueensDeadPosition', 'winningMoveEndsDraw',
  'winningSideStalemates', 'threefoldClaimAvailable', 'fiftyMoveClaimAvailable', 'cleanMateConversion', 'mateConversionWithDetour',
  'underpromotionActualMate', 'epDiscoveredAttack', 'epActualMate', 'castleActualMate', 'promotionActualStalemate',
  'absolutePinCreated', 'discoveredAttackCreated', 'forkCreated', 'knightPromotionFork', 'underpromotionAvoidsStalemate',
  'scheduledCoachAbsenceEvent', 'actualUnderpromotion',
]);
for (const guard of evidenceGuards) supportedGuards.set(guard, 'proof:' + guard);

if (gameSummaries.length !== counts.summaryPresets || new Set(gameSummaries.map(preset => preset.id)).size !== gameSummaries.length ||
    gameSummaries.some(preset => [...preset.allOf, ...preset.noneOf ?? []].some(flag => !(flag in summaryFeatureDefinitions)) ||
      personalities.some(voice => !preset.variants[voice]?.trim() ||
        [...preset.variants[voice].matchAll(/\{(\w+)\}/g)].some(([, token]) => !(token in fields) || /(?:eval|score)/i.test(token))))) {
  throw new Error('Invalid game summary catalogue.');
}
const pools = {};
for (const rule of audit.split(/\r?\n/)) {
  if (!rule.trim() || rule.startsWith('#')) continue;
  const [id, ...ids] = rule.trim().split(/\s+/);
  const candidates = byId.get(id)?.variants;
  if (!candidates || pools[id] || ids.some(key => key !== '*' && !candidates.some(variant => variant.id === id + '.' + key))) {
    throw new Error('Invalid variant approval: ' + rule);
  }
  pools[id] = candidates.filter(variant => variant.text.trim() && (ids.includes('*') || ids.includes(variant.id.slice(id.length + 1))) &&
    variant.extraGuards.every(guard => supportedGuards.has(guard)) &&
    !variant.requiredFields.some(token => /(?:eval|score)/i.test(token)))
    .map(({ id, personality, perspective, humour, text, requiredFields, delivery, phraseFamilies, quietDeadpan, extraGuards }) =>
      [id, personality, perspective, humour, text, requiredFields, delivery, phraseFamilies, quietDeadpan,
        [...new Set(extraGuards.map(guard => supportedGuards.get(guard)))]]);
}

const data = { version, counts, defaultPersonality, personalities, pools, gameSummaries,
  quietOverlays: dialoguePolicy.enthusiastic.quietOverlayScenarioIds,
  metaPatterns: dialoguePolicy.enthusiastic.noMetaLanguagePatterns,
};
const json = JSON.stringify(data) + '\n';
const output = new URL('../pavilion/coach-lines.json', import.meta.url);
if (process.argv.includes('--check')) {
  if (readFileSync(output, 'utf8') !== json) throw new Error('Rebuild the coach catalogue with npm run coach:build.');
} else writeFileSync(output, json);
console.log(Object.keys(pools).length + ' audited pools, ' + Object.values(pools).flat().length + ' variants of ' + counts.variants);

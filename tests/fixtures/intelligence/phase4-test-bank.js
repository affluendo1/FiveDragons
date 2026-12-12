// TEST ONLY. Generated examples and proof metadata never enter the site bundle.
import { compileBank, fingerprint, manifestHash, manifest } from '../../../scripts/coach-compiler.mjs';
import { createResolver } from '../../../pavilion/coach-compose.js';

export function samples() {
  const bank = { version: '5', variants: [] };
  const sidecar = { version: 1, manifestHash, variants: {} };
  function add(voice, scenario, slot, template, scope, claims, extra = {}) {
    const id = 'test.' + scenario + '.' + voice + '.' + bank.variants.length;
    const v = { id, scenario, voice, slot, template, approved: true, claimIds: claims };
    bank.variants.push(v);
    sidecar.variants[id] = { decision: 'test-only', fingerprint: fingerprint(v), scope, claims,
      consumer: 'review', tense: 'actual', fixtures: ['tests/intelligence-phase4.test.js#positive', 'tests/intelligence-phase4.test.js#negative'], ...extra };
    return v;
  }
  for (const voice of manifest.voices) {
    const dry = voice === 'uninterested', speaker = voice === 'uninterested-but-interested';
    const ray = dry ? '{attacker} now attacks {targets}.' : speaker ?
      'I nearly missed {attacker} pointing straight at {targets}.' : 'Look behind the move. {attacker} now attacks {targets}.';
    add(voice, 'tactical.discovered-attack', voice === 'analytical' ? 'secondary' : 'primary', ray, 'geometric', ['ray']);
    if (voice === 'analytical') add(voice, 'tactical.material-offer', 'primary', '{move} offers material.', 'verified', ['offer']);
    add(voice, 'tactical.temporary-sacrifice', 'continuation',
      dry ? 'After {move} and {reply}, {payoff}.' :
        voice === 'analytical' ? 'The reply to {move} was {reply}, and {payoff}.' :
        'After {move} and the reply {reply}, {payoff}.',
      'verified', ['acceptance','recovery'], { requires: ['ray'] });
    add(voice, 'opening.identified', 'opening', 'The position has reached the {openingName}.', 'verified', ['name']);
    add(voice, 'lifecycle.continued', 'consequence', '{move} follows through on the offer at {priorMove}.', 'verified', ['discovered-recovery']);
    add(voice, 'tactical.discovered-attack', 'primary', dry ? '{attacker} attacks {targets}.' : 'Here {attacker} lines up with {targets}.',
      'geometric', ['ray'], { consumer: 'experiment', tense: 'conditional' });
    add(voice, 'tactical.temporary-sacrifice', 'continuation', 'If {reply} accepts after {move}, {payoff}.',
      'conditional', ['acceptance','recovery'], { consumer: 'experiment', tense: 'conditional', requires: ['ray'] });
    add(voice, 'variation.stronger', 'comparison', 'At this depth {variantMove} improves on {originalMove}.',
      'engine-supported', ['comparison'], { consumer: 'experiment', tense: 'conditional' });
  }
  const a = 'analytical';
  add(a, 'grade.good','reaction','A useful idea to remember.', 'verified',['reaction']);
  add(a, 'tactical.discovered-attack','secondary','The attack comes from {attacker} against {targets}.','geometric',['ray']);
  add(a, 'delivery.tactical-connection','primary','{tacticalDetail} Earlier came {priorMove}.','verified',['ray','acceptance','recovery']);
  add(a, 'lifecycle.refuted', 'consequence', 'After {move}, {tacticalDetail}', 'conditional', ['capture-attacker'],
    { consumer: 'experiment', tense: 'conditional' });
  add(a, 'mate.hook-mate', 'primary', '{move} is Hook mate. The knight protects the checking rook.', 'verified', ['mate']);
  const summary = { consumer: 'summary', tense: 'summary' };
  add(a, 'narrative.reversals','character','The advantage changed hands twice or more.', 'engine-supported', ['character'], summary);
  add(a, 'narrative.reversal','turning-point','{turningMove} gave {beneficiary} the advantage.', 'engine-supported',['turn'],summary);
  add(a, 'narrative.reversal','transition','That lead did not last.', 'engine-supported',['transition'], { ...summary, requires:['turn'] });
  add(a, 'narrative.short-mate','closing','{beneficiary} finished with {turningMove} for {finish}.', 'verified',['finish'],summary);
  return { bank, sidecar, add };
}

export function fixtureResolver(input = samples(), options = {}) {
  const artifact = compileBank(input.bank, input.sidecar, { testOnly: true });
  return createResolver(artifact, { enabled: artifact.compiled.map(v => v.scenario), mode: 'test-only', ...options });
}

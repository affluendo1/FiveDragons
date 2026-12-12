// All offsets below are zero-based in the SHA-pinned writer file. Never
// interpret ID suffixes as array positions. No approvals are imported.
import {readFileSync} from 'node:fs';
import * as six from './phase6-candidate.mjs';
import {proposal as propose, reviewedArtifact as review} from './phase5-candidate.mjs';
import {compileBank,digest,fingerprint} from './coach-compiler.mjs';
import {createResolver} from '../pavilion/coach-compose.js';
import delta from '../coach-dialogue/v5-phase5-to-phase6-delta.json' with {type:'json'};
export const fileHash=six.fileHash;
const revisions={
  8:'{attacker} forks {targets}. Try {reply} and see what follows. In this line, {payoff}.',
  9:'{attacker} attacks {targets} together! If the reply is {reply}, {payoff}.',
  11:'{attacker} forks {targets}. Can the other side take the attacker?',
  16:'{attacker} forks {targets}, attacking both with one move.',
  17:'{attacker} attacks {targets}. Check the defences before counting any material gain.',
  21:'{attacker} forks {targets}. If the reply is {reply}, {payoff}.',
  37:'{attacker} forks {targets}. If {reply}, {payoff}.',
  41:'{attacker} forks {targets}. An invitation to calculate, not a receipt for free material.',
  48:'{attacker} attacks {targets}. Lovely fork. How long does the attacker last?',
  207:'{attacker} stayed put, but now attacks {targets}.',
  208:'The move clears a path from {attacker} to {targets}.',
  211:'{attacker} can now see {targets} along the line that opened up.',
  212:'The same move frees {attacker} to attack {targets}.',
  393:'After {move}, the reply was {reply}. Then {payoff}.',
  574:'The pieces line up after {move}. Whether the target can be taken depends on the reply.',
  1032:delta.proposals[0].template,
  1132:'In this swallow’s-tail mate, {attacker} gives check with {move}.',
  1148:'{attacker} gives the final check in this hook mate with {move}.',
  1181:'{move} completes a Lolli mate. The check comes from {attacker}.',
  1213:'{move} is two-bishop mate. The check comes from {attacker}.',
  1229:'In this bishop and knight mate, {attacker} delivers the check with {move}.',
  1245:'{move} completes a queen and knight mate. The check comes from {attacker}.',
  1261:'{attacker} gives check with {move}, completing a queen and bishop mate.',
  1278:'{move} completes a pawn mate. The checking piece is {attacker}.',
  1576:'After {move}, neither side has enough material to give mate. The game is drawn.',
  1813:'{observation}. Can the other side challenge that piece?',
  1814:'{observation}. Which piece could use that support?',
  1815:'{observation}. Look for a way to build on that.',
  1816:'{observation}. Which opposing pieces cover the same squares?',
  1817:'{observation}. Check the other side’s reply before moving a piece there.',
  1818:'{observation}. Can the other side challenge that?',
  1819:'{observation}. Which central squares do both sides cover?',
  1820:'{observation}. Check which of those squares the other side also covers.',
  1822:'{observation}. Check the replies.',
  1823:'{observation}. Check the reply.',
  1825:'{observation}. Check who else covers the centre.',
  3543:'Spot the change? {payoff}',
  3554:'{payoff}',
  3574:'{move} changes things here. {payoff}',
  3575:'Look closely at {move}. {payoff}',
  3581:'{move} — {payoff}',
  3584:'{move} in brief. {payoff}',
  3585:'{payoff} That’s {move}.',
  3587:'So what changed with {move}? {payoff}',
  3588:'{move} has my attention. {payoff}',
  1838:'{observation}. Which entry squares can the other side cover?',
  1839:'{observation}. Check where the rook can enter the opposing half.',
  2055:'{observation}. Can either player move a pawn instead of giving way?',
  2056:'{observation}. Check whose turn it is and which pawn moves are available.',
  2059:'{observation}. Who moves next?',
  3972:'Nice find! At this depth, {variantMove} ranks first, ahead of {originalMove}.',
  3975:'Compare {variantMove} with {originalMove}. You’ve found the move the engine prefers here!',
  3979:'At this depth {variantMove} ranks first, ahead of {originalMove}.',
  3986:'{variantMove} over {originalMove}. First choice.',
  3989:'Top pick instead of {originalMove}.',
  3994:'{originalMove} has competition. In fact, {variantMove} tops the list.',
  4027:'Same {originalMove}, same poor assessment. I was hoping for a plot twist.',
  4035:'You’ve improved on {originalMove}! Keep looking, though. The alternative still gets a poor assessment.',
  4057:'Well, {variantMove} improves on {originalMove}. Still some trouble, unfortunately.',
  4008:'Playing {originalMove} again leaves the same problem in the assessment.',
  4037:'{variantMove} improves on {originalMove}, but the new move still gets a poor assessment.',
};
export const bank={...six.bank,variants:six.bank.variants.map((v,i)=>revisions[i]?{...v,template:revisions[i]}:v)};
export const variants=new Map(bank.variants.map(v=>[v.id,v]));
export const proofHash=digest(Buffer.concat([Buffer.from(six.proofHash),...[
  'scripts/phase61-candidate.mjs','pavilion/decision-proof.js','pavilion/ledger-pass.js',
  'pavilion/ledger.js','pavilion/fortune.js','pavilion/four-winds.js','pavilion/coach-decision.js','pavilion/coach-review-facts.js',
  'tests/intelligence-phase62.test.js','tests/fixtures/phase62/stockfish.json','pavilion/coach-diversity.js','tests/intelligence-phase61.test.js',
  'tests/fixtures/phase61/cases.js','coach-dialogue/v5-phase5-to-phase6-delta.json'
].map(p=>readFileSync(new URL('../'+p,import.meta.url)))]));
export const sidecar=structuredClone(six.sidecar),fixtures=structuredClone(six.fixtures);
const guards=sidecar.variants;
function bind(v,key,g) {
  guards[v.id]={...g,decision:'test-only',fingerprint:fingerprint(v),
    fixtures:['positive','negative'].map(s=>'tests/intelligence-phase61.test.js#'+key+'/'+s+'@'+proofHash)};
}
for (const [key,ids] of Object.entries(fixtures))
  for(const id of ids)bind(variants.get(id),key,guards[id]);
const list=spec=>spec.split(/\s+/).filter(Boolean).flatMap(t=>{
  const [a,b=a]=t.split('-').map(Number);
  return Array.from({length:b-a+1},(_,i)=>i+a);
});
function add(spec,fixture,override={}) {
  for (const i of list(spec)) {
    const v=bank.variants[i], key=fixture??v.scenario;
    if(guards[v.id])throw Error('Duplicate '+i);
    const sibling=fixtures[key]?.find(id=>variants.get(id).scenario===v.scenario);
    const g={consumer:'review',tense:'actual',...guards[sibling],...override};
    if(!g.scope||!g.claims)throw Error('Missing guard '+i);
    bind(v,key,g);
    (fixtures[key]??=[]).push(v.id);
  }
}
// Additional leads are interchangeable only inside one specific proof.
add('6 11 36 48 152 573 687 699 819 823 827 830 831 854 1032 1578');
add('1716 1724 1745 1772 1788 1816 1822 1824 1890 1903 1910 1921 1941 1947 1983 1989 2928');
add('3543 3554 3566 3656 3664 3667 3671 3675');
add('3972 3975 3979 3986 3989 3994 4027 4035 4057');
add('197 205 228','recorded');
add('201 212 233','checking-offer');
add('393 399 411','recorded');
add('3593 3605 3626 3647','preview');
add('3600 3603 3608 3621 3633 3642 3646','experiment');
add('3606 3632 3648','x-ray');
add('3851 3853-3857 3860-3863 3865 3867 3869-3875 3877-3880 3883 3885 3886 3888-3891 3894 3896 3897 3900-3906 3908-3913');
add('2953 2955 2958 2960 2963 2965 2968 2970 2973 2975 2978 2980 2983 2985 2988 2990 2995 3000 3005 3010');
add('3013 3020 3027 3033 3035 3042 3046 3053 3056 3063 3065 3098 3104 3110 3160 3163 3184 3196');
// These are reactions to a bound final label, not chess propositions.
// A reaction cannot lead or accompany an adverse or incomplete explanation.
add(`2397-2403 2405 2407 2408 2413-2438
     2439-2445 2447 2448 2450 2456-2466 2468-2476
     2478 2481-2485 2487 2489 2495-2499 2501 2504-2513 2516-2524 2526-2529
     2530 2531 2533 2536 2537 2543 2547-2551 2555-2559 2561 2563-2566
     2567 2570 2572 2574 2576 2585-2590 2593-2601 2603 2605 2607-2610 2613`,
  undefined,{scope:'verified',claims:['reaction'],context:'ordinary'});
add('8 9 21 34 37','fork-line',{scope:'conditional',tense:'conditional',context:'explain',claims:['fork','capture']});
export const enabled=[...new Set(Object.keys(guards).map(id=>variants.get(id).scenario))].sort();
export const edits=Object.keys(revisions).map(i=>{
  const v=bank.variants[i],old=six.bank.variants[i],g=guards[v.id];
  return {id:v.id,original:old.template,originalFingerprint:fingerprint(old),revised:v.template,
    revisedFingerprint:fingerprint(v),reason:i==1032?delta.proposals[0].reason:
      i>=1838&&i<=1839?'Replace abstract file-access terminology with a question about the rook.':
      i>=1813&&i<=1825?'Replace abstract central-control terminology with a concrete question or check.':
      i<=48?'Name the forking piece once, avoid stacked square phrases and keep example replies conditional.':
      i<=393?'Replace proof terminology with the opened line and the recorded move order.':
      i>=3972?'Anchor the branch comparison in recorded SAN and state the assessed outcome in plain language.':
      i>=2055&&i<=2059?'Focus the opposition prompt on move order without predicting the result.':
      i>=3543&&i<=3588?'Let the concrete board effect lead without a repeated capture or diagnostic introduction.':
      'Remove diagnostic language while retaining the scoped fact.',
    consumer:g.consumer,context:g.context,scope:g.scope,requires:g.claims,examples:g.fixtures,status:'test-only, pending independent review'};
});
export function stage(){
  const artifact=compileBank(bank,sidecar,{testOnly:true});
  const missing=artifact.records.filter(r=>guards[r.id]&&r.reasons.some(x=>x!=='pending approval'));
  if(missing.length||artifact.compiled.length!==Object.keys(guards).length)throw Error(JSON.stringify(missing));
  return {...artifact,fileHash,expandedReview:true,diverse:true};
}
export const resolverFor=(a,allow=enabled)=>createResolver(a,{mode:'test-only',enabled:allow});
export const proposal=id=>propose(id,sidecar,variants);
export const reviewedArtifact=decisions=>({...review(decisions,sidecar,enabled,bank,variants),expandedReview:true,diverse:true});

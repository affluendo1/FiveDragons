// Pinned ordinal lists, in manifest voice order. The immutable Phase 5 import
// checks the byte digest before these choices can be interpreted.
import {readFileSync} from 'node:fs';
import {bank,variants,sidecar as previous,fixtures as original,proofHash as prior,fileHash,
  proposal as propose, reviewedArtifact as review} from './phase5-candidate.mjs';
import {compileBank,manifest,digest,fingerprint} from './coach-compiler.mjs';
import {routes} from '../pavilion/coach-routes.js';
import {createResolver} from '../pavilion/coach-compose.js';
export {bank,variants,fileHash};
export const proofHash = digest(Buffer.concat([Buffer.from(prior), ...[
  'scripts/phase6-candidate.mjs','scripts/phase5-candidate.mjs','pavilion/coach-explain.js',
  'pavilion/coach-observe.js','tests/fixtures/phase6/cases.js','tests/intelligence-phase6.test.js',
].map(p=>readFileSync(new URL('../'+p,import.meta.url)))]));
export const sidecar = structuredClone(previous);
export const fixtures = structuredClone(original);
export const additions = {};
for (const guard of Object.values(sidecar.variants)) guard.fixtures=guard.fixtures.map(s=>s.replace(prior,proofHash));

function use(route,indices,atoms,{fixture=route,scope=routes[route].scopes[0],context,requires}={}) {
  const numbers=indices.split('/');
  if (numbers.length!==4) throw Error(route);
  for(const [i,voice] of manifest.voices.entries()) {
    const pool=bank.variants.filter(v=>v.scenario===route && v.voice===voice);
    for(const n of numbers[i].split('').map(Number)) {
      if (!n) continue;
      const v=pool[n-1];
      if (!v || sidecar.variants[v.id]) throw Error(route+' '+voice+' '+n);
      const refs=['positive','negative'].map(s=>'tests/intelligence-phase6.test.js#'+fixture+'/'+s+'@'+proofHash);
      sidecar.variants[v.id]={fingerprint:fingerprint(v),consumer:'review',scope,tense:'actual',
        claims:atoms.split(' '),...(context && {context}),...(requires && {requires}),fixtures:refs,decision:'test-only'};
      (fixtures[fixture]??=[]).push(v.id);
      (additions[fixture]??=[]).push(v.id);
    }
  }
}
use('opening.identified','56/6/56/5','name');
use('opening.variation','5/56/5/56','name');
for (const [id,ids] of Object.entries({
  fork:'2346/34567/23456/23456','absolute-pin':'235/235/23/235',
  'relative-pin':'35/35/23/3',skewer:'235/235/23/235',
  'discovered-check':'235/235/23/235','double-check':'235/35/235/235',
  'break-pin':'6/2/2/2',battery:'1235/13/123/1235',countercheck:'237/1237/1235/12357',
})) use('tactical.'+id,ids,id==='break-pin'?'pin-break':id);
use('tactical.discovered-attack','134/569/13456/169','ray',{fixture:'recorded'});
use('tactical.temporary-sacrifice','3/0/2/2','acceptance recovery',{fixture:'recorded',requires:['ray']});
use('delivery.first-move-purpose','4/1/1/3','check',{fixture:'checking-offer',context:'explain'});
use('tactical.discovered-attack','8/7/79/7','ray',{fixture:'checking-offer',context:'explain',requires:['check']});

for(const [id,ids] of Object.entries({
  'back-rank':'23/3/2/23',smothered:'23/3/2/23',ladder:'24/3/23/234',arabian:'2/234/2/23',
  anastasia:'23/234/23/23',boden:'234/23/23/23',epaulette:'23/3/23/23',dovetail:'0/2/2/13',
})) use('mate.'+id+'-mate',ids,'mate');
for(const id of ['hook','morphy','greco','swallows-tail','damiano','lolli','two-bishop','bishop-knight',
  'suffocation','queen-knight','queen-bishop','pawn'])
  use('mate.'+id+'-mate',id==='pawn'?'45/4/4/4':'4/4/4/4','mate',{context:'explain'});
use('mate.checkmate','12/1/1/1','mate');
for(const [id,ids] of Object.entries({promotion:'23/2/2/23',underpromotion:'234/23/2/234',
  'en-passant':'23/23/2/23','passed-pawn':'23/13/123/13','protected-passer':'123/123/123/123',
  'connected-passers':'123/12/123/123'})) use('promotion.'+id,ids,id);
use('defence.blockade-passer','123/123/123/123','blockade-passer');
use('defence.stalemate','23/23/23/23','draw');
use('defence.insufficient-material','23/2/23/23','draw');
use('endgame.opposition','3/23/23/23','opposition');
use('endgame.rook-behind-passer','13/3/123/23','rook-behind-passer');

for (const [id,ids] of Object.entries({
  'isolated-pawn':'23/2/3/234','doubled-pawns':'234/34/3/234','pawn-chain':'34/23/34/24',
  'open-file':'34/34/3/234','semi-open-file':'234/234/234/234','seventh-rank':'23/24/23/234',
  outpost:'24/3/34/245','central-control':'1234/234/13/234','doubled-rooks':'234/24/13/1234',
  'hanging-pawns':'24/134/134/234','king-safety':'1234/0/14/124',
})) use('position.'+id,ids,id);
for(const id of ['central-control','pawn-chain','isolated-pawn','open-file','semi-open-file',
  'seventh-rank','doubled-pawns','hanging-pawns','king-safety','doubled-rooks','outpost'])
  use('position.'+id,id==='isolated-pawn'?'5/0/4/5':id==='seventh-rank'?'0/5/4/5':
    ['open-file','semi-open-file','doubled-rooks'].includes(id)?'5/0/5/5':
    ['hanging-pawns','king-safety'].includes(id)?'5/5/5/0':
    id==='outpost'?'5/5/5/6':'5/5/5/5',id,{fixture:'also-'+id});
use('delivery.quiet-evidence','5/1/2/5','contact');
use('delivery.first-move-purpose','23/4/23/12','exchange-or-castle',{context:'explain'});
use('delivery.alternative-line','2345/245/235/12456','comparison',{context:'explain'});

export const enabled = [...new Set(Object.keys(sidecar.variants).map(id=>variants.get(id).scenario))].sort();
export function stage() {
  const artifact=compileBank(bank,sidecar,{testOnly:true});
  const missing=artifact.records.filter(r=>sidecar.variants[r.id] && r.reasons.some(s=>s!=='pending approval'));
  if(missing.length || artifact.compiled.length!==Object.keys(sidecar.variants).length) throw Error(JSON.stringify(missing));
  return {...artifact,fileHash,expandedReview:true};
}
export const resolverFor=(artifact,allow=enabled)=>createResolver(artifact,{mode:'test-only',enabled:allow});
export const proposal=id=>propose(id,sidecar);
export const reviewedArtifact=decisions=>({...review(decisions,sidecar,enabled),expandedReview:true});

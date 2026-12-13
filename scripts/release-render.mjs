import assert from 'node:assert/strict';
import {releaseExample as example} from '../tests/fixtures/release-cases.js';
import {bank,sidecar,variants} from './release-candidate.mjs';
import {resolverFor} from './phase62-release.mjs';

const short=[3,13,26,38].map(i=>bank.variants[i].id);
export function exercise(artifact,key,ids,ok){
  const c=example(key,ok),snapshot=JSON.stringify([c.g.tiles,c.g.headers,c.entries]);
  const renders=new Map();
  for(const id of ids){
    const v=variants.get(id),g=sidecar.variants[id];
    // Restrict the alternatives, retaining actual planner and required partners.
    const r=resolverFor({...artifact,compiled:artifact.compiled.filter(x=>
      key.startsWith('grade.')&&x.scenario==='tactical.fork'?short.includes(x.id):
      key.startsWith('grade.')&&x.scenario==='lifecycle.refuted'?x.template.length<100:
      v.scenario==='delivery.tactical-connection'&&x.scenario.startsWith('tactical.')?false:
      v.scenario.startsWith('tactical.') && x.scenario==='delivery.tactical-connection'?false:
      x.id===id||x.scenario!==v.scenario||x.slot!==v.slot&&key==='checking-offer')});
    for(const viewer of ['review','preview'].includes(g.consumer)?['w','b','both']:['both']){
      const m=c.run(r,v.voice,viewer),parts=m?.components?.map(x=>x.id)??[];
      assert.equal(parts.includes(id),ok,id+' '+viewer+' '+m?.text);
      if(!ok)continue;
      assert.ok(parts.every(x=>sidecar.variants[x]));
      const fact=m.trace.claims.find(x=>x.route===v.scenario&&x.scope===g.scope);
      assert.equal(fact.tense,g.tense);
      assert.deepEqual(fact.atoms,g.claims);
      assert.equal(m.trace.consumer,g.consumer);
      if(g.context)assert.equal(m.trace.context,g.context);
      if(v.slot==='reaction')assert.ok(parts.indexOf(id)>0 || key==='grade.miss' && m.anchor==='local/mate');
      if (m.anchor) parts.unshift(m.anchor);
      assert.doesNotMatch(m.text,/\bthe the\b|[{}]|undefined|unavoidable|guaranteed/i);
      if(viewer==='both')renders.set(id,{render:m.text,parts});
    }
  }
  assert.equal(snapshot,JSON.stringify([c.g.tiles,c.g.headers,c.entries]));
  return renders;
}

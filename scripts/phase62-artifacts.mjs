import {readFileSync,readdirSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
import {gzipSync} from 'node:zlib';
import {variants,sidecar} from './phase61-candidate.mjs';
import {approved} from './phase62-release.mjs';
import nominations from '../release/recommended.json' with {type:'json'};
import policy from '../release/policy.json' with {type:'json'};

function verify(path,expected){
  const html=readFileSync(path+'/index.html','utf8');
  const url=html.match(/src="(\.\/assets\/index-[^"]+\.js)"/)?.[1];
  assert.ok(url);
  assert.ok(html.includes('2.0.0'));
  const js=readFileSync(path+'/'+url,'utf8');
  const ids=[...js.matchAll(/["'` ](v5\.[\w.-]+)["'`]/g)].map(m=>m[1]).filter(id=>variants.has(id)).sort();
  assert.deepEqual(ids,[...expected].sort());
  assert.doesNotMatch(js,/tests\/fixtures\/|tests\/intelligence-phase|dialogue-library-v5\.json|reviewer":|authorisations/);
  const files=readdirSync(path,{recursive:true});
  assert.ok(files.every(f=>!/^docs\/|^release\/|^coach-dialogue\/|recommendations\.json|\.pgn$|sidecar\.json/.test(f)));
  assert.ok(existsSync(path+'/jade/stockfish-18-lite-single.js'));
  assert.ok(files.some(f=>f.startsWith('jade/')&&f.includes('.wasm')));
  assert.ok(existsSync(path+'/openings.json'));
  return {idCount:ids.length,bytes:Buffer.byteLength(js),gzip:gzipSync(js).length};
}
if(process.argv.includes('--release')){
  const ids=policy.mode==='legacy'?[]:approved(policy).compiled.map(v=>v.id);
  console.log(verify('dist',ids));
}else console.log(JSON.stringify({legacy:verify('dist',[]),rehearsal:verify('test-results/rehearsal',nominations),
  fullTest:verify('test-results/coach-test-only',Object.keys(sidecar.variants))},null,2));

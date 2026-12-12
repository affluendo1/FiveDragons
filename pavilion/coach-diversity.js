// Lexical similarity only. Never use a wording match to establish a chess fact.
const notation = /\b(?:\d+\s*(?:\.{1,3}|…)\s*)?(?:[KQRBN]?[a-h1-8]?x?[a-h][1-8](?:=[QRBN])?|O-O(?:-O)?)[+#]?/g;
const pieces = /\b(?:white|black|kings?|queens?|knights?|rooks?|bishops?|pawns?)\b/gi;
const words = s => s.toLowerCase().replace(/['’]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const common = new Set('the a an at in of on and with from by to is it that check checks captures capture takes attacks piece san'.split(' '));
const cache=new Map();
export function signature(text) {
  if(cache.has(text)) return cache.get(text);
  const masked=text.replace(notation,' san ').replace(pieces,' piece ').replace(/\b\d+\b/g,' amount ');
  const shape=words(masked);
  const tokens=shape.split(' ');
  const start=tokens.slice(0,3);
  const intro=start.length===3 && start.some(t=>!common.has(t)) ? start.join(' ') : '';
  const phrases=[];
  for(let i=2;i<tokens.length;i++) {
    const part=tokens.slice(i-2,i+1);
    if(part.some(t=>!common.has(t))) phrases.push(part.join(' '));
  }
  const result={shape,intro,phrases:[...new Set(phrases)]};
  if(cache.size>=2048) cache.clear();
  cache.set(text,result);
  return result;
}
export function similar(a,b) {
  if(a.shape===b.shape) return !!a.shape;
  const x=a.phrases,y=b.phrases;
  return Math.min(x.length,y.length)>=3 &&
    2*x.filter(p=>y.includes(p)).length >= .68*(x.length+y.length);
}

export function relationship(claim,plan) {
  if(!/^(position|endgame)\./.test(claim.route)) return;
  return [plan.actor,claim.route,plan.branch.split('/')[2]?.slice(2,4),claim.fields.observation].join('/');
}

// One index per append-only selection ledger, collected with the review.
// Only the last few neighbours of each phrase need a similarity comparison.
class Index {
  count=0;
  ids=new Map();
  texts=new Set();
  shapes=new Set();
  starts=new Map();
  facts=new Set();
  sequences=new Set();
  neighbours=new Map();
  addText(text) {
    if(!text) return;
    const s=signature(text);
    this.texts.add(text);
    this.shapes.add(s.shape);
    if(s.intro) this.starts.set(s.intro,this.count);
    for(const p of s.phrases) {
      const bucket=this.neighbours.get(p)??[];
      bucket.push(s);
      if(bucket.length>4)bucket.shift();
      this.neighbours.set(p,bucket);
    }
  }
  add(m) {
    this.count++;
    if(!m || m.silent) return;
    this.addText(m.text);
    if(m.components?.length>1)this.sequences.add(m.components.map(c=>c.id).join('/'));
    for(const part of [...(m.components??[m]),m.note].filter(Boolean)) {
      if(part.id)this.ids.set(part.id,(this.ids.get(part.id)??0)+1);
      if(part.fact) this.facts.add(part.fact);
      if(part.text!==m.text)this.addText(part.text);
    }
  }
  near(s) {
    return s.phrases.length>=3 && s.phrases.some(p=>this.neighbours.get(p)?.some(old=>similar(old,s)));
  }
  cost(id,text) {
    if(!this.count) return 0;
    const s=signature(text);
    const since=this.count-this.starts.get(s.intro);
    return (this.ids.has(id)?2000+Math.min(10,this.ids.get(id))*10:0) +
      (this.texts.has(text)?450:0) + (this.shapes.has(s.shape)?180:this.near(s)?90:0) +
      (since<8?38:since>=8?8:0);
  }
}
const indices=new WeakMap();
export function history(ledger) {
  if(!indices.has(ledger)) indices.set(ledger,new Index());
  const index=indices.get(ledger);
  while(index.count<ledger.length) index.add(ledger[index.count]);
  return index;
}

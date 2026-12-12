import { Chess } from 'chess.js';
import { positionFeatures } from './position-evidence.js';
import { inspectMove, describePiece } from './chess-evidence.js';

const names = { p:'pawn', n:'knight', b:'bishop', r:'rook', q:'queen', k:'king' };
const centre = ['d4','e4','d5','e5'];
const list = new Intl.ListFormat('en-AU');
const cache = new WeakMap();
const other = c => c === 'w' ? 'b' : 'w';
const cap = text => text[0].toUpperCase() + text.slice(1);
export const arrow = (from,to,role) => ({code:from+to,tone:'best',role,san:to,label:role[0]});

// Return at most one independent observation. Attacks include pinned pieces,
// so they describe geometry, never a promise that a capture is legal or safe.
export function observeBoard(move) {
  const stamp = [move.before,move.lan,move.after].join('|');
  if (cache.get(move)?.stamp === stamp) return cache.get(move);
  const before = new Chess(move.before), after = new Chess(move.after);
  const {from,to,color} = move;
  const facts = inspectMove(move,before,after);
  const pieces = after.board().flat().filter(Boolean);
  const moved = pieces.find(p=>p.square===to);
  const own = pieces.filter(p=>p.color===color);
  const newContact = (square,origin) => after.attackers(square,color).includes(origin) &&
    !before.attackers(square,color).includes(origin===to ? from : origin);
  const central = centre.filter(s=>newContact(s,to));
  const old = positionFeatures(before), features = positionFeatures(after);
  const changed = features.filter(f=>f.squares.includes(to) && f.color===color &&
    !old.some(b=>b.color===color && b.id===f.id && b.text===f.text));
  const find = ids => ids.map(id=>changed.find(f=>f.id===id)).find(Boolean);
  const block = features.find(f=>f.id==='blockade-passer' && f.color!==color && f.squares[1]===to);
  const passer = find(['protected-passer','connected-passers','passed-pawn']);
  const feature = find(['rook-behind-passer','doubled-rooks','outpost','seventh-rank','open-file','semi-open-file',
    'doubled-pawns','hanging-pawns','pawn-chain','isolated-pawn','opposition']) ??
    (central.length ? {id:'central-control',squares:central,
      text:'The '+names[moved.type]+' on '+to+' now attacks '+list.format(central)+'.'} : null);
  const shield = features.find(f=>f.id==='king-safety' && f.color===color && !'ah'.includes(f.squares[0][0]) &&
    !old.some(b=>b.id===f.id && b.color===color && b.text===f.text));
  const detail = feature?.id==='open-file' ?
    {...feature,text:'The rook on '+to+' is on a file with no pawns.'} :
    feature?.id==='opposition' ? {...feature,
    text:'The kings on '+feature.squares.join(' and ')+' face each other with one square between them.'} : feature ?? (shield && {...shield,text:shield.text.split('. ')[0]+'.'});
  const motif = ['interposition','double-check','discovered-check','fork','pin','skewer','discovered-attack',
    'pin-break','battery','check'].map(id=>facts.find(f=>f.id===id)).find(Boolean);
  const arrows = [];
  const mark = (a,b,role) => {
    const c = after.get(a)?.color;
    if (c && a!==b && after.attackers(b,c).includes(a) && arrows.length<2) arrows.push(arrow(a,b,role));
  };
  if (motif?.id==='interposition') mark(motif.targets[0].square,to,'Blocked');
  else if (motif) {
    for (const a of motif.attackers) for (const t of motif.targets) mark(a.square,t.square,'Attacks');
  } else if (detail?.id==='central-control') for (const target of central) mark(to,target,'Controls');
  else if (block) mark(to,block.squares[0],'Attacks');
  else if (detail?.squares.length>=2) mark(detail.squares[0],detail.squares[1],'Supports');

  let effect;
  const describe = piece=>cap(describePiece(piece));
  // Prefer a released bishop/rook line to a generic development reaction.
  const opened = own.filter(p=>'brq'.includes(p.type) && p.square!==to && before.get(p.square)?.type===p.type)
    .map(p=>({p,squares:pieces.filter(t=>t.color!==color && newContact(t.square,p.square))})).find(x=>x.squares.length);
  const contacts = pieces.filter(p=>p.square!==to && p.type!=='k' && newContact(p.square,to))
    .sort((a,b)=>Number(a.color===color)-Number(b.color===color) || 'qrbnp'.indexOf(a.type)-'qrbnp'.indexOf(b.type));
  const target = contacts.find(p=>!centre.includes(p.square) &&
    (p.color!==color || p.type!=='p' || moved.type!=='p' && after.isAttacked(p.square,other(color))));
  if (opened) {
    const {p,squares:[t]}=opened;
    effect=describe(p)+' now has a clear line to '+describePiece(t)+'.';
    if (!arrows.length) mark(p.square,t.square,'Attacks');
  } else if (target) {
    const action = target.color===color?'supports':'attacks';
    effect=describe(moved)+' now '+action+' '+describePiece(target)+'.';
    if (!arrows.length) mark(to,target.square,cap(action));
  } else if (move.piece==='p') {
    const freed = own.find(p=>'bq'.includes(p.type) && before.attackers(from,color).includes(p.square) &&
      after.attackers(from,color).includes(p.square));
    if (freed) {
      effect=describe(freed)+' now has access to '+from+', the square the pawn vacated.';
      if (!arrows.length) mark(freed.square,from,'Opened');
    }
  }
  const checked = before.inCheck();
  const out = {stamp, facts, motif, detail, block, passer, effect, arrows, checked,
    counter:checked && after.inCheck() && !after.isCheckmate()};
  cache.set(move,out);
  return out;
}

export function legalEffect(move,previous) {
  if (move.isKingsideCastle() || move.isQueensideCastle())
    return 'The king reaches '+move.to+' and the rook moves to '+(move.isKingsideCastle()?'f':'d')+move.to[1]+'.';
  if (move.captured && !move.promotion && !move.isEnPassant()) {
    const recapture = previous?.captured && previous.after===move.before && previous.to===move.to;
    return 'The '+names[move.piece]+(recapture?' takes back on ':' takes the '+names[move.captured]+' on ')+move.to+
      (recapture?', removing the '+names[move.captured]+' that just captured there':'')+'.';
  }
  const after = new Chess(move.after);
  const support = after.attackers(move.to,move.color).filter(s=>s!==move.to);
  const attacked = after.attackers(move.to,other(move.color));
  const ref = 'the '+names[after.get(move.to).type]+' on '+move.to;
  if (attacked.length && !support.length)
    return 'The '+names[after.get(attacked[0]).type]+' on '+attacked[0]+' attacks '+ref+' and no friendly piece covers that square.';
  if (support.length) return 'The '+names[after.get(support[0]).type]+' on '+support[0]+' covers '+ref+'.';
  return null;
}

export function mobility(move) {
  const before = new Chess(move.before);
  const replies = before.moves();
  if (replies.length===1) return move.san+' was the only legal move'+(before.inCheck()?' out of check':'')+'.';
  const after = new Chess(move.after);
  const answers = after.moves();
  if (answers.length===1) return 'The only legal reply is '+answers[0]+'.';
  if (after.inCheck()) return 'The check leaves '+answers.length+' legal replies.';
  const name = names[after.get(move.to).type];
  const targets = after.board().flatMap((row,i)=>row.flatMap((p,j)=>{
    const square='abcdefgh'[j]+(8-i);
    return p?.color!==move.color && after.attackers(square,move.color).includes(move.to)?[square]:[];
  }));
  return targets.length ? 'From '+move.to+', the '+name+' covers '+list.format(targets.slice(0,3))+'.' :
    'The '+name+' moved from '+move.from+' to '+move.to+'. '+(after.turn()==='w'?'White':'Black')+' has '+answers.length+' legal replies.';
}

import { addClaim } from './coach-plan.js';
import { routes } from './coach-routes.js';

// Stage only independent propositions. A label, a larger budget, and a
// previously seen position are never evidence for a new claim.
export function extendReview(plan, fact, moves, index, detailed = false) {
  plan.context = detailed ? 'explain' : 'ordinary';
  const ray = plan.claims.find(c=>c.route==='tactical.discovered-attack');
  if (detailed && ray && plan.validated && plan.lifecycle==='executed' &&
      plan.mechanism==='discovered-recovery' && plan.event.status==='verified') {
    const m=moves[index], after=new Chess(m.after);
    const king=after.board().flat().find(p=>p?.type==='k' && p.color!==m.color);
    if (king && after.attackers(king.square,m.color).includes(m.to)) {
      ray.slot='secondary';
      addClaim(plan,'delivery.first-move-purpose','legal',{move:m.san,
        payoff:'The '+names[m.piece]+' on '+m.to+' checks the king on '+king.square+'.'},['check']);
    }
  }
  if (!plan.validated || fact.terminal || plan.event || fact.ending || fact.events.length ||
      fact.adverse || fact.critical && !detailed) return;
  const move = moves[index];
  const {detail,block,passer,effect,motif,counter,checked} = observeBoard(move);
  const nonGrade = () => plan.claims.filter(c=>!c.route.startsWith('grade.'));
  const primary = (route,scope,fields,atom) => addClaim(plan,route,scope,fields,[atom],0,{slot:'primary'});
  if (nonGrade().some(c=>c.route.startsWith('tactical.') || c.route.startsWith('promotion.'))) return;
  if (counter && !fact.opening) return primary('tactical.countercheck','legal',{move:move.san},'countercheck');
  if (checked || move.san.endsWith('+')) return;
  if (motif && !fact.opening) {
    if (motif.id==='battery') primary('tactical.battery','geometric',{move:move.san},'battery');
    return;
  }
  if (!fact.opening && !detailed && (!fact.quiet || move.captured)) return;
  const positional = c=>c.route.startsWith('position.') || c.route.startsWith('endgame.');
  plan.claims = plan.claims.filter(c=>!positional(c));
  if (!fact.opening) {
    const pawn = block ?? (passer?.squares[0]===move.to && move.piece==='p' ? passer : null);
    const advanced=move.color==='w'?move.to[1]>='5':move.to[1]<='4';
    if (pawn && (block || advanced || detail?.id!=='isolated-pawn') && !detail?.id.includes('rook') && !['doubled-pawns','hanging-pawns'].includes(detail?.id) &&
        (detail?.id!=='pawn-chain' || pawn.id==='protected-passer' && advanced)) {
      primary((block?'defence.':'promotion.')+pawn.id,'geometric',{move:move.san},pawn.id);
    } else if (detailed && !move.promotion && !move.isEnPassant()) {
      const concrete = legalEffect(move,moves[index-1]);
      if (concrete && (move.captured || move.piece==='k' && Math.abs(move.from.charCodeAt(0)-move.to.charCodeAt(0))===2))
        primary('delivery.first-move-purpose','legal',{move:move.san,payoff:concrete},'exchange-or-castle');
      else if (effect && !['doubled-rooks','rook-behind-passer','outpost'].includes(detail?.id))
        primary('delivery.quiet-evidence','geometric',{payoff:effect},'contact');
    } else if (!detail && effect && !move.captured) {
      primary('delivery.quiet-evidence','geometric',{payoff:effect},'contact');
    }
  }
  if (!detail) return;
  const route = (routes['position.'+detail.id]?'position.':'endgame.')+detail.id;
  const lead = nonGrade()[0];
  // One new fact, not a second description of pawn support or a repeated target.
  if (lead && (!routes[route]?.slots.includes('secondary') ||
      lead.route.startsWith('promotion.') || lead.route.startsWith('defence.') ||
      !detailed && plan.voice==='uninterested')) return;
  addClaim(plan,route,'geometric',{observation:detail.text},[detail.id],lead?1:0,{slot:lead?'secondary':'primary'});
}

// Last resort for exhausted routine wording. Compare attacks by the moved
// piece itself, not legal moves, threats, safety or ownership of a square.
const changes=new WeakMap();
export function changedCoverage(move) {
  const stamp=[move.before,move.lan,move.after].join('/');
  if(changes.get(move)?.stamp===stamp)return changes.get(move).lines;
  const before=new Chess(move.before),after=new Chess(move.after);
  const lines=[];
  if(!move.promotion && !move.captured && !after.inCheck() && !before.inCheck()){
    const gained=[],left=[],shared=[];
    for(const [i,row] of after.board().entries())for(const [j,piece] of row.entries()){
      const square='abcdefgh'[j]+(8-i);
      if(piece||square===move.from||square===move.to||before.get(square))continue;
      const old=before.attackers(square,move.color).includes(move.from);
      const now=after.attackers(square,move.color).includes(move.to);
      if(old!==now)(now?gained:left).push(square);
      if(now&&!old&&after.isAttacked(square,other(move.color)))shared.push(square);
    }
    const who='The '+names[move.piece], subject=who+' on '+move.to;
    if(shared.length) lines.push('Both sides cover '+list.format(shared.slice(0,2))+' after '+move.san+'.');
    if(gained.length) {
      const squares=list.format(gained.slice(0,3));
      lines.push(subject+' now covers '+squares+'.');
      if(left.length)lines.push(who+' switches from covering '+left[0]+' to covering '+gained[0]+'.');
      if(gained.length>1)lines.push('From '+move.to+', '+who.toLowerCase()+' adds '+gained.length+' empty squares to its reach, including '+gained[0]+'.');
    }
    if(left.length)lines.push(who+' no longer covers '+list.format(left.slice(0,2))+'.');
  }
  changes.set(move,{stamp,lines});
  return lines;
}

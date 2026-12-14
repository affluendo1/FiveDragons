// Revalidate the same witness for Review, Explain and temporary branches.
// A possible continuation is never described as an event in the game.
import { Chess } from 'chess.js';
import { decisionProof, immediateDanger, investment, escapeContrast } from './decision-proof.js';

export function decisionMessage(entry,move,voice='analytical',detail=false){
  if(entry?.matched && !entry.provisional && ['Blunder','Mistake','Miss'].includes(entry.label) &&
    entry.move===move?.san && entry.color===move.color){
    const contrast=escapeContrast(move,entry.best,entry.played);
    if(contrast){
      const {alternative,reply,target}=contrast;
      const text=move.san+' allows '+reply.san+' to take the '+names[alternative.piece]+'. '+
        alternative.san+' moves it out of the attack and threatens the '+names[target.type]+' on '+target.square+'.';
      return {id:'local/escape',scenario:'escape-with-tempo',personality:voice,perspective:'shared',
        text,canonical:text.toLowerCase(),families:['escape'],shape:'escape',tacticalKey:'escape',codes:[alternative.lan]};
    }
  }
  if(entry?.label==='Brilliant' && entry.investment==='forced-clearance' && entry.matched &&
    !entry.provisional && entry.move===move?.san && entry.color===move.color && entry.played?.pv?.[0]===move.lan &&
    investment(move.before,entry.played)==='forced-clearance'){
    const board=new Chess(move.before),codes=entry.played.pv;
    const [offer,reply,mate]=codes.map(code=>board.move(code));
    const text=offer.san+' gives up the '+names[offer.piece]+'. The only reply, '+reply.san+
      ', clears the line for '+mate.san+'.'+(detail?' The '+names[reply.piece]+' had been blocking the '+names[mate.piece]+' on '+reply.from+'.':'');
    return {text,codes,id:'local/clearance',scenario:'mating-clearance',personality:voice,perspective:'shared',
      families:['clearance'],canonical:text.toLowerCase(),shape:'clearance',tacticalKey:'clearance'};
  }
  if(!entry || !move || entry.move!==move.san || entry.color!==move.color || entry.provisional ||
    !(entry.label==='Miss'||['Catastrophe','Blunder'].includes(entry.label)&&entry.immediateMate))return;
  const hand=new Chess(move.before), count=hand.moves().length;
  if(count<2 || !hand.moves().includes(move.san) || hand.move(move.san).after!==move.after)return;
  const {best,played}=entry;
  const danger=immediateDanger(move,count);
  const proof=decisionProof(move,best,played,null,danger);
  const branch=new Chess(move.before);
  const preferred=proof.immediateMate||proof.missed?branch.move(best.pv[0]):null;
  if(!preferred)return;
  const short=voice==='uninterested';
  const opener=short?'':voice==='enthusiastic'?'Here’s the chance! ':
    voice==='uninterested-but-interested'?'One small detail. ':'';
  let text,codes,kind;
  if(proof.immediateMate && proof.immediateMate===entry.immediateMate && ['Catastrophe','Blunder'].includes(entry.label)){
    const reply=hand.move(danger);
    kind='mate-in-one';
    codes=[move.lan,danger];
    text=move.san+' allows '+reply.san+'. '+preferred.san+' avoids mate in one.';
    if(detail)text=reply.san+' would end the game immediately after '+move.san+'. '+
      (new Chess(move.before).inCheck()?'Answering the check with ':'Playing ')+preferred.san+' leaves no immediate mate.';
  }else if(entry.label==='Miss' && proof.missed && proof.missed===entry.opportunity && entry.matched && !danger){
    kind=proof.missed;
    const reply=played.pv[1]&&hand.move(played.pv[1]);
    const contrast=reply?'After '+move.san+', '+reply.san+' is possible.':move.san+' misses it.';
    codes=best.pv.slice(0,proof.transaction?.steps??Math.min(10,best.pv.length));
    if(kind==='mate'){
      if(preferred.san.endsWith('#')){
        text=preferred.san+' was mate in one. '+move.san+' allows '+reply.san+'.';
        if(detail){
          codes=played.pv.slice(0,2);
          text=preferred.san+' would have ended the game. '+move.san+' gives '+(move.color==='w'?'Black':'White')+
            ' a way out of immediate mate with '+reply.san+'.';
        }
      }else text=preferred.san+' starts a mating line. '+contrast+' The engine no longer finds a forced mate.';
    }else if(kind==='material'){
      const {steps,target,square}=proof.transaction;
      const piece={q:'queen',r:'rook',n:'knight',b:'bishop'}[target];
      const reason=steps===6?'escapes attack and hits':steps===4?'checks and attacks':'takes';
      text=preferred.san+' '+reason+' the '+piece+' on '+square+'. '+contrast;
      if(detail && steps>2){
        const path=codes.slice(1).map(code=>branch.move(code));
        text+=' In this line '+path.at(-2).san+' takes the '+piece+' and leaves a material gain.';
      }
    }else text=preferred.san+(kind==='stalemate'?' forces stalemate. ':' starts a series of checks that can repeat the position. ')+
      move.san+' loses that drawing chance.';
  }
  if(!text)return;
  if(!detail && kind!=='mate-in-one')text=opener+text;
  return {id:'local/'+kind,scenario:'decision-'+kind,personality:voice,perspective:'shared',families:[kind],
    text,canonical:text.toLowerCase(),shape:kind,tacticalKey:kind,codes};
}

const names={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};

// Recorded exchanges give a quiet defence or an apparent fork its point.
// Recheck each ply, including the identity of the eventual recapturing piece.
function recorded(moves,from,to){
  const board=new Chess(moves[from].before);
  try {
    return moves.slice(from,to+1).every(m=>{
      if(m.before!==board.fen())return false;
      const actual=board.move(m.lan);
      return ['san','after','piece','captured','from','to','lan','color'].every(k=>actual[k]===m[k]);
    });
  }catch{return false}
}
export function recordedMessage(entry,moves,i,voice,detail=false){
  const m=moves[i],r=moves[i+1],t=moves[i+2],prev=moves[i-1];
  if(entry?.terminal==='insufficient material' && entry.move===m.san && m.captured &&
     new Chess(m.after).isInsufficientMaterial() && recorded(moves,i,i)){
    const text=m.san+' takes the '+names[m.captured]+'. Neither side has enough material left to checkmate.';
    return {id:'local/insufficient',scenario:'insufficient-material',personality:voice,perspective:'shared',families:['draw'],
      text,canonical:text.toLowerCase(),shape:'insufficient',tacticalKey:'draw',recorded:true,codes:[m.lan]};
  }
  if(!entry || entry.move!==m.san || entry.color!==m.color || entry.terminal || m.promotion || m.san.endsWith('#'))return;
  const accurate=['Brilliant','Great','Best','Excellent','Good'].includes(entry.label);
  let text,kind,last=i;
  if(accurate && !m.captured && !m.san.endsWith('+') && r?.captured && t?.captured && !r.promotion && !t.promotion &&
      t.from===m.to && t.to===r.to && !entry.tactical?.length && recorded(moves,i,i+2) &&
      !new Chess(m.before).attackers(r.to,m.color).includes(m.from) &&
      new Chess(m.after).attackers(r.to,m.color).includes(m.to)){
    kind='defence-used';
    text=m.san+' defends the '+names[r.captured]+' on '+r.to+'. '+(detail?'That mattered immediately. ':'')+
      'After '+r.san+' the '+names[m.piece]+' took back with '+t.san+'.';
    last=i+2;
  }else if(m.captured && r?.captured===m.piece && r.to===m.to && !r.promotion && recorded(moves,i,i+1)){
    if(['Blunder','Mistake'].includes(entry.label) && m.piece==='r' && 'bn'.includes(m.captured) &&
        entry.played?.pv?.[1]===r.lan && entry.tactical?.some(e=>e.lifecycle==='refuted')){
      kind='exchange-lost';
      text=m.san+(m.san.endsWith('+')?' gives check, but ':' takes a '+names[m.captured]+', but ')+r.san+
        ' takes the rook. '+(detail?'In those two moves ':'')+(m.color==='w'?'White':'Black')+' gave up a rook for a '+names[m.captured]+'.';
      last=i+1;
    }
  }else if(accurate && m.captured && !m.san.endsWith('+') && !entry.tactical?.some(e=>e.lifecycle==='continued')){
    // A later capture of the recovering piece is distinct from the original
    // recovery. No inference from matching SAN or a revisited square.
    for(let j=i-1;j>=Math.max(2,i-12);j--){
      const recovery=moves[j];
      if(recovery.to!==m.to&&recovery.from!==m.to)continue;
      const offer=moves[j-2],accept=moves[j-1];
      if(recovery.to===m.to && recovery.captured && recovery.piece===m.captured && offer.san.endsWith('+') &&
          accept.to===offer.to && accept.captured===offer.piece && recovery.captured===offer.piece &&
          'nbr'.includes(offer.piece) && 'brq'.includes(recovery.piece) && recorded(moves,j-2,i) &&
          !new Chess(offer.before).attackers(recovery.to,offer.color).includes(recovery.from) &&
          new Chess(offer.after).attackers(recovery.to,offer.color).includes(recovery.from)){
        kind='later-capture';
        text=m.san+' takes the same '+names[m.captured]+' that played '+recovery.san+' after '+offer.san+'.';
        if(detail)text+=' It recovered the '+names[offer.piece]+' after '+accept.san+' and stayed on '+m.to+' until now.';
      }
      break;
    }
  }
  if(!text && accurate && prev?.san.endsWith('+') && prev.to===m.to && m.captured===prev.piece &&
      r?.captured===prev.piece && 'nbr'.includes(prev.piece) && !r.promotion && r.to!==m.to &&
      recorded(moves,i-1,i+1) && !new Chess(prev.before).attackers(r.to,prev.color).includes(r.from) &&
      new Chess(prev.after).attackers(r.to,prev.color).includes(r.from)){
    kind='accepted-check';
    text=m.san+' takes the checking '+names[prev.piece]+'. '+prev.san+' also opened the line for '+r.san+
      (detail?', which took the '+names[r.captured]+' on '+r.to:'')+'.';
    last=i+1;
  }
  if(text)return {id:'local/'+kind,scenario:kind,personality:voice,perspective:'shared',families:[kind],
    text,canonical:text.toLowerCase(),shape:kind,tacticalKey:kind,recorded:true,codes:moves.slice(i,last+1).map(x=>x.lan)};
}

// Classification witnesses are built from the decision board, never from a
// later recorded mistake. Only moves in a legally replayed branch may link.
import {Chess} from 'chess.js';
import {captureValue,sacrificeLedger} from './tile-ledger.js';

export function reliable(line,min=13){
  return line && Number.isInteger(line.depth) && line.depth>=min && !line.bound && !line.provisional &&
    ['cp','mate'].includes(line.score?.type) && Number.isFinite(line.score.value) && !line.score.bound &&
    Array.isArray(line.pv) && line.pv.length>0;
}
function replay(fen,line){
  const h=new Chess(fen), steps=[];
  try{
    for(const code of line.pv.slice(0,10)){
      const m=h.move(code);
      if(m.lan!==code)return [];
      steps.push(m);
    }
  }catch{return []}
  return steps;
}
export function legalLine(fen,line) {
  return !!line?.pv?.length && replay(fen,line).length>0;
}
function mates(fen){
  const hand=new Chess(fen);
  return hand.moves().filter(s=>s.endsWith('#'));
}
export function immediateDanger(move,legalMoves,terminal){
  if(terminal||legalMoves===1)return;
  const san=mates(move.after)[0];
  if(san)return new Chess(move.after).move(san).lan;
}
function newAttack(m,from,to){
  return new Chess(m.after).attackers(to,m.color).includes(from) &&
    !new Chess(m.before).attackers(to,m.color).includes(from===m.to?m.from:from);
}
function forkPayoff([first,reply,take]){
  if(!take?.captured || take.from!==first.to || !first.san.endsWith('+') ||
      !newAttack(first,first.to,take.to) || new Chess(first.after).get(take.to)?.type!==take.captured ||
      reply.to===take.to || captureValue(take)<=captureValue(reply))return;
  if(new Chess(take.after).moves({verbose:true}).some(m=>m.captured&&m.to===take.to))return;
  return take;
}
// Count a transaction only if it starts at the decision or follows the
// checking fork. Reject an unresolved recapture or a matching material result.
function transaction(moves){
  const [first,reply]=moves;
  if(!reply)return;
  // A threatened slider escapes with a fresh attack. Track both pieces
  // through the intervening exchange, including the reply to the payoff.
  const later=moves[4];
  const escape=later && 'brq'.includes(first.piece) && later.from===first.to &&
    captureValue(later)>=5 && new Chess(first.before).isAttacked(first.from,reply.color) &&
    newAttack(first,first.to,later.to) && new Chess(first.after).get(later.to)?.type===later.captured &&
    moves.slice(1,4).every(m=>![first.to,later.to].includes(m.from)&&![first.to,later.to].includes(m.to));
  const payoff=escape?later:forkPayoff(moves)??first;
  if(!payoff.captured||payoff.promotion||captureValue(payoff)<3)return;
  const stop=payoff===first?2:escape?6:4;
  if(moves.length<stop||new Chess(payoff.after).moves({verbose:true}).some(m=>m.to===payoff.to&&m.captured))return;
  const net=moves.slice(0,stop).reduce((n,m)=>n+(m.color===first.color?1:-1)*captureValue(m),0);
  if(net>=3 && (payoff!==first || captureValue(first)-captureValue(reply)>=3))return {target:payoff.captured,square:payoff.to,gain:net,steps:stop};
}

// A threatened slider can escape with tempo even when the engine's
// reply prevents the later capture. In that case name the attack only.
export function escapeContrast(move,best,played){
  if(!reliable(best)||!reliable(played)||best.depth!==played.depth||best.rank>1||
    best.score.type!=='cp'||played.score.type!=='cp'||best.score.value-played.score.value<150||
    played.pv[0]!==move.lan||best.pv[0]===move.lan)return;
  const [alternative]=replay(move.before,best);
  const [actual,reply]=replay(move.before,played);
  if(!alternative || actual?.after!==move.after || !reply?.captured || reply.to!==alternative.from ||
     !'brq'.includes(alternative.piece) || reply.captured!==alternative.piece ||
     !new Chess(move.before).isAttacked(alternative.from,reply.color))return;
  const target=new Chess(alternative.after).board().flat().find(p=>p && p.color===reply.color &&
    'rq'.includes(p.type) && newAttack(alternative,alternative.to,p.square));
  if(target)return {alternative,reply,target};
}

export function investment(fen,played){
  if(!reliable(played,15))return;
  const path=replay(fen,played);
  if(path.length<3)return;
  // End the transaction after the opponent's response to recovery. A
  // fixed eight-ply balance can cut an unrelated later exchange in half.
  const proof=sacrificeLedger(fen,path.slice(0,4).map(m=>m.lan));
  if(!proof || !'nbrq'.includes(proof.accepted.captured))return;
  const [offer,accept,recover,reply]=path;
  if(accept.to!==offer.to || new Chess(fen).moves().length<2)return;
  // The only defence takes the offered piece and clears a previously
  // obstructed mating line. Verify both the obstruction and the actual mate.
  if(path.length===3 && played.score.type==='mate' && played.score.value===2 &&
     offer.san.endsWith('+') && recover.san.endsWith('#') && 'rbq'.includes(recover.piece) &&
     !mates(fen).length && new Chess(offer.after).moves().length===1){
    // A king decoy need not clear a slider's ray. Enumerating every legal
    // reply establishes acceptance. The new king square must be the mate.
    if (accept.piece === 'k' && accept.to === offer.to && proof.given >= 3 &&
        recover.from !== offer.to && new Chess(recover.after).isCheckmate()) return 'forced-king-decoy';
    const blocked=new Chess(offer.after);
    const attacks=()=>blocked.attackers(recover.to,offer.color).includes(recover.from);
    if(!attacks()){
      blocked.remove(accept.from);
      if(attacks())return 'forced-clearance';
    }
  }
  if(!reply)return;
  // A demonstrable transfer of material on another square through a ray
  // opened by the offer. Checks alone or later unrelated captures never count.
  if(offer.san.endsWith('+') && recover.captured && recover.to!==accept.to &&
      newAttack(offer,recover.from,recover.to) && captureValue(recover)>=proof.given &&
      captureValue(recover)-captureValue(reply)>=proof.given-1 && proof.balance>=-1)
    return 'opened-line-recovery';
  // The actual sacrifice must be accepted, then lead to a replayed mate.
  if(played.score.type==='mate' && played.score.value>=3 && path.at(-1).san.endsWith('#') &&
      path.at(-1).color===offer.color && path.length===2*played.score.value-1 &&
      !mates(fen).length && path.slice(2).some(m=>m.color===offer.color&&m.from!==offer.from&&m.san.endsWith('+')))
    return 'accepted-mating-offer';
}
// A non-checking capture gains a piece and opens a second attack on
// the same queen. Geometry alone never establishes a won queen.
export function discoveredResource(move) {
  if (!['b','n','r'].includes(move.captured) || move.promotion || move.piece === 'k') return false;
  const before = new Chess(move.before), after = new Chess(move.after);
  const actual = replay(move.before, {pv:[move.lan]})[0];
  if (!actual || actual.after !== move.after || actual.captured !== move.captured ||
      actual.from !== move.from || actual.to !== move.to || actual.color !== move.color) return false;
  if (before.isCheck() || after.isCheck() || after.moves({verbose:true}).some(r => r.captured && r.to === move.to)) return false;
  const queens = after.findPiece({ type: 'q', color: after.turn() });
  if (queens.length !== 1) return false;
  const attackers = after.attackers(queens[0], move.color);
  const old = before.attackers(queens[0], move.color);
  return attackers.includes(move.to) && !old.includes(move.from) &&
    attackers.some(square => square !== move.to && !old.includes(square) && 'brq'.includes(after.get(square).type));
}

export function decisionProof(move,best,played,second,danger){
  const data={};
  if(!reliable(best,10)||best.rank>1||!move.lan)return data;
  if(danger){
    const actual=replay(move.before,{pv:[move.lan]})[0];
    if(actual?.after!==move.after || actual.san!==move.san || actual.color!==move.color ||
       new Chess(move.before).moves().length<2 || immediateDanger(actual)!==danger)return data;
  }
  const same=best.pv[0]===move.lan;
  const alternative=replay(move.before,best);
  const first=alternative[0];
  if(!first || (same && first.after!==move.after))return data;
  if(danger && !same && (best.score.type==='cp'||best.score.value>0) && !mates(first.after).length)
    data.immediateMate=danger;
  if(!reliable(played,13)||best.depth!==played.depth||played.pv[0]!==move.lan)return data;
  const actual=same?alternative:replay(move.before,played);
  if(actual[0]?.after!==move.after)return data;
  if(same){
    if(!second||!reliable(second)||best.depth!==second.depth||second.rank>2||
        second.pv[0]===move.lan||first.san.endsWith('#')||first.promotion)return data;
    const other=replay(move.before,second);
    if(!other.length)return data;
    const [,block,take,answer]=actual;
    if(forkPayoff(actual)) data.resource='checking-fork';
    else if(!first.captured && first.san.endsWith('+') && 'rbq'.includes(first.piece) &&
        block?.piece==='q' && !block.captured && take?.from===first.to && take.to===block.to &&
        take.captured==='q' && take.san.endsWith('+') && answer && captureValue(take)-captureValue(answer)>=3)
      data.resource='intermediate-check';
    // Quiet prevention must answer the exact mate or preserve a real
    // defensive resource. A capture needs a separate positive mechanism.
    else if(!move.captured && other[1]?.san.endsWith('#') && second.score.type==='mate' &&
        second.score.value===-1 && !mates(move.after).length &&
        (new Chess(move.before).inCheck() || move.piece==='k' ||
          newAttack(move,move.to,other[1].to) || move.to===other[1].from))
      data.resource='mate-defence';
    else if(!move.captured && other[1]?.captured && captureValue(other[1])>=3 &&
        newAttack(move,move.to,other[1].to) && transaction(other.slice(1)))
      data.resource='new-defence';
    return data;
  }
  if(best.score.type==='mate' && best.score.value>0 && played.score.type==='cp'){
    if(first.san.endsWith('#')&&best.score.value===1 && actual[1] &&
        !mates(actual[1].after).length)data.missed='mate';
    else if(best.score.value>1 && best.score.value<=5 && alternative.length===2*best.score.value-1 &&
      alternative.at(-1).san.endsWith('#') && played.score.value<350)data.missed='mate';
  }
  if(!reliable(best)||played.score.type!=='cp'||best.score.type!=='cp')return data;
  const gain=transaction(alternative);
  if(gain && actual.length>=gain.steps && best.score.value>=120 && best.score.value-played.score.value>=150){
    const net=actual.slice(0,6).reduce((n,m)=>n+(m.color===move.color?1:-1)*captureValue(m),0);
    if(gain.gain-net>=2 && !actual.some(m=>m.color===move.color&&m.captured===gain.target&&m.to===gain.square)){
      data.missed='material';
      data.transaction=gain;
    }
  }
  if(Math.abs(best.score.value)<=50 && played.score.value<=-220){
    const last=alternative.at(-1);
    if(new Chess(first.after).isStalemate())data.missed='stalemate';
    else if(alternative.length>=5 && alternative.filter(m=>m.color===move.color&&m.san.endsWith('+')).length>=3 &&
      alternative.some(m=>m!==last && m.after.split(' ').slice(0,4).join(' ')===last.after.split(' ').slice(0,4).join(' ')))
      data.missed='drawing-checks';
  }
  return data;
}

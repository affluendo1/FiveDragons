import { decisionMessage,recordedMessage } from './coach-decision.js';
import {hash} from './coach-wording.js';
import { Chess } from 'chess.js';
import { reviewDetailPlan, planCoachReview } from './coach-dialogue.js';
import { changedCoverage, observeBoard, legalEffect, mobility, arrow } from './coach-observe.js';
import { addClaim } from './coach-plan.js';
import { installedCoach } from './coach-installation.js';
import { coachTrace } from './coach-inspector.js';
import { explainLimit } from './coach-compose.js';
import { moveFields } from './coach-position.js';
import { describePiece } from './chess-evidence.js';
import { handPhase } from './ledger.js';
import { handStatus } from './hand.js';

function replay(move,codes) {
  const hand = new Chess(move.before), line = [];
  try {
    for (const code of codes) {
      if (handStatus(hand).ended) return [];
      const m = hand.move(code);
      if (m.lan !== code) return [];
      line.push(m);
    }
  } catch { return []; }
  return line;
}

export function lineForReview(move,entry) {
  const pv = entry?.played?.pv;
  if (!Array.isArray(pv) || pv[0]!==move.lan || entry.move!==move.san || entry.color!==move.color) return null;
  const moves = replay(move,pv.slice(0,6));
  return moves.length ? {moves,source:'illustration'} : null;
}

function alternative(move,entry) {
  const exact = line=>line?.score?.type==='cp' && Number.isFinite(line.score.value) &&
    !line.score.bound && !line.bound && !line.provisional && Number.isInteger(line.depth) && line.depth>=13;
  if (!entry || !Array.isArray(entry.best?.pv) || entry.provisional || entry.constrained!==false || !entry.matched ||
      !exact(entry.played) || !exact(entry.best) || entry.best.rank!==1 ||
      entry.played.depth!==entry.best.depth || entry.played.pv?.[0]!==move.lan ||
      entry.best.pv?.[0]===move.lan || entry.best.score.value-entry.played.score.value<50) return [];
  return replay(move,entry.best.pv?.slice(0,4)??[]);
}

const cap = text => text[0].toUpperCase()+text.slice(1);
const join = (...parts) => parts.filter(Boolean).join(' ');
const number = move=>moveFields(move).numberedMove;
function support(board,move) {
  const {motif} = board;
  if (motif && ['pin','skewer'].includes(motif.id))
    return cap(describePiece(motif.targets[0]))+' stands between '+describePiece(motif.attackers[0])+
      ' and '+describePiece(motif.targets[1])+'.';
  if (motif?.id==='discovered-check') return cap(describePiece(motif.attackers[0]))+
    ' now has a line to '+describePiece(motif.targets[0])+'.';
  if (motif?.id==='double-check') return 'The checks come from '+motif.attackers.map(describePiece).join(' and ')+'.';
  if (motif?.id==='battery') return motif.explanation;
  if (move.san.endsWith('+')) return mobility(move);
}

function eventLine(event,move,moves,index) {
  if (event.lifecycle==='continued') return null;
  const codes = event.continuation.slice(0,Math.min(6,(event.payoffIndex??2)+1));
  const line = replay(move,codes);
  if (line.length<2) return null;
  const recorded = event.lifecycle==='executed' && event.source==='game' &&
    line.every((m,i)=>m.lan===moves[index+i]?.lan && m.before===moves[index+i]?.before);
  return {moves:line,source:recorded?'recorded':codes[0]===move.lan?'illustration':'alternative'};
}

// The finite fork proof and this one illustrative capture are different
// claims. Require the same attacker, original target and legal reply.
function illustrateFork(plan,board,move,entry) {
  const event=plan.event, fork=board.facts.find(f=>f.id==='fork'), pv=entry?.played;
  if(!plan.validated || event?.mechanism!=='fork' || event.lifecycle!=='created' ||
      event.source!=='engine' || !['bounded','conditional'].includes(event.status) ||
      !['Best','Excellent','Good','Great','Brilliant'].includes(plan.grade) ||
      entry.provisional || pv?.bound || pv?.score?.bound || pv?.provisional ||
      !pv?.pv?.length || fork?.targets.length!==2 || fork.attackers.length!==1 ||
      fork.attackers[0].square!==move.to || !event.continuation.slice(0,3).every((code,i)=>pv.pv[i]===code)) return;
  const [first,reply,take]=replay(move,event.continuation.slice(0,3));
  if(!take || first.lan!==move.lan || take.from!==move.to || !take.captured ||
      !fork.targets.some(t=>t.square===take.to && t.type===take.captured)) return;
  plan.tense='conditional';
  plan.claims=[];
  plan.requiredAtoms=['fork','capture'];
  addClaim(plan,'tactical.fork','conditional',{attacker:describePiece(fork.attackers[0]),
    targets:fork.targets.map(describePiece).join(' and '),reply:reply.san,
    payoff:take.san+' can take '+describePiece(fork.targets.find(t=>t.square===take.to))},
    plan.requiredAtoms,2,{source:'illustration',provenance:{attacker:plan.origin,targets:plan.origin}});
}

// Explain has its own chronological selection history. Build it lazily per
// immutable report, resolver, voice and view. Never use click order or the
// walkout schedule, and keep only component IDs and wording for repetition.
function prepare(entries,moves,headers,index,viewer,voice,diverse) {
  const move=moves[index],entry=entries[index];
  const {fact,plan,history} = reviewDetailPlan(entries,moves,headers,index,viewer,voice);
  const board = observeBoard(move), before = new Chess(move.before);
  const forced = before.moves().length===1;
  const event = plan.validated && plan.event;
  const finish = board.facts.find(f=>f.status==='verified' && (f.id.includes('mate') || f.id==='insufficient-material'));
  const comparison = entry?.move===move.san && entry.color===move.color && plan.validated && !event && !finish && !forced && !fact.ending && !fact.events.length
    ? alternative(move,entry) : [];
  if (event) illustrateFork(plan,board,move,entry);
  if (comparison.length && !fact.adverse) addClaim(plan,'delivery.alternative-line','engine-supported',
    {best:comparison[0].san},['comparison'],18,{source:'preferred'});
  if (forced && !event && !finish) plan.claims=[];
  if (!event && fact.adverse) {
    plan.claims=[];
    if(diverse && comparison.length>1 && !entry.provisional) {
      const reason=planCoachReview(entries,moves,headers,viewer,voice,null,null).messages[index];
      if(!reason.absence&&!reason.silent&&reason.text) {
        plan.prefix=reason.text;
        addClaim(plan,'delivery.alternative-line','engine-supported',{best:comparison[0].san},
          ['comparison'],18,{source:'preferred'});
      }
    }
  }
  const reason=plan.validated && (decisionMessage(entry,move,voice,true) ||
    (!finish && !fact.events.length && !fact.ending && recordedMessage(entry,moves,index,voice,true)));
  if(reason)plan.claims=[];
  return {fact,plan,history,board,forced,event,finish,comparison,reason};
}

function decide(resolver,prepared,entries,moves,headers,index,viewer,voice) {
  if (!resolver) return;
  const {history,plan}=prepared;
  if (!history.has(resolver)) history.set(resolver,new Map());
  const cache=history.get(resolver), key=voice+'/'+viewer;
  if (!cache.has(key)) cache.set(key,[]);
  const ledger=cache.get(key);
  ledger.decisions??=[];
  if(ledger.decisions[index]) return ledger.decisions[index];
  // Only recorded decisions can influence Explain. Asking questions never
  // changes the ordinary plan, even if a later move is inspected first.
  if(resolver.diverse && !ledger.original)
    ledger.original=planCoachReview(entries,moves,headers,viewer,voice,null,resolver).messages;
  for(let i=ledger.length;i<index;i++) {
    const prior=prepare(entries,moves,headers,i,viewer,voice,resolver.diverse);
    ledger.decisions[i]=resolver.resolve(prior.plan,ledger,ledger.original);
    ledger.push(ledger.decisions[i].message??{});
  }
  const prior=ledger.length===index?ledger:ledger.slice(0,index);
  const decision=resolver.resolve(plan,prior,ledger.original);
  if(ledger.length===index) ledger.push(decision.message??{});
  ledger.decisions[index]=decision;
  return decision;
}

// A presentation is a legal prefix from the original decision point. Its
// transient board never becomes the source of a grade, comparison or save.
export function explainReview(entries,moves,headers,index,viewer='both',voice='analytical',
    resolver=installedCoach,observe) {
  const move = moves[index], entry=entries[index];
  if (!move) return null;
  const short=voice==='uninterested';
  const prepared=prepare(entries,moves,headers,index,viewer,voice,resolver?.diverse);
  const {fact,plan,board,forced,event,finish,comparison}=prepared;
  const decision=decide(resolver,prepared,entries,moves,headers,index,viewer,voice);
  observe?.(decision);
  const picked = decision?.message;
  const selected = picked?.components??[];
  const has = atom=>selected.some(c=>c.claims.includes(atom));
  const limit = explainLimit(voice);
  let text = picked?.text, extra;
  let demo = {moves:[move],source:'recorded'};
  let arrows = board.arrows;
  const ordinary = () => planCoachReview(entries,moves,headers,viewer,voice,null,null).messages[index];
  if (!plan.validated) {
    text = 'Only the board position can be verified here. '+mobility(move);
  } else if (prepared.reason) {
    text=prepared.reason.text;
    const codes=prepared.reason.codes;
    demo={moves:replay(move,codes),source:prepared.reason.recorded?'recorded':codes[0]===move.lan?'illustration':'alternative'};
    arrows=[];
  } else if (finish) {
    if (finish.id.endsWith('mate') && finish.id!=='stalemate') {
      const king = finish.targets[0]?.square, hand=new Chess(move.after);
      const checkers=king?hand.attackers(king,move.color):[];
      arrows=checkers.slice(0,2).map(s=>arrow(s,king,'Checks'));
      const squares=finish.attackers.map(a=>a.square);
      text ??= move.san+' is '+finish.headline.toLowerCase()+'.';
      // The detailed dovetail lead already explains both blocked flights.
      const explained = picked && finish.id==='dovetail-mate' && squares.length>1 &&
        /diagonal/i.test(text) && /block|obstruct/i.test(text);
      extra = explained ? 'Find the queen’s protector on '+squares[1]+'.' : squares.length>1 ? 'Look at the pieces on '+new Intl.ListFormat('en-AU').format(squares)+'. '+finish.explanation :
        checkers.length ? 'The check comes from '+checkers.join(' and ')+', aimed at the king on '+king+'.' : null;
    } else text ??= finish.explanation;
  } else if (event) {
    demo = eventLine(event,move,moves,index) ?? demo;
    text ??= plan.delivery.fields.tacticalDetail;
    if (event.mechanism==='fork' && plan.requiredAtoms.includes('capture') && !picked) {
      const {reply,payoff}=plan.claims[0].fields;
      extra='For example, after '+reply+', '+payoff+'.';
    } else if (event.mechanism==='discovered-recovery') {
      if (event.lifecycle==='continued') {
        const start=moves[event.continuedFrom-1], answer=moves[event.continuedFrom];
        // The replay guard already verified the entire accepted offer.
        extra='In the game, '+number(answer)+' took the '+moveFields(start).movingPiece+
          ' before '+number(move)+' took the '+moveFields(move).capturedPiece+' on '+move.to+'.';
      } else if (event.status==='verified') {
        const a=event.attacker.slice(-2), b=event.targets.slice(-2);
        arrows=[arrow(a,b,'Attacks')];
        if (!picked && short)
          text=move.san+(move.san.endsWith('+')?' checks and opens ':' opens ')+event.attacker+'’s line to '+b+
            '. After '+event.reply+', '+event.payoff+' recovered the material.';
        else if (move.san.endsWith('+') && !/check/i.test(text)) text=move.san+' gave check. '+text;

      }
    } else if (event.mechanism==='capture-attacker') {
      const fork=board.facts.find(f=>f.id==='fork');
      if (fork && !text.includes(fork.targets[0].square)) text=join(
        cap(describePiece(fork.attackers[0]))+' attacks '+fork.targets.map(describePiece).join(' and ')+'.',text);
    } else if (event.mechanism==='abandoned-defence') {
      text = !picked && event.contrast ? event.detail : text;
      arrows=[];
    } else if (event.mechanism==='interposition') {
      if (board.motif?.id==='interposition') {
        const from=board.motif.targets[0].square;
        extra='The line now stops at '+move.to+', even though the checker is still on '+from+'.';
      }
    } else if (event.mechanism==='pin-break') extra = picked && board.motif?.explanation?.replace(/^\S+ removes the pin on (.+) by taking the king off the line\.$/,'The king steps off the line through $1.');
    if (demo.source==='alternative' || event.lifecycle==='continued') arrows=[];
    if (event.status==='conditional' && !/\b(if|could|can|would|might|illustrated|possible|in this line)\b/i.test(text))
      text='One possible line. '+text;
  } else {
    const opening = plan.claims.find(c=>c.route.startsWith('opening.'));
    const legal = legalEffect(move,moves[index-1]);
    const tactic = board.motif;
    const feature = board.detail;
    if (fact.terminal || fact.ending && !forced) {
      const reason=ordinary();
      if (!reason.silent && !reason.absence) text=reason.text;
    } else if (forced) text=mobility(move);
    else if (fact.adverse && !entry?.provisional) {
      const reason=ordinary();
      text = reason.absence || reason.silent ? null : join(reason.text,text);
      if(!comparison.length && !entry.played?.pv?.length &&
          (reason.scenario==='local-grade'||reason.scenario.startsWith('grade-only-'))) {
        const change=board.effect||legal||feature?.text||changedCoverage(move)[0];
        if(change)extra=change;
      }
    }
    if (!text && opening) text=({enthusiastic:'You can spot the opening here! ',analytical:'This reaches ',
      uninterested:'','uninterested-but-interested':'This position has a name. '})[voice]+opening.fields.openingName+'.';
    if (!text && board.counter) text=move.san+' gets the king out of check and checks the opposing king in turn.';
    if (!text && tactic?.id==='check' && !forced) {
      const after=new Chess(move.after);
      const king=after.board().flat().find(p=>p?.type==='k'&&p.color!==move.color);
      const checkers=after.attackers(king.square,move.color);
      const replies=after.moves();
      if(checkers.length===1&&replies.length)
        text=cap(describePiece({...after.get(checkers[0]),square:checkers[0]}))+
          ' checks the king on '+king.square+'. '+(replies.length===1?'Only '+replies[0]+' is legal.':
            'One legal reply is '+replies[0]+'.');
    }
    if (!text && tactic) text=tactic.explanation;
    if (!text && (move.promotion || move.isEnPassant())) text=board.facts.find(f=>['promotion','en-passant'].includes(f.id))?.explanation;
    if (!text && (move.captured || move.isKingsideCastle() || move.isQueensideCastle())) text=legal;
    if (!text && (board.passer?.squares[0]===move.to || board.block)) {
      text=board.block?.text || board.passer.text.replace('No opposing pawn can stop '+move.to+' from its file or an adjacent file.',
        'The pawn on '+move.to+' has no enemy pawn ahead on its file or an adjacent one.');
    }
    if (!text) {
      text=board.effect || feature?.text || legal;
      if(!text) {
        const changes=changedCoverage(move);
        text=changes.length?changes[Math.floor(hash(plan.episode+voice+viewer)*changes.length)]:mobility(move);
      }
    }
    if (fact.terminal || fact.ending && !forced) {
      arrows=[];
    } else if (comparison.length) {
      const [best,reply]=comparison;
      const reason = reply ? 'One possible reply is '+reply.san+'.' : '';
      const benefit = observeBoard(best).motif?.explanation;
      extra=join(!has('comparison') && !text.includes(best.san) ? 'Compare '+best.san+' instead.' : '',
        benefit || reason);
      demo={moves:comparison,source:'alternative'};
      arrows=[];
    } else if (forced) extra=move.captured ? legal : tactic?.explanation;
    else if (tactic && picked) extra=support(board,move);
    else if (fact.adverse && !entry?.provisional) {
      // Older reports may lack the search metadata for a preferred move.
      // Show a legal reply to the played move without ranking the alternatives.
      const line=lineForReview(move,entry)?.moves;
      if (line?.length>1 && !text.includes(line[1].san)) {
        const response=line[1];
        const replyBoard=observeBoard(response);
        const reason=response.captured ? legalEffect(response,move) :
          replyBoard.motif?.explanation ?? (replyBoard.effect?.includes('attacks') ? replyBoard.effect : null);
        extra=join('After '+move.san+', one possible reply is '+response.san+'.',short?'':reason);
        if (text.length+extra.length+1<=limit) demo={moves:line.slice(0,2),source:'illustration'};
      }
    } else {
      if (has('protected-passer')) extra='The pawn on '+board.passer.squares[1]+' supports '+move.to+'.';
      else if (has('connected-passers')) extra='The other passer is on '+board.passer.squares[1]+'.';
      else if (has('blockade-passer')) extra='The blocked pawn is on '+board.block.squares[0]+'.';
      else if (feature && !has(feature.id) && !text.includes(feature.text) && !tactic && !has('passed-pawn') &&
          !has('protected-passer') && !has('connected-passers')) extra=feature.text;
      else if (board.effect && !has('contact') && !text.includes(board.effect) && !tactic && !feature) extra=board.effect;
      else if (!has('exchange-or-castle') && legal && !text.includes(legal) && !feature && !tactic) extra=legal;
      else if (tactic && tactic.id!=='check' && move.san.endsWith('+') && !text.includes('legal repl')) extra=mobility(move);
    }
    const reply=moves[index+1];
    if (!fact.terminal && !fact.ending && !extra && !comparison.length && !forced && reply?.before===move.after && reply.captured && reply.to===move.to &&
        replay(move,[move.lan,reply.lan])[1]?.san===reply.san) {
      extra='In the game, '+number(reply)+(move.captured?' took back':' captured on '+move.to)+'.';
      if (text.length+extra.length+1<=limit) demo={moves:[move,reply],source:'recorded'};
    }
  }
  if (!prepared.reason && plan.validated && move.captured && !fact.terminal && !fact.ending && !event && !fact.adverse &&
      !extra && !comparison.length && handPhase(new Chess(move.before))!=='Endgame' &&
      handPhase(new Chess(move.after))==='Endgame' && moves.slice(index,index+4).length===4 &&
      moves.slice(index,index+4).every((m,j)=>m.before===moves[index+j-1]?.after && handPhase(new Chess(m.after))==='Endgame'))
    extra='After this capture, the remaining material puts the game in the endgame.';
  if (!prepared.reason && !extra && !forced && !finish && !fact.terminal && !fact.ending && !fact.adverse && !event &&
      plan.validated && !comparison.length && (!picked || !short)) {
    const support=legalEffect(move,moves[index-1]);
    if (!move.captured && support && !text.includes(support) && !board.motif &&
        !board.detail?.text.includes(move.to) && !has('exchange-or-castle')) extra=support;
  }
  if (!prepared.reason && !picked && !extra && !fact.terminal && !fact.ending && !forced && !event && !finish && !fact.adverse && !short && plan.validated) {
    const point=mobility(move);
    if (!text.includes(point) && !point.startsWith('From '+move.to+',') && !point.includes(' moved from ')) extra=point;
  }
  if (extra && !text.includes(extra) && text.length+extra.length+1<=limit) text=join(text,extra);
  const dialogue={...picked,id:picked?.id??'explain/'+plan.mechanism,scenario:picked?.scenario??'explain',
    personality:voice,text};
  if (fact.events.length) dialogue.events=ordinary().events;
  dialogue.trace={...coachTrace(plan,dialogue,decision,resolver?undefined:'local board explanation'),
    demonstration:{source:demo.source,moves:demo.moves.map(m=>m.lan),arrows:arrows.map(a=>a.code)}};
  return {...demo,arrows,dialogue};
}

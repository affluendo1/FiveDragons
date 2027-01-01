'use strict';
import {alg, legal, apply, attacked, pseudo, color} from './rules.js';
export const AuraChoreo=(()=>{
const same=(a,b)=>a&&b&&a.f===b.f&&a.t===b.t&&(a.pr||'')===(b.pr||'');
const uci=m=>alg(m.f)+alg(m.t)+(m.pr||'');
const fromUci=(s,v)=>legal(s).find(m=>uci(m)===v);
function clockMs(v){if(!v)return null;const a=v.trim().split(':').map(Number);if(a.some(n=>!Number.isFinite(n)||n<0))return null;return Math.round(a.reduce((t,n)=>t*60+n,0)*1000);}
function annotate(raw,game){
 let clean=raw.replace(/\[[^\]\n]*\]/g,m=>m.startsWith('[%')?m:' ').replace(/;([^\n]*)/g,'{$1}');
 // Remove nested PGN variations, retaining main-line brace annotations.
 let depth=0,comment=false,main='';for(let ch of clean){if(ch==='{')comment=true;if(!comment&&ch==='('){depth++;continue;}if(!comment&&ch===')'){depth=Math.max(0,depth-1);continue;}if(!depth)main+=ch;if(ch==='}')comment=false;}
 const toks=main.match(/\{[^}]*\}|[^\s{}]+/g)||[];let i=-1;const rows=game.moves.map(()=>({}));
 for(let tok of toks){if(tok[0]==='{'){if(i<0||i>=rows.length)continue;for(let k of ['clk','emt']){const m=tok.match(new RegExp('\\[%'+k+'\\s+([^\\]]+)\\]','i'));if(m)rows[i][k]=clockMs(m[1]);}continue;}
 tok=tok.replace(/^\d+\.(?:\.\.)?/,'');if(!tok||/^\$\d+$/.test(tok)||['1-0','0-1','1/2-1/2','*','...','e.p.'].includes(tok))continue;i++;}
 let tc=String(game.tags.TimeControl||'').match(/^(\d+)(?:\+(\d+))?$/),base=tc?+tc[1]*1000:180000,inc=tc?+(tc[2]||0)*1000:0;
 const previous={w:tc?base:null,b:tc?base:null};rows.forEach((r,j)=>{let c=game.moves[j].c;r.elapsed=r.emt??(r.clk!=null&&previous[c]!=null?Math.max(0,previous[c]+inc-r.clk):null);if(r.clk!=null)previous[c]=r.clk;else if(previous[c]!=null&&r.elapsed!=null)previous[c]=Math.max(0,previous[c]+inc-r.elapsed);else previous[c]=null;});
 game.clock={base,inc,known:!!tc,rows};return game;
}
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function seedFor(g,side){return [...g.moves.map(uci).join('')+side].reduce((v,c)=>Math.imul(v^c.charCodeAt(0),16777619),2166136261);}
// Milliseconds at the first highlighted frame of each move (30 fps).
// Local highlights change on release, remote ones at the start of the slide.
const releases=[1000,2967,5267,7367,9767,13200,16033,19067,22133,25767,30400,37633];
const replies=[1967,4033,6400,8333,11167,14767,17667,20667,23667,27400,33567];
function referenceTime(g,i,opt,rand){
 const own=g.moves[i].c===opt.side,k=Math.floor(i/2);
 const remoteSlide=j=>g.moves[j]?.castle?300:115;
 const scale=own?opt.reaction/500:opt.think/1500;
 // For longer games, vary the middle-game intervals and keep long pauses rare.
 const j=k<replies.length||own&&k===replies.length?k:
  rand()<.09?replies.length-1:2+Math.floor(rand()*8);
 const wait=own?releases[j]-(j?replies[j-1]:0):replies[j]-releases[j];
 const adjust=own?(i?-remoteSlide(i-1):0):remoteSlide(i);
 return Math.max(65,Math.round(wait*scale+adjust-(i===0?600:0)));
}
function timing(g,opt){let rand=rng(seedFor(g,opt.side));return g.moves.map((m,i)=>{
 if(opt.reference&&m.c===opt.side)return referenceTime(g,i,opt,rand);
 if(m.c===opt.side){
  const roll=rand(),v=rand(),forced=legal(g.states[i]).length===1;
  const quickChance=forced?.98:opt.hyper?.9:i<6?.83:.76;
  if(opt.relaxed){
   const factor=forced?.55+v*.3:.54+v*.74;
   return Math.max(65,Math.round(opt.reaction*factor+(roll>.93&&!forced?140+v*210:0)));
  }
  if(opt.hyper)return roll<quickChance?Math.max(65,Math.round(opt.reaction*(.35+v*.65))):Math.round(260+v*360);
  if(roll<quickChance)return Math.max(85,Math.round(opt.reaction*(.55+v*1.45)));
  if(roll<quickChance+.19)return Math.round(420+v*560+opt.reaction*.2);
  return Math.round(1000+v*1450+opt.reaction*.15);
 }
 let historical=opt.clocks?g.clock?.rows[i]?.elapsed:null;if(historical!=null)return Math.max(33,historical);
 if(opt.reference)return referenceTime(g,i,opt,rand);
 const take=!!g.states[i].b[m.t]||m.ep;if(opt.relaxed){
  // Obvious exchanges tend to be quick, quiet positions get a longer tail.
  const r=rand(),factor=take?.50+.65*r:.68+.62*r+.72*r**5;
  return Math.max(140,Math.round(opt.think*factor));
 }
 const multiple=take?.48+rand()*.75:.35+Math.pow(rand(),.7)*1.65;
 return Math.max(110,Math.round(opt.think*multiple*(opt.hyper?.42:1)));
 });}
function fen(s,i){let rows=[];for(let r=0;r<8;r++){let line='',n=0;for(let c=0;c<8;c++){let p=s.b[r*8+c];if(p){if(n)line+=n;n=0;line+=p;}else n++;}if(n)line+=n;rows.push(line);}return rows.join('/')+' '+s.turn+' '+(s.rights||'-')+' '+(s.ep>=0?alg(s.ep):'-')+' 0 '+(Math.floor(i/2)+1);}
const value=p=>p?({p:1,n:3,b:3,r:5,q:9,k:0}[p.toLowerCase()]||0):0;
function lineFeatures(state,line){
 let s=state,checks=0,captures=0,material=0,forks=0,pins=0;
 for(const u of (line?.pv||[]).slice(0,5)){
  const m=fromUci(s,u);if(!m)break;const victim=value(s.b[m.t])||(m.ep?1:0);
  if(victim){captures++;material+=victim;}
  const next=apply(s,m);if(attacked(next,next.b.indexOf(next.turn==='w'?'K':'k'),s.turn))checks++;
  const moved=next.b[m.t],kind=moved?.toLowerCase(),enemy=next.turn;
  const threats=pseudo({...next,turn:s.turn},true).filter(x=>x.f===m.t&&next.b[x.t]&&color(next.b[x.t])===enemy&&(next.b[x.t].toLowerCase()==='k'||value(next.b[x.t])>=3));
  if(new Set(threats.map(x=>x.t)).size>=2)forks++;
  if('brq'.includes(kind||'_')){
   const dirs=[...(kind!=='r'?[[1,1],[-1,1],[1,-1],[-1,-1]]:[]),...(kind!=='b'?[[1,0],[-1,0],[0,1],[0,-1]]:[])];
   for(const [dx,dy] of dirs){
    let front=null;
    for(let x=m.t%8+dx,y=(m.t>>3)+dy;x>=0&&x<8&&y>=0&&y<8;x+=dx,y+=dy){
     const q=next.b[y*8+x];if(!q)continue;if(color(q)!==enemy)break;
     if(!front){if(q.toLowerCase()==='k')break;front=q;continue;}
     if(q.toLowerCase()==='k'||value(q)>value(front))pins++;break;
    }
   }
  }
  s=next;
 }
 return {checks,captures,material,forks,pins,forcing:checks>0||material>=3||captures>=2||forks>0||pins>0};
}
function reviewPosition(s,p,i){
 const lines=p.lines,top=lines[0],other=lines[1],features=lines.map(l=>lineFeatures(s,l));
 const played=lines.find(l=>l.pv[0]===uci(p.m))||p.playedLine;
 const gap=other?score(top)-score(other):Infinity;
 const developed=i>=10, tactical=features.some(f=>f.forcing);
 const serious=features.some(f=>f.checks>=2||f.material>=5||f.captures>=2||f.forks>0);
 const close=other&&gap<=95&&Math.abs(score(top))<800;
 // Avoid ordinary opening choices and forced recaptures; require an actual
 // engine-verified decision between moves or a tactical continuation.
 const complex=!!(lines.length>=2&&((developed&&tactical&&close)||(developed&&serious&&gap<=190)||(!developed&&serious&&close&&i>=6)));
 return {complex,tactical,serious,gap,playedLoss:played&&top?Math.max(0,score(top)-score(played)):null,features};
}
function score(line){return line?.score?.type==='mate'?(line.score.value>0?100000-line.score.value:-100000-line.score.value):line?.score?.value??0;}
async function analyse(g,opt,signal,onProgress){
 const plans=g.moves.map((m,i)=>({m,legal:legal(g.states[i]).filter(x=>x.f===m.f),lines:[],prem:false,queued:null,arrow:null,mark:null}));
 const durations=timing(g,opt);let engineOK=false,engineError='',rows=[];
 if(opt.engine){
  try{
   const {study}=await import('./analysis.js');
   rows=await study(fen(g.states[0],0),g.moves.map(uci),[+g.tags.WhiteElo||0,+g.tags.BlackElo||0],signal,onProgress);
   engineOK=true;
  }catch(e){if(signal.aborted)throw e;engineError=e.message;console.warn(e);}
 }
 const random=rng(seedFor(g,opt.side)^0xA57C2);
 for(let i=0;i<plans.length;i++){
  const p=plans[i];p.seed=random();
  if(!rows[i])continue;
  Object.assign(p,rows[i]);p.review=reviewPosition(g.states[i],p,i);
  const {actual,alternatives,findings}=p.evidence;
  if(actual||alternatives.length||findings.length)p.review.tactical=true;
  if(actual||findings.length||alternatives.some(e=>e.status==='engine-supported'))p.review.serious=true;
  const ideas=new Set(alternatives.map(e=>e.code));
  p.lines.forEach((l,j)=>{if(ideas.has(l.pv[0]))p.review.features[j].forcing=true;});
 }
 // Only genuine recaptures earn a premove. Quiet development, checks,
 // and forced non-captures still use a continuous cross-turn gesture.
 let lastCue=-99,lastMiss=-99,lastGuess=null;
 function choices(plan,state,actual){
  if(!plan.review?.complex&&!plan.review?.serious)return [];
  const possible=legal(state).filter(x=>!same(x,actual)),top=plan.lines[0];
  const ideas=new Set(plan.evidence.alternatives.map(e=>e.code));
  return plan.lines.filter((line,j)=>score(top)-score(line)<=180&&
    (plan.review.features[j]?.forcing||plan.review.serious))
    .sort((a,b)=>Number(ideas.has(b.pv[0]))-Number(ideas.has(a.pv[0])))
    .map(l=>possible.find(m=>uci(m)===l.pv[0])).filter(Boolean);
 }
 let lastInspection=-99;
 for(let i=0;i<plans.length;i++){
  const p=plans[i];if(p.m.c!==opt.side)continue;
  p.allLegal=legal(g.states[i]);
  if((p.review?.complex||p.review?.serious)&&i>=6&&i-lastInspection>=8&&p.seed<.82){
   p.consider=choices(p,g.states[i],p.m);
   if(p.consider.length){lastInspection=i;
    if(!opt.reference&&opt.explore&&(!opt.relaxed||!opt.anticipate))durations[i]=Math.max(durations[i],Math.round((opt.hyper?500:780)+p.seed*(opt.hyper?280:650)));
   }
  }
 }
 for(let i=0;i<plans.length;i++){
  const p=plans[i],m=p.m,s=g.states[i],d=durations[i];
  if(m.c===opt.side)continue;
  const next=plans[i+1],n=next?.m,prior=plans[i-1];
  if(next&&n.c===opt.side&&opt.anticipate){
   p.upcoming=n;
   const waitState={...s,turn:opt.side,ep:-1};
   p.waitDots=legal(waitState).filter(x=>x.f===n.f);
   p.waitLegal=legal(waitState);
   // Only alternatives legal on the displayed board may be inspected.
   p.consider=next.consider?.length?choices(next,waitState,n):[];
   const victim=s.b[m.t],recapture=!!victim&&color(victim)===opt.side&&n.t===m.t&&!!s.b[n.f]&&color(s.b[n.f])===opt.side;
   const predicted=p.lines.find(x=>x.pv[0]===uci(m)),reply=next.lines.find(x=>x.pv[0]===uci(n));
   const forced=legal(g.states[i+1]).length===1;
   const goodReply=predicted?.pv[1]===uci(n)||reply&&score(next.lines[0])-score(reply)<=90||forced;
   // A declined trade is a branch of the review, never part of the game.
   if(opt.premove&&!n.castle&&prior&&p.lines.length){
    const priorLine=prior.lines.find(l=>l.pv[0]===uci(prior.m))||prior.playedLine;
    if(recapture&&goodReply&&(predicted||prior.m.t===m.t||value(victim)>=3))p.queued=n;
    else if(!recapture&&i-lastMiss>=6){
     const branches=p.lines.filter(l=>score(p.lines[0])-score(l)<=110).map(l=>l.pv);
     if(priorLine)branches.push(priorLine.pv.slice(1));
     for(const [capture,reply] of branches){
      if(!reply||capture===uci(m))continue;
      const take=fromUci(s,capture);
      if(!take||!s.b[take.t]||g.states[i+1].b[take.t]!==s.b[take.t])continue;
      if(take.t!==prior.m.t&&value(s.b[take.t])<3)continue;
      const back=fromUci(apply(s,take),reply);
      if(!back||back.t!==take.t||!s.b[back.f]||back.pr||same(back,lastGuess))continue;
      lastGuess=back;p.queued=back;p.failed=true;lastMiss=i;break;
     }
    }
    if(p.queued){
     p.queueDots=p.waitLegal.filter(x=>x.f===p.queued.f);
     p.fixedTime=opt.clocks&&g.clock?.rows[i]?.elapsed!=null;
    }
   }
  }
  // Sparse, own-side annotations. A candidate continuation must be legal in
  // the engine's concrete line and have an actual tactical point.
  if(!opt.arrows||p.queued||i-lastCue<7||i<6)continue;
  const line=prior?.lines.find(x=>x.pv[0]===uci(prior.m))||prior?.playedLine, alternatives=prior?.lines||[];
  const verified=next?.evidence?.actual;
  let candidate=verified&&verified.code===uci(n)&&s.b[n.f]&&color(s.b[n.f])===opt.side?n:null,material=0;
  if(!candidate&&line?.pv[1]&&line.pv[2]){
   const response=fromUci(s,line.pv[1]),after=response&&apply(s,response),follow=after&&fromUci(after,line.pv[2]);
   if(follow&&s.b[follow.f]&&color(s.b[follow.f])===opt.side&&s.b[follow.f]===after.b[follow.f]){
    const target=after.b[follow.t],check=attacked(apply(after,follow),apply(after,follow).b.indexOf(opt.side==='w'?'k':'K'),opt.side);
    material=target?({p:1,n:3,b:3,r:5,q:9,k:0}[target.toLowerCase()]||0):0;
    const gap=alternatives.length>1?score(alternatives[0])-score(alternatives[1]):0;
    if(material>=3||check&&(gap>=70||line.score?.type==='mate'))candidate=follow;
   }
  }
  // A tricky upcoming own move can be sketched before the drag, provided
  // it is a verified principal-variation candidate and the board permits it.
  if(!candidate&&next&&n&&next.lines.length&&s.b[n.f]&&color(s.b[n.f])===opt.side){
   const result=next.lines.find(x=>x.pv[0]===uci(n)),target=g.states[i+1].b[n.t];
   const gap=next.lines.length>1?score(next.lines[0])-score(next.lines[1]):0;
   const value=target?({p:1,n:3,b:3,r:5,q:9,k:0}[target.toLowerCase()]||0):0;
   const played=result||next.playedLine;
   if(played&&(value>=3||/[+#]/.test(n.san))&&(next.review?.tactical||gap>=75||/[#]/.test(n.san)))candidate=n;
  }
  if(candidate){p.arrow=candidate;p.mark=candidate.t;p.highlightOnly=p.seed<.27;lastCue=i;
   const historical=opt.clocks&&g.clock?.rows[i]?.elapsed!=null;
   if(!historical&&!opt.reference)durations[i]=Math.max(durations[i],opt.hyper?440:650);
  }
 }
 return {plans,durations,engineOK,engineError};
}
function curve(a,b,t,seed=0){t=Math.max(0,Math.min(1,t));const u=t*t*(3-2*t),dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,bend=Math.min(36,d*.17)*(seed<.5?-1:1)*Math.sin(Math.PI*u),wobble=Math.sin(u*Math.PI*3)*Math.sin(Math.PI*u)*Math.min(3,d*.02);return{x:a.x+dx*u-dy/d*bend+dx/d*wobble,y:a.y+dy*u+dx/d*bend+dy/d*wobble};}
function offset(p,seed){return{x:p.x+(seed-.5)*9,y:p.y+(Math.cos(seed*27))*4};}
// A gesture is one continuous path with times relative to the instant
// the opponent releases their piece (zero). The identical path is sampled
// by both half-moves, so the cursor never resets at the ply boundary.
const distance=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
// Cursor velocity is in board-space pixels per millisecond. Every gesture
// uses the same baseline, including piece pickups, arrows and rejected moves.
// Short, gentle arcs preserve speed instead of easing from zero at every stop.
function cursorSpeed(opt){return (opt.hyper?1.45:opt.relaxed?.82:1.04)*Math.max(.55,Math.min(1.55,Math.sqrt(180/Math.max(80,opt.glide||180))));}
function cursorCurve(a,b,t,seed=.5){
 t=Math.max(0,Math.min(1,t));const u=t-.008*Math.sin(2*Math.PI*t),dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,bend=Math.min(26,d*.09)*(seed<.5?-1:1)*Math.sin(Math.PI*u);
 return{x:a.x+dx*u-dy/d*bend,y:a.y+dy*u+dx/d*bend};
}
function travelTime(a,b,speed){return Math.max(1,distance(a,b)/speed);}
function linear(a,b,u){return{x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u};}
const unit=t=>Math.max(0,Math.min(1,t));
const glideOut=t=>1-(1-unit(t))**2;
function castleFrame(m,t,point){
 // The rook gets a head start, crossing in front as the king accelerates.
 const f=(m.f>>3)*8+(m.castle===1?7:0),u=unit((t*300-45)/205);
 return {king:u*u*(3-2*u),rook:{f,pos:linear(point(f),point(m.f+m.castle),1-(1-unit(t*300/240))**3)}};
}
function gestureSample(g,ms,point,waiting){
 let cp=g.start,selection=null,dots=[],held=null;
 if(ms<g.startAt){
  if(g.settle)cp=cursorCurve(g.settle.from,g.start,(ms-g.settle.at)/g.settle.duration,g.seed);
  return{cursor:cp,selection,dots,held};
 }
 if(ms<g.selectAt)cp=cursorCurve(g.start,g.source,(ms-g.startAt)/Math.max(1,g.selectAt-g.startAt),g.seed);
 else if(ms<g.dragAt){cp=g.source;selection=g.m.f;dots=waiting?g.waitDots:g.legal;}
 else{
  const t=unit((ms-g.dragAt)/Math.max(1,g.dropAt-g.dragAt));
  if(g.m.castle)cp=linear(g.source,g.target,castleFrame(g.m,t,point).king);
  else if(g.reference){
   // Brief pickup and release with a steady middle stroke.
   const u=unit((t-.055)/.85);
   cp=cursorCurve(g.source,g.target,u-.065*Math.sin(2*Math.PI*u),g.seed);
  }else cp=cursorCurve(g.source,g.target,t,g.seed);selection=g.m.f;dots=waiting?g.waitDots:g.legal;
  if(g.useDrag)held={f:g.m.f,pos:{x:cp.x-g.grab.x,y:cp.y-g.grab.y}};
 }
 return{cursor:cp,selection,dots,held};
}
function makeGesture(own,start,available,existing,opt,point,waitingDots=[]){
 const source=offset(point(own.m.f),own.seed),target=offset(point(own.m.t),1-own.seed);
 if(opt.reference||own.m.castle){
  const a=point(own.m.f),b=point(own.m.t);
  target.x=source.x+b.x-a.x;target.y=source.y+b.y-a.y;
 }
 const base=cursorSpeed(opt),reaction=Math.max(65,existing),pick=9+Math.round(own.seed*9);
 const length=distance(start,source)+distance(source,target);
 // Match approach and drag speed. Use at most a small adjustment to take
 // advantage of a short opponent turn; never stretch only the approach.
 const wanted=length/Math.max(1,available+reaction-pick);
 const speed=Math.max(base*.89,Math.min(base*1.05,wanted));
 const approach=travelTime(start,source,speed),dragDuration=own.m.castle?300:opt.reference?(155+distance(source,target)*.56)*Math.sqrt(opt.glide/180):travelTime(source,target,speed),travel=approach+pick+dragDuration;
 // End at the requested reaction time if the distance permits. If not,
 // extend the move instead of suddenly accelerating the pointer.
 const dropAt=Math.max(reaction,travel-available,own.m.castle?dragDuration:0);
 let startAt=dropAt-travel,settle=null;
 const selectAt=startAt+approach,dragAt=selectAt+pick;
 // Slip off the last drop towards the next pickup, then finish the reach
 // near the opponent's release. Keep both strokes at the same hand speed.
 if(available>0&&startAt+available>225&&approach>65){
  const rest=cursorCurve(start,source,Math.min(.82,(65+own.seed*75)/distance(start,source)),own.seed);
  settle={from:start,at:-available+32,duration:travelTime(start,rest,speed)};
  if(opt.reference){
   settle.at+=60;settle.duration=Math.min(startAt-settle.at,settle.duration*2.2);
  }else if(opt.relaxed){
   // Spread the first reach over spare opponent time, keeping the drag quick.
   const slack=startAt+available;
   settle.at+=Math.min(145,slack*.12);
   settle.duration+=Math.min(175,slack*.25,settle.duration);
  }
  start=rest;startAt=selectAt-travelTime(start,source,speed);
 }
 return {reference:opt.reference,m:own.m,settle,start,source,target,seed:own.seed,startAt,selectAt,dragAt,dropAt,grab:{x:source.x-point(own.m.f).x,y:source.y-point(own.m.f).y},useDrag:opt.drag&&(opt.reference||!!own.m.castle||own.seed>.06),legal:own.legal,waitDots:waitingDots};
}
// A rejected move is lifted and dragged partway; release sends the piece
// independently back to its origin while the mouse sets off for the real move.
function inspection(plan,start,budget,point,waiting=false,opt={}){
 const candidates=plan.consider||[],all=waiting?plan.waitLegal:plan.allLegal;
 if(!candidates.length||!all?.length||budget<250)return null;
 const pick=candidates.find(m=>m.f!==plan.m.f)||candidates[0],origin=point(pick.f),source=offset(origin,plan.seed),destination=point(pick.t);
 const target=cursorCurve(source,destination,.48+plan.seed*.14,plan.seed),speed=cursorSpeed(opt),approach=travelTime(start,source,speed);
 const dwell=24+plan.seed*24,hover=travelTime(source,target,speed),end=approach+dwell+hover;
 if(end>budget)return null;
 return {start,source,target,approach,dwell,hover,end,returnTime:150,origin,move:pick,dots:all.filter(m=>m.f===pick.f),seed:plan.seed};
}
function viewInspection(x,ms){
 if(ms<x.approach)return {cursor:cursorCurve(x.start,x.source,ms/x.approach,x.seed),selection:null,dots:[],held:null};
 if(ms<x.approach+x.dwell)return {cursor:x.source,selection:x.move.f,dots:x.dots,held:null};
 if(ms<x.end){const cp=cursorCurve(x.source,x.target,(ms-x.approach-x.dwell)/x.hover,x.seed);return {cursor:cp,selection:x.move.f,dots:x.dots,held:{f:x.move.f,pos:{x:cp.x-x.source.x+x.origin.x,y:cp.y-x.source.y+x.origin.y}}};}
 return {cursor:x.target,selection:null,dots:[],held:null};
}
function snapback(trial,ms){
 if(!trial||ms<trial.end||ms>=trial.end+trial.returnTime)return null;
 const from={x:trial.target.x-trial.source.x+trial.origin.x,y:trial.target.y-trial.source.y+trial.origin.y};
 return {f:trial.move.f,pos:curve(from,trial.origin,(ms-trial.end)/trial.returnTime,trial.seed)};
}
function prepare(result,opt,point,home){
 let end=home();
 for(let i=0;i<result.plans.length;i++){
  const p=result.plans[i],m=p.m,d=result.durations[i],own=m.c===opt.side;
  p.start=end;p.source=offset(point(m.f),p.seed);p.target=offset(point(m.t),1-p.seed);
  if(own){
   if(p.prem){p.end=end;}
   else{if(!p.gesture){
    let anchor=end,reserve=0;
    if(opt.explore&&d>=500){
     const trial=inspection(p,end,d-220,point,false,opt);
     if(trial){p.inspection=trial;anchor=trial.target;reserve=trial.end;}
    }
    p.gesture=makeGesture(p,anchor,i===0&&opt.anticipate&&!reserve?600:0,Math.max(70,d-reserve),opt,point);
    if(reserve){p.gesture.startAt+=reserve;p.gesture.selectAt+=reserve;p.gesture.dragAt+=reserve;p.gesture.dropAt+=reserve;}
    result.durations[i]=p.gesture.dropAt;
   }p.end=p.gesture.target;}
  }else{
   let anchor=end,reserve=0;const next=result.plans[i+1];p.end=end;
   if(p.arrow){
    const arrowTo=offset(point(p.arrow.t),1-p.seed),arrowFrom=p.highlightOnly?arrowTo:offset(point(p.arrow.f),p.seed);
    const speed=cursorSpeed(opt),approach=travelTime(end,arrowFrom,speed);
    const tracing=p.highlightOnly?45:travelTime(arrowFrom,arrowTo,speed);
    reserve=approach+tracing+85;
    if(d<reserve+30){p.arrow=null;p.mark=null;p.highlightOnly=false;reserve=0;}
    else{p.annotation={from:arrowFrom,to:arrowTo,approach,tracing,end:reserve};anchor=arrowTo;p.end=anchor;}
   }
   if(p.queued&&next){
    const source=offset(point(p.queued.f),next.seed),target=offset(point(p.queued.t),1-next.seed),speed=cursorSpeed(opt);
    const approach=travelTime(end,source,speed),pickup=approach+22,finish=pickup+travelTime(source,target,speed);
    const needed=Math.ceil(finish+(opt.hyper?78:145));
    if(needed<=d||(!p.fixedTime&&needed<=(opt.hyper?530:980))){
     result.durations[i]=Math.max(d,needed);
     // Let the hand clear the queued square while both tints remain.
     const spare=result.durations[i]-finish;
     const rest=spare>185?cursorCurve(target,source,Math.min(.6,64/distance(target,source)),p.seed):target;
     p.queue={source,target,approach,pickup,finish,rest,clearTime:travelTime(target,rest,speed)};
     p.end=rest;
     next.consider=[];
     if(p.failed){
      next.gesture=makeGesture(next,rest,0,Math.max(80,opt.reaction*.75),opt,point);
      result.durations[i+1]=next.gesture.dropAt;
     }else{
      next.prem=true;result.durations[i+1]=50+Math.round(next.seed*35);
     }
    }else{p.queued=null;p.failed=false;}
   }
   if(!p.queue&&p.upcoming&&next&&opt.anticipate){
    if(opt.explore&&!p.annotation&&d>=420){
     const trial=inspection(p,anchor,d-(opt.relaxed?Math.max(310,travelTime(point(next.m.f),point(next.m.t),cursorSpeed(opt))):110),point,true,opt);
     if(trial){p.inspection=trial;anchor=trial.target;reserve=trial.end;p.end=anchor;next.consider=[];}
    }
    // If an alternative couldn't fit on the waiting turn, animate it on
    // the player's own turn instead, using that turn's extra think time.
    if(!next.consider?.length||!opt.explore||p.inspection||result.durations[i+1]<500){
     const g=makeGesture(next,anchor,Math.max(0,d-reserve),result.durations[i+1],opt,point,p.waitDots);
     p.previewGesture=g;next.gesture=g;result.durations[i+1]=g.dropAt;
     p.end=gestureSample(g,0,point,true).cursor;
    }else{
     // Start easing toward the alternate piece as the opponent thinks.
     const target=offset(point(next.consider[0].f),next.seed),travel=travelTime(anchor,target,cursorSpeed(opt));
     const time=Math.min(travel,Math.max(0,d-reserve));const reached=cursorCurve(anchor,target,time/travel,next.seed);
     p.look={from:anchor,to:target,start:reserve,end:reserve+travel};p.end=reached;
    }
   }
  }
  end=p.end;
 }
 return result;
}
function rawScene(result,i,t,opt,point,home){
 const p=result?.plans[i],previous=result?.plans[i-1],fallback=previous?.end||home();if(!p)return{cursor:fallback};
 const m=p.m,d=result.durations[i],ms=t*d,own=m.c===opt.side;
 let cp=p.start,selection=null,dots=[],arrows=[],marks=[],queued=null,movepos=null,held=null,returning=null;
 if(own){
  returning=snapback(p.inspection,ms)||snapback(previous?.inspection,ms+(result.durations[i-1]||0));
  if(p.prem){queued=m;movepos=linear(point(m.f),point(m.t),glideOut(t));}
  else if(p.gesture){
   const shot=p.inspection&&ms<p.gesture.startAt?viewInspection(p.inspection,ms):gestureSample(p.gesture,ms,point,false);cp=shot.cursor;selection=shot.selection;dots=shot.dots;held=shot.held;
   // Click-to-move uses a short piece glide on release, rather than dragging.

  }
 }else{
  if(p.inspection){const shot=viewInspection(p.inspection,ms);cp=shot.cursor;selection=shot.selection;dots=shot.dots;held=shot.held;returning=snapback(p.inspection,ms);}
  if(p.annotation){
   const a=p.annotation;
   if(ms<a.approach)cp=cursorCurve(p.start,a.from,ms/a.approach,p.seed);
   else if(ms<a.approach+a.tracing){const phase=(ms-a.approach)/a.tracing;cp=cursorCurve(a.from,a.to,phase,p.seed);if(!p.highlightOnly)arrows=[{...p.arrow,partial:phase}];}
   else{cp=a.to;if(p.highlightOnly)marks=[p.mark];else arrows=[p.arrow];}
  }
  if(p.look&&ms>=p.look.start)cp=cursorCurve(p.look.from,p.look.to,(ms-p.look.start)/Math.max(1,p.look.end-p.look.start),p.seed);
  if(p.queue){
   const q=p.queue;if(ms<q.approach)cp=cursorCurve(p.start,q.source,ms/q.approach,p.seed);
   else if(ms<q.finish){
    selection=p.queued.f;dots=p.queueDots;
    cp=cursorCurve(q.source,q.target,(ms-q.pickup)/(q.finish-q.pickup),p.seed);
    if(opt.drag&&ms>=q.pickup){
     const origin=point(selection);
     held={f:selection,pos:{x:origin.x+cp.x-q.source.x,y:origin.y+cp.y-q.source.y}};
    }
   }
   else{cp=cursorCurve(q.target,q.rest,(ms-q.finish-45)/q.clearTime,p.seed);queued=p.queued;}
  }else if(p.previewGesture){
   const relative=ms-d,g=p.previewGesture;
   if(relative>=(g.settle?.at??g.startAt)){const shot=gestureSample(g,relative,point,true);cp=shot.cursor;selection=shot.selection;dots=shot.dots;held=shot.held;if(shot.selection!=null){arrows=[];marks=[];}}
  }
 }
 let rook=null;
 const slide=Math.min(d,m.castle?300:opt.relaxed?195:115);
 const phase=1+(ms-d)/slide;
 if(phase>=0&&m.castle){
  const motion=castleFrame(m,phase,point);rook=motion.rook;
  if(!held||held.f!==m.f)movepos=linear(point(m.f),point(m.t),motion.king);
 }else if(phase>=0&&(!own||p.gesture&&!p.gesture.useDrag)){
  movepos=linear(point(m.f),point(m.t),glideOut(phase));
 }
 if(held&&returning?.f===held.f)returning=null;
 return{cursor:cp,selection,dots,arrows,marks,queued,movepos,held,returning,rook};
}
// Symmetric shutter around the requested time. Sample across turns so
// a change of direction rounds off without lagging behind the click.
const kernel=Array.from({length:17},(_,j)=>Math.exp(-.5*((j-8)/3.1)**2));
const totalWeight=kernel.reduce((a,b)=>a+b,0);
function scene(result,i,t,opt,point,home){
 const frame=rawScene(result,i,t,opt,point,home);
 if(!result?.plans[i])return frame;
 const ds=result.durations,step=8*Math.min(1,1.3/cursorSpeed(opt));
 let x=0,y=0;
 for(let j=0;j<kernel.length;j++){
  let k=i,ms=t*ds[i]+(j-8)*step;
  while(ms<0&&k>0)ms+=ds[--k];
  while(ms>ds[k]&&k+1<ds.length)ms-=ds[k++];
  if(k===0&&!(opt.anticipate&&result.plans[0].m.c===opt.side))ms=Math.max(0,ms);
  const pos=j===8?frame.cursor:rawScene(result,k,Math.min(1,ms/ds[k]),opt,point,home).cursor;
  x+=kernel[j]*pos.x;y+=kernel[j]*pos.y;
 }
 const cursor={x:x/totalWeight,y:y/totalWeight};
 if(frame.held){
  frame.held.pos.x+=cursor.x-frame.cursor.x;
  frame.held.pos.y+=cursor.y-frame.cursor.y;
 }
 frame.cursor=cursor;
 return frame;
}
let cursorArt=null;
async function loadCursor(){try{let b=await (await fetch('aura/cursor/default.xcursor')).arrayBuffer();let v=new DataView(b);let n=v.getUint32(12,true),pos=0;for(let i=0;i<n;i++)if(v.getUint32(16+i*12+4,true)===24){pos=v.getUint32(16+i*12+8,true);break;}if(!pos)throw Error('Cursor size missing');let w=v.getUint32(pos+16,true),h=v.getUint32(pos+20,true),hotX=v.getUint32(pos+24,true),hotY=v.getUint32(pos+28,true),offset=pos+v.getUint32(pos,true);let c=document.createElement('canvas');c.width=w;c.height=h;let g=c.getContext('2d'),im=g.createImageData(w,h);for(let i=0;i<w*h;i++){let p=v.getUint32(offset+i*4,true),a=p>>>24;im.data[i*4]=a?Math.min(255,((p>>>16)&255)*255/a):0;im.data[i*4+1]=a?Math.min(255,((p>>>8)&255)*255/a):0;im.data[i*4+2]=a?Math.min(255,(p&255)*255/a):0;im.data[i*4+3]=a;}g.putImageData(im,0,0);cursorArt={c,hotX,hotY};}catch(e){console.warn('Cursor asset unavailable',e);}}
function drawCursor(ctx,p){if(!cursorArt)return false;const {c,hotX,hotY}=cursorArt,scale=.88;ctx.drawImage(c,p.x-hotX*scale,p.y-hotY*scale,c.width*scale,c.height*scale);return true;}
return {annotate,timing,analyse,prepare,scene,loadCursor,drawCursor,curve,cursorCurve,cursorSpeed,fen};
})();

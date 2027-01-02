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
// Rounded move times from the recording's scoresheet, in game seconds.
// Reuse the opening rhythm, then sample the quicker middlegame exchanges.
// Do not recreate the long abandoned lines in the recording.
const opponent=[.8,1.4,1.2,1.9,1.3,1.5,1.4,1.2,1.6,2.1,2.6,2,2.7,3,1.2,3.1,2.6,1.3,1.7,1.4,1.5,1.5,1.7,3,1.3];
const local=[.7,.55,.6,1.35,.8,1.2,.8,1.15,.9,1.5,1.1,.7,1.6,.9,1.4,.6,1.4,1.1,.85];
function referenceTime(g,i,opt,rand){
 const own=g.moves[i].c===opt.side,k=Math.floor(i/2),samples=own?local:opponent;
 const seconds=samples[k<9?k:Math.floor(rand()*samples.length)];
 const scale=own?opt.reaction/500:opt.think/1500;
 return Math.max(65,Math.round(seconds*1000*scale));
}
function timing(g,opt){let rand=rng(seedFor(g,opt.side));return g.moves.map((m,i)=>{
 if(opt.ultra&&m.c===opt.side)return savesMate(g,i)?1450:i===0?840:100;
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
// Pick one moment when accepting material allows a concrete punishment.
// A trap often starts with a blunder outside the engine's top three moves.
// Check the played branch, and prove immediate mates directly on the board.
function findTrap(game,plans,side){
 const {states,moves}=game;
 let best=-1,priority=0;
 for(let i=1;i+1<moves.length;i++){
  const capture=moves[i],reply=moves[i+1],s=states[i];
  const offered=value(s.b[capture.t]);
  if(reply.c!==side||offered<3||capture.t===reply.t||reply.castle||reply.pr)continue;
  if(!legal({...s,turn:side,ep:-1}).some(move=>same(move,reply)))continue;
  const after=states[i+2],enemy=after.turn;
  if(!attacked(after,after.b.indexOf(enemy==='w'?'K':'k'),side))continue;
  let rank=0;
  if(!legal(after).length)rank=100;
  else{
   // For a longer combination require the actual continuation to match
   // Stockfish, ending in mate or a verified fork winning more than we gave.
   const next=plans[i+1];
   const line=next.lines.find(l=>l.pv[0]===uci(reply))||next.playedLine;
   if(!line||line.pv[0]!==uci(reply))continue;
   const follows=n=>line.pv.length>=n&&i+n<moves.length&&
    line.pv.slice(0,n).every((code,j)=>code===uci(moves[i+1+j]));
   if(line.score?.type==='mate'&&[2,3].includes(line.score.value)&&follows(2*line.score.value-1)){
    rank=80;
   }else if(follows(3)&&next.evidence?.actual?.code===uci(reply)&&next.review?.playedLoss<=60){
    const won=value(states[i+3].b[moves[i+3].t]);
    const lost=value(after.b[moves[i+2].t]);
    if(won>=offered+lost+2&&score(line)>150)rank=40;
   }
  }
  if(rank&&rank+offered>priority){best=i;priority=rank+offered;}
 }
 return best;
}
// Rank the played replies before planning gestures. A move that still works
// against several likely continuations makes a better queue than a guess.
function selectPremoves(game,plans,opt){
 const chosen=new Set(),options=[];
 if(!opt.anticipate||!opt.premove)return chosen;
 const frequent=opt.frequent,side=opt.side;
 for(let i=0;i+1<plans.length;i++){
  const p=plans[i],next=plans[i+1],m=p.m,n=next.m,s=game.states[i],after=game.states[i+1];
  if(n.c!==side||n.castle||n.pr||!s.b[n.f]||s.b[n.f]!==after.b[n.f])continue;
  if(p.trap){options.push({i,weight:1000});continue;}
  const trade=!!s.b[m.t]&&n.t===m.t;
  const forced=legal(after).length===1;
  const predicted=p.lines.find(l=>l.pv[0]===uci(m));
  const expected=predicted?.pv[1]===uci(n);
  const tactic=next.evidence?.actual?.code===uci(n);
  const loss=next.review?.playedLoss;
  if(!forced&&loss!=null&&loss>(frequent?175:85))continue;
  const known=next.lines.some(l=>l.pv[0]===uci(n));
  const stable=p.lines.filter(l=>{
   const candidate=fromUci(s,l.pv[0]);
   return candidate&&legal(apply(s,candidate)).some(x=>same(x,n));
  }).length;
  const ready=legal({...s,turn:side,ep:-1}).some(x=>same(x,n));
  const reliable=ready&&stable>=Math.min(2,p.lines.length);
  // With analysis disabled or unavailable, restrict queues to simple
  // exchanges, forced responses and safe development in the new preset.
  const safe=reliable&&!attacked(after,n.t,m.c);
  const forcing=forced||trade||expected||tactic;
  if(!forcing&&!(frequent&&reliable&&(known||safe||(loss!=null&&loss<=90))))continue;
  if(!frequent&&!trade&&!forced&&!(expected&&(tactic||known&&next.review?.tactical)))continue;
  const weight=8*trade+7*forced+5*expected+4*tactic+2*known+stable+Number(safe)
   +Number(!!predicted)-(loss??0)/100+p.seed;
  options.push({i,weight});
 }
 const count=plans.filter(p=>p.m.c===side).length;
 const limit=Math.min(count-1,Math.ceil(count*(frequent?.73:.27)));
 for(const {i} of options.sort((a,b)=>b.weight-a.weight)){
  if(chosen.size>=limit)break;
  let adjacent=0;
  for(const dir of [-2,2])for(let j=i+dir;chosen.has(j);j+=dir)adjacent++;
  if(adjacent<(frequent?3:2))chosen.add(i);
 }
 return chosen;
}
async function analyse(g,opt,signal,onProgress){
 const plans=g.moves.map((m,i)=>({m,legal:legal(g.states[i]).filter(x=>x.f===m.f),lines:[],prem:false,queued:null,arrow:null,mark:null}));
 const durations=timing(g,opt);let engineOK=false,engineError='',rows=[];
 if(opt.engine){
  try{
   const {study}=await import('./analysis.js');
   rows=await study(fen(g.states[0],0),g.moves.map(uci),[+g.tags.WhiteElo||0,+g.tags.BlackElo||0],signal,onProgress);
   engineOK=true;
  }catch(e){if(signal?.aborted)throw e;engineError=e.message;rows=e.completed||[];console.warn(e);}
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
 if(opt.ultra){
  let played=0;
  for(const [ply,p] of plans.entries()){
   p.played=played;
   if(p.m.c===opt.side){
    if(savesMate(g,ply))p.finale=true;
    else{p.prem=ply!==0;played++;}
   }
  }
  return {plans,durations,engineOK,engineError,game:g};
 }
 const trap=opt.arrows||opt.premove?findTrap(g,plans,opt.side):-1;
 if(trap>=0)plans[trap].trap=true;
 const chosen=selectPremoves(g,plans,opt);
 let lastCue=-99,lastMiss=-99,lastGuess=null;
 for(let i=0;i<plans.length;i++){
  const p=plans[i],m=p.m,s=g.states[i],d=durations[i];
  if(m.c===opt.side)continue;
  const next=plans[i+1],n=next?.m,prior=plans[i-1];
  if(next&&n.c===opt.side&&opt.anticipate){
   p.upcoming=n;
   const waitState={...s,turn:opt.side,ep:-1};
   p.waitDots=legal(waitState).filter(x=>x.f===n.f);
   p.waitLegal=legal(waitState);
   const victim=s.b[m.t],recapture=!!victim&&color(victim)===opt.side&&n.t===m.t&&!!s.b[n.f]&&color(s.b[n.f])===opt.side;
   if(opt.premove&&!n.castle&&!n.pr){
    const priorLine=prior&&(prior.lines.find(l=>l.pv[0]===uci(prior.m))||prior.playedLine);
    if(chosen.has(i))p.queued=n;
    else if(prior&&opt.declined&&!recapture&&i-lastMiss>=6){
     const branches=p.lines.filter(l=>score(p.lines[0])-score(l)<=110).map(l=>l.pv);
     if(priorLine)branches.push(priorLine.pv.slice(1));
     for(const [capture,reply,response,continuation] of branches){
      if(!reply||capture===uci(m))continue;
      const take=fromUci(s,capture);
      if(!take||!s.b[take.t]||g.states[i+1].b[take.t]!==s.b[take.t])continue;
      if(take.t!==prior.m.t&&value(s.b[take.t])<3)continue;
      const back=fromUci(apply(s,take),reply);
      if(!back||back.t!==take.t||!s.b[back.f]||back.pr||same(back,lastGuess))continue;
      if(response&&continuation){
       const afterBack=apply(apply(s,take),back),answer=fromUci(afterBack,response);
       if(answer){
        const position=apply(afterBack,answer),follow=fromUci(position,continuation);
        if(follow&&afterBack.b[follow.f]===position.b[follow.f]){
         p.follow=follow;p.followDots=legal(position).filter(x=>x.f===follow.f);
        }
       }
      }
      lastGuess=back;p.queued=back;p.failed=true;lastMiss=i;break;
     }
    }
    if(p.queued){
     p.queueDots=p.waitLegal.filter(x=>x.f===p.queued.f);
     p.fixedTime=opt.clocks&&g.clock?.rows[i]?.elapsed!=null;
    }
   }
  }
  if(p.trap&&opt.arrows){
   p.arrow=m;p.mark=m.t;
   p.fixedTime=opt.clocks&&g.clock?.rows[i]?.elapsed!=null;
   lastCue=i;continue;
  }
  // Give the sacrifice a clean board in the lead-up.
  if(opt.arrows&&i<trap&&trap-i<7)continue;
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
 return {plans,durations,engineOK,engineError,game:g};
}
function curve(a,b,t,seed=0){t=Math.max(0,Math.min(1,t));const u=t*t*(3-2*t),dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,bend=Math.min(36,d*.17)*(seed<.5?-1:1)*Math.sin(Math.PI*u),wobble=Math.sin(u*Math.PI*3)*Math.sin(Math.PI*u)*Math.min(3,d*.02);return{x:a.x+dx*u-dy/d*bend+dx/d*wobble,y:a.y+dy*u+dx/d*bend+dy/d*wobble};}
const distance=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
const scale=opt=>(opt.square||80)/80;
function offset(p,seed,amount=1){
 return {x:p.x+(seed-.5)*45*amount,y:p.y+Math.cos(seed*27)*18*amount};
}
function cursorSpeed(opt){
 return scale(opt)*(opt.hyper?1.55:opt.relaxed?.86:1.02)*Math.max(.55,Math.min(1.55,Math.sqrt(180/Math.max(80,opt.glide||180))));
}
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
// Normalised travel measured on the e7-e5 and b8-c6 drags, respectively.
// Interpolate distance separately from lateral correction. This keeps a short
// hesitation inside a single stroke without stopping at every sample.
const pawn=[0,.07,.25,.44,.53,.63,.72,.82,.92,1];
const knight=[0,.035,.12,.25,.43,.62,.80,.91,.97,1];
const reach=[0,.055,.17,.33,.52,.70,.83,.92,.98,1];
function progress(samples,t){
 const f=unit(t)*(samples.length-1),i=Math.floor(f);
 if(i===samples.length-1)return 1;
 // Monotone cubic joins keep velocity continuous at recorded samples.
 const u=f-i,d=samples[i+1]-samples[i];
 const tangent=v=>2*v*d/(v+d);
 const a=i?tangent(samples[i]-samples[i-1]):0;
 const b=i+2<samples.length?tangent(samples[i+2]-samples[i+1]):0;
 return samples[i]+u*(a+u*(3*d-2*a-b+u*(a+b-2*d)));
}
function stroke(a,b,t,seed,profile=reach){
 const u=.88*progress(profile,t)+.12*unit(t),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
 // Give held pieces a single shallow sweep. Keep small aiming corrections
 // and the cursor's empty-handed travel on their original paths.
 const carrying=profile!==reach;
 const arc=Math.sin(Math.PI*u)*Math.min(len*(carrying ? .14 : .115),carrying?60:48);
 const bend=arc*(carrying?(seed<.5?-1:1)*(.32+Math.abs(seed-.5)*1.15)+.11*Math.sin(u*6.28+seed*5)
                        :(seed-.5)*1.8+.22*Math.sin(u*6.28+seed*5));
 return {x:a.x+dx*u-dy/len*bend,y:a.y+dy*u+dx/len*bend};
}
function gestureSample(g,ms,point,waiting){
 let cp=g.start,selection=null,dots=[],held=null;
 if(ms<g.selectAt){
  const k=g.waypoints.findIndex(k=>ms<=k.at);
  if(k>0){
   const a=g.waypoints[k-1],b=g.waypoints[k];
   cp=stroke(a,b,(ms-a.at)/(b.at-a.at),b.seed);
  }
 }else{
  selection=g.m.f;dots=waiting?g.waitDots:g.legal;
  const t=unit((ms-g.dragAt)/Math.max(1,g.dropAt-g.dragAt));
  cp=stroke(g.source,g.target,g.m.castle?castleFrame(g.m,t,point).king:t,g.seed,g.profile);
  // Pickup centres the sprite on the hand, even for an off-centre grab.
  if(g.useDrag)held={f:g.m.f,pos:{...cp}};
 }
 return{cursor:cp,selection,dots,held};
}
function makeGesture(own,start,available,existing,opt,point,waitingDots=[]){
 const seed=own.seed,size=scale(opt),random=rng(Math.floor(seed*2147483647));
 const source=offset(point(own.m.f),seed,size);
 const target=offset(point(own.m.t),random(),size*.84);
 const speed=cursorSpeed(opt),length=distance(source,target)/size;
 const profile=seed<.42?pawn:knight;
 const drag=own.m.castle?300:.94*(opt.reference?175+length*(.95+random()*.7):90+length*.72)*size/speed;
 const pickup=(opt.hyper?14:28)+random()*(opt.reference?63:22);
 const reachTime=(50+distance(start,source)/speed*.78);
 const dropAt=Math.max(existing,reachTime+pickup+drag-available,own.m.castle?drag:0);
 const dragAt=dropAt-drag,selectAt=dragAt-pickup,startAt=-available;
 const slack=Math.max(0,selectAt-startAt-reachTime);
 const waypoints=[{...start,at:startAt}];
 const add=(at,pos)=>waypoints.push({...pos,at,seed:random()});
 // Follow through after release, drift across the board, then settle over
 // the actual piece. Never pick up a candidate from a different line.
 if(slack>105){
  const via=stroke(start,source,.24+random()*.27,seed);
  const amount=Math.min(1,slack/400)*size;
  via.x+=(random()-.5)*85*amount;via.y+=(random()-.5)*72*amount;
  const leave=Math.min(85,slack*.12);
  add(startAt+leave,linear(start,via,Math.min(.12,12/(distance(start,via)||1))));
  const rest=startAt+reachTime*.52+Math.min(260,slack*.38);
  add(rest,via);
  const arrive=selectAt-Math.min(510,slack*.30);
  const close=offset(source,random(),size*Math.min(.52,slack/1200));
  const steps=Math.floor((arrive-rest)/530);
  for(let j=1;j<=steps;j++){
   const u=j/(steps+1),v=linear(via,close,u);
   add(rest+u*(arrive-rest),offset(v,random(),1.19*size));
  }
  add(arrive,close);
 }
 add(selectAt,source);
 return {m:own.m,start,source,target,waypoints,seed,profile,startAt,selectAt,dragAt,dropAt,
  useDrag:opt.drag&&(opt.reference||!!own.m.castle||seed>.06),legal:own.legal,waitDots:waitingDots};
}
function queueMotion(origin,begin,source,target,speed){
 const approach=begin+Math.max(70,travelTime(origin,source,speed)),pickup=approach+32;
 const finish=pickup+Math.max(100,.94*travelTime(source,target,speed));
 return {origin,begin,source,target,approach,pickup,finish};
}
// Trace the capture, tap its target, then reach for the actual reply.
// Budget every leg from the last cursor position. If recorded time is
// short, sacrifice the arrow first, then the mark, never the clock.
function planTrap(p,next,d,opt,point){
 const speed=cursorSpeed(opt),quick=opt.hyper;
 const wait=p.fixedTime?slideTime(p.m,opt,d)+55:quick?210:490;
 const to=point(p.m.t),from=point(p.m.f);
 const source=offset(point(next.m.f),next.seed,scale(opt));
 const target=offset(point(next.m.t),1-next.seed,scale(opt));
 const modes=p.arrow?['arrow','mark','none']:['none'];
 for(const mode of modes){
  const trace=mode==='arrow',show=mode!=='none';
  const start=trace?from:to,origin=show?to:p.start;
  const approach=Math.max(90,travelTime(p.start,start,speed));
  const tracing=trace?Math.max(125,travelTime(from,to,speed)):0;
  const tap=approach+tracing+(trace?85:35);
  const begin=show?tap+(quick?105:185):0;
  const queue=p.queued?queueMotion(origin,begin,source,target,speed):null;
  const needed=Math.ceil((queue?.finish??begin)+(queue?wait:145));
  if(p.fixedTime&&needed>d)continue;
  if(show){
   p.highlightOnly=!trace;
   p.annotation={from:start,to,approach,tracing,tap,end:begin};
  }else p.arrow=null;
  return {anchor:origin,reserve:begin,queue,duration:Math.max(d,needed)};
 }
 // A very short recorded window still permits a normal, unqueued reply.
 p.arrow=null;p.queued=null;
 return {anchor:p.start,reserve:0,queue:null,duration:d};
}
// Walk backwards from actual mate. Every attacking move must keep a
// proven mate, or leave a single forced defence into the proven suffix.
function solvedEnding({game,plans},side){
 const last=plans.length-1;
 if(plans[last]?.m.c!==side||!savesMate(game,last))return Infinity;
 let first=last;
 for(let j=last-2;j>=1;j-=2){
  if(game.states[j-1].b.filter(Boolean).length>8)break;
  const p=plans[j],code=uci(p.m);
  const line=p.lines.find(l=>l.pv[0]===code)||p.playedLine;
  const proven=line?.pv[0]===code&&line.score?.type==='mate'&&line.score.value>0;
  if(!proven&&legal(game.states[j+1]).length!==1)break;
  first=j;
 }
 return first<last?first-1:Infinity;
}
// A recorded conversion can be predictable even when a shallow engine
// search cannot prove the mate yet. Start at the first uninterrupted
// pawn run to a queen against a bare king, on either side.
function promotionFinish(game,side){
 const {moves,states}=game,last=moves.length-1;
 if(moves[last]?.c!==side||!savesMate(game,last))return Infinity;
 const pawn=side==='w'?'P':'p';
 let first=Infinity,nextSquare=null;
 for(let j=last;j>=1;j-=2){
  const board=states[j-1].b,men=board.filter(Boolean);
  if(men.length>8||men.filter(p=>color(p)!==side).length!==1)break;
  const m=moves[j];
  if(board[m.f]===pawn&&m.f%8===m.t%8&&!board[m.t]&&
     (m.pr==='q'||m.t===nextSquare)){
   first=j-1;nextSquare=m.f;
  }else nextSquare=null;
 }
 return first;
}
// Each drag has a deadline on the game timeline. Later drags may cross
// several ply boundaries while earlier premoves execute underneath them.
function planStack(result,i,opt,point,origin){
 const {game,plans,durations}=result,p=plans[i];
 if(!opt.premove||!opt.anticipate||!plans[i+1])return;
 const left=Math.floor((plans.length-i)/2);
 const simple=game.states[i].b.filter(Boolean).length<=8;
 const conversion=i>=result.promotionFrom;
 const ending=conversion||i>=result.solvedFrom;
 const finish=ending&&(opt.frequent||opt.hyper);
 const obvious=j=>{
  const turn=plans[j],reply=plans[j+1],m=reply.m;
  if((reply.review?.playedLoss??0)>100)return false;
  return (!turn.failed&&turn.queued)||legal(game.states[j+1]).length===1||
   (m.t===turn.m.t&&game.states[j].b[m.t])||turn.lines.some(l=>
    l.pv[0]===uci(turn.m)&&l.pv[1]===uci(m))||
   (j<14&&!game.states[j+1].b[m.t]&&/^[NB]/.test(m.san)&&!attacked(game.states[j+1],m.t,turn.m.c));
 };
 const miss=!finish&&p.failed&&p.follow;
 if(!finish&&!miss&&(p.failed||p.arrow||p.trap||(!simple&&!obvious(i))))return;
 // In hyperbullet leave one hand-played reply in each group of five.
 if(!conversion&&opt.hyper&&!opt.frequent&&ending&&left%5===2&&plans[i-1]?.stack){
  p.queued=null;p.failed=false;return;
 }
 // Outside solved sequences keep a hand-played turn between bursts.
 if(!finish&&plans[i-1]?.stack){
  p.queued=null;p.failed=false;return;
 }
 const limit=miss?2:finish?left:simple?3:2;
 const entries=[];
 let at=0,deadline=0,cursor=origin;
 for(let k=0;k<Math.min(left,limit);k++){
  const j=i+2*k,turn=plans[j],reply=plans[j+1];
  if(k&&!miss&&!finish){
   if(j>=result.solvedFrom)break;
   if(turn.trap||turn.arrow||turn.failed||(!simple&&!obvious(j)))break;
  }
  if(k&&i<result.promotionFrom&&j>=result.promotionFrom)break;
  if(k&&!conversion&&finish&&opt.hyper&&!opt.frequent&&(left-k)%5===2)break;
  const m=miss?(k?p.follow:p.queued):reply.m;
  const source=offset(point(m.f),reply.seed,scale(opt)*.53);
  const target=offset(point(m.t),1-reply.seed,scale(opt)*.52);
  if(!miss||!k)deadline+=durations[j]+(k?100:0);
  const motion=queueMotion(cursor,at,source,target,cursorSpeed(opt)*(opt.hyper?1.35:1.18)*(.93+.14*reply.seed));
  // Preserve recorded clock intervals, even when they leave too little
  // room for a natural drag in an ordinary replay.
  const budget=deadline-at-Math.min(55,durations[j]*.12);
  if(!finish&&budget<185)break;
  const ratio=Math.min(1,budget/(motion.finish-at));
  if(ratio<=0)break;
  for(const key of ['approach','pickup','finish'])motion[key]=at+(motion[key]-at)*ratio;
  entries.push({...motion,m,ply:j+1,seed:reply.seed,dots:miss?(k?p.followDots:p.queueDots):reply.legal});
  cursor=target;at=motion.finish+Math.min(15+25*reply.seed,durations[j]*.06);
 }
 if(!entries.length||(entries.length<2&&!finish&&(miss||!simple)))return;
 const last=miss?i:entries.at(-1).ply;
 let elapsed=0;
 for(let j=i;j<=last;j++){
  const plan=plans[j];
  plan.stack={entries,elapsed,miss:!!miss};
  plan.arrow=null;plan.queued=null;plan.failed=!!miss;
  if(plan.m.c===opt.side){plan.prem=true;durations[j]=100;}
  elapsed+=durations[j];
  plan.end=cursor;
 }
 return last;
}
function stackFrame(result,i,t,opt,point,cursorOnly){
 const p=result.plans[i],{entries,elapsed,miss}=p.stack,d=result.durations[i];
 const ms=elapsed+t*d,frame={cursor:entries.at(-1).target};
 const pending=[];
 for(const e of entries){
  if(e.ply<i)continue;
  if(ms>=e.finish){pending.push(e);continue;}
  if(ms<e.approach){
   frame.cursor=stroke(e.origin,e.source,(ms-e.begin)/(e.approach-e.begin),e.seed);
  }else{
   const u=unit((ms-e.pickup)/(e.finish-e.pickup));
   frame.cursor=stroke(e.source,e.target,u,e.seed,knight);
   frame.selection=e.m.f;frame.dots=e.dots;
   frame.held={f:e.m.f,pos:frame.cursor};
   if(e.m.castle)frame.rook=castleFrame(e.m,u,point).rook;
  }
  break;
 }
 if(cursorOnly)return frame;
 if(miss&&t>=1)pending.length=0;
 frame.preview=projectBoard(result.game.states[i].b,pending,0,opt.side);
 frame.marks=premoveMarks(pending,0,pending.length);
 if(!p.prem)remoteSlide(frame,p.m,t,d,opt,point);
 return frame;
}
function remoteSlide(frame,m,t,d,opt,point){
 const phase=1+(t-1)*d/slideTime(m,opt,d);
 if(phase<0)return;
 const castle=m.castle&&castleFrame(m,phase,point);
 frame.movepos=linear(point(m.f),point(m.t),castle?castle.king:glideOut(phase));
 if(castle)frame.rook=castle.rook;
}
function savesMate(game,i){
 if(i!==game.moves.length-1)return false;
 const s=game.states.at(-1);
 return attacked(s,s.b.indexOf(s.turn==='w'?'K':'k'),s.turn==='w'?'b':'w')&&!legal(s).length;
}
// The hand and both clocks share one timeline. A future drag may span
// any number of actual moves but must finish before its own turn starts.
function ultraSequence(game,opt,point,home,durations=timing(game,opt)){
 const start=1480,entries=[],speed=cursorSpeed(opt)*1.62,timeline=[start];
 for(const d of durations)timeline.push(timeline.at(-1)+d);
 let at=start,cursor=home();
 const rand=rng(seedFor(game,opt.side)^0x53b19);
 for(const [ply,m] of game.moves.entries()){
  if(m.c!==opt.side||savesMate(game,ply))continue;
  const seed=rand(),source=offset(point(m.f),seed,scale(opt)*.56);
  const target=offset(point(m.t),rand(),scale(opt)*.54);
  const approach=Math.max(70,travelTime(cursor,source,speed));
  const grip=28+rand()*20;
  const carry=Math.max(m.castle?185:116,travelTime(source,target,speed*.86));
  const natural=approach+grip+carry;
  const drop=ply===0?timeline[1]:Math.min(at+natural,timeline[ply]-Math.min(45,durations[ply-1]*.12));
  const ratio=(drop-at)/natural;
  const pickup=at+approach*ratio,drag=pickup+grip*ratio;
  entries.push({m,ply,seed,source,target,from:cursor,at,pickup,drag,drop});
  cursor=target;at=drop+Math.min(25+rand()*28,(durations[ply+1]||100)*.1);
 }
 const square=opt.square||80;
 const clear=Math.max(0,Math.min(420,(timeline.at(-1)-(savesMate(game,game.moves.length-1)&&game.moves.at(-1).c===opt.side?1450:0))-at));
 const park=clear<240?cursor:{x:point(opt.side==='w'?7:56).x+square*.66,y:home().y-1.5*square};
 return {start,entries,park,clear:Math.max(1,clear),lead:start,last:cursor,timeline,at};
}
function premoveMarks(entries,from,to){
 const squares=new Set();
 for(let k=from;k<to;k++){
  squares.add(entries[k].m.f);
  const m=entries[k].m;
  squares.add(m.t);
  if(m.castle){squares.add((m.f&~7)+(m.castle===1?7:0));squares.add(m.f+m.castle);}
 }
 return [...squares];
}
function projectBoard(startBoard,entries,from,side){
 let board=startBoard;
 for(let k=from;k<entries.length;k++){
  board=apply({b:board,turn:side,rights:'',ep:-1},entries[k].m).b;
 }
 return board;
}
function ultraFrame(result,i,t,opt,point){
 const {entries,timeline,start,park,clear,last,at}=result.ultra;
 const p=result.plans[i],m=p.m,d=result.durations[i],ms=t*d,now=timeline[i]+ms;
 let n=p.played;
 while(n<entries.length&&entries[n].drop<=now)n++;
 const e=entries[n];
 // Cache the projection until the next drop or real ply.
 if(p.visibleCount!==n){
  const pending=entries.slice(p.played,n);
  p.visibleCount=n;
  p.visibleBoard=projectBoard(result.game.states[i].b,pending,0,opt.side);
  p.visibleMarks=premoveMarks(pending,0,pending.length);
 }
 const frame={cursor:park,preview:p.visibleBoard,marks:p.visibleMarks};
 if(i===0&&now<start)frame.phase=now-start;
 if(e){
  if(now<e.pickup)frame.cursor=stroke(e.from,e.source,(now-e.at)/(e.pickup-e.at),e.seed);
  else{
   const phase=unit((now-e.drag)/(e.drop-e.drag));
   frame.selection=e.m.f;frame.dots=result.plans[e.ply].legal;
   frame.cursor=stroke(e.source,e.target,phase,e.seed,knight);
   frame.held={f:e.m.f,pos:frame.cursor};
   if(e.m.castle)frame.rook=castleFrame(e.m,phase,point).rook;
  }
 }else frame.cursor=stroke(last,park,(now-at)/clear,.75);
 if(p.finale){
  if(ms<1000)return frame;
  const u=(ms-1000)/(d-1000),source=point(m.f);
  if(u<.53)frame.cursor=stroke(park,source,u/.53,p.seed);
  else{
   frame.cursor=stroke(source,point(m.t),(u-.53)/.47,p.seed,knight);
   frame.selection=m.f;frame.dots=p.legal;frame.held={f:m.f,pos:frame.cursor};
   if(m.castle)frame.rook=castleFrame(m,(u-.53)/.47,point).rook;
  }
 }else if(m.c!==opt.side)remoteSlide(frame,m,t,d,opt,point);
 return frame;
}
function prepare(result,opt,point,home){
 if(opt.ultra){
  result.ultra=ultraSequence(result.game,opt,point,home,result.durations);
  for(const p of result.plans)p.end=p.finale?point(p.m.t):result.ultra.park;
  return result;
 }
 result.solvedFrom=opt.premove&&opt.anticipate?solvedEnding(result,opt.side):Infinity;
 result.promotionFrom=opt.premove&&opt.anticipate&&(opt.hyper||opt.frequent)?
  promotionFinish(result.game,opt.side):Infinity;
 let end=home();
 for(let i=0;i<result.plans.length;i++){
  const p=result.plans[i],m=p.m,own=m.c===opt.side;
  let d=result.durations[i];
  p.start=end;p.source=offset(point(m.f),p.seed);p.target=offset(point(m.t),1-p.seed);
  if(own){
   if(p.prem){p.end=end;}
   else{if(!p.gesture){
    p.gesture=makeGesture(p,end,i===0&&opt.anticipate?600:0,Math.max(70,d),opt,point);
    result.durations[i]=p.gesture.dropAt;
   }p.end=p.gesture.target;}
  }else{
   const last=planStack(result,i,opt,point,end);
   if(last!=null){i=last;end=result.plans[last].end;continue;}
   let anchor=end,reserve=0;const next=result.plans[i+1];p.end=end;
   let motion;
   if(p.trap&&(p.arrow||p.queued)){
    const plan=planTrap(p,next,d,opt,point);
    d=result.durations[i]=plan.duration;
    anchor=p.end=plan.anchor;reserve=plan.reserve;motion=plan.queue;
   }else if(p.arrow){
    const arrowTo=offset(point(p.arrow.t),1-p.seed),arrowFrom=p.highlightOnly?arrowTo:offset(point(p.arrow.f),p.seed);
    const speed=cursorSpeed(opt),approach=travelTime(end,arrowFrom,speed);
    const tracing=p.highlightOnly?45:travelTime(arrowFrom,arrowTo,speed);
    reserve=approach+tracing+85;
    if(d<reserve+30){p.arrow=null;p.mark=null;p.highlightOnly=false;reserve=0;}
    else{p.annotation={from:arrowFrom,to:arrowTo,approach,tracing,end:reserve};anchor=arrowTo;p.end=anchor;}
   }
   if(p.queued&&next){
    const speed=cursorSpeed(opt);
    motion??=queueMotion(anchor,reserve,offset(point(p.queued.f),next.seed,scale(opt)),
      offset(point(p.queued.t),1-next.seed,scale(opt)),speed);
    const {source,target,finish}=motion;
    const needed=Math.ceil(finish+(opt.hyper?78:145));
    if(needed<=d||(!p.fixedTime&&needed<=(opt.hyper?530:opt.frequent?1250:980))){
     result.durations[i]=Math.max(d,needed);
     // Let the hand clear the queued square while both tints remain.
     const spare=result.durations[i]-finish;
     const rest=spare>185?cursorCurve(target,source,Math.min(.6,64/distance(target,source)),p.seed):target;
     const clearTime=p.trap?Math.min(spare-45,460):travelTime(target,rest,speed);
     p.queue={...motion,rest,clearTime};
     p.end=rest;
     if(p.failed){
      next.gesture=makeGesture(next,rest,0,Math.max(80,opt.reaction*.75),opt,point);
      result.durations[i+1]=next.gesture.dropAt;
     }else{
      next.prem=true;result.durations[i+1]=100;
     }
    }else{p.queued=null;p.failed=false;}
   }
   if(!next&&!p.annotation){
    // Let the hand clear the last drop while the opponent finishes.
    p.release=linear(end,{x:home().x,y:home().y-170*scale(opt)},.29);
    p.end=p.release;
   }
   if(!p.queue&&p.upcoming&&next&&opt.anticipate){
     const g=makeGesture(next,anchor,Math.max(0,d-reserve),result.durations[i+1],opt,point,p.waitDots);
     p.previewGesture=g;next.gesture=g;result.durations[i+1]=g.dropAt;
     p.end=gestureSample(g,0,point,true).cursor;
   }
  }
  end=p.end;
 }
 return result;
}
function slideTime(m,opt,d){
 return Math.min(d,m.castle?300:opt.relaxed?184:opt.reference?127:108);
}
function rawScene(result,i,t,opt,point,home,cursorOnly=false){
 const p=result?.plans[i],previous=result?.plans[i-1],fallback=previous?.end||home();if(!p)return{cursor:fallback};
 const m=p.m,d=result.durations[i],ms=t*d,own=m.c===opt.side;
 if(p.stack)return stackFrame(result,i,t,opt,point,cursorOnly);
 let cp=p.start,selection=null,dots=[],arrows=[],marks=[],queued=null,movepos=null,held=null;
 if(own){
  if(p.prem){queued=m;}
  else if(p.gesture){
   const shot=gestureSample(p.gesture,ms,point,false);cp=shot.cursor;selection=shot.selection;dots=shot.dots;held=shot.held;
  }
 }else{
  if(p.release)cp=stroke(p.start,p.release,ms/Math.min(d,365),p.seed);
  if(p.annotation){
   const a=p.annotation;
   if(ms<a.approach)cp=p.trap?stroke(p.start,a.from,ms/a.approach,p.seed):cursorCurve(p.start,a.from,ms/a.approach,p.seed);
   else if(ms<a.approach+a.tracing){const phase=(ms-a.approach)/a.tracing;cp=cursorCurve(a.from,a.to,phase,p.seed);if(!p.highlightOnly)arrows=[{...p.arrow,partial:phase}];}
   else{
    cp=a.to;
    if(!p.highlightOnly)arrows=[p.arrow];
    if(p.trap?ms>=a.tap:p.highlightOnly)marks=[p.mark];
   }
  }
  if(p.trap&&ms>=d-slideTime(m,opt,d)){marks=[];arrows=[];}
  if(p.queue&&ms>=p.queue.begin){
   const q=p.queue;
   if(ms<q.approach)cp=stroke(q.origin,q.source,(ms-q.begin)/(q.approach-q.begin),p.seed);
   else if(ms<q.finish){
    selection=p.queued.f;dots=p.queueDots;
    cp=stroke(q.source,q.target,(ms-q.pickup)/(q.finish-q.pickup),p.seed,knight);
    if(opt.drag&&ms>=q.pickup){
     held={f:selection,pos:{...cp}};
    }
   }
   else{
    const phase=(ms-q.finish-45)/q.clearTime;
    cp=p.trap?stroke(q.target,q.rest,phase,p.seed):cursorCurve(q.target,q.rest,phase,p.seed);
    queued=p.queued;
   }
  }else if(p.previewGesture){
   const relative=ms-d,g=p.previewGesture;
   if(relative>=g.startAt){const shot=gestureSample(g,relative,point,true);cp=shot.cursor;selection=shot.selection;dots=shot.dots;held=shot.held;if(shot.selection!=null){arrows=[];marks=[];}}
  }
 }
 let rook=null;
 const slide=slideTime(m,opt,d);
 const phase=1+(ms-d)/slide;
 if(phase>=0&&m.castle){
  const motion=castleFrame(m,phase,point);rook=motion.rook;
  if(!held||held.f!==m.f)movepos=linear(point(m.f),point(m.t),motion.king);
 }else if(phase>=0&&(!own||p.gesture&&!p.gesture.useDrag)){
  movepos=linear(point(m.f),point(m.t),glideOut(phase));
 }
 return{cursor:cp,selection,dots,arrows,marks,queued,movepos,held,rook};
}
// Symmetric shutter around the requested time. Sample across turns so
// a change of direction rounds off without lagging behind the click.
const kernel=Array.from({length:17},(_,j)=>Math.exp(-.5*((j-8)/3.1)**2));

function scene(result,i,t,opt,point,home){
 if(result?.ultra&&result.plans[i])return ultraFrame(result,i,t,opt,point);
 const frame=rawScene(result,i,t,opt,point,home);
 if(!result?.plans[i])return frame;
 const ds=result.durations,step=4.8*Math.min(1,1.3*scale(opt)/cursorSpeed(opt));
 let x=0,y=0,weight=0;
 for(let j=0;j<kernel.length;j++){
  weight+=kernel[j];
  let k=i,ms=t*ds[i]+(j-8)*step;
  while(ms<0&&k>0)ms+=ds[--k];
  while(ms>ds[k]&&k+1<ds.length)ms-=ds[k++];
  if(k===0&&!(opt.anticipate&&result.plans[0].m.c===opt.side))ms=Math.max(0,ms);
  const pos=j===8?frame.cursor:rawScene(result,k,Math.min(1,ms/ds[k]),opt,point,home,true).cursor;
  x+=kernel[j]*pos.x;y+=kernel[j]*pos.y;
 }
 const cursor={x:x/weight,y:y/weight};
 if(frame.held){
  frame.held.pos.x+=cursor.x-frame.cursor.x;
  frame.held.pos.y+=cursor.y-frame.cursor.y;
 }
 frame.cursor=cursor;
 return frame;
}
return {annotate,timing,ultraSequence,selectPremoves,analyse,prepare,scene,curve,cursorCurve,cursorSpeed,fen};
})();


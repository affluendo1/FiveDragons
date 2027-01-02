import { AuraThemes } from './themes.js';
import { AuraChoreo } from './choreo.js';
import { alg, color, opposite, legal, attacked } from './rules.js';
import { currentOpenings } from '../openings.js';

export const BX=380, BY=98, S=110, BS=S*8;
export function squarePoint(n,side){
 const j=side==='b'?63-n:n;
 return {x:BX+S*(j%8+.5),y:BY+S*((j>>3)+.5)};
}
function squareAt(p,side){
 const col=Math.floor((p.x-BX)/S),row=Math.floor((p.y-BY)/S);
 if(col<0||row<0||col>7||row>7)return -1;
 return side==='b'?63-row*8-col:row*8+col;
}
export function clockLabel(ms){
 const s=Math.floor(Math.max(ms,0)/1000);
 return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+(ms<20000?'.'+Math.floor(Math.max(0,ms)%1000/100):'');
}
// The scoresheet, increment and clock faces all use the same game timeline.
// The duration of a video frame (or the encoding rate) never enters this sum.
export function scoresheet(game,durations,opt){
 const {base=180000,inc=0,rows=[]}=game.clock||{};
 const times=[{w:base,b:base}],names=['Starting Position'],spent=[];
 let path='';
 const book=currentOpenings();
 game.moves.forEach((m,j)=>{
  const recorded=opt.clocks&&m.c!==opt.side?rows[j]:null;
  const dt=recorded?.elapsed??durations[j];
  const remaining=recorded?.clk??Math.max(0,times[j][m.c]-dt+inc);
  times.push({...times[j],[m.c]:remaining});spent.push(dt);
  path+=(j?' ':'')+alg(m.f)+alg(m.t)+(m.pr||'');
  const match=book&&j<60?book.match(AuraChoreo.fen(game.states[j+1],j+1),path,j+1):null;
  names.push(match?.name||(j?names[j]:game.tags.Opening||'Standard Chess'));
 });
 const final=game.states.at(-1),noMoves=legal(final).length===0;
 const mate=noMoves&&attacked(final,final.b.indexOf(final.turn==='w'?'K':'k'),opposite(final.turn));
 const termination=game.tags.Termination||'';
 const resigned=/resign/i.test(termination);
 const participant=['White','Black'].find(c=>[c,game.tags[c]].some(name=>name&&termination.toLowerCase().startsWith(name.toLowerCase()+' ')));
 const loser=participant&&/won/i.test(termination)?(participant==='White'?'Black':'White'):participant;
 const inferred=resigned&&loser?(loser==='White'?'0-1':'1-0'):null;
 const result=mate?(final.turn==='w'?'0-1':'1-0'):noMoves?'1/2-1/2':['1-0','0-1','1/2-1/2'].includes(game.tags.Result)?game.tags.Result:inferred;
 return {times,names,spent,mate,resigned:resigned&&!noMoves,stalemate:noMoves&&!mate,result};
}
const icon={w:'♔♕♖♗♘♙',b:'♚♛♜♝♞♟'};
const symbol=(c,p)=>icon[c]['kqrbnp'.indexOf(p.toLowerCase())];
function box(g,x,y,w,h,r,fill){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();
}
function label(g,str,x,y,size=14,fill='#ccc',weight=500,align='left',max=1000){
 g.font=weight+' '+size+'px Arial, sans-serif';g.fillStyle=fill;
 g.textAlign=align;g.textBaseline='middle';g.fillText(str,x,y,max);
 return Math.min(g.measureText(str).width,max);
}
function face(g,c,y,ms,active){
 const low=ms<10000&&active,white=c==='w';
 const ink=low?'#fff':active?(white?'#252123':'#fff'):(white?'#555354':'#807e7e');
 box(g,181,y,140,46,3,low?'#b32629':white?(active?'#fff':'#8a8889'):(active?'#25221f':'#1f1d1e'));
 if(active){
  const angle=ms/10000*Math.PI*2;
  g.beginPath();g.arc(201,y+23,9,0,2*Math.PI);
  g.moveTo(201,y+23);g.lineTo(201+Math.sin(angle)*6,y+23-Math.cos(angle)*6);
  g.lineWidth=2.2;g.strokeStyle=ink;g.stroke();
 }
 label(g,clockLabel(ms),313,y+23,29,ink,600,'right',98);
}
function avatar(g,x,y,size,c){
 box(g,x,y,size,size,3,c==='w'?'#e8e6e4':'#373533');
 g.save();g.globalAlpha*=.64;AuraThemes.piece(g,c+'p',x+size/2,y+size/2,size*.95);g.restore();
}
function player(g,c,y,name,game,i){
 avatar(g,212,y,78,c);
 const rating=game.tags[c==='w'?'WhiteElo':'BlackElo'];
 label(g,name,251,y+93,16,'#fff',700,'center',156);
 if(/^\d+$/.test(rating))label(g,'('+rating+')',251,y+112,14,'#ccc',500,'center');
 let x=182;
 const counts={w:{},b:{}},values={p:1,b:3,n:3,r:5,q:9};
 let diff=0;
 for(const p of game.states[i].b){
  if(!p)continue;
  const type=p.toLowerCase(),list=counts[color(p)];
  list[type]=(list[type]||0)+1;diff+=(color(p)===c?1:-1)*(values[type]||0);
 }

 for(const p of 'pbnrq'){
  const n=(counts[c][p]||0)-(counts[opposite(c)][p]||0);
  if(n<=0)continue;
  for(let j=0;j<n;j++){
   label(g,symbol(c,p)+'︎',x,y+136,19,c==='w'?'#9a9897':'#f5f3f1',500);x+=p==='p'?7:11;
  }
  x+=8;
 }
 if(diff>0)label(g,'+'+diff,x,y+136,14,'#a29f9d');
}
function panel(g,game,i,sheet,names){
 label(g,sheet.names[i],1319,150,13,'#dbd9da',400,'left',440);
 const done=i===game.moves.length&&['1-0','0-1','1/2-1/2'].includes(sheet.result);
 const rows=Math.ceil(i/2),visible=done?24:25,start=Math.max(0,rows-visible),overflow=rows>=visible;
 g.save();g.beginPath();g.rect(1303,169,500,742);g.clip();
 for(let r=start;r<rows;r++){
  const y=184+(r-start)*30-(overflow?8:0);
  if(r%2===0)box(g,1303,y-15,500,30,0,'#0002');
  label(g,(r+1)+'.',1318,y,13,'#999799',600);
  for(let k=0;k<2;k++){
   const j=r*2+k;if(j>=i)continue;
   const m=game.moves[j],x=1367+100*k,ink=j===i-1?'white':'#c3c1c2';
   const figurine=/^[KQRBN]/.test(m.san),san=figurine?m.san.slice(1):m.san;
   g.font='700 14px Arial, sans-serif';
   if(j===i-1)box(g,x-4,y-12,g.measureText(san).width+(figurine?26:8),24,2,'#ffffff30');
   if(figurine)label(g,symbol(opposite(m.c),m.san[0]),x-1,y-1,19,ink,600);
   label(g,san,x+(figurine?18:0),y+1,14,ink,700);
   const time=sheet.spent[j]/1000,w=Math.min(112,Math.max(4,36*Math.log1p(time/5)));
   const edge=overflow?1753:1760;
   box(g,edge-w,y-11+k*14,w,10,1,k?'#ffffff45':'#ffffffdc');
   label(g,time.toFixed(1)+'s',edge+3,y-6+k*14,10,'#aaa8aa',600);
  }
 }
 if(overflow){
  const h=734*24/rows;
  box(g,1794,905-h,6,h,3,'#080707a0');
 }
 if(done){
  label(g,sheet.result,1320,895,14,'white',700);
 }else if(i<6){
  label(g,names.w+' vs. '+names.b,1553,865,14,'#ccc',600,'center',456);
  if(game.clock?.known)label(g,(game.clock.base%60000?game.clock.base/1000+'s':game.clock.base/60000)+' + '+game.clock.inc/1000,1553,886,13,'#ccc',500,'center');
 }
 g.restore();
}
function surround(g,game,side,names,i,sheet){
 const bg=AuraThemes.current().background,table=AuraThemes.table;
 g.fillStyle=bg.base;g.fillRect(0,0,1920,1080);
 if(table&&bg.id==='table')g.drawImage(table,0,0);
 else{
  box(g,0,0,170,1080,0,bg.rail);box(g,1303,16,500,1049,6,bg.panel);
  if(table){
   for(const [x,y,w,h] of [[1303,16,500,113],[1303,911,500,154],[0,62,170,155],[0,948,170,132]])
    g.drawImage(table,x,y,w,h,x,y,w,h);
  }
 }
 label(g,'♟︎',14,33,34,'#8db45e',700);
 label(g,'AURA',46,33,24,'#fff',800);
 label(g,'Simulated replay',17,932,13,'#ccc',600);
 avatar(g,16,996,24,side);label(g,names[side],52,1009,14,'#dedcdd',700,'left',108);
 player(g,opposite(side),106,names[opposite(side)],game,i);
 player(g,side,833,names[side],game,i);
 panel(g,game,i,sheet,names);
}
let pointer,palm,fist;
function prepareCursor(){
 pointer=new Path2D('M0 0V16L4 12L7 18L10 16L7 11H12Z');
 palm=new Path2D('M-5 8C-5 4 -11 1 -9 -1Q-8 -3 -5 1L-6 -5Q-6 -8 -4 -6L-2 -2L-3 -7Q-2 -10 0 -8L1 -2V-7Q3 -9 4 -6V-2L5 -5Q8 -6 7 -2L6 4L5 8Z');
 fist=new Path2D('M-4 6L-6 1Q-8 -4 -5 -3L-4 -1V-5Q-2 -7 -1 -5Q0 -8 2 -5Q4 -6 5 -3Q8 -4 7 1L5 6Z');
}
function mouse(g,scene,b,side){
 if(!pointer)prepareCursor();
 const {x,y}=scene.cursor,n=squareAt(scene.cursor,side);
 const grab=scene.held,hover=n>=0&&b[n]&&color(b[n])===side&&n!==scene.queued?.f;
 const shape=grab?fist:hover?palm:pointer;
 g.save();g.translate(x,y);
 g.fillStyle=shape===pointer?'#ed0000':'#fff';g.lineWidth=1.2;g.strokeStyle='#100c0e';
 g.shadowColor='#0005';g.shadowBlur=2;g.shadowOffsetY=1;g.fill(shape);g.shadowColor='transparent';g.stroke(shape);g.restore();
}
function board(g,state,m,prev,side,scene,point){
 const {held,movepos,selection,queued,rook}=scene,real=state.b,b=scene.preview||real;
 const theme=AuraThemes.current().board,colors=theme.colors;
 const last=movepos?m:prev;
 function tint(n,fill){
  const p=point(n);g.fillStyle=fill;g.fillRect(p.x-S/2,p.y-S/2,S,S);
 }
 function piece(p,pos){if(p)AuraThemes.piece(g,color(p)+p.toLowerCase(),pos.x,pos.y,S);}
 g.save();g.beginPath();g.roundRect(BX,BY,BS,BS,3);g.clip();
 AuraThemes.board(g,BX,BY,BS);
 for(let n=0;n<64;n++){
  const p=point(n),x=p.x-S/2,y=p.y-S/2,dark=(n+(n>>3))%2;
  if(n===queued?.f||n===queued?.t||scene.marks?.includes(n))tint(n,'#ef303080');
  else if(n===last?.f||n===last?.t||n===selection)
   tint(n,theme.id==='sand'?(dark?'#bfd453':'#d9fa9b'):colors[2]+'80');
  if(x===BX)label(g,alg(n)[1],x+7,y+24,24,colors[1-dark],600);
  if(y===BY+7*S)label(g,alg(n)[0],x+S-16,y+S-16,24,colors[1-dark],600,'center');
 }
 if(held){
  const n=squareAt(scene.cursor,side);
  if(n>=0){
   const {x,y}=point(n);g.lineWidth=6;g.strokeStyle='#ffffff9c';
   g.strokeRect(x-52,y-52,104,104);
  }
 }
 const movingPiece=movepos?real[m.f]:null;
 const movingRook=rook?(held?b[rook.f]:real[rook.f]):null;
 for(let n=0;n<64;n++){
  if(!b[n]||n===held?.f||n===queued?.f||n===queued?.t)continue;
  if(rook&&n===rook.f&&(held||b[n]===movingRook))continue;
  if(movepos&&n===m.f&&b[n]===movingPiece)continue;
  piece(b[n],point(n));
 }
 if(movepos)piece(movingPiece,movepos);
 if(rook)piece(movingRook,rook.pos);
 if(queued)piece(b[queued.f],point(queued.t));
 for(const dest of scene.dots||[]){
  const {x,y}=point(dest.t),capture=b[dest.t]||dest.ep;
  g.beginPath();g.arc(x,y,capture?50:18,0,Math.PI*2);
  g.fillStyle=g.strokeStyle='#00000024';g.lineWidth=11;
  if(capture)g.stroke();else g.fill();
 }
 if(held)piece(b[held.f],held.pos);
 for(const arrow of scene.arrows||[]){
  const a=point(arrow.f),end=point(arrow.t);
  const b=arrow.partial!=null?scene.cursor:end;
  const len=Math.hypot(b.x-a.x,b.y-a.y);
  if(len<12)continue;
  const head=Math.min(len*.48,45);
  g.save();g.translate(a.x,a.y);g.rotate(Math.atan2(b.y-a.y,b.x-a.x));
  g.beginPath();g.moveTo(0,-9);g.lineTo(len-head,-9);g.lineTo(len-head,-head*.62);g.lineTo(len,0);
  g.lineTo(len-head,head*.62);g.lineTo(len-head,9);g.lineTo(0,9);g.fillStyle='#ed9627d6';g.fill();g.restore();
 }
 g.restore();
}
const clamp=t=>Math.min(1,Math.max(0,t));
const smooth=t=>clamp(t)**2*(3-2*clamp(t));
const cx=BX+BS/2,cy=BY+BS/2;
function art(g,index,x,y,w,h,size=w){
 if(!AuraThemes.resultArt)return;
 g.save();g.translate(x,y);g.scale(size/w,size/w);
 if(index===1||index===2){
  const outline=index===1?'M1 40L9 29L3 27L10 24L8 17L22 6L42 3L40 20L29 36L23 35L16 44L17 36Z':
   'M2 6L11 6V2H41V6H50V17L39 27L32 30L31 36H41V42H11V36H20L19 30L9 25L2 16Z';
  g.clip(new Path2D(outline));
 }
 g.drawImage(AuraThemes.resultArt,index*88,0,w,h,0,0,w,h);g.restore();
}
// The wipe travels down the board, temporarily replacing the textured
// pieces with white silhouettes before the original theme returns.
function wipe(g,state,point,depth,opacity){
 if(depth<=0||opacity<=0)return;
 g.save();g.globalAlpha=opacity;
 g.beginPath();g.rect(BX,BY,BS,BS*depth);g.clip();
 for(let n=0;n<64;n++){
  const {x,y}=point(n);
  if(y-S/2>BY+BS*depth)continue;
  box(g,x-S/2,y-S/2,S,S,0,(n+(n>>3))%2?'#729351':'#e9ebd1');
  const piece=state.b[n];
  if(piece)AuraThemes.piece(g,'w'+piece.toLowerCase(),x,y,S);
 }
 g.restore();
}
function intro(g,side,names,phase,game){
 const enter=1-(1-clamp((phase+1160)/330))**3,exit=smooth((phase-115)/370);
 const alpha=enter*(1-exit);
 if(!alpha)return;
 g.save();g.globalAlpha=alpha;
 for(const c of ['w','b']){
  const local=c===side,y=cy+(local?1:-1)*(106+(1-alpha)*222)-40;
  g.save();g.shadowColor='#0005';g.shadowBlur=13;g.shadowOffsetY=5;
  box(g,cx-118,y,236,80,6,local?'#262320':'#fff');g.restore();
  avatar(g,cx-118,y,80,c);
  label(g,names[c],cx-22,y+27,18,local?'white':'#252220',800,'left',126);
  const elo=game.tags[c==='w'?'WhiteElo':'BlackElo'];
  art(g,2,cx-22,y+47,52,46,19);
  label(g,/^\d+$/.test(elo)?elo+'  RATING':c==='w'?'WHITE':'BLACK',cx+5,y+56,11,local?'#cac8c6':'#757270',600);
 }
 g.translate(cx,cy);g.scale(.65+.35*alpha,.65+.35*alpha);
 box(g,-35,-25,70,50,5,'#484340');label(g,'VS',0,1,23,'white',900,'center');g.restore();
}
function kingBadges(g,sheet,board,point,ms){
 const enter=smooth((ms-20)/180),exit=smooth((ms-925)/255);
 const draw=sheet.result==='1/2-1/2';
 for(const king of ['K','k']){
  const win=(king==='K')===(sheet.result==='1-0'),p=point(board.indexOf(king));
  const ink=draw?'#858381':win?'#85b74e':'#e62121';
  const title=draw?'Draw':win?'Winner':sheet.mate?'Checkmate':sheet.resigned?'Resigned':'Defeat';
  const w=draw?100:win?130:174;
  const x=Math.min(BX+BS-w/2,p.x+55),y=Math.max(BY+22,p.y-50);
  g.save();g.globalAlpha=enter*(1-exit);
  box(g,p.x-S/2,p.y-S/2,S,S,0,ink+'ca');
  const badge=(x,y,size)=>{
   if(draw||!AuraThemes.resultArt){
    box(g,x-size/2,y-size/2,size,size,size/2,ink);
    label(g,draw?'½':win?'♛':'♚',x,y,size*.72,'white',800,'center');
   }else{
    g.save();g.beginPath();g.arc(x,y,size*.493,0,Math.PI*2);g.clip();
    art(g,win?3:4,x-size/2,y-size/2,42,42,size);g.restore();
   }
  };
  badge(p.x,p.y+6,76);
  g.translate(x,y+(1-enter)*21);g.scale(1-.45*exit,1-.45*exit);
  box(g,-w/2,-20,w,42,21,'#0002');box(g,-w/2,-22,w,42,21,'#fff');
  label(g,title,0,1,24,ink,900,'center');g.restore();
  if(exit>0){
   g.save();g.globalAlpha=exit;
   badge(Math.min(BX+BS-21,p.x+54),y,44);g.restore();
  }
 }
}
function resultCard(g,game,sheet,side,ms){
 if(ms<385)return;
 const draw=sheet.result==='1/2-1/2',white=sheet.result==='1-0';
 const title=draw?'Draw':(white?'White':'Black')+' Won';
 const reason=sheet.mate?'By Checkmate':sheet.stalemate?'By Stalemate':
  sheet.resigned?(white?'Black':'White')+' resigned':/time/i.test(game.tags.Termination)?'On Time':sheet.result;
 const enter=1-(1-clamp((ms-385)/110))**3;
 const moves=game.moves.filter(m=>m.c===side),elo=game.tags[side==='w'?'WhiteElo':'BlackElo'];
 const captures=game.moves.filter((m,i)=>m.c===side&&(m.ep||game.states[i].b[m.t])).length;
 const checks=moves.filter(m=>/[+#]/.test(m.san)).length;
 const clock=game.clock?.known?(game.clock.base%60000?game.clock.base/1000+'s':game.clock.base/60000)+' + '+game.clock.inc/1000:'Game';
 g.save();g.globalAlpha=enter;g.translate(cx,cy+(1-enter)*30);
 g.save();g.shadowBlur=32;g.shadowOffsetY=10;g.shadowColor='#0009';
 box(g,-200,-245,400,490,10,'#24211f');g.restore();
 const text=(str,x,y,size=14,ink='#fff',weight=700,max=354)=>label(g,str,x,y,size,ink,weight,'center',max);
 text('×',180,-224,24,'#807e7a');text(title,0,-213,29,'#fff',900);text(reason,0,-178,sheet.resigned?19:14,'#d2d0ce');
 art(g,1,-157,-154,46,46,42);art(g,2,30,-154,52,46,50);
 const rated=/^\d+$/.test(elo);
 text(rated?elo:side==='w'?'White':'Black',-75,-136,26,'#fff',900,80);
 text(rated?'Rating':'Your side',-75,-112,13,'#c8c6c4');
 text(moves.length,120,-136,27,'#fff',900);text('Moves',120,-112,13,'#c8c6c4');
 art(g,0,-184,-54,76,86);
 const reveal=smooth((ms-1990)/410);
 box(g,-108,-12-43*reveal,292,42+43*reveal,10,'#fff');
 g.fillStyle='#fff';g.beginPath();g.moveTo(-107,2);g.lineTo(-123,7);g.lineTo(-106,13);g.fill();
 if(reveal<.5)label(g,'Analyzing your game…',-92,10,14,'#24211f',500);
 else{
  const last=game.moves.at(-1);
  label(g,sheet.mate?last.san+' ended the game.':title+' in '+Math.ceil(game.moves.length/2)+' moves.',-92,-25,15,'#24211f',600,'left',264);
  label(g,'Review the key moments in BestMove.',-92,-3,14,'#24211f',500,'left',264);
 }
 for(const [i,[tag,count,ink]] of [['Captures',captures,'#83b750'],['Checks',checks,'#6cabc6'],['Castles',moves.filter(m=>m.castle).length,'#dba850']].entries()){
  const x=(i-1)*126;
  box(g,x-59,38,118,63,9,'#302d29');
  const show=ms>2190+i*180,k=Math.floor(ms/120+i)%4;
  const color=show?ink:['#83b750','#d93b29','#9375d3','#dba850'][k];
  const left=x-(show?13:0);
  box(g,left-11,show?50:59,22,22,11,color);
  text(show?'★':['!','?','★','!'][k],left,show?62:71,15);
  if(show){text(count,x+13,63,18,ink);text(tag,x,87,13,ink);}
 }
 const green=g.createLinearGradient(0,116,0,172);green.addColorStop(0,'#85b94a');green.addColorStop(1,'#599340');
 box(g,-184,116,368,56,9,green);text('★  Game Review',0,145,23,'#fff',900);
 for(const x of [-94,94])box(g,x-90,180,180,49,8,'#34312f');
 text('New '+clock,-94,206,17,'#eee',800,152);text('Rematch',94,206,17,'#eee',800);
 g.restore();
}
export function createRenderer(ctx){
 // Redraw the detailed desktop and scoresheet once per move. Only the
 // pieces, hand, clocks and highlights need to be sampled at 60 fps.
 const backdrop=document.createElement('canvas');
 backdrop.width=1920;backdrop.height=1080;
 const bg=backdrop.getContext('2d',{willReadFrequently:true});
 let sheet,lastGame,lastTimes,lastKey,staticKey;
 function render({game,i,t,scene,opt,names,timings,endMs=0,introMs=0}){
  const {side}=opt,state=game.states[i],m=game.moves[i],point=n=>squarePoint(n,side);
  // Rasterise once at the actual output size, so copying a static
  // position to each video frame needs no extra scaling pass.
  if(backdrop.width!==ctx.canvas.width||backdrop.height!==ctx.canvas.height){
   backdrop.width=ctx.canvas.width;backdrop.height=ctx.canvas.height;
   bg.setTransform(backdrop.width/1920,0,0,backdrop.height/1080,0,0);
   lastKey=null;
  }
  const key=JSON.stringify([i,side,names.w,names.b,AuraThemes.state.background,AuraThemes.ready,opt.clocks]);
  if(lastGame!==game||lastTimes!==timings){
   lastGame=game;lastTimes=timings;sheet=scoresheet(game,timings,opt);lastKey=null;
  }
  if(key!==lastKey){surround(bg,game,side,names,i,sheet);lastKey=key;staticKey=null;}
  // Bake stationary pieces into the existing backdrop. During a drag
  // the opaque board covers the cached position with the live scene.
  const moving=scene.held||scene.movepos||scene.rook||scene.arrows?.length||scene.selection!=null||scene.dots?.length;
  if(!moving){
   const id=JSON.stringify([AuraThemes.state.board,AuraThemes.state.pieces,scene.preview,scene.marks,scene.queued?.f,scene.queued?.t]);
   if(staticKey!==id){board(bg,state,m,game.moves[i-1],side,scene,point);staticKey=id;}
  }
  ctx.clearRect(0,0,1920,1080);
  ctx.drawImage(backdrop,0,0,1920,1080);
  for(const c of ['w','b']){
   const active=scene.phase==null&&m?.c===c,elapsed=active?Math.max(0,t)*sheet.spent[i]:0;
   face(ctx,c,c===side?550:484,Math.max(0,sheet.times[i][c]-elapsed),active);
  }
  if(moving)board(ctx,state,m,game.moves[i-1],side,scene,point);
  const opening=i===0&&(opt.reference||opt.frequent||opt.ultra||scene.phase!=null);
  if(opening){
   // Start sound is time zero. The cards hold through both notes.
   const phase=scene.phase??(introMs>0?-introMs:Math.max(t*timings[0],t*650));
   wipe(ctx,state,point,.5*(1-(1-clamp((phase+1140)/305))**2)*(1-smooth((phase-155)/365)),1);
   intro(ctx,side,names,phase,game);
   if(phase< -600){
    const u=1-smooth((phase+1470)/655);
    scene={...scene,cursor:{x:scene.cursor.x+312*u,y:scene.cursor.y-319*u-40*Math.sin(Math.PI*u)}};
   }
  }
  const done=!m&&['1-0','0-1','1/2-1/2'].includes(sheet.result);
  if(done){
   wipe(ctx,state,point,clamp((endMs-35)/745),1-smooth((endMs-840)/300));
   kingBadges(ctx,sheet,state.b,point,endMs);
   resultCard(ctx,game,sheet,side,endMs);
   // The hand leaves the last square as the review appears. Never click
   // the simulated controls or pick up a different piece.
   const settle=smooth((endMs-1410)/1100),u=smooth((endMs-2470)/890);
   const from=scene.cursor,x=from.x+(cx+76-from.x)*settle,y=from.y+(cy+325-from.y)*settle;
   scene={...scene,cursor:{x:x+(cx+184-x)*u,y:y+(cy+184-y)*u+Math.sin(u*Math.PI)*24}};
  }
  if(!m&&!done&&endMs>200){
   ctx.save();ctx.globalAlpha=smooth((endMs-200)/230);
   box(ctx,cx-158,cy-38,316,76,10,'#24211f');
   label(ctx,sheet.resigned?'Game ended by resignation':'Replay complete',cx,cy,20,'white',700,'center',290);
   ctx.restore();
  }
  mouse(ctx,scene,done?[]:(scene.preview||state.b),side);
 };

 // The upper pawn portrait uses the same sheet as the board pieces.
 // Its centre strip must contain both pawn and background, even during
 // a drag. Check the composited pixels before handing them to WebCodecs.
 return function draw(args,verify=false){
  if(verify)AuraThemes.checkPieces();
  for(let attempt=0;attempt<2;attempt++){
   render(args);
   if(!verify)return;
   const scale=ctx.canvas.width/1920;
   const strip=ctx.getImageData(Math.round(251*scale),Math.round(110*scale),1,Math.round(70*scale)).data;
   if(portraitVisible(strip)&&!ctx.isContextLost?.()&&!bg.isContextLost?.())return;
   lastKey=staticKey=null;
   AuraThemes.restorePieces();
  }
  throw Error('The browser lost the chessboard while drawing. Close other tabs and try again.');
 };
}
export function portraitVisible(strip){
 let min=255,max=0;
 for(let j=0;j<strip.length;j+=4){
  if(strip[j+3]!==255)return false;
  min=Math.min(min,strip[j]);max=Math.max(max,strip[j]);
 }
 return max-min>=5;
}

import { AuraThemes } from './themes.js';
import { AuraChoreo } from './choreo.js';
import { alg, color, opposite, legal, attacked } from './rules.js';
import { currentOpenings } from '../openings.js';

export const BX=327, BY=66, S=118, BS=S*8;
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
 const result=mate?(final.turn==='w'?'0-1':'1-0'):noMoves?'1/2-1/2':game.tags.Result;
 return {times,names,spent,mate,result};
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
 box(g,1131,y,140,40,3,low?'#b32629':white?(active?'#fff':'#8a8889'):(active?'#25221f':'#1f1d1e'));
 if(active){
  const angle=ms/10000*Math.PI*2;
  g.beginPath();g.arc(1151,y+20,9,0,2*Math.PI);
  g.moveTo(1151,y+20);g.lineTo(1151+Math.sin(angle)*6,y+20-Math.cos(angle)*6);
  g.lineWidth=2.2;g.strokeStyle=ink;g.stroke();
 }
 label(g,clockLabel(ms),1263,y+21,25,ink,600,'right',98);
}
function avatar(g,x,y,size,c){
 box(g,x,y,size,size,3,c==='w'?'#e8e6e4':'#373533');
 label(g,'♟︎',x+size/2,y+size*.54,size*.87,c==='w'?'#918f8d':'#cac8c6',600,'center');
}
function player(g,c,y,name,game,i){
 avatar(g,BX,y,40,c);
 const rating=game.tags[c==='w'?'WhiteElo':'BlackElo'];
 let x=BX+50+label(g,name,BX+50,y+11,14,'#fff',700,'left',460);
 if(/^\d+$/.test(rating))x+=label(g,' ('+rating+')',x,y+11,14,'#ccc');
 for(let k=0;k<4;k++)box(g,x+9+k*6,y+5,4,10,1.5,'#cdcbcc');
 const counts={w:{},b:{}},values={p:1,b:3,n:3,r:5,q:9};
 let diff=0;
 for(const p of game.states[i].b){
  if(!p)continue;
  const type=p.toLowerCase(),list=counts[color(p)];
  list[type]=(list[type]||0)+1;diff+=(color(p)===c?1:-1)*(values[type]||0);
 }
 x=BX+50;
 for(const p of 'pbnrq'){
  const n=(counts[c][p]||0)-(counts[opposite(c)][p]||0);
  if(n<=0)continue;
  for(let j=0;j<n;j++){
   label(g,symbol(c,p)+'︎',x,y+31,19,c==='w'?'#9a9897':'#f5f3f1',500);x+=p==='p'?7:11;
  }
  x+=8;
 }
 if(diff>0)label(g,'+'+diff,x,y+31,14,'#a29f9d');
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
 player(g,opposite(side),16,names[opposite(side)],game,i);
 player(g,side,1020,names[side],game,i);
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
 g.save();g.translate(Math.round(x),Math.round(y));
 g.fillStyle=shape===pointer?'#ed0000':'#fff';g.lineWidth=1.2;g.strokeStyle='#100c0e';
 g.shadowColor='#0005';g.shadowBlur=2;g.shadowOffsetY=1;g.fill(shape);g.shadowColor='transparent';g.stroke(shape);g.restore();
}
function board(g,state,m,prev,side,scene,point){
 const {held,movepos,selection,queued,rook}=scene,b=state.b;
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
  if(n===last?.f||n===last?.t||n===selection)
   tint(n,theme.id==='sand'?(dark?'#bfd453':'#d9fa9b'):colors[2]+'80');
  if(n===queued?.f||n===queued?.t||scene.marks?.includes(n))tint(n,'#ef303080');
  if(x===BX)label(g,alg(n)[1],x+7,y+24,24,colors[1-dark],600);
  if(y===BY+7*S)label(g,alg(n)[0],x+S-16,y+S-16,24,colors[1-dark],600,'center');
 }
 if(held){
  const n=squareAt(scene.cursor,side);
  if(n>=0){
   const {x,y}=point(n);g.lineWidth=6;g.strokeStyle='#ffffff9c';
   g.strokeRect(x-56,y-56,112,112);
  }
 }
 for(let n=0;n<64;n++){
  if(!b[n]||n===rook?.f||n===held?.f||n===queued?.f||n===queued?.t||(movepos&&n===m.f))continue;
  piece(b[n],point(n));
 }
 if(movepos)piece(b[m.f],movepos);
 if(rook)piece(b[rook.f],rook.pos);
 if(queued)piece(b[queued.f],point(queued.t));
 for(const dest of scene.dots||[]){
  const {x,y}=point(dest.t),capture=b[dest.t]||dest.ep;
  g.beginPath();g.arc(x,y,capture?53:19,0,Math.PI*2);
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
function intro(g,side,names,remaining){
 const alpha=Math.min(1,remaining/340),cx=BX+BS/2,cy=BY+BS/2;
 g.save();g.globalAlpha=alpha;
 for(const c of ['w','b']){
  const local=c===side,y=cy+(local?1:-1)*(106+(1-alpha)*120)-40;
  box(g,cx-118,y,236,80,6,local?'#282522':'#faf9f8');
  avatar(g,cx-118,y,80,c);
  label(g,names[c],cx-24,y+27,17,local?'white':'#252220',700,'left',132);
  label(g,c==='w'?'White':'Black',cx-24,y+53,14,local?'#cac8c6':'#757270');
 }
 box(g,cx-35,cy-24,70,48,5,'#45413f');label(g,'VS',cx,cy+1,23,'white',800,'center');g.restore();
}
function finish(g,sheet,board,point,ms){
 if(!sheet.mate||ms<60)return;
 const wide=ms<960;
 for(const king of ['K','k']){
  const win=(king==='K')===(sheet.result==='1-0'),p=point(board.indexOf(king));
  const ink=win?'#8bb953':'#df2727',title=win?'Winner':'Checkmate';
  const w=wide?(win?128:172):42,x=Math.min(BX+BS-w/2,p.x+48),y=Math.max(BY+24,p.y-48);
  g.save();g.globalAlpha=Math.min(1,(ms-60)/160);
  if(wide){g.globalAlpha*=.55;box(g,p.x-59,p.y-59,S,S,0,ink);g.globalAlpha*=1.8;}
  box(g,x-w/2,y-21,w,42,21,wide?'#fffffff2':ink);
  label(g,wide?title:(win?'♛':'♚'),x,y+1,wide?23:30,wide?ink:'#fff',800,'center');
  g.restore();
 }
}
export function createRenderer(ctx){
 // Redraw the detailed desktop and scoresheet once per move. Only the
 // pieces, hand, clocks and highlights need to be sampled at 60 fps.
 const backdrop=document.createElement('canvas');
 backdrop.width=1920;backdrop.height=1080;
 const bg=backdrop.getContext('2d');
 let sheet,lastGame,lastTimes,lastKey;
 return function render({game,i,t,scene,opt,names,timings,endMs=0,introMs=0}){
  const {side}=opt,state=game.states[i],m=game.moves[i],point=n=>squarePoint(n,side);
  const key=JSON.stringify([i,side,names.w,names.b,AuraThemes.state.background,AuraThemes.ready,opt.clocks]);
  if(lastGame!==game||lastTimes!==timings){
   lastGame=game;lastTimes=timings;sheet=scoresheet(game,timings,opt);lastKey=null;
  }
  if(key!==lastKey){surround(bg,game,side,names,i,sheet);lastKey=key;}
  ctx.drawImage(backdrop,0,0);
  for(const c of ['w','b']){
   const active=m?.c===c,elapsed=active?Math.max(0,t)*sheet.spent[i]:0;
   face(ctx,c,c===side?1020:16,Math.max(0,sheet.times[i][c]-elapsed),active);
  }
  board(ctx,state,m,game.moves[i-1],side,scene,point);
  if(introMs>0&&opt.reference)intro(ctx,side,names,introMs);
  if(!m)finish(ctx,sheet,state.b,point,endMs);
  mouse(ctx,scene,state.b,side);
 };
}

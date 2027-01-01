import { AuraChoreo } from './choreo.js';
import { AuraThemes } from './themes.js';
import { AuraEncoder } from './encoder.js';
import { alg, color, opposite, initial, normalizePGN, parse } from './rules.js';
import { pgnGames } from '../review-import.js';
import { chesscomGames, lichessGames } from './providers.js';
import { listSavedReviews, exportSavedPGN } from '../review-library.js';
import { loadLocalIdentity } from '../public-profile.js';
import markup from './studio.html?raw';
import css from './studio.css?inline';

export function mount(host){
 const root=host.attachShadow({mode:'open'});
 root.innerHTML='<style>'+css+'</style>'+markup;
 let identity;
 try{identity=loadLocalIdentity(localStorage);}catch{identity={};}
'use strict';
const $=id=>root.getElementById(id), canvas=$('screen'), ctx=canvas.getContext('2d');
const demo='1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Ng5 h6 6. Nxf7 Kxf7 7. Bc4+ Ke8 8. Nf3 Bg4 9. O-O Nbd7 10. Bg5 hxg5 11. Ne5 Bxd1 12. Bf7# 1-0';
let game, choreography=null, timings=[], analysisAbort=null, index=0, playing=false, recording=null, chunks=[], animationFrame=0, videoURL=null, videoBlob=null, stream=null, generationToken=0, finishTimer=0, overlayTimer=0;
const BX=106,BY=78,S=80,BS=640,RX=790,RW=590;ctx.setTransform(4/3,0,0,4/3,0,0);
function point(i){let col=i%8,row=i>>3;if($('side').value==='b'){col=7-col;row=7-row;}return {x:BX+(col+.5)*S,y:BY+(row+.5)*S};}
function round(x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}}
function text(str,x,y,size=20,fill='#dce1e8',weight=500,align='left',font='system-ui'){ctx.font=weight+' '+size+'px '+font;ctx.fillStyle=fill;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(str,x,y);}
function piece(p,x,y,alpha=1){ctx.save();ctx.globalAlpha=alpha;AuraThemes.piece(ctx,color(p)+p.toLowerCase(),x,y,S);ctx.restore();}
function cursor(x,y,click=false){if(AuraChoreo.drawCursor(ctx,{x,y}))return;ctx.save();ctx.translate(x,y);if(click){ctx.beginPath();ctx.arc(1,2,20,0,Math.PI*2);ctx.strokeStyle='#c6f56caa';ctx.lineWidth=3;ctx.stroke();}ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,30);ctx.lineTo(8,23);ctx.lineTo(15,35);ctx.lineTo(21,31);ctx.lineTo(14,20);ctx.lineTo(25,19);ctx.closePath();ctx.shadowColor='#0009';ctx.shadowBlur=4;ctx.fillStyle='#fff';ctx.fill();ctx.shadowColor='transparent';ctx.strokeStyle='#15171c';ctx.lineWidth=2;ctx.stroke();ctx.restore();}
const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
function lerp(a,b,t){t=ease(t);return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};}
const home=()=>({x:766,y:730});
function options(){return{side:$('side').value,reference:$('pace').value==='reference',relaxed:$('pace').value==='relaxed',hyper:$('pace').value==='hyper',reaction:+$('reaction').value,think:+$('think').value,glide:+$('glide').value,anticipate:$('anticipate').checked,drag:$('drag').checked,explore:$('explore').checked,engine:$('engine').checked,arrows:$('arrows').checked,premove:$('premove').checked,clocks:$('clocks').checked};}
function timing(i){return timings[i]??(game.moves[i].c===$('side').value?+$('reaction').value:+$('think').value);}
function duration(i){let total=0;for(let j=0;j<i;j++)total+=timing(j);return total;}
function clockFor(c,i,t){let clock=game.clock?.base??180000,inc=game.clock?.inc??0;for(let j=0;j<i;j++)if(game.moves[j].c===c){clock=Math.max(0,clock-timing(j)+inc);if(c!==$('side').value&&$('clocks').checked&&game.clock?.rows[j]?.clk!=null)clock=game.clock.rows[j].clk;}if(game.moves[i]?.c===c)clock=Math.max(0,clock-Math.max(0,t)*timing(i));return clock;}
function squareTint(n,fill){if(n==null)return;let p=point(n);ctx.fillStyle=fill;ctx.fillRect(p.x-S/2,p.y-S/2,S,S);}
function drawArrow(m){let a=point(m.f),b=point(m.t);if(m.partial!=null)b=AuraChoreo.curve(a,b,m.partial,.5);let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<7)return;let ux=dx/d,uy=dy/d,head=Math.min(24,d*.45),end={x:b.x-ux*head*.65,y:b.y-uy*head*.65};ctx.save();ctx.globalAlpha=.78;ctx.strokeStyle='#eea139';ctx.fillStyle='#eea139';ctx.lineWidth=11;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(end.x,end.y);ctx.stroke();ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-ux*head-uy*head*.62,b.y-uy*head+ux*head*.62);ctx.lineTo(b.x-ux*head+uy*head*.62,b.y-uy*head-ux*head*.62);ctx.closePath();ctx.fill();ctx.restore();}
function drawDots(s,moves){for(let n of moves){let p=point(n.t);ctx.fillStyle='#19202255';ctx.strokeStyle='#19202266';ctx.lineWidth=6;if(s.b[n.t]||n.ep){ctx.beginPath();ctx.arc(p.x,p.y,S*.43,0,Math.PI*2);ctx.stroke();}else{ctx.beginPath();ctx.arc(p.x,p.y,S*.115,0,Math.PI*2);ctx.fill();}}}
function timeString(ms){let s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function render(i=index,t=0){if(!game)return;let s=game.states[i],m=game.moves[i],own=m&&m.c===$('side').value, prev=game.moves[i-1],theme=AuraThemes.current().board.colors, bg=AuraThemes.current().background, side=$('side').value;
ctx.fillStyle=bg.base;ctx.fillRect(0,0,1440,810);ctx.fillStyle=bg.rail;ctx.fillRect(0,0,74,810);text('♞',37,42,37,'#c6f56c',700,'center');for(let [j,ch] of ['▦','◷','♟','⚙'].entries())text(ch,37,130+j*68,27,j===0?'#c6f56c':'#626b79',600,'center');text('AURA',35,780,11,'#777f8e',800,'center');
const nameFor=c=>c===side?$('name').value||'You':$('opponent').value||'Opponent';
function player(c,y){round(BX,y,35,35,6,c===side?'#c6f56c':'#353c49');text(c==='w'?'♔':'♚',BX+17.5,y+18,23,c===side?'#263018':'#d2d5df',700,'center');text(nameFor(c),BX+46,y+13,22,'#f1f2f4',700);text(c===side?'YOU':'OPPONENT',BX+46,y+33,11,'#8992a1',700);let clockMs=clockFor(c,i,t);round(BX+BS-162,y-1,162,43,6,s.turn===c?'#e3e7ec':'#272c36');text(timeString(clockMs)+'.'+Math.floor(clockMs%1000/100),BX+BS-81,y+21,31,s.turn===c?'#1b1e25':'#a7b1be',700,'center','monospace');}
player(opposite(side),25);player(side,735);
const scene=playing?AuraChoreo.scene(choreography,i,t,options(),point,home):{cursor:i>0?choreography?AuraChoreo.scene(choreography,i-1,1,options(),point,home).cursor:home():home()};
const highlight=scene.movepos&&!own?m:prev;
AuraThemes.board(ctx,BX,BY,BS);for(let n=0;n<64;n++){let p=point(n),x=p.x-S/2,y=p.y-S/2;if(highlight&&(n===highlight.f||n===highlight.t)){ctx.fillStyle=theme[2]+'80';ctx.fillRect(x,y,S,S);}let col=Math.round((p.x-BX-S/2)/S),row=Math.round((p.y-BY-S/2)/S);let ink=theme[1-(((n%8)+(n>>3))%2)];if(col===0)text(alg(n)[1],x+5,y+11,12,ink,800);if(row===7)text(alg(n)[0],x+S-8,y+S-9,12,ink,800,'center');}
if(scene.selection!=null)squareTint(scene.selection,'#d1e37699');
if(scene.marks)scene.marks.forEach(n=>squareTint(n,'#dd6a5e99'));
if(scene.queued){squareTint(scene.queued.f,'#c76a7d88');squareTint(scene.queued.t,'#c76a7daa');}
const movepos=scene.movepos,held=scene.held,returning=scene.returning;
// The opponent can move while the local player is already holding a piece.
// Keep the held piece above the opponent animation and do not duplicate it.
for(let n=0;n<64;n++){if(!s.b[n]||n===scene.rook?.f||(movepos&&n===m.f)||(held&&n===held.f)||(returning&&n===returning.f))continue;const p=point(n);piece(s.b[n],p.x,p.y);}
if(movepos)piece(s.b[m.f],movepos.x,movepos.y);
if(scene.dots?.length)drawDots(s,scene.dots);
if(returning&&s.b[returning.f])piece(s.b[returning.f],returning.pos.x,returning.pos.y);
if(held&&s.b[held.f])piece(s.b[held.f],held.pos.x,held.pos.y);
if(scene.rook)piece(s.b[scene.rook.f],scene.rook.pos.x,scene.rook.pos.y);
if(scene.arrows)scene.arrows.forEach(drawArrow);
round(RX,78,RW,640,12,bg.panel,bg.border);text('LIVE REPLAY',RX+25,110,15,'#a9b1bf',750);text((game.clock?.known?Math.round(game.clock.base/60000)+' + '+Math.round(game.clock.inc/1000):'3 + 0')+'  ·  Game',RX+25,145,25,'#f4f5f7',700);ctx.fillStyle='#313742';ctx.fillRect(RX,169,RW,1);
let startRow=Math.max(0,Math.floor(Math.max(0,i-1)/2)-10);for(let r=startRow;r<Math.min(Math.ceil(game.moves.length/2),startRow+11);r++){let y=188+(r-startRow)*37;if(r%2===0)round(RX+12,y-13,RW-24,34,4,bg.stripe);text((r+1)+'.',RX+28,y+6,16,'#9099a9',600);for(let k=0;k<2;k++){let j=r*2+k;if(j>=i)continue;let xx=RX+94+k*240;if(j===i-1)round(xx-10,y-12,190,36,4,'#485b36');text(game.moves[j].san,xx,y+6,21,j===i-1?'#c6f56c':'#dde1e8',650);}}
ctx.fillStyle=bg.border;ctx.fillRect(RX+20,620,RW-40,1);text('LAST MOVE TIME',RX+25,650,12,'#8994a6',750);let lastOwn=-1;for(let j=i-1;j>=0;j--)if(game.moves[j].c===side){lastOwn=j;break;}text(lastOwn>=0?(timing(lastOwn)/1000).toFixed(2)+'s':'—',RX+25,687,31,'#c6f56c',800);
text(i===game.moves.length?'REPLAY COMPLETE':'SIMULATED GAME',RX+RW-25,687,11,'#7e8796',700,'right');
cursor(scene.cursor.x,scene.cursor.y,false);}
// Setup and generation are completely separate from the finished video.
const HOLD_START=600,HOLD_END=1000;
// Keep the chess timeline in game milliseconds. Both encoders sample it
// at the requested rate, so slower exports still have full frame density.
function videoRate(){return Number($('videoSpeed').value)/100;}
function videoLength(gameMs,rate){return (HOLD_START+gameMs)/rate+($('pace').value==='reference'?2400:HOLD_END);}
function estimate(){if(!game)return;timings=AuraChoreo.timing(game,options());$('durationEstimate').textContent=timeString(videoLength(duration(game.moves.length),videoRate()));let count=game.clock?.rows.filter((r,i)=>game.moves[i].c!==$('side').value&&r.elapsed!=null).length||0;$('timingSource').textContent=$('clocks').checked&&count?count+' opponent moves use recorded times. Turn off PGN timing to use the delay slider for all moves.':options().reference?'Uses the clip’s first 11 opponent delays, then varies them for longer games.':'Opponent delays vary around your chosen pace.';}
let loadedPGN=null,selectedSide=$('side').value,pgnTimer=null;
const normalName=name=>String(name||'').trim().toLowerCase();
function setPlayerChoices(tags){
 for(const [side,tag,label] of [['w','White','White'],['b','Black','Black']]){
  const name=tags[tag]?.trim();$('side').querySelector('option[value="'+side+'"]').textContent=name&&name!=='?'?label+' — '+name:label;
 }
 $('playerHint').textContent=tags.White||tags.Black?'Choose your PGN player by name or colour. Names and board orientation update together.':'No player names in this PGN; choose White or Black.';
}
function load(){
 try{const raw=normalizePGN($('pgn').value),g=AuraChoreo.annotate(raw,parse(raw));const changed=raw!==loadedPGN;
 if(changed){
  root.dispatchEvent(new Event('gamechange'));
  const previousName=normalName($('name').value),names={w:g.tags.White?.trim(),b:g.tags.Black?.trim()};
  const matched=['w','b'].find(c=>normalName(names[c])===previousName&&previousName&&previousName!=='you'&&previousName!=='opponent')||
   ['w','b'].find(c=>normalName(names[c])===normalName(identity.following?.username)&&identity.following?.username);
  if(matched)$('side').value=matched;
  selectedSide=$('side').value;setPlayerChoices(g.tags);
  if(names.w||names.b){$('name').value=names[selectedSide]||'You';$('opponent').value=names[opposite(selectedSide)]||'Opponent';}
  loadedPGN=raw;
 }
 game=g;choreography=null;index=0;
 $('error').textContent=g.moves.length+' half-moves validated';$('error').classList.add('valid');estimate();return true;
 }catch(e){$('error').textContent=e.message;$('error').classList.remove('valid');$('durationEstimate').textContent='—';return false;}
}
$('name').value=identity.displayName||identity.following?.username||'You';
$('pgn').value=demo;load();
$('load').onclick=()=>{clearTimeout(pgnTimer);load();};$('demo').onclick=()=>{$('pgn').value=demo;load();};
$('pgn').oninput=()=>{clearTimeout(pgnTimer);$('error').textContent='';$('durationEstimate').textContent='—';pgnTimer=setTimeout(load,260);};
$('side').onchange=()=>{const side=$('side').value;if(normalizePGN($('pgn').value)!==loadedPGN&&!load())return;$('side').value=side;if(side!==selectedSide){if(game.tags.White||game.tags.Black){const oldName=$('name').value;$('name').value=$('opponent').value;$('opponent').value=oldName;}selectedSide=side;}estimate();};
for(let id of ['reaction','think','glide']){$(id).oninput=()=>{$(id+'Num').value=id==='reaction'&&$('pace').value==='reference'?(+$('reaction').value/500).toFixed(2)+'×':(+$(id).value/1000).toFixed(2)+'s';estimate();};}
const speeds={reference:100,relaxed:60,normal:100,hyper:100};
function updateRate(){
 $('videoSpeedNum').value=videoRate().toFixed(2)+'×';
 $('videoSpeed').setAttribute('aria-valuetext',videoRate().toFixed(2)+' times normal speed');
}
$('videoSpeed').oninput=()=>{updateRate();estimate();};
updateRate();
const delays={reference:1500,relaxed:2000,normal:650,hyper:650};
const pacePreferences={reference:{reaction:500,premove:false,clocks:false},standard:{reaction:170,premove:true,clocks:true}};
let currentPace=$('pace').value;
$('pace').oninput=()=>{
 speeds[currentPace]=+$('videoSpeed').value;
 delays[currentPace]=+$('think').value;
 const previous=pacePreferences[currentPace==='reference'?'reference':'standard'];
 Object.assign(previous,{reaction:+$('reaction').value,premove:$('premove').checked,clocks:$('clocks').checked});
 currentPace=$('pace').value;
 const settings=pacePreferences[currentPace==='reference'?'reference':'standard'];
 $('reaction').value=settings.reaction;
 $('premove').checked=settings.premove;
 $('clocks').checked=settings.clocks;
 root.querySelector('label[for="reaction"]').textContent=currentPace==='reference'?'Reply time scale':'Reply target';
 $('reaction').oninput();
 $('videoSpeed').value=speeds[currentPace];updateRate();
 $('think').value=delays[currentPace];
 $('think').oninput();
};
for(let id of ['clocks','engine','premove','arrows','anticipate','drag','explore'])$(id).oninput=estimate;
function showStage(which){
 $('setupHeader').hidden=which!=='setup';$('setupScreen').hidden=which!=='setup';
 $('generationStage').hidden=which!=='generation';$('videoStage').hidden=which!=='video';
 host.classList.toggle('stage-active',which!=='setup');
}
// Upload only the final recording, after an explicit sharing action.
const shareBox=document.createElement('section');
shareBox.style.cssText='width:100%;display:grid;gap:12px;justify-items:center;min-width:0';
shareBox.innerHTML=`
<button class="secondary" id="showShare">Share video</button>
<div id="linkPanel" hidden>
 <p style="font-size:14px;margin:0 0 12px">Upload this recording, including visible names, to Filebin for about five days. Anyone with the link can download or delete it.</p>
 <button id="uploadClip" class="primary">Upload and create link</button>
 <div id="linkResult" hidden>
  <input aria-label="Video link" id="clipLink" readonly style="width:100%;margin-bottom:12px">
  <button class="secondary" id="copyClip">Copy link</button>
  <button class="secondary" id="sendClip">Share link</button>
 </div>
 <p id="linkExpiry" style="font-size:14px;margin:10px 0"></p>
 <span role="status" id="linkStatus"></span>
</div>`;
$('readyActions').insertBefore(shareBox,$('editSetup'));
let upload;
function resetSharing(){
 upload?.abort();upload=null;
 $('linkPanel').hidden=$('linkResult').hidden=true;
 $('uploadClip').hidden=false;
 $('uploadClip').textContent='Upload and create link';
 $('clipLink').value=$('linkExpiry').textContent=$('linkStatus').textContent='';
}
$('showShare').onclick=()=>{
 $('linkPanel').hidden=!$('linkPanel').hidden;
 if(!$('linkPanel').hidden)shareBox.scrollIntoView({block:'nearest'});
};
$('uploadClip').onclick=async()=>{
 if(upload){upload.abort();return;}
 if(!videoBlob)return;
 const clip=videoBlob,controller=upload=new AbortController();
 const bin=crypto.randomUUID().replaceAll('-','').slice(0,24);
 const url='https://filebin.net/'+bin;
 const name='aura-replay.'+(clip.type.includes('mp4')?'mp4':'webm');
 const status=$('linkStatus');
 $('uploadClip').textContent='Cancel upload';
 status.textContent='Uploading '+(clip.size/1048576).toFixed(1)+' MB…';
 const deadline=setTimeout(()=>controller.abort('timeout'),300000);
 try{
  const response=await fetch(url+'/'+name,{method:'POST',body:clip.slice(),credentials:'omit',
   referrerPolicy:'no-referrer',signal:controller.signal,headers:{Accept:'application/json'}});
  if(!response.ok)throw Error('Filebin returned '+response.status);
  const data=await response.json();
  if(data.bin?.id!==bin||data.file?.filename!==name)throw Error('Upload could not be verified');
  if(upload!==controller)return;
  $('clipLink').value=url;
  const expiry=Date.parse(data.bin.expired_at);
  $('linkExpiry').textContent=Number.isFinite(expiry)?'Expires '+new Date(expiry).toLocaleString():'Expires in about five days';
  $('uploadClip').hidden=true;
  $('linkResult').hidden=false;
  status.textContent='Link ready. Save it before leaving this screen.';
  shareBox.scrollIntoView({block:'nearest'});
 }catch(e){
  if(upload===controller)status.textContent=controller.signal.aborted&&controller.signal.reason!=='timeout'?'Upload cancelled.':'Upload failed. Try again or download the video.';
 }finally{
  clearTimeout(deadline);
  if(upload===controller){upload=null;$('uploadClip').textContent='Upload and create link';}
 }
};
$('copyClip').onclick=async()=>{
 try{await navigator.clipboard.writeText($('clipLink').value);$('linkStatus').textContent='Link copied.';}
 catch{$('clipLink').select();$('linkStatus').textContent='Copy the selected link.';}
};
$('sendClip').hidden=!navigator.share;
$('sendClip').onclick=async()=>{
 try{await navigator.share({title:'BestMove Chess Replay',url:$('clipLink').value});}
 catch(e){if(e.name!=='AbortError')$('linkStatus').textContent='Use Copy link instead.';}
};

function clearVideo(){resetSharing();const v=$('replayVideo');v.pause();v.removeAttribute('src');v.load();if(videoURL)URL.revokeObjectURL(videoURL);videoURL=null;videoBlob=null;}
function stopStream(){if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}}
function resetGeneration(){generationToken++;analysisAbort?.abort();analysisAbort=null;cancelAnimationFrame(animationFrame);clearTimeout(finishTimer);playing=false;if(recording&&recording.state!=='inactive'){try{recording.stop();}catch{}}recording=null;stopStream();}
function returnToSetup(){upload?.abort();resetGeneration();$('replayVideo').pause();if(root.fullscreenElement=== $('videoStage'))document.exitFullscreen().catch(()=>{});showStage('setup');$('exportStatus').textContent='Ready to generate a new video.';}
function download(){if(!videoBlob||!videoURL)return;let a=document.createElement('a');a.href=videoURL;a.download='aura-replay.'+(videoBlob.type.includes('mp4')?'mp4':'webm');a.click();}
function showProgress(ms,total){const pct=Math.min(99,Math.max(0,Math.round(ms/total*100)));$('generationProgress').value=pct;$('generationPercent').textContent=pct+'%';$('generationMoves').textContent=index+' / '+game.moves.length+' moves · '+Math.ceil(Math.max(0,total-ms)/1000)+'s remaining';}
function videoConfig(){
 const mobile=/iPad|iPhone|iPod|Android/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 return mobile?{width:1280,height:720,fps:60,bitrate:5000000}:{width:1920,height:1080,fps:60,bitrate:10000000};
}
function setupVideoCanvas(){const c=videoConfig();canvas.width=c.width;canvas.height=c.height;ctx.setTransform(c.width/1440,0,0,c.height/810,0,0);return c;}
function ready(){
 playing=false;$('generationTitle').textContent='Your video is ready';const queued=choreography?.plans.filter(p=>p.prem).length||0,cues=choreography?.plans.filter(p=>p.arrow||p.highlightOnly).length||0;$('generationMessage').textContent=(choreography?.engineOK?'BestMove · '+choreography.plans.length+' positions reviewed · ':options().engine?'Analysis unavailable · ':'')+cues+' on-board cues · '+queued+' premoves played · '+(choreography?.plans.filter(p=>p.failed&&p.queue).length||0)+' cancelled · '+(choreography?.plans.filter(p=>p.inspection).length||0)+' reconsidered moves. Open or download your recording.';$('generationProgress').value=100;$('generationPercent').textContent='100%';$('generationMoves').textContent=game.moves.length+' / '+game.moves.length+' moves';
 $('cancelGeneration').hidden=true;$('readyActions').hidden=false;$('generationStage').classList.add('is-ready');$('openVideo').focus();
}
function fail(message){resetGeneration();showStage('setup');$('exportStatus').textContent=message;$('exportStatus').scrollIntoView({block:'nearest'});}
async function generate(){
 clearTimeout(pgnTimer);if(!AuraThemes.ready)return;if(!load()){$('exportStatus').textContent='PGN could not be validated: '+$('error').textContent;$('error').scrollIntoView({block:'center'});return;}
 if((!canvas.captureStream||!window.MediaRecorder)&&(!window.VideoEncoder||!window.VideoFrame)){$('exportStatus').textContent='This browser cannot generate video files. Try a recent desktop Chrome, Edge, Firefox or Safari browser.';return;}
 resetGeneration();clearVideo();const token=generationToken;index=0;chunks=[];
 $('generationStage').classList.remove('is-ready');$('generationTitle').textContent='Generating your video';$('generationMessage').textContent='Rendering your fullscreen recording. Keep this tab open.';$('generationProgress').value=0;$('generationPercent').textContent='0%';$('generationMoves').textContent='0 / '+game.moves.length+' moves';$('cancelGeneration').hidden=false;$('readyActions').hidden=true;showStage('generation');
 try{
   const opt=options(), rate=videoRate(), controller=new AbortController();analysisAbort=controller;$('generationTitle').textContent='Analysing your game';$('generationMessage').textContent=opt.engine?'Starting BestMove’s Stockfish engine…':'Planning legal moves and cursor choreography…';
   choreography=await AuraChoreo.analyse(game,opt,controller.signal,(done,total,engineOK)=>{if(token!==generationToken)return;$('generationMoves').textContent=done+' / '+total+' positions';$('generationProgress').value=Math.round(done/total*100);$('generationPercent').textContent=Math.round(done/total*100)+'%';$('generationMessage').textContent=engineOK?'BestMove · checking tactical lines for both sides…':'Planning legal movement and timing…';});
   if(token!==generationToken)return;
   if(opt.engine&&choreography.engineOK)root.dispatchEvent(new CustomEvent('reviewed',{detail:choreography}));
   timings=choreography.durations;AuraChoreo.prepare(choreography,opt,point,home);$('generationProgress').value=0;$('generationPercent').textContent='0%';$('generationTitle').textContent='Generating your video';$('generationMessage').textContent=opt.engine&&!choreography.engineOK?'Stockfish was unavailable; rendering legal moves without engine cues.':'Rendering your fullscreen recording. Keep this tab open.';
   const config=setupVideoCanvas();
   let timeline=[0];for(let j=0;j<game.moves.length;j++)timeline.push(timeline[j]+timing(j));
   let total=videoLength(timeline.at(-1),rate),startTime=null;
   const draw=elapsed=>{
    const moveTime=elapsed*rate-HOLD_START;
    if(moveTime<0){index=0;playing=game.moves[0].c===opt.side&&opt.anticipate;render(0,playing?moveTime/timing(0):0);}
    else if(moveTime<timeline.at(-1)){while(index<game.moves.length&&moveTime>=timeline[index+1])index++;playing=true;render(index,(moveTime-timeline[index])/(timeline[index+1]-timeline[index]));}
    else{index=game.moves.length;playing=false;render(index,0);}
   };
   const accept=blob=>{if(token!==generationToken)return;videoBlob=blob;videoURL=URL.createObjectURL(blob);$('replayVideo').src=videoURL;ready();};
   // Render at exact video timestamps, as fast as the encoder allows.
   if(window.VideoEncoder&&window.VideoFrame){
    try{$('generationMessage').textContent='Accelerated video encoding · processing frames directly…';
      const blob=await AuraEncoder.encode(canvas,config,total,draw,(elapsed,total)=>{if(token!==generationToken)return;showProgress(elapsed,total);$('generationMoves').textContent=index+' / '+game.moves.length+' moves encoded';},controller.signal);
      if(token!==generationToken)return;if(blob){accept(blob);return;}
    }catch(e){if(token!==generationToken||controller.signal.aborted)return;console.warn('Accelerated encoding unavailable',e);}
   }
   if(!canvas.captureStream||!window.MediaRecorder)throw Error('This browser has no compatible video encoder.');
   index=0;playing=false;render(0,0);$('generationMessage').textContent='Compatibility recording · keep this tab open.';stream=canvas.captureStream(config.fps);
   const types=['video/mp4','video/webm;codecs=vp8','video/webm;codecs=vp9','video/webm',''];
   let rec=null,type='',lastError;
   for(const candidate of types){
    try{if(candidate&&typeof MediaRecorder.isTypeSupported==='function'&&!MediaRecorder.isTypeSupported(candidate))continue;
     const opts={videoBitsPerSecond:config.bitrate};if(candidate)opts.mimeType=candidate;
     rec=new MediaRecorder(stream,opts);type=candidate;break;
    }catch(e){lastError=e;}
   }
   if(!rec)throw lastError||Error('No supported video encoder found.');recording=rec;
   rec.ondataavailable=e=>{if(token===generationToken&&e.data.size)chunks.push(e.data);};
   rec.onerror=e=>{if(token===generationToken)fail('Video encoder error: '+(e.error?.message||'Try opening AURA in Safari or Chrome directly.'));};
   rec.onstop=()=>{if(token!==generationToken)return;stopStream();recording=null;let mime=rec.mimeType||type||'video/webm';videoBlob=new Blob(chunks,{type:mime});if(!videoBlob.size){fail('The browser returned an empty recording. Please try again.');return;}videoURL=URL.createObjectURL(videoBlob);$('replayVideo').src=videoURL;ready();};
   rec.start(250);
   const frame=now=>{
    if(token!==generationToken)return;
    try{if(startTime===null)startTime=now;let elapsed=now-startTime;draw(elapsed);
    showProgress(elapsed,total);
    if(elapsed>=total){playing=false;$('generationMessage').textContent='Finalising video file…';if(rec.state==='recording')rec.stop();return;}
    animationFrame=requestAnimationFrame(frame);
    }catch(e){if(token===generationToken)fail('Rendering stopped at move '+(index+1)+': '+e.message);}
   };animationFrame=requestAnimationFrame(frame);
 }catch(e){if(token===generationToken)fail('Video generation unavailable: '+e.message);}
}
$('export').onclick=generate;$('cancelGeneration').onclick=returnToSetup;$('editSetup').onclick=returnToSetup;$('backToSetup').onclick=returnToSetup;
$('readyDownload').onclick=download;$('downloadVideo').onclick=download;
function revealOverlay(){const stage=$('videoStage');stage.classList.remove('hide-overlay');clearTimeout(overlayTimer);if(!$('replayVideo').paused)overlayTimer=setTimeout(()=>stage.classList.add('hide-overlay'),2200);}
$('openVideo').onclick=()=>{
 if(!videoURL)return;showStage('video');const v=$('replayVideo');v.currentTime=0;v.play().catch(()=>{});revealOverlay();
 // Native fullscreen is optional: the player still occupies the whole viewport.
 const stage=$('videoStage');if(stage.requestFullscreen)stage.requestFullscreen().catch(()=>{});
};
$('videoFullscreen').onclick=()=>{const stage=$('videoStage');if(root.fullscreenElement===stage)document.exitFullscreen().catch(()=>{});else if(stage.requestFullscreen)stage.requestFullscreen().catch(()=>{});else if($('replayVideo').webkitEnterFullscreen)$('replayVideo').webkitEnterFullscreen();};
$('videoStage').addEventListener('pointermove',revealOverlay);$('videoStage').addEventListener('pointerdown',revealOverlay);$('videoStage').addEventListener('focusin',revealOverlay);
$('replayVideo').addEventListener('play',revealOverlay);$('replayVideo').addEventListener('pause',revealOverlay);$('replayVideo').addEventListener('ended',revealOverlay);
$('replayVideo').addEventListener('error',()=>{if(videoURL&& !$('videoStage').hidden){$('videoStage').classList.remove('hide-overlay');}});
window.addEventListener('pagehide',e=>{if(!e.persisted&&videoURL)URL.revokeObjectURL(videoURL);});
// Theme studio: the same asset renderer is used in settings, playback and export.
function drawThemePreview(el,boardId,setId,small=false){
 const g=el.getContext('2d'),n=el.width,step=n/8;
 AuraThemes.board(g,0,0,n,boardId);
 const b=initial().b;
 for(let i=0;i<64;i++)if(b[i])AuraThemes.piece(g,color(b[i])+b[i].toLowerCase(),(i%8+.5)*step,((i>>3)+.5)*step,step,setId);
}
function buildThemes(){
 for(const [key,list,container] of [['pieces',AuraThemes.sets,'pieceChoices'],['board',AuraThemes.boards,'boardChoices'],['background',AuraThemes.backgrounds,'backgroundChoices']]){
  const parent=$(container);parent.replaceChildren();
  for(const item of list){const button=document.createElement('button');button.type='button';button.className='theme-choice';button.dataset.themeKey=key;button.dataset.themeId=item.id;button.setAttribute('aria-pressed','false');
   const visual=document.createElement('canvas');visual.width=key==='pieces'?180:128;visual.height=key==='pieces'?76:64;visual.setAttribute('aria-hidden','true');button.append(visual);const title=document.createElement('span');title.textContent=item.name;button.append(title);button.onclick=()=>AuraThemes.select(key,item.id);parent.append(button);}
 }
}
function refreshThemes(){
 const {set,board,background}=AuraThemes.current();
 for(const el of root.querySelectorAll('.theme-choice')){
  const key=el.dataset.themeKey,id=el.dataset.themeId,c=el.querySelector('canvas'),g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);
  if(key==='pieces'){g.fillStyle='#a5ad91';g.fillRect(0,0,c.width,c.height);g.fillStyle='#697e57';g.fillRect(c.width/2,0,c.width/2,c.height);AuraThemes.piece(g,'wn',c.width/4,c.height/2,74,id);AuraThemes.piece(g,'bq',c.width*3/4,c.height/2,74,id);}
  else if(key==='board'){AuraThemes.board(g,0,-32,128,id);}
  else{const b=AuraThemes.backgrounds.find(x=>x.id===id);g.fillStyle=b.base;g.fillRect(0,0,128,64);g.fillStyle=b.rail;g.fillRect(0,0,12,64);g.fillStyle=b.panel;g.fillRect(83,8,37,48);g.strokeStyle=b.border;g.strokeRect(83,8,37,48);g.fillStyle=b.stripe;g.fillRect(89,19,25,6);g.fillRect(89,31,25,6);g.fillRect(89,43,25,6);g.fillStyle='#9ca789';g.fillRect(23,8,48,48);g.fillStyle='#64755e';for(let y=0;y<4;y++)for(let x=0;x<4;x++)if((x+y)%2)g.fillRect(23+x*12,8+y*12,12,12);}
  el.setAttribute('aria-pressed',String(AuraThemes.state[key]===id));
 }
 drawThemePreview($('themePreview'),board.id,set.id);drawThemePreview($('themeMini'),board.id,set.id,true);
 $('themeTitle').textContent=set.name+' / '+board.name;$('themeSubtitle').textContent=background.name+' background';$('previewName').textContent=set.name+' · '+board.name;$('previewWindow').style.background=background.base;$('previewWindow').style.borderColor=background.border;
 if(!playing)render();
}
buildThemes();AuraThemes.onChange(refreshThemes);refreshThemes();
function openThemes(){$('themesDialog').showModal();refreshThemes();}
$('themesOpen').onclick=openThemes;$('themesClose').onclick=()=> $('themesDialog').close();$('themesDone').onclick=()=> $('themesDialog').close();
$('themesDialog').addEventListener('click',e=>{if(e.target===$('themesDialog'))$('themesDialog').close();});
const spec=videoConfig();$('videoSpec').textContent=spec.width+' × '+spec.height+' · '+spec.fps+' fps target · Silent';
$('export').disabled=true;
Promise.all([AuraThemes.init(),AuraChoreo.loadCursor()]).then(([errors])=>{$('export').disabled=false;root.dispatchEvent(new Event('assetsready'));$('exportStatus').textContent=errors.length?'Some theme assets could not load. Try another theme.':'Ready to generate a fullscreen video.';});

const el=id=>root.getElementById(id);
const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
const message=text=>el('network').textContent=text;
let source='pgn',lookup,review,choosing=false;
const tabs=[...el('sources').children];
const lock=()=>{
 const blocked=source!=='pgn'||choosing||!!review;
 el('export').disabled=blocked||!AuraThemes.ready;
 el('scout').disabled=source!=='pgn'||choosing;
 el('load').disabled=choosing;
 el('side').disabled=source!=='pgn'||choosing;
};
function cancelSearch(){
 lookup?.abort();lookup=null;
 el('lookup').disabled=false;
 el('matches').hidden=true;el('matches').replaceChildren();message('');
 choosing=false;lock();
}
function resetReview(){
 review?.abort();review=null;
 el('scout').textContent='Review game';
 el('scoutStatus').textContent='Review both sides before rendering. AURA reuses this analysis when you generate the video.';
 el('findings').replaceChildren();lock();
}
function switchTo(next){
 source=next;cancelSearch();
 const local=source==='pgn',cc=source==='chesscom';
 tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.source===source)));
 el('pasteBox').hidden=!local;el('remote').hidden=local||source==='saved';
 el('savedPanel').hidden=source!=='saved';
 if(source==='saved')listLibrary();el('ccFields').hidden=!cc;
 el('error').hidden=!local;
 el('gameUrl').value=source==='lichess'&&identity.following?.provider==='lichess'?'@'+identity.following.username:'';
 el('urlLabel').textContent=cc?'Game link (optional)':'Public game link, ID or username';
 el('gameUrl').placeholder=cc?'chess.com/game/live/…':'lichess.org/… or @username';
 el('platformHint').textContent=cc?'Leave the month blank for the latest archive. A link filters the selected player’s games.':'Use @ for a username that looks like an eight-character game ID. Recent games include clock times when available.';
 if(!local){clearTimeout(pgnTimer);resetReview();}
 else {
  const raw=normalizePGN(el('pgn').value);
  try{const entries=pgnGames(raw);if(entries.length>1){showGames(entries.map(pgn=>({pgn})));return;}}catch{}
  load();
 }
}
tabs.forEach(b=>b.onclick=()=>{if(b.dataset.source!==source)switchTo(b.dataset.source);});
el('remote').oninput=cancelSearch;
el('demo').addEventListener('click',()=>switchTo('pgn'));
function selectGame(row,user){
 clearTimeout(pgnTimer);
 const raw=normalizePGN(row.pgn);
 try{parse(raw);}catch(e){message(e.message);return;}
 el('pgn').value=raw;switchTo('pgn');
 if(user){
  const c=['w','b'].find(c=>normalName(game.tags[c==='w'?'White':'Black'])===normalName(user));
  if(c&&el('side').value!==c){el('side').value=c;el('side').onchange();}
 }
 message('Loaded '+(game.tags.White||'White')+' vs '+(game.tags.Black||'Black')+'.');
}
function showGames(rows,user){
 if(!rows.length){message('No public standard games found. Try another player or month.');return;}
 if(rows.length===1){selectGame(rows[0],user);return;}
 choosing=true;lock();
 const box=el('matches');box.hidden=false;box.replaceChildren();
 message(rows.length+' games found. Choose one to import.');
 let index=0;
 function next(){
  const end=Math.min(rows.length,index+20);
  for(;index<end;index++){
   const r=rows[index],tags=r.game?.headers;
   const field=k=>tags?.[k]||r.pgn.match(new RegExp('\\['+k+'\\s+"([^"]+)"\\]','i'))?.[1];
   const label=(r.white||field('White')||'White')+' vs '+(r.black||field('Black')||'Black');
   const b=node('button','');b.append(node('strong',label),node('small',[r.date||field('Date'),field('TimeControl'),field('Result'),'#'+(index+1)].filter(Boolean).join('  ·  ')));
   b.onclick=()=>selectGame(r,user);box.append(b);
  }
  if(index<rows.length){const more=node('button','Show more');more.onclick=()=>{more.remove();next();};box.append(more);}
 }
 next();
}
el('remote').onsubmit=async e=>{
 e.preventDefault();cancelSearch();
 const c=lookup=new AbortController();
 el('lookup').disabled=true;message('Looking up public games…');
 const value=el('gameUrl').value.trim(),cc=source==='chesscom';
 const byLink=!cc&&(/^[a-z0-9]{8}$/i.test(value)||value.includes('/'));
 const username=cc?el('ccUser').value.trim():byLink?'':value.replace(/^@/,'');
 try{
  const games=cc?await chesscomGames({username,month:el('ccMonth').value,url:value},c.signal):
   await lichessGames({username,url:byLink?value:''},c.signal);
  if(!c.signal.aborted)showGames(games,username);
 }catch(err){if(!c.signal.aborted)message(err.message);}
 finally{if(lookup===c)el('lookup').disabled=false;}
};
el('chooseFile').onclick=()=>el('pgnFile').click();
el('pgnFile').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 e.target.value='';cancelSearch();const c=lookup=new AbortController();
 try{
  if(file.size>4000000)throw Error('Choose a PGN file up to 4 MB.');
  const raw=await file.text();
  if(!c.signal.aborted)showGames(pgnGames(normalizePGN(raw)).map(pgn=>({pgn})));
 }catch(err){if(!c.signal.aborted)message(err.message);}
};
el('pgn').addEventListener('input',()=>{
 cancelSearch();resetReview();
 const raw=normalizePGN(el('pgn').value);
 if(!raw)return;
 try{
  const entries=pgnGames(raw);
  if(entries.length>1){clearTimeout(pgnTimer);showGames(entries.map(pgn=>({pgn})));}
 }catch(err){message(err.message);}
});
root.addEventListener('gamechange',resetReview);
function report(result){
 const box=el('findings');box.replaceChildren();
 let count=0;
 result.plans.forEach((p,i)=>{
  const data=p.evidence;if(!data)return;
  const items=data.findings.length?data.findings:data.alternatives.slice(0,1);
  for(const item of items){
   const d=node('details',''),turn=(1+(i>>1))+(i%2?'… ':'. ')+p.m.san;
   const stage=item.stage==='available'&&item.code!==alg(p.m.f)+alg(p.m.t)+(p.m.pr||'')?'alternative '+item.line.split(' ')[0]:item.stage;
   d.append(node('summary',turn+' · '+item.title+' · '+stage));
   if(item.detail)d.append(node('p',item.detail));
   d.append(node('code',item.line),node('small',item.status));
   box.append(d);count++;
  }
 });
 el('scoutStatus').textContent=result.plans.length+' positions reviewed · '+count+' tactical findings. Expand a line to see the evidence.';
}
root.addEventListener('reviewed',e=>report(e.detail));
el('scout').onclick=async()=>{
 if(review){resetReview();return;}
 clearTimeout(pgnTimer);if(!load())return;
 const c=review=new AbortController();lock();
 el('scout').textContent='Cancel review';el('scoutStatus').textContent='Starting Stockfish…';
 try{
  const r=await AuraChoreo.analyse(game,{...options(),engine:true},c.signal,(n,total)=>{
   if(!c.signal.aborted)el('scoutStatus').textContent='Checking tactics · '+n+' / '+total;
  });
  if(!r.engineOK)throw Error(r.engineError||'Review unavailable.');
  if(!c.signal.aborted)report(r);
 }catch(e){if(!c.signal.aborted)el('scoutStatus').textContent=e.message;}
 finally{if(review===c){review=null;el('scout').textContent='Review again';lock();}}
};
root.addEventListener('assetsready',lock);

 if(identity.following?.provider==='chesscom')el('ccUser').value=identity.following.username;
 let libraryTicket=0;
 async function listLibrary(offset=0){
  const request=++libraryTicket;
  const box=el('savedList');
  if(!offset)box.replaceChildren();
  el('moreSaved').hidden=true;
  message('Loading saved reviews…');
  try{
   const {rows,more}=await listSavedReviews({query:el('findSaved').value,limit:12,offset});
   if(request!==libraryTicket||source!=='saved')return;
   message(rows.length?'':'No matching reviews saved on this device.');
   for(const card of rows){
    const b=node('button','');
    b.append(node('strong',card.white+' vs '+card.black),
      node('small',[card.opening,card.date,card.score].filter(Boolean).join(' · ')));
    b.onclick=async()=>{
     try{
      const pgn=await exportSavedPGN(card.id);
      if(source==='saved'&&box.contains(b))selectGame({pgn});
     }catch(e){message(e.message);}
    };
    box.append(b);
   }
   el('moreSaved').hidden=!more;
   el('moreSaved').onclick=()=>listLibrary(offset+rows.length);
  }catch(e){if(source==='saved')message(e.message);}
 }
 el('findSaved').oninput=()=>listLibrary();
 el('exitStudio').onclick=()=>host.closest('dialog').close();
 return {
  open(pgn, library){
   if(library){switchTo("saved");host.closest("dialog").scrollTop=0;return;}
   if(pgn){
    clearTimeout(pgnTimer);
    el('pgn').value=normalizePGN(pgn);
    switchTo('pgn');
   }else if(source==='saved')listLibrary();
   host.closest('dialog').scrollTop=0;
  },
  leave(){
   clearTimeout(pgnTimer);lookup?.abort();
   if(review)resetReview();
   if(!el('setupScreen').hidden)returnToSetup();
   if(source!=='pgn')cancelSearch();
  },
  back(){
   if(el('setupScreen').hidden){returnToSetup();return true;}
   return false;
  }
 };
}

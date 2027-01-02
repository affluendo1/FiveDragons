'use strict';
export const AuraThemes=(()=>{
const BASE='aura/chess/', sets=[
 {id:'recording',name:'Recording',note:'Textured monochrome pieces from the reference'},
 {id:'main',name:'Main',note:'Textured illustrated pieces',file:(c,p)=>c+p+'.png'},
 {id:'cburnett',name:'CBurnett',note:'Classic tournament silhouettes',file:(c,p)=>c+p.toUpperCase()+'.svg'},
 {id:'meridian',name:'Meridian',note:'Clean, sculpted pieces',file:(c,p)=>c+p+'.svg'},
 {id:'tatiana',name:'Tatiana',note:'Distinctive traditional pieces',file:(c,p)=>c+p.toUpperCase()+'.svg'}
], boards=[
 {id:'sand',name:'Sand',colors:['#f6f6f6','#caa96b','#b4f638']},
 {id:'green',name:'Green',file:'green.png',colors:['#ffffdd','#6d8753','#f4e65d']},
 {id:'blue',name:'Blue',file:'blue.png',colors:['#dee3e6','#788a94','#c8f56b']},
 {id:'brown',name:'Brown',file:'brown.png',colors:['#f0d9b5','#946f51','#f7dc69']},
 {id:'grey',name:'Grey',file:'grey.jpg',colors:['#b8b8b8','#7d7d7d','#c8f56b']},
 {id:'maple',name:'Maple',file:'maple.jpg',colors:['#e8ceab','#bc7944','#f6e178']},
 {id:'midnight',name:'Midnight',colors:['#bdc7d2','#59687c','#c5f669']},
 {id:'emerald',name:'Emerald',colors:['#dfebcb','#547c65','#f0d681']},
 {id:'ivory',name:'Ivory',colors:['#eadcc0','#997853','#fce87c']}
], backgrounds=[
 {id:'table',name:'Chess table',base:'#181617',rail:'#121011',panel:'#151314',stripe:'#211f20',border:'#383637'},
 {id:'original',name:'Original',base:'#11141b',rail:'#191d25',panel:'#1c2029',stripe:'#232832',border:'#343b47'},
 {id:'obsidian',name:'Obsidian',base:'#0c0d0f',rail:'#151619',panel:'#1b1c20',stripe:'#222429',border:'#31333a'},
 {id:'forest',name:'Forest',base:'#17201b',rail:'#202c24',panel:'#26372d',stripe:'#2c4033',border:'#3b5242'},
 {id:'navy',name:'Navy',base:'#121e30',rail:'#19293e',panel:'#20334a',stripe:'#263c55',border:'#37536f'},
 {id:'graphite',name:'Graphite',base:'#282a2f',rail:'#33363d',panel:'#3b4049',stripe:'#444954',border:'#575f6b'}
];
const byId=(list,id)=>list.find(x=>x.id===id)||list[0];
const defaults={pieces:'recording',board:'sand',background:'table'};
let state={...defaults},table;
try{const v=JSON.parse(localStorage.getItem('aura.visual-themes.v1')||'{}');for(let [k,list] of [['pieces',sets],['board',boards],['background',backgrounds]])if(list.some(x=>x.id===v[k]))state[k]=v[k];}catch{}
const pieces={}, boardImages={}, pending={}, listeners=new Set();let ready=false;
function notify(){for(const cb of listeners)cb();}
function loadImage(src){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(new Error('Asset unavailable: '+src));im.src=src;});}
// Keep the original PNGs intact. Remove only white connected to the outer edge,
// so the textured ivory interior and the black outline remain authentic.
function transparentMain(im){
 const n=384,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,n,n);
 const data=g.getImageData(0,0,n,n),d=data.data,mask=new Uint8Array(n*n),queue=new Uint32Array(n*n);let head=0,tail=0;
 function push(i){if(mask[i])return;const j=i*4,r=d[j],gr=d[j+1],b=d[j+2];if(Math.min(r,gr,b)<220||Math.max(r,gr,b)-Math.min(r,gr,b)>25)return;mask[i]=1;queue[tail++]=i;}
 for(let k=0;k<n;k++){push(k);push(n*(n-1)+k);push(k*n);push(k*n+n-1);}
 while(head<tail){const i=queue[head++],x=i%n,y=i/n|0;if(x)push(i-1);if(x<n-1)push(i+1);if(y)push(i-n);if(y<n-1)push(i+n);}
 for(let i=0;i<n*n;i++){const j=i*4;if(mask[i]){d[j+3]=0;continue;}
 // Recover a one-pixel antialiased black contour against the white background.
 const x=i%n,y=i/n|0;if((x&&mask[i-1])||(x<n-1&&mask[i+1])||(y&&mask[i-n])||(y<n-1&&mask[i+n])){
 const v=Math.min(d[j],d[j+1],d[j+2]);if(v>30){d[j+3]=255-v;d[j]=d[j+1]=d[j+2]=0;}
 }}
 g.putImageData(data,0,0);return c;
}
async function loadSet(id){if(pieces[id])return pieces[id];if(pending[id])return pending[id];const set=byId(sets,id);
 if(id==='recording'){
  pending[id]=loadImage('aura/recording-pieces.webp').then(atlas=>pieces[id]={atlas});
  return pending[id];
 }
 pending[id]=Promise.all([...['w','b']].flatMap(c=>[...'kqrbnp'].map(async p=>[c+p,id==='main'?transparentMain(await loadImage(BASE+'pieces/'+id+'/'+set.file(c,p))):await loadImage(BASE+'pieces/'+id+'/'+set.file(c,p))]))).then(arr=>pieces[id]=Object.fromEntries(arr)).catch(e=>{console.error(e);delete pending[id];throw e;});return pending[id];
}
let resultArt;
async function init(){let errors=[];await Promise.all([loadImage('aura/result.webp').then(img=>resultArt=img).catch(e=>errors.push(e)),loadImage('aura/table.webp').then(img=>table=img).catch(e=>errors.push(e)),...sets.map(s=>loadSet(s.id).catch(e=>errors.push(e))),...boards.filter(b=>b.file).map(async b=>{try{boardImages[b.id]=await loadImage(BASE+'boards/'+b.file);}catch(e){errors.push(e);}})]);if(!pieces[state.pieces])state.pieces=sets.find(s=>pieces[s.id])?.id||'main';ready=true;notify();return errors;}
function current(){return {set:byId(sets,state.pieces),board:byId(boards,state.board),background:byId(backgrounds,state.background)};}
function board(g,x,y,size,id=state.board){let b=byId(boards,id);if(boardImages[b.id])g.drawImage(boardImages[b.id],x,y,size,size);else{let step=size/8;for(let row=0;row<8;row++)for(let col=0;col<8;col++){g.fillStyle=b.colors[(row+col)%2];g.fillRect(x+col*step,y+row*step,step,step);}}}
// Keep a small, recoverable raster of just the selected pieces. Mobile
// browsers can discard decoded images or clear a canvas during a long export.
let pinned;
function pinPieces(){
 const id=state.pieces,src=pieces[id];
 if(!src)throw Error('Chess pieces are unavailable. Reload and try again.');
 const cell=src.atlas?118:160;
 const canvas=document.createElement('canvas');
 canvas.width=6*cell;canvas.height=2*cell;
 const g=canvas.getContext('2d',{willReadFrequently:true});
 if(!g)throw Error('Could not allocate the piece sheet.');
 if(src.atlas)g.drawImage(src.atlas,0,0);
 else for(const [row,c] of [...'wb'].entries())for(const [col,p] of [...'kqrbnp'].entries())
  g.drawImage(src[c+p],col*cell,row*cell,cell,cell);
 const pixels=g.getImageData(0,0,canvas.width,canvas.height);
 for(let row=0;row<2;row++)for(let col=0;col<6;col++){
  let visible=0;
  for(let y=row*cell;y<(row+1)*cell;y+=4)for(let x=col*cell;x<(col+1)*cell;x+=4)
   if(pixels.data[4*(y*canvas.width+x)+3]>64)visible++;
  if(visible<10)throw Error('A piece failed to load. Reload and try again.');
 }
 const sheet={id,canvas,cell,pixels,g};
 pinned=sheet;
 return ()=>{if(pinned===sheet){pinned=null;canvas.width=canvas.height=0;}};
}
function checkPieces(){
 if(!pinned)return;
 const {g,cell}=pinned;
 const strip=g.getImageData(cell>>1,0,1,cell).data;
 for(let i=3;i<strip.length;i+=4)if(strip[i]>64)return;
 restorePieces();
 if(g.isContextLost?.())throw Error('The browser lost the chess pieces. Close other tabs and try again.');
}
function restorePieces(){
 if(pinned)pinned.g.putImageData(pinned.pixels,0,0);
}
function piece(g,key,x,y,size,id=state.pieces){
 if(pinned?.id===id){
  const {canvas,cell}=pinned,dim=id==='recording'?size:size*.96;
  g.drawImage(canvas,cell*'kqrbnp'.indexOf(key[1]),key[0]==='w'?0:cell,cell,cell,x-dim/2,y-dim/2,dim,dim);
  return true;
 }
 const atlas=pieces[id]?.atlas;
 if(atlas){
  const col='kqrbnp'.indexOf(key[1]),row=key[0]==='w'?0:1;
  g.drawImage(atlas,118*col,118*row,118,118,x-size/2,y-size/2,size,size);return true;
 }
 let im=pieces[id]?.[key];if(!im)return false;const dim=size*.96;g.drawImage(im,x-dim/2,y-dim/2,dim,dim);return true;}
function reset(){state={...defaults};save();}
function save(){try{localStorage.setItem('aura.visual-themes.v1',JSON.stringify(state));}catch{}notify();}
function select(key,id){const list={pieces:sets,board:boards,background:backgrounds}[key];if(!list?.some(x=>x.id===id))return;state[key]=id;save();}
return {sets,boards,backgrounds,init,reset,pinPieces,checkPieces,restorePieces,get resultArt(){return resultArt;},get table(){return table;},current,select,board,piece,onChange(cb){listeners.add(cb);},get ready(){return ready;},get state(){return {...state}}};
})();


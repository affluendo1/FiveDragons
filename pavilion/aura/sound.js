import {attacked} from './rules.js';
import {scoresheet} from './table.js';

// Millisecond lengths in the 48 kHz mono, little-endian 16-bit sound bank.
// No review speech or room audio. Clips play at native pitch at every speed.
const lengths={start:210,opponent:170,self:170,capture:170,castle:250,check:230,warning:390,end:210};
const hz=48000;
export function unpack(buffer){
 const samples=Float32Array.from(new Int16Array(buffer),v=>v/32768);
 const bank={};
 let offset=0;
 for(const [name,ms] of Object.entries(lengths)){
  bank[name]=samples.subarray(offset,offset+48*ms);
  offset+=48*ms;
 }
 if(offset!==samples.length)throw Error('Incomplete sound effects. Reload AURA or turn off game sounds.');
 return bank;
}

export function cueList(game,opt,durations,timeline,lead,rate,ultra,plans){
 const sheet=scoresheet(game,durations,opt),cues=[];
 const at=(ms,name)=>cues.push({ms:Math.max(0,ms),name});
 at((ultra?.start??lead)/rate,'start');
 if(ultra)for(const entry of ultra.entries)at(entry.drop/rate,'queue');
 let warned=false;
 game.moves.forEach((m,i)=>{
  const stack=plans?.[i].stack;
  if(stack?.elapsed===0)for(const e of stack.entries)at((lead+timeline[i]+e.finish)/rate,'queue');
  const before=game.states[i],after=game.states[i+1],own=m.c===opt.side;
  const time=(lead+timeline[i+1])/rate;
  const check=attacked(after,after.b.indexOf(m.c==='w'?'k':'K'),m.c);
  const mate=sheet.mate&&i===game.moves.length-1;
  const name=m.castle?'castle':check&&!mate?'check':
   m.ep||before.b[m.t]?'capture':own?'self':'opponent';
  // The remote move sounds during the slide. Local drops sound on release.
  const advance=m.castle?160:own?0:80;
  at(time-Math.min(advance,durations[i]*.6)/rate,name);
  const left=sheet.times[i][m.c]-10000;
  if(!warned&&own&&left>=0&&sheet.spent[i]>left){
   at((lead+timeline[i]+durations[i]*left/sheet.spent[i])/rate,'warning');
   warned=true;
  }
 });
 if(['1-0','0-1','1/2-1/2'].includes(sheet.result))at((lead+timeline.at(-1))/rate+75,'end');
 return cues.sort((a,b)=>a.ms-b.ms);
}
// Guard asynchronous browser operations that can remain pending after
// a hardware codec or network failure.
export async function bounded(work,ms,label){
 let id;
 try{
  return await Promise.race([work,new Promise((_,reject)=>{
   id=setTimeout(()=>reject(Error(label+' timed out')),ms);
  })]);
 }finally{clearTimeout(id);}
}
export async function soundtrack(game,opt,durations,timeline,lead,rate,signal,ultra,plans){
 const response=await bounded(fetch('aura/game-sounds.pcm',{signal}),10000,'Loading sounds');
 if(!response.ok)throw Error('Could not load game sounds. Reload AURA or turn off game sounds.');
 const bank=unpack(await bounded(response.arrayBuffer(),10000,'Reading sounds'));
 bank.queue=bank.self.map(sample=>sample*.42);
 return cueList(game,opt,durations,timeline,lead,rate,ultra,plans).map(({ms,name})=>({start:Math.round(ms*48),clip:bank[name]}));
}

// Encode small batches so a long game never needs a full-length PCM buffer.
export async function encodeAudio(track,total,webm,signal){
 if(!window.AudioEncoder||!window.AudioData)return null;
 const config={codec:webm?'opus':'mp4a.40.2',sampleRate:hz,numberOfChannels:1,bitrate:96000};
 if(!(await bounded(AudioEncoder.isConfigSupported(config),3000,'Audio support')).supported)return null;
 const size=webm?960:1024,packets=[];
 let description,failure;
 const encoder=new AudioEncoder({output(chunk,meta){
  if(meta?.decoderConfig?.description)description=new Uint8Array(meta.decoderConfig.description);
  const data=new Uint8Array(chunk.byteLength);
  chunk.copyTo(data);
  packets.push({data,time:Math.round(packets.length*size*1e6/hz),audio:true,key:true});
 },error:e=>{failure=e;}});
 try{
  encoder.configure(config);
  let first=0;
  for(let start=0;start<total*48;start+=size){
   signal.throwIfAborted();
   if(failure)throw failure;
   const data=new Float32Array(size);
   while(first<track.length&&track[first].start+track[first].clip.length<=start)first++;
   for(let j=first;j<track.length&&track[j].start<start+size;j++){
    const {start:at,clip}=track[j],offset=at-start;
    for(let k=Math.max(0,offset);k<Math.min(size,offset+clip.length);k++)
     data[k]=Math.max(-1,Math.min(1,data[k]+clip[k-offset]));
   }
   const block=new AudioData({format:'f32',sampleRate:hz,numberOfChannels:1,numberOfFrames:size,timestamp:Math.round(start*1e6/hz),data});
   try{encoder.encode(block);}finally{block.close();}
   // A mid-stream flush inserts encoder padding and shifts every later cue.
   const since=performance.now();
   while(encoder.encodeQueueSize>=96){
    if(performance.now()-since>4000)throw Error('Audio encoder stalled');
    signal.throwIfAborted();
    if(failure)throw failure;
    await new Promise(resolve=>setTimeout(resolve,0));
   }
  }
  await bounded(encoder.flush(),6000,'Audio encoder');
  if(failure)throw failure;
  if(!packets.length)return null;
  return {packets,description};
 }finally{if(encoder.state!=='closed')encoder.close();}
}

// Real-time recording uses the same cue list, routed only into the file.
export function connectAudio(context,stream,track){
 const destination=context.createMediaStreamDestination();
 stream.addTrack(destination.stream.getAudioTracks()[0]);
 const buffers=new Map();
 const sources=track.map(({start,clip})=>{
  if(!buffers.has(clip)){
   const buffer=context.createBuffer(1,clip.length,hz);
   buffer.copyToChannel(clip,0);
   buffers.set(clip,buffer);
  }
  const source=context.createBufferSource();
  source.buffer=buffers.get(clip);
  source.connect(destination);
  return {source,offset:start/hz};
 });
 return ()=>{
  const now=context.currentTime;
  for(const {source,offset} of sources)source.start(now+offset);
 };
}


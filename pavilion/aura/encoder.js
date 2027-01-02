import {bounded,encodeAudio,audioConfig} from './sound.js';
'use strict';
// Render profiles change only spatial and temporal sampling.
export function renderConfig(mode){
 const profile=['fast','quality'].includes(mode)?mode:'default';
 const [width,height,fps]={
  fast:[1280,720,60],default:[1920,1080,60],quality:[2560,1440,120]
 }[profile];
 return {profile,width,height,fps,bitrate:16000000};
}
// Lightweight, seekable WebM container for browser-encoded VP8 frames.
// Offline export only. Each segment starts with an independent keyframe.
export const AuraEncoder=(()=>{
const cat=(...parts)=>{const n=parts.reduce((sum,p)=>sum+p.length,0),out=new Uint8Array(n);let i=0;for(const p of parts){out.set(p,i);i+=p.length;}return out;};
const id=n=>{const a=[];do{a.unshift(n&255);n=Math.floor(n/256);}while(n);return Uint8Array.from(a);};
function vint(n){let len=1;while(n>=Math.pow(2,7*len)-1)len++;let a=new Uint8Array(len);for(let i=len-1;i>=0;i--){a[i]=n%256;n=Math.floor(n/256);}a[0]|=1<<(8-len);return a;}
const el=(n,v)=>cat(id(n),vint(v.length),v),uint=(n,v)=>el(n,id(v)),str=(n,v)=>el(n,new TextEncoder().encode(v));
const dbl=(n,v)=>{let a=new Uint8Array(8);new DataView(a.buffer).setFloat64(0,v);return el(n,a);};
function mux(frames,w,h,fps,duration,space,audio){
 const head=el(0x1A45DFA3,cat(uint(0x4286,1),uint(0x42F7,1),uint(0x42F2,4),uint(0x42F3,8),str(0x4282,'webm'),uint(0x4287,4),uint(0x4285,2)));
 const info=el(0x1549A966,cat(uint(0x2AD7B1,1000000),str(0x4D80,'AURA'),str(0x5741,'AURA'),dbl(0x4489,duration)));
 // Signal the actual encoder range. Otherwise a full-range canvas may
 // be expanded a second time during playback, crushing the dark surround.
 const fields=[];
 if(space?.matrix==='bt709')fields.push(uint(0x55B1,1));
 if(space?.fullRange!=null)fields.push(uint(0x55B9,space.fullRange?2:1));
 if(space?.transfer==='iec61966-2-1')fields.push(uint(0x55BA,13));
 if(space?.primaries==='bt709')fields.push(uint(0x55BB,1));
 const colour=fields.length?el(0x55B0,cat(...fields)):new Uint8Array();
 const videoTrack=el(0xAE,cat(uint(0xD7,1),uint(0x73C5,1),uint(0x83,1),uint(0x9C,0),str(0x86,'V_VP8'),uint(0x23E383,Math.round(1e9/fps)),el(0xE0,cat(uint(0xB0,w),uint(0xBA,h),colour))));
 const opusHead=bytes(...ascii('OpusHead'),1,1,56,1,128,187,0,0,0,0,0);
 const audioTrack=audio?el(0xAE,cat(uint(0xD7,2),uint(0x73C5,2),uint(0x83,2),str(0x86,'A_OPUS'),
  el(0x63A2,audio.description||opusHead),uint(0x56AA,6500000),uint(0x56BB,80000000),
  el(0xE1,cat(dbl(0xB5,48000),uint(0x9F,1))))):zero(0);
 const tracks=el(0x1654AE6B,cat(videoTrack,audioTrack));
 const clusters=[],cues=[];let base=0,blocks=[],offset=info.length+tracks.length;
 const finish=()=>{if(!blocks.length)return;const cluster=el(0x1F43B675,cat(uint(0xE7,base),...blocks));cues.push(el(0xBB,cat(uint(0xB3,base),el(0xB7,cat(uint(0xF7,1),uint(0xF1,offset))))));clusters.push(cluster);offset+=cluster.length;blocks=[];};
 const interleaved=audio?frames.concat(audio.packets).sort((a,b)=>a.time-b.time):frames;
 for(const f of interleaved){const ms=Math.round(f.time/1000);if(!blocks.length||!f.audio&&f.key&&ms-base>=1500){finish();base=ms;}
  const rel=ms-base,a=new Uint8Array(4);a[0]=f.audio?0x82:0x81;new DataView(a.buffer).setInt16(1,rel);a[3]=f.key?0x80:0;blocks.push(el(0xA3,cat(a,f.data)));}
 finish();const cue=el(0x1C53BB6B,cat(...cues));
 const size=offset+cue.length;return new Blob([head,id(0x18538067),vint(size),info,tracks,...clusters,cue],{type:'video/webm'});
}
// ISO BMFF/MP4 muxer for AVC WebCodecs output (length-prefixed samples).
// Mobile Safari can use this path even if its VP8 encoder is unavailable.
const bytes=(...n)=>Uint8Array.from(n);
const ascii=s=>new TextEncoder().encode(s);
const u16=n=>bytes(n>>>8,n);
const u32=n=>bytes(n>>>24,n>>>16,n>>>8,n);
const zero=n=>new Uint8Array(n);
const box=(type,...body)=>{const data=cat(...body);return cat(u32(data.length+8),ascii(type),data);};
const full=(type,ver,flags,...body)=>box(type,bytes(ver,flags>>>16,flags>>>8,flags),...body);
const matrix=cat(u32(65536),u32(0),u32(0),u32(0),u32(65536),u32(0),u32(0),u32(0),u32(0x40000000));
function aacTrack(audio,offset,duration,dinf){
 const count=audio.packets.length;
 const tkhd=full('tkhd',0,7,zero(8),u32(2),zero(4),u32(duration),zero(12),u16(256),zero(2),matrix,zero(8));
 const mdhd=full('mdhd',0,0,zero(8),u32(48000),u32(count*1024),u16(0x55c4),u16(0));
 const hdlr=full('hdlr',0,0,u32(0),ascii('soun'),zero(12),ascii('AURA Audio'),zero(1));
 const desc=(type,...parts)=>{const body=cat(...parts);return cat(bytes(type,body.length),body);};
 const decoder=desc(4,bytes(0x40,0x15,0,8,0),u32(96000),u32(96000),desc(5,audio.description||bytes(0x11,0x88)));
 const esds=full('esds',0,0,desc(3,u16(2),bytes(0),decoder,desc(6,bytes(2))));
 const entry=box('mp4a',zero(6),u16(1),zero(8),u16(1),u16(16),zero(4),u32(48000*65536),esds);
 const table=box('stbl',full('stsd',0,0,u32(1),entry),full('stts',0,0,u32(1),u32(count),u32(1024)),
  full('stsc',0,0,u32(1),u32(1),u32(count),u32(1)),
  full('stsz',0,0,u32(0),u32(count),...audio.packets.map(p=>u32(p.data.length))),full('stco',0,0,u32(1),u32(offset)));
 return box('trak',tkhd,box('mdia',mdhd,hdlr,box('minf',full('smhd',0,0,zero(4)),dinf,table)));
}
function muxMP4(frames,w,h,fps,description,audio){
 if(!description)throw Error('AVC encoder did not provide decoder configuration');
 const timescale=90000,step=Math.round(timescale/fps),duration=frames.length*step;
 const ftyp=box('ftyp',ascii('isom'),u32(512),ascii('isomiso2avc1mp41'));
 const payload=frames.reduce((n,f)=>n+f.data.length,0);
 const samples=audio?.packets.map(p=>p.data)||[];
 const mdatHeader=cat(u32(payload+8+samples.reduce((n,p)=>n+p.length,0)),ascii('mdat'));
 const mvhd=full('mvhd',0,0,zero(8),u32(timescale),u32(duration),u32(65536),u16(256),zero(10),matrix,zero(24),u32(audio?3:2));
 const tkhd=full('tkhd',0,7,zero(8),u32(1),u32(0),u32(duration),zero(8),zero(8),matrix,u32(w*65536),u32(h*65536));
 const mdhd=full('mdhd',0,0,zero(8),u32(timescale),u32(duration),u16(0x55c4),u16(0));
 const hdlr=full('hdlr',0,0,u32(0),ascii('vide'),zero(12),ascii('AURA Video\u0000'));
 const avc1=box('avc1',zero(6),u16(1),zero(16),u16(w),u16(h),u32(0x480000),u32(0x480000),u32(0),u16(1),zero(32),u16(24),u16(65535),box('avcC',description));
 const stsd=full('stsd',0,0,u32(1),avc1),stts=full('stts',0,0,u32(1),u32(frames.length),u32(step));
 const stsc=full('stsc',0,0,u32(1),u32(1),u32(frames.length),u32(1));
 const stsz=full('stsz',0,0,u32(0),u32(frames.length),...frames.map(f=>u32(f.data.length)));
 // Place the index before the media so file previews can start without
 // fetching the entire video. stco entries are fixed-width byte offsets.
 function index(offset){
  const stco=full('stco',0,0,u32(1),u32(offset));
  const keys=frames.flatMap((f,i)=>f.key?[u32(i+1)]:[]);
  const stss=full('stss',0,0,u32(keys.length),...keys);
  const stbl=box('stbl',stsd,stts,stsc,stsz,stco,stss);
  const dinf=box('dinf',full('dref',0,0,u32(1),full('url ',0,1)));
  const minf=box('minf',full('vmhd',0,1,zero(8)),dinf,stbl);
  const sound=audio?aacTrack(audio,offset+payload,duration,dinf):zero(0);
  return box('moov',mvhd,box('trak',tkhd,box('mdia',mdhd,hdlr,minf)),sound);
 }
 const moov=index(ftyp.length+index(0).length+mdatHeader.length);
 return new Blob([ftyp,moov,mdatHeader,...frames.map(f=>f.data),...samples],{type:'video/mp4'});
}
async function preflight(canvas,config,signal,sound=false){
 if(!window.VideoEncoder||!window.VideoFrame)return [];
 const video=document.createElement('video'),avc=config.height<=720?'avc1.420020':config.height<=1080?'avc1.42002a':'avc1.420034';
 const base={width:config.width,height:config.height,bitrate:config.bitrate,framerate:config.fps,latencyMode:'quality'};
 const vp8={...base,codec:'vp8'},h264={...base,codec:avc,avc:{format:'avc'}};
 const supported=[];
 const candidates=[h264,vp8];
 for(const candidate of candidates){
  const mime=candidate.codec==='vp8'?'video/webm; codecs="vp8"':'video/mp4; codecs="'+candidate.codec+'"';
  if(!video.canPlayType(mime))continue;
  let probe;
  try{
   const support=await bounded(VideoEncoder.isConfigSupported(candidate),3000,'Video support');
   if(!support.supported)continue;
   if(sound&&!await audioConfig(candidate===vp8))continue;
   let output=false;
   probe=new VideoEncoder({output:(_,meta)=>{output=candidate===vp8||!!meta?.decoderConfig?.description;},error:()=>{}});
   probe.configure(candidate);
   const frame=new VideoFrame(canvas,{timestamp:0});
   try{probe.encode(frame,{keyFrame:true});}finally{frame.close();}
   await bounded(probe.flush(),3500,'Encoder test');
   if(output)supported.push(candidate);
  }catch{signal.throwIfAborted();}
  finally{if(probe&&probe.state!=='closed')probe.close();}
  signal.throwIfAborted();
 }
 return supported;
}
async function encode(canvas,config,total,draw,progress,signal,track,available){
 const candidates=available??await preflight(canvas,config,signal,!!track);
 let settings=null,audio=null;
 for(const candidate of candidates){
  if(track){
   try{audio=await encodeAudio(track,total,candidate.codec==='vp8',signal);}
   catch{signal.throwIfAborted();continue;}
   if(!audio)continue;
  }
  settings=candidate;break;
 }
 if(!settings)return null;
 let failure=null,frames=[],space,description=null,encoder=new VideoEncoder({output:(chunk,metadata)=>{space??=metadata?.decoderConfig?.colorSpace;let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data);if(metadata?.decoderConfig?.description)description=new Uint8Array(metadata.decoderConfig.description);frames.push({time:chunk.timestamp,key:chunk.type==='key',data});},error:e=>{failure=e;}});
 // Wait for actual queue movement instead of repeatedly polling a timer.
 const drain=()=>new Promise((resolve,reject)=>{
  const done=()=>{
   clearTimeout(timer);encoder.removeEventListener('dequeue',done);
   signal.removeEventListener('abort',done);
   if(failure)reject(failure);else resolve();
  };
  const timer=setTimeout(done,250);
  encoder.addEventListener('dequeue',done,{once:true});
  signal.addEventListener('abort',done,{once:true});
 });
 let lastYield=performance.now();
 try{
  encoder.configure(settings);const count=Math.ceil(total*config.fps/1000),step=1000/config.fps;
  // Only retry the damaged two-second keyframe group. Keep all prior
  // output, with a smaller queue during recovery on memory-limited devices.
  const group=config.fps*2;
  for(let start=0;start<count;start+=group){
   const end=Math.min(count,start+group);
   for(let attempt=0;attempt<2;attempt++){
    frames.length=start;
    for(let i=start;i<end;i++){
     signal.throwIfAborted();
     if(failure)throw failure;
     const since=performance.now();
     while(encoder.encodeQueueSize>(attempt?1:8)){
      if(performance.now()-since>5000)throw Error('Video encoder stalled');
      if(failure)throw failure;
      signal.throwIfAborted();
      await drain();
     }
     const ms=i*step;
     draw(ms);
     const f=new VideoFrame(canvas,{timestamp:Math.round(ms*1000),duration:Math.round(step*1000)});
     try{encoder.encode(f,{keyFrame:i===start});}finally{f.close();}
     if(performance.now()-lastYield>80){
      if(!attempt)progress(ms,total);
      await new Promise(resolve=>setTimeout(resolve,0));
      lastYield=performance.now();
     }
    }
    await bounded(encoder.flush(),8000,'Video encoder');
    signal.throwIfAborted();
    if(failure)throw failure;
    if(frames.length===end&&frames[start].key&&frames.slice(start).every((f,j)=>
       Math.abs(f.time-Math.round((start+j)*step*1000))<=2))break;
    if(attempt)throw Error('The encoder repeatedly dropped frames. Try Fast or another browser.');
   }
  }
  progress(total,total);
  return settings.codec==='vp8'?mux(frames,config.width,config.height,config.fps,count*step,space,audio):muxMP4(frames,config.width,config.height,config.fps,description,audio);
 }finally{if(encoder.state!=='closed')encoder.close();}
}
return {preflight,encode,mux,muxMP4};
})();


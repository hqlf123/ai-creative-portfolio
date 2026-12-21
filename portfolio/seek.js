// Fetch short, independently decodable sections for shot jumps without re-encoding.
// A regular MP4 stays available for download and for browsers without MediaSource.
function streamFor(src){
 if(typeof indexedCuts==='undefined'||typeof MediaSource==='undefined'||!/^https?:$/.test(location.protocol)||navigator.connection?.saveData)return null
 const clip=indexedCuts[src]
 if(!clip)return null
 const type='video/mp4; codecs="avc1.'+clip.codec+',mp4a.40.2"'
 return MediaSource.isTypeSupported(type)?{...clip,type}:null
}

function mountCut(video,src,cut){
 const {folder,type,cuts,duration}=cut
 const source=new MediaSource(),url=URL.createObjectURL(source)
 const stop=new AbortController(),signal=stop.signal
 const loaded=new Set(),waiting=new Map(),ready=new Map()
 let buffer,active=null,wanted=0,started=false
 const dispose=()=>{
  if(signal.aborted)return
  stop.abort()
  for(const req of waiting.values())req.abort()
  waiting.clear();ready.clear()
  URL.revokeObjectURL(url)
 }
 function restore(){
  if(signal.aborted)return
  const t=video.currentTime||wanted,play=!video.paused||started
  dispose()
  video.src=src
  if(t)video.currentTime=t
  if(play)video.play().catch(()=>{})
 }
 const get=async(key,control)=>{
  const limit=setTimeout(()=>control.abort(),15000)
  try{
   const r=await fetch(folder+key+'.m4s',{signal:control.signal})
   if(!r.ok)throw Error('Media '+r.status)
   return await r.arrayBuffer()
  }finally{clearTimeout(limit)}
 }
 function request(i){
  if(waiting.has(i)||ready.has(i)||active===i||loaded.has(i))return
  const control=new AbortController()
  waiting.set(i,control)
  get(i,control).then(bytes=>{
   if(signal.aborted||waiting.get(i)!==control)return
   waiting.delete(i);ready.set(i,bytes);pump()
  }).catch(()=>{if(waiting.get(i)===control)restore()})
 }
 function pump(){
  if(signal.aborted||!buffer||source.readyState==='closed')return
  const time=video.currentTime||(!video.readyState?wanted:0)
  let pos=0
  while(pos+1<cuts.length&&cuts[pos+1]<=time+.000001)pos++
  const next=[pos]
  // Acquire the next few seconds while watching, not the rest of an unopened project.
  const horizon=time+(!video.paused||started?6:.15)
  for(let i=pos+1;i<cuts.length&&cuts[i]<horizon;i++)next.push(i)
  for(const [i,control] of waiting){
   if(!next.includes(i)){waiting.delete(i);control.abort()}
  }
  for(const i of next)if(waiting.size<3)request(i)
  if(buffer.updating||active!==null)return
  try{
   if(loaded.has(cuts.length-1)&&pos===cuts.length-1){
    if(source.readyState==='open')source.endOfStream()
    return
   }
   const i=next.find(i=>!loaded.has(i))
   if(i===undefined||!ready.has(i))return
   active=i
   buffer.appendBuffer(ready.get(i));ready.delete(i)
  }catch{restore()}
 }
 function seek(){
  wanted=video.currentTime
  pump()
 }
 source.addEventListener('sourceopen',async()=>{
  if(signal.aborted||buffer)return
  try{
   const init=new AbortController()
   waiting.set('init',init)
   const bytes=await get('init',init)
   if(signal.aborted)return
   waiting.delete('init')
   buffer=source.addSourceBuffer(type)
   buffer.appendWindowEnd=duration
   buffer.addEventListener('error',restore,{signal})
   buffer.addEventListener('updateend',()=>{
    if(active!==null){loaded.add(active);active=null}
    if(source.readyState==='open'&&source.duration!==duration)source.duration=duration
    pump()
   },{signal})
   buffer.appendBuffer(bytes)
  }catch{restore()}
 },{signal,once:true})
 video.addEventListener('seeking',seek,{signal})
 video.addEventListener('play',()=>{started=true;pump()},{signal})
 video.addEventListener('pause',()=>{started=false},{signal})
 video.addEventListener('timeupdate',pump,{signal})
 video.addEventListener('error',restore,{signal})
 video.src=url
 return dispose
}

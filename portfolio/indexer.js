const formatTime = n => [Math.floor(n/60),Math.floor(n%60)].map(pad).join(':')
function pad(n){return String(n).padStart(2,'0')}
const ids = ['xiaomi','ultraman','spring','headphones','mecha','soda','shishanju','journey','dumpling','hosiery','amazon','power','lemon','handheld','convoy','sword','arena','grandma','news','ip','phone','coldx','aurora','homestay','magazine','book']
const imageItem=(src,caption='')=>({src,caption})
const oldPics=(key,start,count)=>Array.from({length:count},(_,n)=>imageItem('media/'+key+(start+n)+'.webp'))
const commercial=archive.map((item,i)=>{
 const id=ids[i], f=films[id], copy=data[id], cover='commercial/'+item.cover
 const tools=f?[oiiProjects[id]?'OiiOii':'LibTV','分镜','剪辑']:i===4?['WebUI','机甲设定']:i<3?['分镜','角色与场景','剪辑']:item.src?['镜头设计','剪辑']:['版面设计']
 const images=id==='spring'?[...oldPics('spring',1,3),imageItem('media/flow.webp','原项目制作画布')]:id==='phone'?oldPics('phone',0,4):id==='ip'?oldPics('ip',1,17):item.src?[]:(item.pages||[item.cover]).map(n=>imageItem('commercial/'+n))
 const source=f?.steps||copy?.[5]||analysisNotes[i]
 return {id,client:i,title:item.title,subtitle:item.group,desc:copy?.[4]||item.desc,tools,cover,images,
  videos:item.src?[{src:'commercial/'+item.src,title:item.title,poster:cover,duration:formatTime(item.duration)}]:[],
  steps:source,process:f?(oiiProjects[id]?'OiiOii 分镜与声音':'LibTV 节点与连线'):id==='spring'?'分镜与原项目画布':!copy?(item.src?'成片拆解':'版面拆解'):'设计过程',
  type:item.src?'film':'design',portrait:[10,11,12,13,14,17,21,22,23,24].includes(i),board:!!f,
  related:({3:['shishanju'],4:['arena','mecha-turn'],6:['homestay'],8:['ip'],16:['mecha','mecha-turn'],19:['dumpling'],23:['shishanju']})[i]}
})
const classics=['rain','time','gate','seaside','alpine'].map(id=>{
 const [title,,tag,key,desc,steps,times]=data[id]
 const cover=id==='rain'?'media/rain-cover.png':id==='seaside'?'media/seaside.png':'media/'+key+'.webp'
 const tools={time:['AI 编程','Python','OpenCL'],rain:['可灵','分镜'],gate:['ComfyUI','Krea 2'],seaside:['LibLibAI','ComfyUI'],alpine:['LibLibAI','API']}[id]
 return {id,title,cover,desc,steps,times,tools,subtitle:{rain:'动作短片',time:'微距产品动画',gate:'城市概念设计',seaside:'角色插画',alpine:'旅行海报'}[id],type:times?'film':'design',portrait:['seaside','alpine'].includes(id),threeD:id==='time',process:id==='time'?'AI 编程驱动三维建模与渲染':tools.join(' · '),videos:times?[{src:'media/'+id+'.mp4',poster:cover,title,duration:tag.slice(-5)}]:[],images:times?[]:[imageItem(cover)],related:id==='alpine'?['mj']:[]}
})
const studies=visualKeys.map(id=>{
 const s=visualStudies[id]
 return {id,title:s.title,subtitle:s.kind,type:'design',cover:'media/'+s.asset+'.webp',study:true,desc:s.lead,steps:briefs[id].details.map(([title,text])=>({title,text})),tools:[id==='iron-ink'?'WebUI':id==='indigo-bloom'?'ComfyUI':'标志设计','Midjourney 复刻建议'],process:'设计拆解与复刻建议',portrait:true}
})
const interactives=interactiveText.map(([title,en,subtitle,desc,method],i)=>({id:'code-'+(i+1),title,subtitle,desc,steps:[{title:'交互设计',text:desc},{title:'制作方法',text:method}],type:'code',tools:['创意编程',['ImageGen · Canvas','ImageGen · 分支叙事','Canvas','Web Audio','最近邻分类'][i]],cover:'plates/interactive-'+(i+1)+'.webp',href:'studio/index.html#'+(i+1)}))
const other=[{id:'mj',title:'同一列车，两种构图',subtitle:'提示词练习',tools:['Midjourney'],process:'可编辑的构图模板',cover:'media/alpine.webp'},{id:'mecha-turn',title:'机甲三视图',subtitle:'机设共用',tools:['WebUI'],process:'三视图与复刻建议',cover:'media/mecha-turn.webp'}]
const all=[...recent,...commercial,...classics,...studies,...interactives]
const byId=Object.fromEntries([...all,...other].map(x=>[x.id,x]))
const priority=(items,keys)=>[...new Set([...keys.map(k=>byId[k]).filter(x=>items.includes(x)),...items])]
const picks=['tea','valley','air','xiaomi','weather','m07-rally','wind','mossen','river','fell','rain','code-2'].map(k=>byId[k])
const latest=priority(recent,['reel','valley','wind','tea','fell','weather','level','moon','space','sunset','ebb','river','m07-rally','m07-ashfall','same-moon'])
const ordered=priority(all,picks.map(x=>x.id))
const filters={
 selected:['精选',picks],
 recent:['近期',latest],
 commercial:['商业项目',commercial],
 films:['影像',ordered.filter(x=>x.videos?.length)],
 three:['AI 三维',priority(ordered.filter(x=>x.threeD),['tea','m07-rally','level','time','same-moon','valley','m07-ashfall'])],
 design:['视觉设计',ordered.filter(x=>x.type==='design')],
 code:['创意编程',interactives],
 all:['全部',ordered]
}
const flowList=priority([...all,...other],['valley','tea','xiaomi','m07-rally','amazon','shishanju','gate','weather','time','rain','seaside','mj','mecha-turn'])
const techniques={
 '全部':()=>true,'AI 三维':x=>x.threeD,'分镜与剪辑':x=>x.videos?.length||x.id==='treatments','节点与 API':x=>x.board||['gate','alpine','seaside'].includes(x.id),
 '视觉设计':x=>x.type==='design','创意编程':x=>x.type==='code'
}

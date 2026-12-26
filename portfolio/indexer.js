const formatTime = n => [Math.floor(n/60),Math.floor(n%60)].map(pad).join(':')
function pad(n){return String(n).padStart(2,'0')}
const ids = ['xiaomi','ultraman','spring','headphones','mecha','soda','shishanju','journey','dumpling','hosiery','amazon','power','lemon','handheld','convoy','sword','arena','grandma','news','ip','phone','coldx','aurora','homestay','magazine','book','wash-home','wash-es','skin']
const imageItem=(src,caption='')=>({src,caption})
const oldPics=(key,start,count)=>Array.from({length:count},(_,n)=>imageItem('media/'+key+(start+n)+'.webp'))
const commercial=archive.map((item,i)=>{
 const id=ids[i], f=films[id], copy=data[id], cover='commercial/'+item.cover
 const tools=f?[oiiProjects[id]?'OiiOii':'LibTV','分镜','剪辑']:i===4?['WebUI','机甲设定']:i<3?['分镜','角色与场景','剪辑']:item.src?['镜头设计','剪辑']:['版面设计']
 const images=id==='spring'?[...oldPics('spring',1,3),imageItem('media/flow.webp','原项目画布，记录分镜、角色和场景之间的关系。')]:id==='phone'?oldPics('phone',0,4):id==='ip'?oldPics('ip',1,17):item.src?[]:(item.pages||[item.cover]).map(n=>imageItem('commercial/'+n))
 const source=f?.steps||copy?.[5]||item.breakdown||analysisNotes[i]
 return {id,client:i,title:item.title,subtitle:item.group,desc:copy?.[4]||item.desc,tools,cover,images,
  videos:item.src?[{src:'commercial/'+item.src,title:item.title,poster:cover,duration:formatTime(item.duration)}]:[],
  steps:source,process:f?(oiiProjects[id]?'OiiOii 分镜与声音':'LibTV 节点与连线'):id==='spring'?'分镜与原项目画布':!copy?(item.src?'成片拆解':'版面拆解'):'设计过程',
  type:item.src?'film':'design',portrait:!!item.breakdown||[10,11,12,13,14,17,21,22,23,24].includes(i),board:!!f,
  related:({3:['shishanju'],4:['arena','mecha-turn'],6:['homestay'],8:['ip'],16:['mecha','mecha-turn'],19:['dumpling'],23:['shishanju']})[i]}
})
const classics=['rain','time','gate','seaside','alpine'].map(id=>{
 const [title,,tag,key,desc,steps,times]=data[id]
 const cover=id==='rain'?'media/rain-cover.png':id==='seaside'?'media/seaside.png':'media/'+key+'.webp'
 const tools={time:['AI 编程','Python','OpenCL'],rain:['可灵 4.5 Preview','图生视频'],gate:['ComfyUI','Krea 2'],seaside:['LibLibAI','ComfyUI'],alpine:['LibLibAI','API']}[id]
 return {id,title,cover,desc,steps,times,tools,subtitle:{rain:'流畅的 AI 打斗 · 雾山五行 × 异邦人',time:'微距产品动画',gate:'城市概念设计',seaside:'角色插画',alpine:'旅行海报'}[id],type:times?'film':'design',portrait:['seaside','alpine'].includes(id),threeD:id==='time',process:id==='rain'?'首帧参考图、原始提示词与可灵任务记录':id==='time'?'AI 编程驱动三维建模与渲染':tools.join(' · '),videos:times?[{src:'media/'+id+'.mp4',poster:cover,title,duration:tag.slice(-5)}]:[],images:times?[]:[imageItem(cover)],related:id==='alpine'?['mj']:[]}
})
const studies=visualKeys.map(id=>{
 const s=visualStudies[id]
 return {id,title:s.title,subtitle:s.kind,type:'design',cover:'media/'+s.asset+'.webp',study:true,desc:s.lead,steps:briefs[id].details.map(([title,text])=>({title,text})),tools:[id==='iron-ink'?'WebUI':id==='indigo-bloom'?'ComfyUI':'标志设计','Midjourney 复刻建议'],process:'设计拆解与复刻建议',portrait:true}
})
const studioIds=[1,3,4,5]
const studioLabels=[["换个海报标题", "给瓶身上方的字留位置"], ["试试双色套印", "一个圆点要用多少墨"], ["划过画面听声音", "弦跟着声音振动"], ["画一枚自己的印记", "从四类样本里找近邻"]]
const interactives=interactiveText.map(([title,en,subtitle,desc,method],i)=>({id:'code-'+studioIds[i],title,subtitle,desc,steps:[{title:studioLabels[i][0],text:desc},{title:studioLabels[i][1],text:method}],type:'code',tools:['创意编程',['ImageGen · Canvas','Canvas','Web Audio','最近邻分类'][i]],cover:'plates/interactive-'+studioIds[i]+'.webp',href:'studio/index.html?v=ec99637c66#'+studioIds[i]}))
const other=[{id:'mj',title:'同一列车，两种构图',subtitle:'提示词练习',tools:['Midjourney'],process:'可编辑的构图模板',cover:'media/alpine.webp'},{id:'mecha-turn',title:'机甲三视图',subtitle:'机设共用',tools:['WebUI'],process:'三视图与复刻建议',cover:'media/mecha-turn.webp'}]
const all=[...recent,...commercial,...classics,...studies,...interactives]
const byId=Object.fromEntries([...all,...other].map(x=>[x.id,x]))
const priority=(items,keys)=>[...new Set([...keys.map(k=>byId[k]).filter(x=>items.includes(x)),...items])]
const picks=['spring','amazon','mecha','sword','skin','rain','convoy','headphones','tea','arena','fell','tide'].map(k=>byId[k])
const ordered=priority(all,picks.map(x=>x.id))
const brandIds=new Set(['tide','gift','mossen','lito','ridge','air','ip','cat-coffee','indigo-bloom','homestay'])
const brandProject=x=>brandIds.has(x.id)
const visualProject=x=>x.type==='design'&&!brandProject(x)
const filters={
 selected:['精选',picks],
 three:['AI 三维',priority(ordered.filter(x=>x.threeD),['tea','m07-rally','level','time','same-moon','valley'])],
 films:['AI 视频制作',ordered.filter(x=>x.videos?.length)],
 brand:['AI 品牌设计',priority(ordered.filter(brandProject),['tide','ip','mossen','ridge','gift'])],
 design:['AI 视觉创作',priority(ordered.filter(visualProject),['weather','far','near','library'])],
 code:['AI 创意编程',interactives],
 all:['全部',ordered]
}
// Retain direct links for previous collections alongside the three screening routes.
const collections={commercial:['商业项目',commercial],recent:['近期',priority(recent,['reel','valley','wind','tea','fell','weather','level','moon','space','ebb','m07-rally','same-moon'])]}
const flowList=priority([...all,...other],['amazon','rain','spring','sword','mecha','seaside','skin','wash-home','wash-es','convoy','tide','valley','tea','m07-rally','shishanju','gate','weather','time','mj','mecha-turn'])
const techniques={
 '全部':()=>true,'AI 三维':x=>x.threeD,'AI 视频制作':x=>x.videos?.length||x.id==='treatments',
 'AI 品牌设计':brandProject,'AI 视觉创作':x=>visualProject(x)||['mj','mecha-turn'].includes(x.id),
 'AI 创意编程':x=>x.type==='code','节点与 API':x=>x.board||['gate','alpine','seaside'].includes(x.id)
}

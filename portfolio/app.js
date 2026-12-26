const homeTitle=document.title
const $=s=>document.querySelector(s), dialog=$('#case'), box=$('#inside'), zoom=$('#zoom')
const outward='<i class="out"></i>', arrow='<i class="arrow"></i>'
const features=[
 ['sword','The Hanging Sword','仙侠短片　02:52','editions/sword.webp','66% 50%','悬剑劫，林轩面对云层中倒悬的巨剑'],
 ['weather','Human Weather','艺术集 · 第一期','plates/air-alt1.webp','75% 50%','荒漠中的白绢被风抬起，映出一个人的身影'],
 ['valley','First Train','轨道交通概念片','media/valley.webp?v=42','56% 48%','清晨，白色列车驶过山谷'],
 ['tide','Tide Interval','酒店品牌全案','plates/tide-coast.webp','50% 50%','潮隙，海堤上穿红雨衣的旅人走向窗灯']
]
$('#slideTotal').textContent=pad(features.length)
let slide=0
function show(n){
 slide=(n+features.length)%features.length
 const [id,en,sub,src,pos,alt]=features[slide]
 const node=$('#hero')
 $('#top').dataset.project=id
 const avif=$('#weatherSource')
 if(id==='weather')avif.srcset='quick/weather.avif'
 else avif.removeAttribute('srcset')
 node.style.objectPosition=pos;node.src=src;node.alt=alt
 const f=$('#feature')
 f.href='#'+id;f.querySelector('span').textContent=byId[id].cardTitle||byId[id].title;f.querySelector('em').textContent=sub
 $('#counter').textContent=pad(slide+1);$('.rail').style.setProperty('--at',(slide+1)*100/features.length+'%')
}
// The first cover is already requested by the document when opening the homepage.
// A direct portfolio or project link should only fetch the part the visitor sees.
$('.rail').style.setProperty('--at',100/features.length+'%')
$('#runtime').textContent=byId.reel.videos[0].duration
$('#prev').onclick=()=>show(slide-1)
$('#next').onclick=()=>show(slide+1)
function swipe(target,fn){
 let p
 target.addEventListener('touchstart',e=>{p=e.touches.length===1?e.touches[0]:null},{passive:true})
 target.addEventListener('touchend',e=>{if(!p)return
  const dx=e.changedTouches[0].clientX-p.clientX,dy=e.changedTouches[0].clientY-p.clientY
  if(Math.abs(dx)>54&&Math.abs(dx)>Math.abs(dy)*1.8)fn(dx<0?1:-1)
  p=null},{passive:true})
}
swipe($('#top'),n=>show(slide+n))
function menu(on){$('#nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
$('#nav').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})
function sticky(){ $('#nav').classList.toggle('pinned',window.scrollY>$('#top').offsetHeight-65) }
window.addEventListener('scroll',sticky,{passive:true});sticky()
let category='selected',group='',listMode=false,searching=false,tech='全部',expanded=false
const grid=$('#grid'),query=$('#query')
const btns=(entries,current,attr)=>entries.map(([k,label])=>`<button ${attr}="${k}" aria-pressed="${k===current}">${label}</button>`).join('')
function detailLabel(x){
 return x.type==='code'?'交互体验':x.book?x.book.pages+' 页':x.videos?.length?x.videos[0].duration+(x.videos.length>1?'  +'+(x.videos.length-1):''):x.images?.length>1?x.images.length+' 幅':''
}
const assetURL=url=>/^(?:media\/(?:reel|valley)|plates\/(?:far|near|ridge|tide|directors)-\d+)\.webp$/.test(url)?url+'?v=42':url
function coverURL(url){
 if(url==='media/rain-cover.png')return 'quick/rain.webp'
 const thumb=url.match(/^(?:plates|media)\/(air-alt1|air-main|tea|valley|wind|mossen-main|fell|ridge-run)\.webp$/)
 return thumb?'quick/'+thumb[1]+'.webp':assetURL(url)
}
function loadVisible(el){
 if(dialog.open)return
 if(el.id==='top'){
  if(!$('#hero').getAttribute('src'))show(slide)
 }else if(el.dataset.file){
  el.src=el.dataset.file
  el.removeAttribute('data-file')
 }
}
const visibleMedia=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting&&!dialog.open){
  loadVisible(e.target)
  visibleMedia.unobserve(e.target)
 }
},{rootMargin:'0px 0px 90px 0px'})
function watchGrid(){
 visibleMedia?.disconnect()
 if(dialog.open)return
 for(const el of document.querySelectorAll('#top,main img[data-file]')){
  if(visibleMedia)visibleMedia.observe(el)
  else loadVisible(el)
 }
}
function plainCover(x,i){
 return `<img data-file="${coverURL(x.cover)}" alt="" decoding="async" fetchpriority="${i<3?'auto':'low'}">`
}
function sceneCover(x){
 return (x.id==='skin'?[0,1,2]:[0,1,3]).map(i=>`<img data-file="editions/${x.id}-${i}.webp" alt="" decoding="async">`).join('')
}
function card(x,i){
 const label=detailLabel(x)
 const link=x.href||'#'+x.id+(x.videos?.length?'/play':'')
 const editor=x.focus?[x.focus[0],x.focus[1]].join(' · '):x.subtitle+(x.threeD&&!x.subtitle.includes('AI')?'　·　AI 三维':'')
 const strip=x.portrait&&reelShots[x.id]&&!listMode
 const thumb=strip?sceneCover(x):plainCover(x,i)
 return `<article class="tile ${x.portrait?'vertical':''}">
 <a class="worklink" href="${link}" aria-label="${x.title}，${x.subtitle}"><div class="art ${strip?'triptych':''}">${thumb}
 ${label?'<span class="timing">'+(x.videos?.length?'<i class="tinyplay"></i>':'')+label+'</span>':''}</div>
 <div class="titles"><h3>${washIds.includes(x.id)?x.title:x.cardTitle||x.title}</h3><span>${editor}</span></div></a>
 <a class="flowlink" aria-label="${x.title}的工作流" href="#${x.id}/flow">工作流 ${outward}</a></article>`
}
function renderGrid(){
 const [label,items]=filters[category]||collections[category],q=query.value.toLowerCase().trim()
 const inLane=Object.hasOwn(lanes,category)&&!q
 document.body.classList.toggle('hasLane',inLane)
 $('#sectionTitle').textContent=q?'搜索':inLane?(category==='commerce'?'更多作品':'本辑作品'):Object.hasOwn(collections,category)?label:'作品'
 if(!inLane||$('#lane').dataset.route!==category){$('#lane').innerHTML=inLane?laneHtml(category):'';$('#lane').dataset.route=inLane?category:''}
 for(const a of document.querySelectorAll('#directions a')){
  if(inLane&&a.hash==='#'+category)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 if(!dialog.open)document.title=inLane?(label+' · 罗天翔 AIGC 编导'):homeTitle

 let results=items.filter(x=>!group||x.subtitle===group)
 if(q)results=ordered.filter(x=>[x.title,x.subtitle,x.keywords,x.process,...x.tools,x.desc,x.videos?.length?'AIGC AI视频 AI 视频 剪辑':'',x.tools.includes('ComfyUI')?'生图 节点工作流':'',x.threeD?'AI 3D 三维 建模 渲染':'',x.id].join(' ').toLowerCase().includes(q))
 $('#count').textContent=pad(results.length)
 $('#filters').innerHTML=btns(Object.entries(filters).map(([k,v])=>[k,v[0]]),q?'':category,'data-filter')
 const isClient=category==='commercial'&&!q
 $('#scope').innerHTML=isClient?btns([['','全部商业作品'],...[...new Set(archive.map(x=>x.group))].map(g=>[g,g])],group,'data-group'):''
 grid.className=listMode?'listing':category==='selected'&&!q?'picked':''
 grid.innerHTML=results.map(card).join('')||'<p>没有匹配的作品。试试“汽车”“Blender”或“分镜”。</p>'
 watchGrid()
 $('#more').innerHTML=category==='selected'&&!q?'<a href="#all">查看全部 '+all.length+' 个项目　'+arrow+'</a>':q?'<button id="resetSearch">清除搜索 ×</button>':'<a href="#works">回到分类 ↑</a>'
 if($('#resetSearch'))$('#resetSearch').onclick=()=>search(false)
}
function selectCategory(key){
 category=key;group='';search(false)
}
function search(on){
 searching=on;$('#searchbar').hidden=!on;$('#search').setAttribute('aria-expanded',on)
 if(on) query.focus()
 else{query.value='';renderGrid()}
}
$('#search').onclick=()=>search(!searching)
$('#clear').onclick=()=>search(false); query.oninput=renderGrid
$('#view').onclick=()=>{
 listMode=!listMode
 $('#view').setAttribute('aria-label',listMode?'切换为网格':'切换为列表')
 $('#view path').setAttribute('d',listMode?'M2 2h8v8H2zM14 2h8v8h-8zM2 14h8v8H2zM14 14h8v8h-8z':'M2 5h20M2 12h20M2 19h20')
 renderGrid()
}
$('#filters').onclick=e=>{
 const key=e.target.dataset.filter
 if(!key)return
 history.replaceState(null,'','#'+key)
 selectCategory(key)
 $('#filters [aria-pressed=true]').focus({preventScroll:true})
 $('#works').scrollIntoView()
}
$('#scope').onclick=e=>{if(e.target.hasAttribute('data-group')){group=e.target.dataset.group;renderGrid()}}
$('#lane').onclick=e=>{
 const t=e.target.closest('[data-stage]')
 if(!t)return
 const n=Number(t.dataset.stage)
 for(const a of document.querySelectorAll('[data-stage]'))a.setAttribute('aria-pressed',String(a===t))
 $('#washCaption h4').textContent=washStory[n][0]
 $('#washCaption p').textContent=washStory[n][1]
 $('#moments').innerHTML=washStages(n)
}
function renderLab(){
 $('#tech').innerHTML=btns(Object.keys(techniques).map(t=>[t,t]),tech,'data-tech')
 const results=flowList.filter(techniques[tech])
 $('#rows').innerHTML=results.slice(0,expanded?Infinity:6).map((x,i)=>`<a class="row" href="#${x.id}/flow"><span>${pad(i+1)}</span><b>${x.title}</b><span>${x.process||x.subtitle}</span><span>${x.tools.slice(0,3).join(' · ')}</span>${outward}</a>`).join('')
 $('#expand').hidden=results.length<=6
 $('#expand').textContent=expanded?'收起工作流 ↑':'展开全部 '+results.length+' 项工作流 ↓'
}
$('#tech').onclick=e=>{if(e.target.dataset.tech){tech=e.target.dataset.tech;expanded=false;renderLab()}}
$('#expand').onclick=()=>{expanded=!expanded;renderLab();if(!expanded)$('#lab').scrollIntoView()}
renderLab();renderGrid()
const picture=(im,t)=>`<figure><a href="${im.src}" class="photo" aria-label="放大查看${im.caption||t}"><img loading="lazy" alt="${im.caption||t}" src="${im.src}" ${im.width?'width="'+im.width+'" height="'+im.height+'"':''}></a>${im.caption?'<figcaption>'+im.caption+'</figcaption>':''}</figure>`
const steps=s=>'<ol class="flow">'+s.map((a,i)=>'<li><span>'+pad(i+1)+'</span><div>'+(a.title?'<b>'+a.title+'</b>':'')+'<p>'+(a.text||a)+'</p></div></li>').join('')+'</ol>'
let unloadPlayer
function resetPlayer(){unloadPlayer?.();unloadPlayer=null}
function display(html){resetPlayer();box.innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
async function copyContent(text,el,target){
 const label=el.textContent
 try{await navigator.clipboard.writeText(text);el.textContent='已复制';setTimeout(()=>el.textContent=label,1600)}
 catch{if(target){const r=document.createRange();r.selectNodeContents(target);getSelection().removeAllRanges();getSelection().addRange(r);el.textContent='已选中，请手动复制'}else window.prompt('复制项目链接',text)}
}
function copy(){copyContent($('#prompt').textContent,$('#copy'),$('#prompt'))}
function videoHtml(x,mode){
 const v=x.videos[0]
 return `<div class="player"><video controls playsinline preload="${mode==='flow'?'none':'metadata'}" aria-label="${x.title}" src="${v.src}" poster="${v.poster==='media/rain-cover.png'?'quick/rain.webp':assetURL(v.poster)}" ${x.id==='rain'?'style="aspect-ratio:848/480"':''}></video><span class="film-status" role="status" hidden></span></div>
 <div class="versions">${x.videos.map((v,i)=>`<button data-track="${i}" aria-pressed="${i===0}">${v.title===x.title?'完整成片':v.title}　${v.duration}</button>`).join('')}<a id="raw" href="${v.src}" target="_blank" rel="noopener">原比例播放 ${outward}</a></div>`
}
function mediaControls(x,mode){
 let video=box.querySelector('video')
 if(!video)return
 const status=box.querySelector('.film-status')
 let pending
 function hideWait(){clearTimeout(pending);status.hidden=true}
 function buffering(){
  hideWait()
  pending=setTimeout(()=>{
   if(!video.isConnected||video.readyState>=3||video.paused)return
   status.textContent='正在缓冲　'+formatTime(video.currentTime);status.hidden=false
  },550)
 }
 for(const event of ['play','seeking','waiting'])video.addEventListener(event,buffering)
 for(const event of ['playing','pause','canplay','ended','error'])video.addEventListener(event,hideWait)
 unloadPlayer=()=>{clearTimeout(pending);video.pause();video.removeAttribute('src');video.load()}
 const showFrames=v=>{
  if(!v.width)return
  let row=box.querySelector('.filmframes')
  if(!row){
   row=document.createElement('div')
   row.className='shots filmframes'
   row.setAttribute('aria-label','点击画面跳转至对应时间')
   $('.versions').after(row)
  }
  row.replaceChildren()
  const file=v.src.split('/').pop().replace('.mp4','')
  const seconds=v.seconds||30
  ;[.14,.5,.81].forEach((scale,i)=>{
   const time=Math.floor(seconds*24*scale)/24
   const b=document.createElement('button')
   b.innerHTML='<img loading="lazy" src="plates/frame-'+file+'-'+i+'.webp?v=42" alt="跳到成片片段">▶ '+formatTime(time)
   b.onclick=()=>{video.currentTime=time;video.scrollIntoView({block:'center'});video.play().catch(()=>{})}
   row.append(b)
  })
 }
 showFrames(x.videos[0])
 box.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>{
 const v=x.videos[b.dataset.track]
 if(b.getAttribute('aria-pressed')!=='true'){
  video.pause();video.src=v.src;video.poster=assetURL(v.poster);$('#raw').href=v.src
  showFrames(v)
  box.querySelectorAll('[data-track]').forEach(t=>t.setAttribute('aria-pressed',t===b))
 }
 video.play().catch(()=>{})
 })
 if(mode==='play'){
  // PDF frame links use #project/play/seconds. Seek even when the browser requires a click to play.
  const stamp=location.hash.split('/')[2]||''
  if(/^\d{1,5}(?:\.\d{1,3})?$/.test(stamp)){
   const start=Number(stamp)
   const seek=()=>{
    if(video.isConnected&&start>0&&start<video.duration&&video.getAttribute('src')===x.videos[0].src)video.currentTime=start
   }
   if(video.readyState>=1)seek()
   else video.addEventListener('loadedmetadata',seek,{once:true})
  }
  video.play().catch(()=>{video.controls=true})
 }
}
const editionFile=(name,path)=>['far','near','directors','ridge','tide'].includes(name)?path+'?v=42':path
function bookHtml(x){
 const b=x.book
 const chapters=x.id==='tide'?`<div class="chapters" role="group" aria-label="酒店品牌全案章节">
  ${[[1,'封面'],[3,'品牌定位'],[4,'视觉识别'],[8,'抵达与导视'],[11,'入住纸品'],[13,'客房与卫浴'],[19,'早餐'],[21,'预订与服务'],[23,'品牌传播']].map(([n,caption])=>`<button data-page="${n}">${caption}</button>`).join('')}
 </div>`:''
 return `<section class="reader">
 ${chapters}
 <a class="photo leaf" aria-label="放大当前页"><img alt=""></a>
 <div class="pager"><button aria-label="上一页" id="pgPrev"><i class="arrow left"></i></button>
 <select aria-label="选择页码">${Array.from({length:b.pages},(_,i)=>'<option value="'+(i+1)+'">'+pad(i+1)+(b.chapters[i+1]?'　'+b.chapters[i+1]:'')+'</option>').join('')}</select>
 <span>/　${b.pages}</span><button aria-label="下一页" id="pgNext">${arrow}</button>
 <a href="${editionFile(b.name,'plates/'+b.name+'.pdf')}" target="_blank" rel="noopener">完整 PDF ${outward}</a></div>
 ${x.id==='tide'?`<div class="hotel-links"><a href="hotel/index.html?v=2a62352862" target="_blank" rel="noopener">体验酒店预订样稿 ${outward}</a><a href="plates/tide-print.pdf" target="_blank" rel="noopener">查看 10 页物料样张 ${outward}</a></div>`:''}
 </section>`
}
let turnPage=null
function bookControls(x,mode){
 const {name,pages}=x.book
 const sel=$('.reader select'),leaf=$('.leaf'),img=leaf.querySelector('img')
 let n=0
 const chapters=[...box.querySelectorAll('.chapters button')]
 function page(j){
  n=Math.max(1,Math.min(pages,Math.trunc(j)))
  sel.value=n;$('#pgPrev').disabled=n===1;$('#pgNext').disabled=n===pages
  leaf.href=img.src=editionFile(name,'plates/'+name+'-'+pad(n)+'.webp')
  img.alt=x.title+' 第 '+n+' 页 '+(x.book.chapters[n]||'')
  for(const [i,button] of chapters.entries()){
   const active=+button.dataset.page<=n&&(!chapters[i+1]||+chapters[i+1].dataset.page>n)
   button.setAttribute('aria-pressed',String(active))
  }
 }
 for(const button of chapters)button.onclick=()=>page(+button.dataset.page)
 turnPage=delta=>page(n+delta)
 $('#pgPrev').onclick=()=>turnPage(-1);$('#pgNext').onclick=()=>turnPage(1)
 sel.onchange=()=>page(+sel.value)
 swipe(leaf,turnPage)
 page(Number(mode)||1)
}
function archiveLinks(x){
 const k=x.id
 let html=''
 if(x.prompt||records[k]){
  const title=x.promptLabel||({time:'复刻提示词根据成片整理，原片由代码渲染'}[k]||'原始提示词')
  html+='<details class="notes"><summary>'+title+'</summary><pre id="prompt">'+esc(x.prompt||records[k])+'</pre><button id="copy">复制提示词</button></details>'
 }
 const links=[]
 if(records[k]){
  links.push(['media/'+k+({time:'.zip'}[k]||'.json'),{time:'渲染工程 ZIP',alpine:'请求 JSON'}[k]||'节点工作流 JSON'])
 }
 if(x.promptFile)links.push([editionFile(k,x.promptFile),k==='tide'?'空间与物料生成记录 TXT':'原画生成记录 TXT'])
 if(x.moreBook)links.push([editionFile(x.moreBook,'plates/'+x.moreBook+'.pdf'),x.id==='reel'?'导演作品选 PDF':'四则文字提案 PDF'])
 if(k==='seaside'){
  html+='<p>节点从原图的内嵌记录里整理出来，去掉了平台加速节点。执行记录里只有模型标识，导入后要自行选择相同的底模。</p>'
  links.push(['media/seaside-api.json','原始执行记录 JSON'],['media/seaside.png','原图 PNG'])
 }
 if(k==='alpine')html+='<details><summary>接口返回原图与请求 JSON</summary>'+picture(imageItem('media/raw.webp'),'原始海报')+'<pre>'+esc(JSON.stringify(alpineRequest,null,2))+'</pre></details>'
 if(k==='time')html+='<p class="credits">声音取自 mlteenie 的 <a href="https://freesound.org/people/mlteenie/sounds/656435/">Seiko quartz watch tick.wav</a>，依据 <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> 使用。保留原速，交叉淡化循环，调整低频、音量和淡入淡出。</p>'
 return html+'<div class="actions">'+links.map(([url,name])=>'<a download href="'+url+'">'+name+' ↓</a>').join('')+(x.references?'<a href="'+x.references+'" target="_blank" rel="noopener">引文出处 ↗</a>':'')+'</div>'
}
function openProject(x,mode){
 visibleMedia?.disconnect()
 turnPage=null
 $('#share').textContent='复制链接'
 $('#jumpflow').hidden=x.id==='mj'
 document.title=x.title+' · 罗天翔 AIGC 编导'
 const k=x.id, video=x.videos?.length, pics=x.images||[]
 const related=x.related||[]
 let offset=0
 if(k==='mj'){mj();return}
 if(k==='mecha-turn'||x.study){
  display('');visualPanel(box,k==='mecha-turn'?turnStudy:visualStudies[k],k==='mecha-turn'?'turn':k)
  box.querySelector('.detailsPair').id='workflow'
  box.querySelector('#workflow').insertAdjacentHTML('beforebegin','<h3>设计拆解</h3>')
  box.insertAdjacentHTML('beforeend',linkGroup(k==='mecha-turn'?['mecha','arena']:visualKeys.filter(id=>id!==k)))
 }else{
  const kind=x.focus?x.focus[1]:x.client!=null?(x.client<3?'商业委托':'商业作品'):x.type==='code'?'互动作品':x.id==='library'||x.id==='senvo'||x.id==='vayro'?'视觉研究':'独立创作'
  const [headline,context]=x.focus?[k==='skin'?x.title:([ ...washIds,'xiaomi','ultraman'].includes(k)?x.title:x.cardTitle),x.focus[0]]:[x.title]
 const head=`<div class="detailhead"><div><small>${kind}　/　${context||x.subtitle}</small><h2>${headline}</h2></div><div>${x.threeD?'<strong>'+x.process+'</strong>':''}<p>${x.desc}</p></div></div>`
  let media=''
  if(video)media=videoHtml(x,mode)
  else if(x.book)media=bookHtml(x)
  else if(x.href)media='<a class="experience" href="'+x.href+'"><img src="'+x.cover+'" alt="">' + x.steps[0].title + ' ↗</a>'
  else if(pics.length){media='<div class="mainphoto">'+picture(pics[0],x.title)+'</div>';offset=1}
  if(x.times&&k!=='rain')media+='<div class="shots">'+x.times.map((t,i)=>`<button data-t="${t}"><img loading="lazy" src="media/${k}${i+1}.webp" alt="成片截图">▶ ${formatTime(t)}</button>`).join('')+'</div>'
  const method=k==='rain'?rainWorkflow():k==='skin'?skinProcess():`<section id="workflow"><div class="flowhead"><small>${x.process||'制作方法'}</small><h3>工作流</h3><p>${x.tools.join('　/　')}</p></div><div>${x.client<3?roleLine(x.client)+campaign(x.client):''}${steps(x.type==='code'?x.steps.slice(1):x.steps)}</div></section>`
  const montage=timedStills(x)
  const view=x.portrait&&montage?'<div class="upright"><div>'+media+'</div>'+montage+'</div>':media+montage
  display(head+washNav(x)+view+method)
  if(k==='rain')bindRain(box)
  if(x.book)bookControls(x,mode)
  if(video)mediaControls(x,mode)
  if(x.board)renderFilm(k)
  box.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const v=$('video');v.currentTime=+b.dataset.t;v.scrollIntoView({block:'center'});v.play().catch(()=>{})})
  if(pics.length>offset){
   const single=['ip','coldx','phone'].includes(k)
   box.insertAdjacentHTML('beforeend','<h3>'+(k==='tide'?'酒店空间与品牌应用':x.book?'展陈与纸品':x.client!=null?'项目图版':video?'影像与制作图版':'系列与细节')+'</h3><div class="gallery '+(single?'long':'')+'">'+pics.slice(offset).map(im=>picture(im,x.title)).join('')+'</div>')
  }
  if(k!=='rain')box.insertAdjacentHTML('beforeend',archiveLinks(x))
  if($('#copy'))$('#copy').onclick=copy
  if(x.credits?.length)box.insertAdjacentHTML('beforeend','<aside class="credits"><b>声音与素材</b>'+x.credits.map(c=>c.url?'<a target="_blank" rel="noopener" href="'+c.url+'">'+esc(c.text)+' ↗</a>':'<span>'+esc(c.text)+'</span>').join('')+'</aside>')
  if(k==='mecha'||k==='arena')box.insertAdjacentHTML('beforeend','<a class="shared" href="#mecha-turn"><img src="media/mecha-turn.webp" loading="lazy" alt="共用机甲三视图">机甲三视图与 WebUI 复刻建议 ↗</a>')
  if(related.length)box.insertAdjacentHTML('beforeend',linkGroup(related))
 }
 if(mode==='flow')scrollFlow()
}
function linkGroup(keys){return '<div class="related"><small>相关项目</small>'+keys.map(k=>'<a href="#'+k+'">'+byId[k].title+' '+outward+'</a>').join('')+'</div>'}
function scrollFlow(){
 const step=$('#workflow')
 if(step)dialog.scrollTop=step.getBoundingClientRect().top-dialog.getBoundingClientRect().top+dialog.scrollTop-68
}
$('#jumpflow').onclick=scrollFlow
$('#share').onclick=()=>{
 const [id,mode]=location.hash.slice(1).split('/')
 const leaf=box.querySelector('.reader select')?.value
 const step=$('#workflow')
 const flow=step&&step.getBoundingClientRect().top<100&&step.getBoundingClientRect().bottom>120
 const fragment=flow?'/flow':leaf&&leaf!=='1'?'/'+leaf:mode==='play'?'/play'+(location.hash.match(/^#[^/]+\/play(\/\d{1,5}(?:\.\d{1,3})?)$/)?.[1]||''):''
 copyContent(location.href.split('#')[0]+'#'+id+fragment,$('#share'))
}
box.addEventListener('click',e=>{
 const photo=e.target.closest('.photo')
 if(!photo||e.ctrlKey||e.metaKey)return
 e.preventDefault();$('#zoom img').src=photo.href;$('#zoom img').alt=photo.querySelector('img').alt;zoom.showModal()
})
zoom.onclick=()=>zoom.close()
const baseTitle=homeTitle
function clearCase(){
 resetPlayer()
 if(zoom.open)zoom.close()
 if(dialog.open)dialog.close()
 box.replaceChildren();turnPage=null;document.title=lanes[category]?lanes[category].name+' · 罗天翔 AIGC 编导':baseTitle
 watchGrid()
}
function route(event){
 const [id,mode]=location.hash.slice(1).split('/')
 if(id==='hooks'){openHooks();return}
 if(Object.hasOwn(byId,id)){openProject(byId[id],mode);return}
 const restore=dialog.open&&event?.type==='popstate'
 clearCase()
 if(restore)return
 if(id==='works'||Object.hasOwn(filters,id)||Object.hasOwn(collections,id)){
  selectCategory(id==='works'?'selected':id);$(Object.hasOwn(lanes,id)?'#directions':'#works').scrollIntoView()
 }else if(id==='lab'||id==='about'||id==='top'||id==='directions')$('#'+id).scrollIntoView()
}
function openHooks(){
 visibleMedia?.disconnect()
 turnPage=null
 $('#jumpflow').hidden=true
 $('#share').textContent='复制链接'
 document.title='前 3 秒开场试剪 · 罗天翔'
 display(studyHtml())
 const v=box.querySelector('video')
 unloadPlayer=()=>{v.pause();v.removeAttribute('src');v.load()}
 for(const b of box.querySelectorAll('[data-hook]'))b.onclick=()=>{
  const key=b.dataset.hook
  for(const x of box.querySelectorAll('[data-hook]'))x.setAttribute('aria-pressed',String(b===x))
  $('#nowCut').textContent=key==='a'?'A · 先看夫妻争执':'B · 先看洗鞋袋'
  v.pause()
  v.poster='editions/amazon-'+(key==='a'?0:1)+'.webp'
  v.src='editions/hook-'+key+'.mp4'
  v.play().catch(()=>{})
 }
}
function closeCase(){
 if(history.state?.caseOpen){history.back();return}
 const id=location.hash.slice(1).split('/')[0]
 const lane=(id==='hooks'||washIds.includes(id)||id==='skin')?'commerce':(['spring','sword','rain','xiaomi','ultraman'].includes(id)?'story':['arena','mecha','gate','seaside','convoy'].includes(id)?'visual':'works')
 history.replaceState(null,'',location.pathname+location.search+'#'+lane)
 route()
}
$('#close').onclick=$('#cross').onclick=closeCase
dialog.oncancel=e=>{e.preventDefault();closeCase()}
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)closeCase()}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return
 const [id]=a.hash.slice(1).split('/')
 e.preventDefault()
 if(id==='hooks'||Object.hasOwn(byId,id)){
   if(dialog.open)history.replaceState(history.state,'',a.hash)
   else history.pushState({caseOpen:true},'',a.hash)
 }else history.replaceState(null,'',a.hash)
 route()
})
window.addEventListener('popstate',route)
document.addEventListener('keydown',e=>{
 if(zoom.open)return
 if(e.key==='Escape'&&!dialog.open){menu(false);if(searching)search(false)}
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.matches('select,input,video,textarea'))return
 const n=e.key==='ArrowLeft'?-1:1
 if(dialog.open){if(turnPage)turnPage(n)}
 else if(scrollY<$('#top').offsetHeight/2)show(slide+n)
})
route()

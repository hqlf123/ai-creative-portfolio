const $=s=>document.querySelector(s), img=(s,t)=>'<a href="media/'+s+'.webp" target="_blank" rel="noopener"><img loading="lazy" src="media/'+s+'.webp" alt="'+t+'"></a>'
const data={
rain:['杉雨一线','影像','KLING / 00:30','rain0','一场沿浅水向右推进的追逐。杉树、倒木和水面依次掠过，观众靠这些地标判断女主角跑了多远。',['先写动作地图。把三次交锋分配到浅水、倒木和巨杉，固定主角从左向右的运动方向。','按 30 秒拆成 14 镜，逐镜写下时长、机位、刀光轨迹与环境反应。用右侧机位、发梢与刀鞘的细节约束角色连续性。','用可灵生成，按接触帧检查动作。重点对照飞水、木屑和雨线能否把相邻镜头接起来。下方保留完整分镜指令，截图取自成片。'],[1,11,29]],
time:['机械陀飞轮','影像','OPENCL / 00:18','time0','镜头从游丝的同心圆退到整只腕表，再将机芯沿轴向展开。齿面反光与实录滴答声共同交代零件的尺度。',['Python 构建 19 组组件，共 404,562 个三角面。先安排啮合齿轮、游丝和表壳的层次，再编排拉远和拆解。','OpenCL 追踪主光线、阴影和镜面反射，程序化生成拉丝金属。每像素 8 个样本，快门内取 4 个时刻。','后期合成景深与辉光，混入机械表实录，输出 1920 × 1080 无字幕版。工程包内含渲染代码、声音与复现说明。'],[1,10,17]],
gate:['朱红之门','生成视觉','COMFYUI / KREA 2','gate','如果拿掉左下角的黄衣人，这座城还会显得这么大吗？我把最亮的红色留给远处的环，近处只用一件雨衣给城市定标。',['在 2048 × 1152 的横幅中，用湿屋顶、弯轨和红环建立近中远三层。','加载 Krea 2 Turbo 与 Darkbrush LoRA，权重 0.8。文本由 Qwen3-VL 编码。','固定种子 364895621，Euler 采样 8 步，CFG 1，simple 调度。用 Qwen Image VAE 解码并保存。']],
spring:['早春晴朗','商业设计','小米澎程汽车 / 商单','spring0','短剧里的座舱要经得起人物的连续动作。我把办公、休憩与宠物陪伴放进夜间行程，让座椅和车窗成为叙事的一部分。',['围绕加班后的行程拆解人物动机，整理办公室、街道与车内的镜头关系。','以棕色座椅和冷色窗光统一夜景，让车内反打保持空间关系。','从原版 4 分 37 秒短剧中选取三个画面，分别看人物状态、座舱空间和宠物视角。下方保留了原项目工作流。']],
alpine:['雪山列车','生成视觉','LIBLIBAI / API','alpine','把一张旅行海报压缩成三种颜色。靛蓝收住山林，象牙白勾出雪线，朱红列车横穿下方。',['用本地 Node.js 脚本调用 LibLibAI 文生图接口。提交一张 640 × 832 的图，固定 seed 726194、16 步、CFG 6，附加模型权重 0.55。','POST /api/generate/webui/text2img，保存返回的 generateUuid。后续查询复用同一任务编号，避免重复提交。','POST /api/generate/webui/status，每 3.5 秒轮询，最多 50 次。状态为 5 时读取 images[0].imageUrl，保存原图。','原图底部出现了计划外的文字。清理文字后保留纸边和印刷纹理，整理成上方版本。下方 JSON 是原请求体，签名在本地生成。']],
seaside:['海风过站','生成视觉','LIBLIBAI / COMFYUI','seaside','蓝发被海风吹向列车驶去的方向。落日勾出雨帽的金边，远处的车窗和近处的眼睛接住同一束光。',['构图 · 832 × 1216 竖幅。用黄色雨衣和蓝色短发建立冷暖对比，让海平线与列车从肩后穿过。','编码 · 底模输出的 CLIP 分别编码正向与负向提示词。原图记录中没有 LoRA 节点。','采样 · 固定种子 156680208700286，Euler 采样 20 步，CFG 5，调度 normal，降噪 1.0。原任务使用 LibLib 自动加速，最后由 VAE 解码并保存 PNG。']],
phone:['未来影像','商业设计','产品视觉 / 04','phone0','以月面做产品棚景。第一张交代轮廓，后续画面逐步拉近到镜组、内部结构和机身防护。',['先用月面冷光建立整机的金属质感。','镜组以局部特写展示，性能页沿厚度方向拆开组件。','回到完整机身，以相同的地平线串联四张详情图。']],
ip:['饺个朋友','商业设计','品牌 IP / 17 PAGES','ip2','饺子的褶边就是角色的头发。保留这个轮廓，换表情、动作和使用场景时，角色依然容易认出来。',['从品牌定位和消费场景提取角色特征。','通过三视图、表情和姿态确定角色规范。','将标志、字体和配色延展至包装、点餐界面和节日海报。']]}
const ids=['spring','time','rain','gate','seaside','alpine','phone','ip'],featured=['gate','time','rain'],dialog=$('dialog'),box=$('#inside')
const coverPath=f=>f==='seaside'?'media/seaside.png':f==='rain0'?'media/rain-cover.png':'media/'+f+'.webp'
let slide=0
function show(n){slide=(n+3)%3;let [title,,,file]=data[featured[slide]];$('#hero').src=coverPath(file);$('#hero').alt=title;$('#feature').textContent='0'+(slide+1)+' / 03　 '+title+' ↗'}
show(0);$('#prev').onclick=()=>show(slide-1);$('#next').onclick=()=>show(slide+1);$('#feature').onclick=()=>openCase(featured[slide])
const cats=['全部','影像','生成视觉','商业设计']
function filter(c){$('#filters').innerHTML=cats.map(x=>'<button aria-pressed="'+(c===x)+'" class="'+(c===x?'on':'')+'">'+x+'</button>').join('')
$('#grid').innerHTML=ids.filter(k=>c==='全部'||data[k][1]===c).map(k=>{let [t,g,s,f]=data[k];return '<button class="card '+k+(k==='alpine'||k==='seaside'?' poster':'')+'" data-id="'+k+'"><div class="art"><img loading="lazy" alt="" src="'+coverPath(f)+'">'+(g==='影像'?'<b>▶　'+s.slice(-5)+'</b>':'')+'</div><div class="meta">'+t+'<span>'+s+' ↗</span></div></button>'}).join('')}
filter('全部');$('#filters').onclick=e=>{if(e.target.tagName==='BUTTON'){filter(e.target.textContent);$('#filters .on').focus({preventScroll:true})}}
$('#rows').innerHTML=[['alpine','LibLibAI API','雪山列车 · 请求与轮询'],['gate','ComfyUI / Krea 2','朱红之门 · 场景构图'],['seaside','LibLibAI / ComfyUI','海风过站 · 角色光影'],['mj','Midjourney','构图练习 · 提示词模板'],['rain','可灵','杉雨一线 · 14 镜分镜'],['time','Python / OpenCL','机械陀飞轮 · 渲染工程']].map(([k,t,d],i)=>'<button class="row" data-id="'+k+'"><span class="num">0'+(i+1)+'</span>'+t+'<span>'+d+'</span>↗</button>').join('')
document.addEventListener('click',e=>{let b=e.target.closest('[data-id]');if(b)openCase(b.dataset.id)})
function display(html){box.innerHTML=html;dialog.showModal();dialog.scrollTop=0}
$('#close').onclick=()=>dialog.close();dialog.onclose=()=>box.replaceChildren()
dialog.onclick=e=>{if(e.target===dialog){let b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}}
const steps=s=>'<h3>制作流程</h3><ol>'+s.map(x=>'<li>'+x+'</li>').join('')+'</ol>'
records.time='18 秒微距产品短片，黑蓝色棚景，黄铜齿轮与银色拉丝夹板，红宝石轴承。由极近景跟随轮齿转动，移向振动的游丝，拉远至整表，再斜转到侧面，沿表轴依序展开表镜、指针、机芯与底盖。维持各零件的同轴关系和金属反射连续性，配机械滴答声。'
function openCase(k){
if(k==='spring')return playCommercial(2)
if(k==='mj')return mj()
let [t,g,s,f,d,flow,ts]=data[k],html='<small>'+s+'</small><h2>'+t+'</h2><p>'+d+'</p>'
if(ts)html+='<video aria-label="'+t+'" controls playsinline preload="metadata" poster="'+coverPath(f)+'" src="media/'+k+'.mp4"></video><div class="shots">'+ts.map((n,i)=>'<button data-t="'+n+'"><img alt="'+t+'截图" src="media/'+k+(i+1)+'.webp">▶ 00:'+String(n).padStart(2,'0')+'</button>').join('')+'</div>'
else if(k==='seaside')html+='<a target="_blank" rel="noopener" href="media/seaside.png"><img src="media/seaside.png" alt="海风过站"></a>'
else html+=img(f,t)
html+=steps(flow)
if(k==='alpine')html+='<h3>接口返回原图</h3>'+img('raw','原始海报')+'<details><summary>查看请求 JSON</summary><pre id="params"></pre></details>'
if(k==='time')html+='<p>声音取自 mlteenie 的 <a href="https://freesound.org/people/mlteenie/sounds/656435/">Seiko quartz watch tick.wav</a>，依据 <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> 使用。保留原速，交叉淡化循环，调整低频、音量和淡入淡出。</p>'
if(k==='spring')html+=[1,2,3].map(i=>img('spring'+i,t)).join('')+'<h3>制作画布 · 点击查看原图</h3>'+img('flow','早春晴朗工作流')
if(k==='phone')html+=[1,2,3].map(i=>img('phone'+i,t)).join('')
if(k==='ip')html+='<details><summary>展开全部 17 页品牌方案</summary>'+Array.from({length:17},(_,i)=>img('ip'+(i+1),'品牌方案第 '+(i+1)+' 页')).join('')+'</details>'
if(records[k])html+='<h3>'+(k==='time'?'复刻提示词 · 根据成片整理，原片由代码渲染':k==='rain'?'原始提示词与分镜':'原始提示词')+'</h3><pre id="prompt"></pre><div class="actions"><button id="copy">复制提示词</button><a download href="media/'+k+({rain:'.txt',time:'.zip'}[k]||'.json')+'">下载'+({rain:'分镜 TXT',time:'工程 ZIP',alpine:'请求 JSON'}[k]||'节点工作流 JSON')+' ↓</a></div>'
if(k==='seaside')html+='<h3>从原图到节点图</h3><p>节点工作流根据原图内嵌记录整理，略去平台自动加速节点。导入 ComfyUI 后，请在 Checkpoint 节点选择对应底模。原文件只记录了模型文件标识，未提供模型权重。不同底模的画面会有差异。</p><div class="actions"><a download href="media/seaside-api.json">原始执行记录 JSON ↓</a><a href="media/seaside.png" target="_blank" rel="noopener">查看原始 PNG ↗</a></div>'
display(html)
if(records[k]){$('#prompt').textContent=records[k];$('#copy').onclick=copy}
if(k==='alpine')$('#params').textContent=JSON.stringify(alpineRequest,null,2)
box.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{let v=$('video');v.currentTime=+b.dataset.t;v.play()})}
async function copy(){let p=$('#prompt'),b=$('#copy');try{await navigator.clipboard.writeText(p.innerText);b.textContent='已复制'}catch{let r=document.createRange();r.selectNodeContents(p);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent=document.execCommand('copy')?'已复制':'已选中，请手动复制'}}
function mj(){display('<small>MIDJOURNEY / STUDY</small><h2>同一列车，两种构图</h2><p>以《雪山列车》为题的 Midjourney 提示词练习。原海报由 LibLibAI 生成，此处展示可编辑的策划模板，未在 MJ 实跑。</p><select aria-label="构图"><option>远景 · 山峰主导</option><option>近景 · 车窗主导</option></select><select aria-label="画幅"><option>2:3</option><option>16:9</option><option>1:1</option></select><pre id="prompt"></pre><div class="actions"><button id="copy">复制提示词</button><a href="https://www.midjourney.com/imagine" target="_blank" rel="noopener">打开 Midjourney ↗</a></div>'+steps(['固定朱红、靛蓝和象牙白，选择构图与画幅，复制提示词。','分别试出远景和近景，比较缩略图中列车与山峰的辨识度。每轮只更改一个变量。','选定方向后微调轨道与车窗，放大并检查纸张颗粒，记录任务编号和最终参数。']))
let [a,b]=box.querySelectorAll('select');a.onchange=b.onchange=()=>{$('#copy').textContent='复制提示词';$('#prompt').textContent='Swiss rail travel screen print, '+(a.selectedIndex?'close side view of vermilion train windows reflecting a snow peak, amber cabin light':'distant vermilion train across the lower third, enormous ivory mountain above a stone viaduct')+', deep indigo sky, small moon, three color inks, fine paper grain --ar '+b.value+' --no lettering, logos, watermark'};a.onchange();$('#copy').onclick=copy}
$('#resume').onclick=()=>display('<small>LUO TIANXIANG / 2026</small><h2>罗天翔 · AIGC 设计师</h2><p>1158190818@qq.com</p><h3>广州头文科技有限公司</h3><b>2024.05 — 2026.10　 AIGC 编导</b><p>承接汽车、游戏及品牌项目，累计交付 20 余条。独立完成需求沟通、创意脚本、分镜、角色与场景搭建、AI 生成及剪辑交付。在 2 至 6 天的项目周期内处理多轮反馈，保持角色、车辆和品牌视觉统一。</p><h3>湖南日报社融媒体传播有限公司</h3><b>2022.08 — 2024.03　 内容 / 直播运营 / 编辑</b><p>独立完成 6 篇发表于“新湖南”的文章，参与短视频拍摄与后期、直播中控及助农直播。</p><h3>西南石油大学</h3><p>2018 — 2023　广播电视编导 · 本科 / 学士</p><h3>工具与方法</h3><p>Midjourney、ComfyUI、Stable Diffusion、可灵、LibLibAI API<br>Photoshop、Premiere Pro、After Effects、DaVinci Resolve、Cinema 4D</p><div class="actions"><a href="resume.pdf" target="_blank">打开简历 PDF ↗</a></div>')

document.addEventListener('click',e=>{
const link=e.target.closest('a[download]')
if(!link||location.protocol!=='file:'||!link.getAttribute('href').startsWith('media/'))return
e.preventDefault()
const name=link.getAttribute('href').split('/')[1],a=document.createElement('a')
a.href=URL.createObjectURL(new Blob([Uint8Array.from(atob(offline[name]),c=>c.charCodeAt(0))],{type:'application/octet-stream'}))
a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
})

const groups=[...new Set(archive.map(x=>x.group))]
const formatTime=n=>[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':')
function listCommercial(selected='全部'){
 $('#categories').innerHTML=['全部',...groups].map(x=>`<button aria-pressed="${x===selected}">${x}</button>`).join('')
 $('#catalog').innerHTML=groups.filter(x=>selected==='全部'||x===selected).map(g=>{
 const items=archive.filter(x=>x.group===g)
 return `<h3>${g==='小米澎程'?'小米澎程汽车 · 商单':g}<small> / 0${items.length}</small></h3><div class="collection">${items.map(x=>`
 <button class="card" data-item="${archive.indexOf(x)}">
 <div class="art"><img loading="lazy" src="commercial/${x.cover}" alt="">${x.src?'<b>▶　'+formatTime(x.duration)+'</b>':''}</div>
 <div class="meta">${x.title}<span>↗</span></div></button>`).join('')}</div>`
 }).join('')
}
listCommercial()
$('#categories').onclick=e=>{if(e.target.matches('button')){listCommercial(e.target.textContent);$('#categories [aria-pressed=true]').focus({preventScroll:true})}}
$('#catalog').onclick=e=>{const btn=e.target.closest('[data-item]');if(btn)playCommercial(+btn.dataset.item)}
function playCommercial(i,workflow=false){
 const x=archive[i]
 if(x.caseId)return openCase(x.caseId)
 const media=x.src?`<video controls playsinline aria-label="${x.title}" src="commercial/${x.src}" poster="commercial/${x.cover}"></video>
 <div class="actions"><a target="_blank" rel="noopener" href="commercial/${x.src}">单独打开完整视频 ↗</a></div>`:
 (x.pages||[x.cover]).map(f=>`<a target="_blank" rel="noopener" href="commercial/${f}"><img loading="lazy" src="commercial/${f}" alt="${x.title}"></a>`).join('')
 display(`<small>${x.group}　 /　${x.src?formatTime(x.duration):'DESIGN'}</small><h2>${x.title}</h2>${i<3?roleLine(i):""}${media}<p>${x.desc}</p>${i<3?campaign(i):''}`+
 (i===2?steps(data.spring[5])+[1,2,3].map(n=>img('spring'+n,x.title)).join('')+'<h3>制作画布</h3>'+img('flow','早春晴朗工作流'):''))
 const key=Object.keys(films).find(k=>films[k].file===x.src)
 if(key){
 renderFilm(key)
 const shortcut=document.createElement('button');shortcut.textContent='查看工作流与提示词 ↓'
 shortcut.onclick=()=>box.querySelector('.board').scrollIntoView({block:'start'})
 box.querySelector('.actions').prepend(shortcut)
 if(workflow)requestAnimationFrame(()=>{if(dialog.open)box.querySelector('.board')?.scrollIntoView({block:'start',behavior:'instant'})})
 }
 if(['mecha-toy.mp4','fantasy-arena.mp4'].includes(x.src))addTurn(x.src)
 if(x.src&&!workflow)box.querySelector('video').play().catch(()=>{})
}

if(location.hash==='#seaside')openCase('seaside')

function campaign(i){
 const [goal,choice]=[
 ['怎样让观众一眼看懂七座空间？','先让身材高大的蒙多从车里走出来，用体型反差制造笑点。英雄集结后，镜头切到后备厢俯拍，让观众一眼数清七只行李箱。'],
 ['怎样把特摄角色和汽车放进同一段故事？','从单个英雄遇到困难切入。召集伙伴的情节给车辆出场一个理由，镜头从外观跟进座舱，让多人同行成为剧情的一部分。'],
 ['怎样让座舱融进一段都市短剧？','围绕下班后的夜间行程，把车内办公、休息和宠物陪伴分配给不同的人物动作。窗外的冷光与棕色座椅贯穿正反打。']
 ][i]
 return '<article class="campaign"><small>小米澎程汽车　 /　 商业委托</small><h3>'+goal+'</h3><p>'+choice+'</p></article>'
}
$('#watchAd').onclick=()=>playCommercial(0)

function roleLine(i){
 const scope=['剧情文案、分镜与配乐、角色和车辆资产、生成筛选、剪辑输出','创意脚本、分镜、角色与车辆场景搭建、选乐及剪辑交付','制作统筹、剧本与人物关系、真人与 AI 镜头衔接、剪辑声音及多版本交付'][i]
 return '<div class="roleLine"><b>'+(i===2?'6 天 · 制作统筹':'2 天 · 独立交付')+'</b><span>'+scope+'</span></div>'
}

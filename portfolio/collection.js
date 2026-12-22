const data={
rain:['杉雨一线','影像','KLING / 00:30','rain0','我想做一场一气呵成的 AI 打斗。水墨笔触参考《雾山五行》，近身剑斗的节奏参考《异邦人》。30 秒里，女主穿过杉林，连续迎战三名对手。',['杉林线稿是唯一的首帧参考图。','人物、机位、14 镜动作和声音提示都写在同一条提示词里，一次提交给可灵 4.5 Preview。','可灵一次生成了整段 30 秒的横版动画，画幅 16:9，分辨率 480p。'],[1,11,29]],
time:['机械陀飞轮','影像','OPENCL / 00:18','time0','听到第一声滴答时，画面里只有游丝的几圈细线。镜头退到整只腕表，机芯再沿着表轴一层层拆开。',['我用 AI 编写 Python 建模脚本和 OpenCL 渲染程序。腕表有 19 组组件、404,562 个三角面。先排好齿轮、游丝和表壳的位置，再写镜头拉远和机芯拆解的轨迹。','拉丝金属由程序生成。OpenCL 追踪主光线、阴影和镜面反射。每个像素取 8 个样本，快门开启期间取 4 个时刻。','合成景深和辉光，加入机械表实录声，输出 1920 × 1080 的无字幕成片。工程包里有渲染代码、声音素材和复现说明。'],[1,10,17]],
gate:['朱红之门','生成视觉','COMFYUI / KREA 2','gate','我把最亮的红色留给远处的圆环。想知道这座城有多大，可以先找找左下角那个穿黄雨衣的人。',['2048 × 1152 的横幅里，近处是淋湿的屋顶。视线顺着弯轨走，尽头是红色的环。','ComfyUI 里加载 Krea 2 Turbo 和 Darkbrush LoRA，LoRA 权重为 0.8。提示词交给 Qwen3-VL 编码。','种子固定为 364895621，Euler 采样 8 步，CFG 为 1，调度器用 simple。最后由 Qwen Image VAE 解码保存。']],
spring:['早春晴朗','商业设计','小米澎程汽车 / 商单','spring0','这支横版短剧从剧本到交付用了 6 天，我负责制作统筹。Flower 带着行李和萨摩耶上了车，办公室里没做完的事，还得在车上继续。',['拆分剧本时，我按 Flower 下班后的行程排分镜。办公室、街道、后备厢和车厢里的动作得接得上。','车内的正反打，棕色座椅的位置和窗外的冷光都要对得上。换了机位，观众还能认出谁坐在哪儿。','接好真人和 AI 镜头，剪对白、做声音，按不同版本交付。下方放了办公室、车内座椅和萨摩耶的三张剧照，还有原项目的制作画布。']],
alpine:['雪山列车','生成视觉','LIBLIBAI / API','alpine','这张旅行海报只用三种主色。山林是靛蓝，雪线是象牙白，一列朱红色的车从山脚横穿过去。',['用本地 Node.js 脚本调用 LibLibAI 生成一幅 640 × 832 的竖图。种子为 726194，采样 16 步，CFG 为 6，附加模型权重 0.55。','用 POST 向 /api/generate/webui/text2img 提交任务，记下返回的 generateUuid。后面查进度都用这个编号，只提交一次。','每隔 3.5 秒用 POST 查询 /api/generate/webui/status，最多查 50 次。状态码为 5 时，从 images[0].imageUrl 取回原图。','原图底部多了一行字。我清掉杂字，留下纸边和印刷纹理。下方 JSON 是当时的请求体，接口签名在本机生成。']],
seaside:['海风过站','生成视觉','LIBLIBAI / COMFYUI','seaside','蓝发被海风吹向列车驶去的方向。落日勾出雨帽的金边，远处的车窗和近处的眼睛接住同一束光。',['画幅为 832 × 1216。黄色雨帽衬着蓝色短发，海平线和列车从人物肩后穿过。','正向和负向提示词分别由底模的 CLIP 编码。这份原始工作流里没有接入 LoRA 节点。','种子为 156680208700286，Euler 采样 20 步，CFG 为 5，调度器用 normal，降噪幅度 1.0。原任务开启了 LibLib 自动加速，经 VAE 解码后保存为 PNG。']],
phone:['未来影像','商业设计','产品视觉 / 04','phone0','我把摄影棚搬到了月面。四张详情图里的手机时而完整、时而拆开，背后那条地平线始终没动。',['首图把手机放在暗处，冷光只沿金属边框走了一圈。','靠近镜组看细节，再顺着机身厚度把零件逐层拆开。屏幕、芯片、背盖各占一层。','最后回到整机。四款配色站在同一条地平线上，方便直接比较。']],
ip:['饺个朋友','商业设计','品牌 IP / 17 PAGES','ip2','饺子顶上的褶边，我把它画成了头发。换表情、换动作，甚至缩到点单页的一枚小图标，还是能凭那几道褶认出它。',['同一个角色要出现在门头、包装和手机上。我先试着缩小头像，看脸上的细节快看不见时，轮廓还剩下什么。','画正面、侧面和背面时，先把头顶的褶边一一对齐，再试八种表情和不同的站姿。','标志、字体和暖褐色定下来以后，分别排进包装、点单界面和节日海报。']]}
records.time='18 秒微距产品短片，黑蓝色棚景，黄铜齿轮与银色拉丝夹板，红宝石轴承。由极近景跟随轮齿转动，移向振动的游丝，拉远至整表，再斜转到侧面，沿表轴依序展开表镜、指针、机芯与底盖。维持各零件的同轴关系和金属反射连续性，配机械滴答声。'

function mj(){display('<small>MIDJOURNEY / STUDY</small><h2>同一列车，两种构图</h2><p>原海报《雪山列车》由 LibLibAI 生成。这里换用同一题材练习 Midjourney 构图，下面的提示词可以编辑，尚未在 Midjourney 中测试。</p><select aria-label="构图"><option>远景 · 山峰主导</option><option>近景 · 车窗主导</option></select><select aria-label="画幅"><option>2:3</option><option>16:9</option><option>1:1</option></select><pre id="prompt"></pre><div class="actions"><button id="copy">复制提示词</button><a href="https://www.midjourney.com/imagine" target="_blank" rel="noopener">打开 Midjourney ↗</a></div>'+steps(['固定朱红、靛蓝和象牙白，选好构图和画幅，复制提示词。','分别试出远景和近景，对比缩略图里列车和山峰的辨识度。每轮只改一个变量。','选定方向后微调轨道和车窗，放大检查纸张颗粒，记下任务编号和最终参数。']))
let [a,b]=box.querySelectorAll('select');a.onchange=b.onchange=()=>{$('#copy').textContent='复制提示词';$('#prompt').textContent='Swiss rail travel screen print, '+(a.selectedIndex?'close side view of vermilion train windows reflecting a snow peak, amber cabin light':'distant vermilion train across the lower third, enormous ivory mountain above a stone viaduct')+', deep indigo sky, small moon, three color inks, fine paper grain --ar '+b.value+' --no lettering, logos, watermark'};a.onchange();$('#copy').onclick=copy}
document.addEventListener('click',e=>{
const link=e.target.closest('a[download]')
if(!link||location.protocol!=='file:'||!link.getAttribute('href').startsWith('media/'))return
e.preventDefault()
const name=link.getAttribute('href').split('/')[1],a=document.createElement('a')
if(!offline[name]){window.open(link.href);return}
a.href=URL.createObjectURL(new Blob([Uint8Array.from(atob(offline[name]),c=>c.charCodeAt(0))],{type:'application/octet-stream'}))
a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
})

function campaign(i){
 const [goal,choice]=[
 ['七个人，七只箱子','我把数人和数箱子分成两段。先让块头最大的蒙多下车，把后座还有谁留个悬念。等人到齐，再给后备厢一个俯拍。'],
 ['让汽车送来增援','开场只留一名遇险的英雄。伙伴们赶来救场，车就有了出场的理由。从车外拍到后排，连着把外形和座舱都拍进去。'],
 ['从办公桌到车里的小桌板','电脑从办公桌搬到车里的小桌板上。直到座椅放平，Flower 才枕着花枕头睡着。座椅的两种用法，就放在这两场戏里。']
 ][i]
 return '<article class="campaign"><small>小米澎程汽车　 /　 商业委托</small><h3>'+goal+'</h3><p>'+choice+'</p></article>'
}
function roleLine(i){
 const scope=['剧情与分镜、角色和车辆素材制作、生成画面筛选、配乐与剪辑','创意脚本与分镜、角色制作、车辆与场景搭建、选乐和剪辑','剧本与人物关系、真人和 AI 镜头衔接、剪辑、声音制作及多版本交付'][i]
 return '<div class="roleLine"><b>'+(i===2?'6 天 · 制作统筹':'2 天 · 独立交付')+'</b><span>'+scope+'</span></div>'
}

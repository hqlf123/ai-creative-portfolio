const data={
rain:['杉雨一线','影像','KLING / 00:30','rain0','30 秒，三次交锋。借鉴《雾山五行》的水墨笔触与《异邦人》的近身剑斗节奏，让刀锋、水花和断木接力，把 14 镜连成一场流畅的 AI 打斗。',['先写动作地图。把三次交锋分配到浅水、倒木和巨杉，固定主角从左向右的运动方向。','按 30 秒拆成 14 镜，逐镜写下时长、机位、刀光轨迹与环境反应。用右侧机位、发梢与刀鞘的细节约束角色连续性。','用可灵生成，按接触帧检查动作。重点对照飞水、木屑和雨线能否把相邻镜头接起来。下方保留完整分镜指令，截图取自成片。'],[1,11,29]],
time:['机械陀飞轮','影像','OPENCL / 00:18','time0','镜头从游丝的同心圆退到整只腕表，再将机芯沿轴向展开。齿面反光与实录滴答声共同交代零件的尺度。',['通过 AI 编写 Python 建模与 OpenCL 渲染代码。模型包含 19 组组件，共 404,562 个三角面。先安排啮合齿轮、游丝和表壳的层次，再编排拉远和拆解。','OpenCL 追踪主光线、阴影和镜面反射，程序化生成拉丝金属。每像素 8 个样本，快门内取 4 个时刻。','后期合成景深与辉光，混入机械表实录，输出 1920 × 1080 无字幕版。工程包内含渲染代码、声音与复现说明。'],[1,10,17]],
gate:['朱红之门','生成视觉','COMFYUI / KREA 2','gate','如果拿掉左下角的黄衣人，这座城还会显得这么大吗？我把最亮的红色留给远处的环，近处只用一件雨衣给城市定标。',['在 2048 × 1152 的横幅中，用湿屋顶、弯轨和红环建立近中远三层。','加载 Krea 2 Turbo 与 Darkbrush LoRA，权重 0.8。文本由 Qwen3-VL 编码。','固定种子 364895621，Euler 采样 8 步，CFG 1，simple 调度。用 Qwen Image VAE 解码并保存。']],
spring:['早春晴朗','商业设计','小米澎程汽车 / 商单','spring0','Flower 加班后带着行李和萨摩耶出发。跟着她上车，镜头从后备厢移到座舱，看同一排座椅怎样从办公切换到休息。',['围绕加班后的行程拆解人物动机，整理办公室、街道与车内的镜头关系。','以棕色座椅和冷色窗光统一夜景，让车内反打保持空间关系。','从原版 4 分 37 秒短剧中选取三个画面，分别看人物状态、座舱空间和宠物视角。下方保留了原项目工作流。']],
alpine:['雪山列车','生成视觉','LIBLIBAI / API','alpine','把一张旅行海报压缩成三种颜色。靛蓝收住山林，象牙白勾出雪线，朱红列车横穿下方。',['用本地 Node.js 脚本调用 LibLibAI 文生图接口。提交一张 640 × 832 的图，固定 seed 726194、16 步、CFG 6，附加模型权重 0.55。','POST /api/generate/webui/text2img，保存返回的 generateUuid。后续查询复用同一任务编号，避免重复提交。','POST /api/generate/webui/status，每 3.5 秒轮询，最多 50 次。状态为 5 时读取 images[0].imageUrl，保存原图。','原图底部出现了计划外的文字。清理文字后保留纸边和印刷纹理，整理成上方版本。下方 JSON 是原请求体，签名在本地生成。']],
seaside:['海风过站','生成视觉','LIBLIBAI / COMFYUI','seaside','蓝发被海风吹向列车驶去的方向。落日勾出雨帽的金边，远处的车窗和近处的眼睛接住同一束光。',['构图 · 832 × 1216 竖幅。用黄色雨衣和蓝色短发建立冷暖对比，让海平线与列车从肩后穿过。','编码 · 底模输出的 CLIP 分别编码正向与负向提示词。原图记录中没有 LoRA 节点。','采样 · 固定种子 156680208700286，Euler 采样 20 步，CFG 5，调度 normal，降噪 1.0。原任务使用 LibLib 自动加速，最后由 VAE 解码并保存 PNG。']],
phone:['未来影像','商业设计','产品视觉 / 04','phone0','以月面做产品棚景。第一张交代轮廓，后续画面逐步拉近到镜组、内部结构和机身防护。',['先用月面冷光建立整机的金属质感。','镜组以局部特写展示，性能页沿厚度方向拆开组件。','回到完整机身，以相同的地平线串联四张详情图。']],
ip:['饺个朋友','商业设计','品牌 IP / 17 PAGES','ip2','饺子的褶边就是角色的头发。保留这个轮廓，换表情、动作和使用场景时，角色依然容易认出来。',['从品牌定位和消费场景提取角色特征。','通过三视图、表情和姿态确定角色规范。','将标志、字体和配色延展至包装、点餐界面和节日海报。']]}
records.time='18 秒微距产品短片，黑蓝色棚景，黄铜齿轮与银色拉丝夹板，红宝石轴承。由极近景跟随轮齿转动，移向振动的游丝，拉远至整表，再斜转到侧面，沿表轴依序展开表镜、指针、机芯与底盖。维持各零件的同轴关系和金属反射连续性，配机械滴答声。'

function mj(){display('<small>MIDJOURNEY / STUDY</small><h2>同一列车，两种构图</h2><p>以《雪山列车》为题的 Midjourney 提示词练习。原海报由 LibLibAI 生成，此处展示可编辑的策划模板，未在 MJ 实跑。</p><select aria-label="构图"><option>远景 · 山峰主导</option><option>近景 · 车窗主导</option></select><select aria-label="画幅"><option>2:3</option><option>16:9</option><option>1:1</option></select><pre id="prompt"></pre><div class="actions"><button id="copy">复制提示词</button><a href="https://www.midjourney.com/imagine" target="_blank" rel="noopener">打开 Midjourney ↗</a></div>'+steps(['固定朱红、靛蓝和象牙白，选择构图与画幅，复制提示词。','分别试出远景和近景，比较缩略图中列车与山峰的辨识度。每轮只更改一个变量。','选定方向后微调轨道与车窗，放大并检查纸张颗粒，记录任务编号和最终参数。']))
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
 ['怎样让观众一眼看懂七座空间？','先让身材高大的蒙多从车里走出来，用体型反差制造笑点。英雄集结后，镜头切到后备厢俯拍，让观众一眼数清七只行李箱。'],
 ['怎样把特摄角色和汽车放进同一段故事？','从单个英雄遇到困难切入。召集伙伴的情节给车辆出场一个理由，镜头从外观跟进座舱，让多人同行成为剧情的一部分。'],
 ['怎样让座舱融进一段都市短剧？','围绕下班后的夜间行程，把车内办公、休息和宠物陪伴分配给不同的人物动作。窗外的冷光与棕色座椅贯穿正反打。']
 ][i]
 return '<article class="campaign"><small>小米澎程汽车　 /　 商业委托</small><h3>'+goal+'</h3><p>'+choice+'</p></article>'
}
function roleLine(i){
 const scope=['剧情文案、分镜与配乐、角色和车辆资产、生成筛选、剪辑输出','创意脚本、分镜、角色与车辆场景搭建、选乐及剪辑交付','制作统筹、剧本与人物关系、真人与 AI 镜头衔接、剪辑声音及多版本交付'][i]
 return '<div class="roleLine"><b>'+(i===2?'6 天 · 制作统筹':'2 天 · 独立交付')+'</b><span>'+scope+'</span></div>'
}

const reelShots={
  "wash-home": [
    [
      1.92,
      "水槽前手洗"
    ],
    [
      3.3,
      "拉开洗鞋袋"
    ],
    [
      16.5,
      "翻开内衬"
    ],
    [
      31.25,
      "再次开袋"
    ]
  ],
  "wash-es": [
    [
      0.8,
      "工装与西语字幕"
    ],
    [
      2.5,
      "脏鞋入袋"
    ],
    [
      23.3,
      "自助洗衣店"
    ],
    [
      54.2,
      "展示白鞋"
    ]
  ],
  "amazon": [
    [
      1.9,
      "客厅里争执"
    ],
    [
      6.4,
      "把鞋装进袋子"
    ],
    [
      19.5,
      "手指压过刷毛"
    ],
    [
      26.4,
      "引导查看主页"
    ]
  ],
  "skin": [
    [
      0.8,
      "手指点向鼻翼"
    ],
    [
      3.9,
      "喷雾入镜"
    ],
    [
      8.1,
      "棉片递近镜头"
    ],
    [
      12.1,
      "第 14 天的转场"
    ]
  ],
  "convoy": [
    [
      0.45,
      "猫脸开场"
    ],
    [
      2.33,
      "点击升级"
    ],
    [
      9.47,
      "切进驾驶室"
    ],
    [
      13.5,
      "奖励与行动提示"
    ]
  ],
  "spring": [
    [
      6.9,
      "办公室"
    ],
    [
      90,
      "放进行李"
    ],
    [
      131.6,
      "车内办公"
    ],
    [
      242.4,
      "靠窗睡着"
    ]
  ],
  "xiaomi": [
    [
      4.4,
      "第一位乘客"
    ],
    [
      7.3,
      "蒙多下车"
    ],
    [
      27.8,
      "队员合影"
    ],
    [
      30,
      "后备厢里的箱子"
    ]
  ],
  "mecha": [
    [
      4.14,
      "山谷里的机甲"
    ],
    [
      7.45,
      "露出桌面"
    ],
    [
      9.1,
      "拨动肩甲"
    ],
    [
      20.6,
      "武器与配件"
    ]
  ]
}
const washIds=['wash-home','wash-es','amazon']
const lanes={
 story:{
  name:'AI 短剧与漫剧',edition:'story.pdf?v=d871bd770008',number:'01',
  lead:'《早春晴朗》从剧本到交付用了 6 天，我统筹真人和 AI 镜头。在《英魂之刃》系列，我负责剧情、脚本和分镜指导，一个月完成 20 余篇。',
  items:['spring','sword','rain','xiaomi','ultraman','grandma','arena','mecha','treatments']
 },
 commerce:{
  name:'跨境电商与信息流',edition:'commerce.pdf?v=fc1e2a9cb86d',number:'02',
  lead:'同一款洗鞋袋，三个开场。亚马逊三条竖片和护肤 Vlog 均由我独立完成，从脚本、分镜和 AI 生成到剪辑交付。',
  items:['skin','convoy','fell','power','lemon','handheld','soda','headphones','dumpling']
 },
 visual:{
  name:'品牌、游戏与二次元',edition:'visual.pdf?v=d4455e0976e6',number:'03',
  lead:'《觉醒之躯》和《烬土回响》共用一套机甲三视图。看完广告可以打开原始设定，再去看《海风过站》的 ComfyUI 生图工作流。',
  items:['mecha','arena','convoy','seaside','gate','rain','tea','tide','headphones','m07-rally','ip','weather']
 }
}
for(const [key,route] of Object.entries(lanes)){
 collections[key]=[route.name,route.items.map(k=>byId[k])]
}
const creditsByFilm={
 'wash-home':['亚马逊跨境电商 · 英文字幕','AI 全流程独立制作','水槽手洗','TikTok 海外 UGC 带货 英语 电商信息流 广告素材 洗护袋 洗鞋袋 SOLELUME 亚马逊 Amazon AI广告 竖屏'],
 'wash-es':['亚马逊跨境电商 · 西语字幕','AI 全流程独立制作','西语演示','西班牙语 海外 TikTok UGC Amazon 带货 跨境 电商信息流 广告素材 洗护袋 SOLELUME 竖屏 AI广告'],
 amazon:['亚马逊跨境电商 · 英文字幕','AI 全流程独立制作','家庭剧情','TikTok TK 海外 跨境电商 UGC 带货 广告素材 信息流 洗护袋 SOLELUME Amazon 工作流 提示词 LibTV 竖屏 AI广告'],
 skin:['美妆信息流 · AI 情景演绎','AI 全流程独立制作','护肤 Vlog','抖音 美妆 竖屏 护肤 带货 信息流 UGC AI广告'],
 spring:['汽车微短剧 · 真人与 AI','6 天制作统筹','早春晴朗','短剧 编导 人物一致性 对白 运镜 微短剧 脚本 剪辑'],
 sword:['仙侠短片 · 视角切换','LibTV 双画布','悬剑劫','AI 视频 短剧 漫剧 脚本 运镜 情绪氛围 镜头叙事 角色一致性'],
 rain:['水墨动作短片 · 可灵','14 镜提示词设计','杉雨一线','AI漫剧 二次元 镜头叙事 提示词 Prompt 一致性 分镜 运镜 动画 可灵'],
 mecha:['机甲玩具广告 · WebUI','机甲三视图与动作设计','觉醒之躯','二次元 游戏 AI广告 生图 角色一致性 三视图 品牌 TVC'],
 arena:['游戏概念短片 · LibTV','机甲资产复用','烬土回响','机甲 角色一致性 分镜 动画 游戏PV 运镜'],
 convoy:['游戏买量创意 · 竖版','升级动画与奖励演示','余烬车队','信息流 手游 竖屏 游戏 买量 广告素材 投放创意'],
 xiaomi:['游戏 IP × 汽车广告','2 天独立交付','LOL × 小米澎程汽车','游戏 AI广告 品牌 IP 脚本 分镜 资产一致性'],
 ultraman:['IP 联动汽车广告','2 天独立交付','奥特曼 × 小米澎程汽车','AI广告 商业广告 脚本 IP'],
 headphones:['品牌 TVC · OiiOii','分镜与声音设计','静域','品牌广告 耳机 声音'],
 fell:['亚马逊横版 · 产品广告','AI 场景与 Blender 渲染','山行 · FELL','跨境 电商 出海 Amazon 产品广告'],
 tea:['茶礼品牌短片','Blender 建模与渲染','山月帖','品牌 TVC 包装 产品广告'],
 seaside:['二次元角色插画','ComfyUI 节点工作流','海风过站','生图 人物 二次元 提示词 Prompt'],
 gate:['概念场景设计','ComfyUI 节点工作流','朱红之门','场景 游戏 生图 提示词 Prompt']
}
for(const [id,meta] of Object.entries(creditsByFilm)){
 const item=byId[id]
 item.cardTitle=meta[2]
 item.focus=meta
 item.keywords=meta[3]
}
for(const k of [...washIds,'skin']){
 const x=byId[k]
 x.tools=k==='amazon'?['LibTV','脚本与分镜','AI 视频生成','后期剪辑']:['脚本与分镜','AI 视频生成','后期剪辑']
 if(k!=='amazon')x.process=k==='skin'?'分镜、字幕与转场':'脚本、镜头与剪辑'
 x.related=k==='skin'?['amazon','wash-home','convoy']:[...washIds.filter(id=>id!==k),'skin']
}
byId.spring.related=['sword','rain','xiaomi']
byId.sword.related=['rain','spring','arena']
byId.convoy.related=['arena','mecha','handheld']
byId.fell.related=['amazon','tea','headphones']
byId.rain.related=['sword','seaside','spring']
const washStory=[
 ['先看谁在洗鞋','水槽前，她刚停下刷子。车库里，工人拉开袋口。客厅里，沙发上的脏鞋引发一场争执。'],
 ['产品怎么用','手洗篇用手指拨开内衬，西语篇用不同场地重复装鞋动作，家庭篇把镜头推到手指压下的刷毛上。'],
 ['最后留给谁','手洗篇回到开袋动作，西语篇让工人捧起白鞋，家庭篇则把英文的主页链接提示留在两只鞋之间。']
]
const washMarks=[0,2,3]
function washStages(n){
 return washIds.map((id,i)=>{
   const idx=washMarks[n], [t,caption]=reelShots[id][idx], x=byId[id]
   return `<a class="moment" href="#${id}/play/${n===0?0:t}" aria-label="播放${x.title}，${caption}">
   <div><img alt="${caption}" src="editions/${id}-${idx}.webp"><span><i class="tinyplay"></i>${n===0?x.videos[0].duration:formatTime(t)}</span></div>
   <b>${x.cardTitle}</b><small>${['英文字幕','西语字幕','英文字幕'][i]} · ${x.videos[0].duration}</small></a>`
 }).join('')
}
function laneHtml(k){
 const lane=lanes[k]
 if(!lane)return ''
 const isShop=k==='commerce'
 return `<div class="laneTitle">
  <div><span>${lane.number}　/　${['STORY','COMMERCE','ART DIRECTION'][+lane.number-1]}</span><h2>${lane.name}</h2></div>
  <p>${lane.lead}</p><a class="edition" href="editions/${lane.edition}" target="_blank" rel="noopener">查看本辑 PDF ${outward}</a>
 </div>${isShop?`<div class="variants">
   <div class="washText"><span class="eyeline">SOLELUME　 /　 9:16</span><h3>一只洗鞋袋，三种开场</h3>
   <div id="stages" role="group" aria-label="切换对照位置">${btns([['0','开场'],['1','演示'],['2','收尾']],'0','data-stage')}</div>
   <div id="washCaption" aria-live="polite"><h4>${washStory[0][0]}</h4><p>${washStory[0][1]}</p></div>
   <div class="washLinks"><a href="#hooks">看前 3 秒试剪 ${outward}</a><a href="#amazon/flow">LibTV 画布 ${outward}</a></div>
   </div>
   <div id="moments">${washStages(0)}</div>
  </div>`:''}`
}
function timedStills(x){
 const times=reelShots[x.id]
 if(!times)return ''
 return `<div class="sceneRow ${x.portrait?'isPortrait':''}" role="group" aria-label="点选镜头跳转">${times.map(([t,cap],i)=>`<button data-t="${t}" aria-label="跳到 ${formatTime(t)}，${cap}"><img src="editions/${x.id}-${i}.webp" alt="${cap}" loading="lazy"><span>${formatTime(t)}</span>${cap}</button>`).join('')}</div>`
}
function washNav(x){
 if(!washIds.includes(x.id))return ''
 return `<div class="washNav"><b>同款竖片</b>${washIds.map(k=>`<a href="#${k}" ${k===x.id?'aria-current="page"':''}>${byId[k].cardTitle}　${byId[k].videos[0].duration}</a>`).join('')}<a href="#hooks">两版试剪 ${outward}</a></div>`
}
function studyHtml(){
 return `<div class="testView">
  <div class="testMedia"><video aria-label="洗鞋袋前 3 秒对照试剪" muted playsinline controls preload="metadata" poster="editions/amazon-0.webp" src="editions/hook-a.mp4"></video></div>
  <div class="testRead"><small>SOLELUME　 /　 00:15　 /　 静音试剪</small><h2>先看争执，还是先看产品？</h2>
  <p>家庭剧情篇的两次开场试剪。A 从沙发上的脏鞋切入，B 从洗鞋袋切入。两版第 3 秒后逐帧相同，便于单独比较开场。</p>
  <div class="switchCut" role="group" aria-label="播放不同开场">
  <button data-hook="a" aria-pressed="true">A　人物冲突</button>
  <button data-hook="b" aria-pressed="false">B　产品入镜</button></div>
  <div class="timeline"><span>00:00</span><span>00:03</span><span>00:15</span></div>
  <div class="editLegend"><b id="nowCut" aria-live="polite">A · 先看夫妻争执</b><span>后 12 秒共用</span></div>
  <h3>投放测试方案</h3>
  <p>若在 TikTok 信息流测试，固定受众、版位、预算与投放时段，随机分流。先比较 3 秒留存率，再看完播率和点击率（CTR）。若开场留住了人，点击却没跟上，下一轮单独试片尾引导。</p>
  <p class="legal">创意试剪，未附实际投放数据。</p>
  <div class="washLinks"><a href="#amazon/play">看家庭篇原片 ${outward}</a><a href="#commerce">回到跨境电商 ${outward}</a></div></div>
 </div>`
}
const skinTimeline=[
 [0,2.60,'F1','FV1','手指点向鼻翼','双指轻划，镜头略微前推。'],
 [2.60,5.20,'F2','FV2','喷雾靠近脸侧','换回头肩景别，给喷头和水珠留出位置。'],
 [5.10,7.00,'F2 → F3','FV3','沿鼻翼擦拭','用首尾帧连接放下喷瓶和湿巾贴脸两个动作。'],
 [6.90,9.50,'F3 → F4','FV4','翻转湿巾','让手腕翻转，把视觉焦点从脸移到湿巾。'],
 [9.30,10.60,'F5 → F6','FV5 上半段','第 5 天','红色上衣和卧室晨光区分日期。'],
 [10.50,11.80,'F5 → F6','FV5 下半段','第 10 天','发带和洗手台入画，接续擦拭方向。'],
 [11.70,14.20,'F7','FV6','第 14 天','回到暖光近景，结尾停留 0.35 秒。']
]
byId.skin.tools=['Seedream 5.5','Seedance 2.0','Updream','FFmpeg','脚本与分镜','AI 视频生成','后期剪辑']
byId.skin.process='人物参考、首尾帧和剪辑时间线'
byId.skin.keywords+=' 一致性 工作流 提示词 Prompt 首尾帧'
function skinProcess(){
 const cues=skinTimeline.map(([a,b,f,s,n,d],i)=>`<button data-t="${[.8,3.9,6.4,8.1,9.8,10.9,12.1][i]}"><img loading="lazy" alt="${n}的成片截图" src="editions/skin-cut-${i}.webp"><span>${a.toFixed(2)}–${b.toFixed(2)} s</span><b>${n}</b><em>${s}　/　${f}</em></button>`).join('')
 return `<section id="workflow" class="skinProcess">
  <div class="sopHead"><div><small>UPDREAM　 /　 9:16　 /　 AI 情景演绎</small><h3>7 张关键帧，6 段生成素材</h3></div>
  <p>第 5 段包含两次换装，我把它拆开，给第 5 天和第 10 天各留一拍。成片共有 7 个剪辑段，合计 14.20 秒。</p></div>
  <div class="cutList" role="group" aria-label="七段成片截图，点击跳转">${cues}</div>
  <p class="footnote">上图为成片截图。F 表示生图编号，FV 表示生成片段。相邻时间有重叠，重合处为转场。</p>
  <div class="productionNote">
   <div><h4>01　保持人物一致</h4><p>先用 Seedream 5.5 生成 2K 人物基准图 F1，其他六张都沿用这张脸。第 5 天同时参考 F2，让喷雾瓶在换装后仍能被认出来。</p></div>
   <div><h4>02　控制动作衔接</h4><p>Seedance 2.0 生成 6 段 720p 素材，每段 4 秒。其中 3 段采用单图，另 3 段用首尾帧控制。F3 既是上一段的尾帧，也是下一段的首帧。</p></div>
   <div><h4>03　剪辑与声音</h4><p>用 FFmpeg 变速、叠化、叠加字幕。单独截取喷雾声，并在喷瓶按下时压低音乐。交付 1080 × 1920、30 fps，共 426 帧。成片实测综合响度 −10.2 LUFS。</p></div>
  </div>
  <details class="notes"><summary>首尾帧提示词节选与剪辑记录</summary>
  <p>FV3　/　F2 → F3　/　动作提示词节选</p>
  <blockquote>“白色湿巾贴合皮肤一寸寸划过，脸上一颗颗晶莹水珠被湿巾实打实吸干擦净”</blockquote>
  <p>FV5　/　F5 → F6　/　同一段素材取 0.00–1.90 秒和 2.04–3.90 秒两段，分别调速后接入成片。</p>
  <p>喷雾声保留 700 Hz 至 9.5 kHz。背景音乐从 2.45 秒开始降低，到 5.08 秒恢复。画面用进度条交代段落，字幕避开眼睛、瓶口和手指。</p>
  <p>所有日期和肤况为 AI 剧情设定。作品展示镜头设计与制作方法，不作为功效证明。</p></details>
 </section>`
}

const visualStudies={
 'cat-coffee':{
 title:'Cat Coffee',kind:'品牌标志',model:'Midjourney V7',asset:'mj-cat',size:'1254 × 1254',
 lead:'猫的胸口用纸色留白，背部的弧线一路落到杯柄。把爪印放在字标下方，让它替两条细线收尾。',
 source:'PNG 含 OpenAI 标记，未找到原始提示词。',
 prompt:'A single minimal cafe logo centered on a warm uncoated oatmeal paper field. A seated tuxedo cat in three-quarter profile facing left, black ears, asymmetric black face patch, fine whiskers, its ivory chest cut out of a single dark silhouette. A small black espresso cup with an elliptical rim at the base. Two open circular brush arcs frame the cat. Below the emblem the exact lowercase wordmark "cat coffee" in heavy rounded geometric sans serif, then a tiny paw print between two fine horizontal rules. One ink, flat near-black shapes, generous clear space, straight-on graphic identity artwork --v 7 --ar 1:1 --raw --s 45 --no gradients, mockups, shadows, embossing',
 tip:'先缩小检查猫与杯子的负形。若字母有误，保留图形，将字标单独排版。'
 },
 'iron-ink':{
 title:'墨甲',kind:'机甲概念',model:'Niji 7',asset:'mj-armor',size:'1024 × 1024',
 lead:'从肩甲到膝盖，厚重的外壳一层层压住黑色骨架。只给传感器和几处检修口留一点橙红，让视线先落在头部。',
 source:'原图记录为 F.1 模型，搭配战术机甲机械装备机器人科幻幻想风格 LoRA，权重 0.8。Euler · 30 步 · CFG 3.5 · Seed 2663649687。以下为跨模型复刻建议。',
 prompt:'Single colossal bipedal industrial mech, full body three-quarter front view from a low angle, squat armored torso with a tiny recessed head, three glowing vermilion sensor slits, massive asymmetrical shoulder blocks, layered chipped ash-gray armor over a dense charcoal inner frame, exposed hydraulic hoses, circular joint bearings, broad clawed feet planted wide. A long rectangular cannon cuts diagonally out of the lower left edge. Loose sumi-e washes over precise mechanical pen drawing, dry black brush edges, ink spatters and vertical drips on pale ivory washi paper, hard ground shadow, restrained warm red accents only, Japanese mechanical concept illustration --niji 7 --ar 1:1 --s 175 --no lettering, scenery, humans, collage',
 tip:'先看缩略图里能否读出宽肩、低重心和炮身的斜线。若笔触遮住结构，可把 --s 降到 80。'
 },
 'indigo-bloom':{
 title:'靛蓝花期',kind:'包装设计',model:'Midjourney V7',asset:'mj-bloom',size:'3840 × 5056',
 lead:'把蓝发人物的侧脸贴近盒角，花枝顺着肩线向上延伸。正面留给插画，侧面用低对比度的同色印花，折面本身就能分出明暗。',
 source:'原图保留了 ComfyUI 产品照片修复记录。Euler · 20 步 · CFG 1。记录描述了清理划痕与增强材质，无法据此确认最初的包装生成模型。',
 prompt:'Studio packshot of one tall saturated sunflower-yellow gable-top paperboard carton, folded triangular shoulders and a flat sealed top ridge, no cap, centered upright in a seamless white cyclorama, three-quarter view showing the front and right side, ample white margins. A large flat editorial anime illustration printed directly across the front panel, a pensive woman in profile facing right with flowing indigo hair, pale ivory face, white clothing, black ink contours, delicate yellow blossoms and silver-gray dry brush marks. Subtle tonal yellow botanical screen print on the darker side panel. Matte coated paper, crisp folded seams, large softbox from upper left, soft contact shadow trailing right, 85mm commercial product photography --v 7 --ar 60:79 --raw --s 90 --no straw, screwcap, hands, props, clutter',
 tip:'先锁定盒顶折线、侧面宽度和投影方向。需要准确落版时，将人物插画按正面与侧面分别贴入包装样机。'
 }}
const turnStudy={
 title:'机甲三视图',kind:'共用机设',asset:'mecha-turn',model:'Stable Diffusion WebUI',size:'1024 × 1024',
 lead:'正面看胸甲和肩部的圆形结构，侧面看头盔前伸的距离，背面看双喷口。用脚底基线和肩甲高度对齐三个视角。',
 source:'WebUI 生成。源 PNG 未保留模型、种子或采样信息。以下为看图反推，参数为建议起点。',
 prompt:'(orthographic mechanical turnaround sheet:1.35), (three views of the same humanoid mecha:1.35), full body, front view on the left, strict left-facing side profile in the center, rear view on the right, horizontal lineup, identical proportions, matching shoulder height, feet aligned on a thin shared baseline, neutral standing pose, pale blue-gray segmented armor, charcoal exposed joints, angular helmet with twin thin antennae and luminous cyan visor, broad sloping shoulder plates with circular bearings and paired ports, tapered waist, reinforced shin guards, small amber vents on the outer calves, twin circular rear thrusters on a compact backpack, lowered black rifle in the front view, fine black technical linework, controlled cel shading, warm beige background, small FRONT VIEW, SIDE VIEW, REAR VIEW captions under the feet, clean industrial design reference sheet',
 negative:'(inconsistent armor:1.3), mismatched scale, perspective distortion, three-quarter angle, action pose, cut-off feet, overlapping bodies, extra limbs, duplicated parts, asymmetrical leg length, human pilot, scenery, explosion, lens flare, heavy weathering, watermark',
 tip:'建议用 SDXL 系机甲插画底模，从 1024 × 1024、DPM++ 2M Karras、28 步、CFG 5.5 起试。先确定正视图，侧面与背面参照同一套肩甲、膝甲和背包逐一校正，视图标签最后排版。'}
const briefs={
 'cat-coffee':{type:'BRAND IDENTITY',title:'用一笔弧线，连起猫和咖啡',goal:'为咖啡店设计一枚单色标志。即使拿掉店名，图形也要让人同时认出猫和咖啡杯。',colors:['#292525','#d9cfc4'],details:[
 ['猫脸与留白','黑色从左耳向下延伸，纸色留出另一半脸和胸口。眼睛、胡须只用几根短线，缩小时先读到轮廓。',50,32,290],
 ['杯口与字标','杯口的椭圆把外圈弧线收住。下方用粗体小写字母压稳重心，再用爪印分开两条细线。',50,75,185]]},
 'iron-ink':{type:'CONCEPT ART',title:'让重型机甲站得住',goal:'在一张静态设定图里交代机体的重量与行动方式。先让观众读懂整体姿态，再引导视线进入关节和装甲。',colors:['#24262a','#858782','#f1ebdb','#ca3a1c'],details:[
 ['轮廓与视线','头部压进两片宽肩甲之间，只露出一条橙红色传感器。炮身向左下伸出，平衡右侧装甲的体积。',62,10,200],
 ['关节与承重','膝甲以下逐渐加宽，脚爪贴住地面。关节处留出深色空隙，脚边的墨点把重量落到纸面上。',24,100,210]]},
 'indigo-bloom':{type:'PACKAGING DESIGN',title:'让盒角成为插画的边界',goal:'在货架距离先用亮黄色建立识别，走近后再让人物和花枝进入视线。包装需要在正面和斜侧面都保持清楚的层次。',colors:['#f4c907','#344877','#e8e4c9','#201d20'],details:[
 ['正面 · 人物识别','深蓝发丝沿盒角向下，脸部以浅色整块留白。花枝从肩头穿过，把人物和柠檬黄底色连在一起。',40,61,245],
 ['侧面 · 延续花纹','侧面压低图案与底色的反差，让花枝延伸过折线。顶封保持纯色，保留纸盒本身的轮廓。',72,49,220]]},
 turn:{type:'MECHA DESIGN',title:'一套机设，两种镜头尺度',goal:'《觉醒之躯》需要经得起玩具近拍，《虚幻竞技场》需要在快速对战中辨识角色。三视图给两支片子提供共同的造型参考。',colors:['#b2c0d2','#363d4a','#40d4db','#e9dbcc'],details:[
 ['正面 · 角色识别','把青色目镜夹在两块浅灰面甲之间，肩甲保留圆形结构。近景看目镜，远景看肩线。',12,11,245],
 ['侧背 · 转身衔接','用头盔前伸的角度检查侧影，以背包双喷口和小腿外侧的琥珀色阵列核对背面。',95,16,240]]}}


const visualKeys=Object.keys(visualStudies)
const gallery=document.createElement('div')
gallery.id='mj-studies'
gallery.innerHTML='<small>IDENTITY / CONCEPT / PACKAGING</small><h3>品牌与概念设计</h3><div class="studyGrid">'+visualKeys.map(key=>{
 const s=visualStudies[key]
 return `<button class="card" data-study="${key}"><div class="art"><img loading="lazy" src="media/${s.asset}.webp" alt="${s.kind}"></div><div class="meta">${s.title}<span>${s.kind} ↗</span></div></button>`
}).join('')+'</div>'
$('#works').append(gallery)
$('#filters').addEventListener('click',()=>{gallery.hidden=!['全部','生成视觉','商业设计'].includes($('#filters .on').textContent);gallery.querySelectorAll('.card').forEach(card=>{const c=$('#filters .on').textContent;card.hidden=c==='商业设计'?card.dataset.study==='iron-ink':c==='生成视觉'?card.dataset.study!=='iron-ink':false})})
function visualPanel(root,s,key){
 const turn=key==='turn'
 const content=turn?('Positive prompt\n'+s.prompt+'\n\nNegative prompt\n'+s.negative):s.prompt
 const brief=briefs[key]
 root.innerHTML=`<small>${brief.type}　 /　 ${s.kind}</small><h2>${s.title}</h2>
 <div class="caseHero"><a href="media/${s.asset}.webp" target="_blank" rel="noopener"><img src="media/${s.asset}.webp" alt="${s.title}"></a>
 <article><h3>${brief.title}</h3><p>${brief.goal}</p><div class="swatches" aria-label="主色参考">${brief.colors.map(c=>'<span style="background:'+c+'" title="'+c+'"></span>').join('')}</div></article></div>
 <div class="detailsPair">${brief.details.map(([label,txt,x,y,z])=>`<article><div aria-hidden="true" style="background-image:url(media/${s.asset}.webp);background-size:${z}%;background-position:${x}% ${y}%"></div><h4>${label}</h4><p>${txt}</p></article>`).join('')}</div>
 <details class="notes"><summary>制作备注　/　${turn?'WebUI 正反提示词':'Midjourney 复刻参数'}</summary>
 <p>${s.source}</p><b>${s.model} · 建议设置</b><p>根据画面整理，未试跑。</p><pre></pre><div class="actions"><button class="studyCopy">复制提示词</button><button class="studySave">下载 TXT ↓</button></div><p>${s.tip}</p></details>`


 root.querySelector('pre').textContent=content
 const copyBtn=root.querySelector('.studyCopy')
 copyBtn.onclick=async()=>{try{await navigator.clipboard.writeText(content);copyBtn.textContent='已复制'}catch{const r=document.createRange();r.selectNodeContents(root.querySelector('pre'));getSelection().removeAllRanges();getSelection().addRange(r);copyBtn.textContent='已选中，请手动复制'}}
 root.querySelector('.studySave').onclick=()=>{const link=document.createElement('a');link.download=key+'-prompt.txt';link.href=URL.createObjectURL(new Blob(['\uFEFF'+[s.title,s.model+' · 反推建议，未实跑',s.source,content,s.tip].join('\n\n')],{type:'text/plain;charset=utf-8'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)}
}
function openStudy(key){
 if(!Object.hasOwn(visualStudies,key))return
 display('')
 visualPanel(box,visualStudies[key],key)
 box.insertAdjacentHTML('beforeend','<div class="actions">'+visualKeys.filter(k=>k!==key).map(k=>'<button data-study="'+k+'">'+visualStudies[k].title+' ↗</button>').join('')+'</div>')
}
function addTurn(file){
 const panel=document.createElement('article');panel.className='turnStudy'
 box.querySelector('.actions').insertAdjacentElement('afterend',panel)
 visualPanel(panel,turnStudy,'turn')
 const other=file==='mecha-toy.mp4'?'fantasy-arena.mp4':'mecha-toy.mp4'
 const sibling=document.createElement('button');sibling.className='sibling';sibling.textContent='同一机设 · '+(other==='mecha-toy.mp4'?'觉醒之躯':'虚幻竞技场')+' ↗'
 sibling.onclick=()=>{dialog.addEventListener('close',()=>playCommercial(archive.findIndex(x=>x.src===other)),{once:true});dialog.close()}
 panel.append(sibling)
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-study]');if(el)openStudy(el.dataset.study)})
for(const [i,key] of [...visualKeys,'turn'].entries()){
 const btn=document.createElement('button');btn.className='row'
 btn.innerHTML='<span class="num">'+(12+i)+'</span>'+(key==='turn'?'WebUI':'设计案例')+'<span>'+(key==='turn'?'机甲三视图 · 两支影片':visualStudies[key].title+' · '+visualStudies[key].kind)+'</span>↗'
 if(key==='turn')btn.onclick=()=>openTurn()
 else btn.dataset.study=key
 $('#rows').append(btn)
}
function openTurn(){
 playCommercial(archive.findIndex(x=>x.src==='mecha-toy.mp4'),true)
 requestAnimationFrame(()=>box.querySelector('.turnStudy')?.scrollIntoView({block:'start',behavior:'instant'}))
}
function studyRoute(){
 const key=location.hash.slice(1)
 if(key!=='mecha-turn'&&!Object.hasOwn(visualStudies,key))return
 const open=()=>key==='mecha-turn'?openTurn():openStudy(key)
 if(dialog.open){dialog.addEventListener('close',open,{once:true});dialog.close()}else open()
}
window.addEventListener('hashchange',studyRoute);studyRoute()

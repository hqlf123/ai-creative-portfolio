const visualStudies={
 'cat-coffee':{
 title:'Cat Coffee',kind:'品牌标志',model:'Midjourney V7',asset:'mj-cat',size:'1254 × 1254',
 lead:'一根弧线从猫背弯下来，接成了咖啡杯的杯柄。猫胸口的白，留给纸本身。',
 source:'原始 PNG 带有 OpenAI 标记，没有找到当时的提示词。下方是根据成图整理的 Midjourney 复刻建议。',
 prompt:'A single minimal cafe logo centered on a warm uncoated oatmeal paper field. A seated tuxedo cat in three-quarter profile facing left, black ears, asymmetric black face patch, fine whiskers, its ivory chest cut out of a single dark silhouette. A small black espresso cup with an elliptical rim at the base. Two open circular brush arcs frame the cat. Below the emblem the exact lowercase wordmark "cat coffee" in heavy rounded geometric sans serif, then a tiny paw print between two fine horizontal rules. One ink, flat near-black shapes, generous clear space, straight-on graphic identity artwork --v 7 --ar 1:1 --raw --s 45 --no gradients, mockups, shadows, embossing',
 tip:'先缩小看猫胸口和杯柄之间的空隙。生成的字母如果有误，保留图形，字标另排。'
 },
 'iron-ink':{
 title:'墨甲',kind:'机甲概念',model:'Niji 7',asset:'mj-armor',size:'1024 × 1024',
 lead:'厚重的外甲从肩头一直包到膝盖。头埋在肩甲之间，只有一道橙红色的光露出来。',
 source:'原图记录为 F.1 模型，搭配战术机甲机械装备机器人科幻幻想风格 LoRA，权重 0.8。Euler 采样 30 步，CFG 3.5，种子 2663649687。下方另附 Midjourney 复刻建议。',
 prompt:'Single colossal bipedal industrial mech, full body three-quarter front view from a low angle, squat armored torso with a tiny recessed head, three glowing vermilion sensor slits, massive asymmetrical shoulder blocks, layered chipped ash-gray armor over a dense charcoal inner frame, exposed hydraulic hoses, circular joint bearings, broad clawed feet planted wide. A long rectangular cannon cuts diagonally out of the lower left edge. Loose sumi-e washes over precise mechanical pen drawing, dry black brush edges, ink spatters and vertical drips on pale ivory washi paper, hard ground shadow, restrained warm red accents only, Japanese mechanical concept illustration --niji 7 --ar 1:1 --s 175 --no lettering, scenery, humans, collage',
 tip:'先缩小检查肩宽、重心和炮身的斜线。笔触盖住关节时，可以把 --s 降到 80 再试。'
 },
 'indigo-bloom':{
 title:'靛蓝花期',kind:'包装设计',model:'Midjourney V7',asset:'mj-bloom',size:'3840 × 5056',
 lead:'正面是一张蓝发侧脸。把盒子转一点，花枝越过折角，还能在黄色的侧面看见淡淡的影子。',
 source:'原图只保留了 ComfyUI 的产品图修复记录，涉及清理划痕和调整材质。Euler 采样 20 步，CFG 为 1。最初的生成模型无法确认，下面是复刻建议。',
 prompt:'Studio packshot of one tall saturated sunflower-yellow gable-top paperboard carton, folded triangular shoulders and a flat sealed top ridge, no cap, centered upright in a seamless white cyclorama, three-quarter view showing the front and right side, ample white margins. A large flat editorial anime illustration printed directly across the front panel, a pensive woman in profile facing right with flowing indigo hair, pale ivory face, white clothing, black ink contours, delicate yellow blossoms and silver-gray dry brush marks. Subtle tonal yellow botanical screen print on the darker side panel. Matte coated paper, crisp folded seams, large softbox from upper left, soft contact shadow trailing right, 85mm commercial product photography --v 7 --ar 60:79 --raw --s 90 --no straw, screwcap, hands, props, clutter',
 tip:'先看盒顶折线、侧面宽度和投影方向。若对印刷位置有要求，可以先排平面稿，再分别贴到样机的正面和侧面。'
 }}
const turnStudy={
 title:'机甲三视图',kind:'共用机设',asset:'mecha-turn',model:'Stable Diffusion WebUI',size:'1024 × 1024',
 lead:'正面、侧面、背面都从脚底那条线量起。三张图的肩甲一样高，才方便核对胸甲、头盔和背包的位置。',
 source:'原图用 WebUI 生成。PNG 没有留下底模、种子和采样信息。下面是根据成图整理的复刻建议。',
 prompt:'(orthographic mechanical turnaround sheet:1.35), (three views of the same humanoid mecha:1.35), full body, front view on the left, strict left-facing side profile in the center, rear view on the right, horizontal lineup, identical proportions, matching shoulder height, feet aligned on a thin shared baseline, neutral standing pose, pale blue-gray segmented armor, charcoal exposed joints, angular helmet with twin thin antennae and luminous cyan visor, broad sloping shoulder plates with circular bearings and paired ports, tapered waist, reinforced shin guards, small amber vents on the outer calves, twin circular rear thrusters on a compact backpack, lowered black rifle in the front view, fine black technical linework, controlled cel shading, warm beige background, small FRONT VIEW, SIDE VIEW, REAR VIEW captions under the feet, clean industrial design reference sheet',
 negative:'(inconsistent armor:1.3), mismatched scale, perspective distortion, three-quarter angle, action pose, cut-off feet, overlapping bodies, extra limbs, duplicated parts, asymmetrical leg length, human pilot, scenery, explosion, lens flare, heavy weathering, watermark',
 tip:'可以选 SDXL 系机甲插画底模，从 1024 × 1024、DPM++ 2M Karras、28 步、CFG 5.5 起试。先定正面，再按肩甲、膝甲和背包的位置校对侧面与背面。视图标签最后单独排。'}
const briefs={
 'cat-coffee':{type:'BRAND IDENTITY',title:'猫背也是杯柄',goal:'去掉店名，缩小到杯套上的尺寸，还能不能同时看出猫和杯子？',colors:['#292525','#d9cfc4'],details:[
 ['只画半张猫脸','从左耳往下铺黑，另外半张脸和胸口露出纸色。眼睛和胡须只用几根短线，缩成小图也能认出猫。',50,32,290],
 ['字标下方留一枚爪印','杯口画成椭圆，和外圈的弧线接上。粗体小写字标放在杯底，最下面的两条细线中间留一枚爪印。',50,75,185]]},
 'iron-ink':{type:'CONCEPT ART',title:'从站姿看机甲的分量',goal:'远看先认出宽肩和站姿。放大到膝盖附近，还得看得出装甲在哪里分开，关节朝哪边弯。',colors:['#24262a','#858782','#f1ebdb','#ca3a1c'],details:[
 ['头盔低过肩甲','我把头部压到两片肩甲中间，只露出传感器。炮身斜向左下方，和右侧厚重的装甲分居两边。',62,10,200],
 ['脚爪贴紧地面','膝甲往下逐渐加宽，关节处留深色缝隙。脚爪下面有一片墨点，像刚踩实地面。',24,100,210]]},
 'indigo-bloom':{type:'PACKAGING DESIGN',title:'货架上的一块黄',goal:'站在货架外，先看到亮黄色。走近一步再看人像和花枝。把盒子斜放，侧面的图案也不能盖过人脸。',colors:['#f4c907','#344877','#e8e4c9','#201d20'],details:[
 ['让头发贴着盒角','深蓝头发沿盒角垂下来，脸上留出一片浅色。花枝从肩头向上，一直伸进柠檬黄的底色里。',40,61,245],
 ['折过去，花纹淡下来','侧面的花纹接着正面往后走，颜色更接近纸盒的底色。盒顶留成纯色，折线就清楚了。',72,49,220]]},
 turn:{type:'MECHA DESIGN',title:'两支片子，共用一张机甲三视图',goal:'《觉醒之躯》要贴近玩具看零件，《虚幻竞技场》里两台机甲一闪而过。近看和远看，观众都得认得出它。',colors:['#b2c0d2','#363d4a','#40d4db','#e9dbcc'],details:[
 ['近看目镜，远看肩线','浅灰面甲之间露出一线青色。拉到全身时，目镜已经很小，肩甲上的圆形结构还认得出来。',12,11,245],
 ['侧面看头盔，背面看喷口','侧视图看头盔往前探了多少，转到背面，核对背包的两个喷口和小腿外侧的琥珀色部件有没有对齐。',95,16,240]]}}


const visualKeys=Object.keys(visualStudies)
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
 root.querySelector('.studySave').onclick=()=>{const link=document.createElement('a');link.download=key+'-prompt.txt';link.href=URL.createObjectURL(new Blob(['\uFEFF'+[s.title,s.model+' · 根据作品整理的复刻建议，未实跑',s.source,content,s.tip].join('\n\n')],{type:'text/plain;charset=utf-8'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)}
}

// Frame offsets are zero-based, measured from the 24 fps delivery file.
const rainFrames = [
 [14,'线稿铺色','先留一条通向林深处的浅滩，树干和水面从左向右铺上颜色。女主还没入画，观众已经知道她会往哪边跑。'],
 [51,'从獠牙下穿过','赤鬃从右侧压进前景。女主俯身从獠牙下穿过，长发和刀鞘都拖向左边。即使镜头突然贴近，前进方向依然清楚。'],
 [105,'把水花留到下一镜','机位落到腰部以下。先让脚蹬离浅水，再让身后的水墙追上来。水花铺满画面的瞬间，藏住下一次换位。'],
 [147,'从浅滩跃上倒木','第二个对手用青色臂甲和前一位的赤鬃区分。白色刀光斜向右上，接住女主跃上倒木的方向。'],
 [195,'让刀锋贴着树皮走','镜头贴近倒木，木纹向后跑。前景的青甲压下来，刀尖沿树干掠过，两者之间只留一条窄缝。'],
 [261,'让断木交代重量','女主已经跑到画面右边，倒木才从中间折开。先看见人离开，再看见木片弹起，前一击的力量就留在了背景里。'],
 [303,'侧脸切向空中全景','先用侧脸特写给出视线，再拉开景别。深色的身影贴着白鬃首领的胸甲，两人的体量差在同一个镜头里显出来。'],
 [351,'用落点重新定位','跟着两道身影落回林地。把树干留在画面边缘，让女主落在左侧、对手落在右侧，下一次冲锋就有了起点。'],
 [387,'收紧两人之间的距离','从林间全景切近。拳头和獠牙占住上半幅，女主压低肩线，银色刀锋从画面下方切进来。'],
 [465,'从枝叶后冲出','让树干和枝叶依次遮住视线。树叶掠过之后，女主从同一方向重新出现，发尾和腰间的紫穗比身体慢半拍。'],
 [513,'用断牙带走视线','先挡住拳头，再沿獠牙挥刀。白色横线切过画面，紧接着是旋转的断牙，两次碰撞因此有了不同的落点。'],
 [544,'把焦点交给远处','断牙扎进前景的树根，首领在远处重新起跑。焦点从近处移向远处，给最后一次相向冲刺留出距离。'],
 [593,'抽掉杉林的颜色','最后一刀改用横向全景。刀弧到达对手胸前时，画面短暂切到黑底白线，身体轮廓、树干和刀光仍保持原来的位置。'],
 [704,'让动作停在呼吸上','全景里先让两人停稳，再从刀柄和紫穗移到侧脸。眨眼、发丝和落雨接过前面的高速动作，收住最后一拍。']
]
const rainSections=[
 [0,3,'浅水里的第一刀','用《雾山五行》的墨线与色块区分前后景。把黑发、藏蓝衣摆和紫色穗带固定为识别点，换景别时先认出人物，再追刀锋。'],
 [3,6,'从水花接到断木','参考《异邦人》近身剑斗的节奏，把第二次交锋拆成跃起、贴身、脱离。对手的前臂负责挡住视线，断木负责把视线送回女主脚下。'],
 [6,10,'先看清站位，再贴近交手','白鬃首领从上方扑来，镜头先拉远交代双方的落点，再跟进到肩高。人物被树干遮住时，用衣摆和发尾的朝向检查前后镜能否接上。'],
 [10,14,'断牙、刀弧和一场雨','让断牙的旋转带出最后一轮攻防。临近决胜一刀，镜头从贴身近景退到能看清全身的位置，最后把时间留给呼吸。']
]
function rainClock(frame){
 return [Math.floor(frame/1440),Math.floor(frame/24)%60,frame%24].map(pad).join(':')
}
function rainWorkflow(){
 const groups=rainSections.map(([first,last,name,lead],i)=>{
  const frames=rainFrames.slice(first,last).map(([frame,title,caption],j)=>{
   const num=pad(first+j+1)
   return `<figure><button type="button" data-t="${frame/24}" aria-label="回看第 ${num} 镜，${title}">
    <img loading="lazy" width="848" height="480" src="plates/rain-study-${num}.webp" alt="${title}"><span>▶　${rainClock(frame)}</span>
   </button><figcaption><b><em>${num}</em> ${title}</b>${caption}</figcaption></figure>`
  }).join('')
  return `<section class="rain-chapter"><header><small>分镜 ${pad(first+1)} — ${pad(last)}</small><h4>${name}</h4><p>${lead}</p></header><div class="rain-stills${last-first===4?' four':''}">${frames}</div></section>`
 }).join('')
 return `<section id="workflow" class="rain-work">
 <div class="rain-lead"><div class="flowhead"><small>可灵　 /　 30 秒　 /　 24 fps</small><h3>工作流</h3><a class="rain-pdf" href="plates/rain.pdf" target="_blank" rel="noopener">14 镜图文工作流 PDF ↗</a></div>
 <div><h4>三次交锋，始终向右</h4>
 <p>我先画出浅水、倒木和巨杉三处交锋的位置，把 30 秒拆成 14 镜。每镜写下起势、机位、接触点和收势，再把上一镜末尾的动作写进下一镜的开头。</p>
 <p>用可灵生成时，固定右侧机位、右手持刀和左腰刀鞘。筛选镜头先看人物朝向和刀柄的位置，再看水花、碎木和衣摆有没有跟上受力的先后。最后按动作落点检查剪辑与声音。</p>
 <small>点击实帧回看成片。图上时码按分、秒、帧标记。</small></div></div>
 ${groups}
 <section class="rain-examine">
 <div><small>逐帧对照　 /　 第 13 镜</small><h4>最后一刀停留了多久？</h4>
 <p>分镜稿预设了两帧黑白冲击画。成片从第 24 秒第 14 帧进入黑白，到第 25 秒恢复彩色，共 10 帧，约 0.42 秒。刀弧的位置连着前后的彩色画面，视线没有离开碰撞点。</p>
 <p>拖动下方进度条，或用左右方向键逐帧看刀弧、人物和树干的相对位置。</p>
 <div class="rain-cues"><button data-frame="586">挥刀</button><button data-frame="593">撞击</button><button data-frame="602">回到林间</button></div></div>
 <div class="rain-strip"><img src="plates/rain-cut-593.webp" width="848" height="480" alt="决胜一刀的黑白冲击画" loading="lazy">
 <div><button data-step="-1" aria-label="上一帧">←</button><input type="range" min="576" max="607" value="593" aria-label="决胜一刀逐帧查看"><button data-step="1" aria-label="下一帧">→</button><output>00:24:17</output></div></div>
 </section>
 <div class="rain-lead rain-finish"><h4>最后一遍，画面和声音分开检查</h4><div>
 <p>静音看一遍。停在落脚、交刃和落地的前后帧，检查刀光从哪里起、对手往哪里退，人物越过树干后是否仍朝右走。回到原速，确认每次换景都能追得上动作。</p>
 <p>声音按分镜拆成三层。刀锋破空在前，甲片受击的短响落在接触点，水花和断木声稍后散开。结尾减少鼓点，让林间的雨声和呼吸留出来。</p>
 </div></div></section>`
}
function bindRain(root){
 const el=root.querySelector('.rain-strip'),slider=el.querySelector('input')
 const showFrame=f=>{
  slider.value=f
  const n=Number(slider.value)
  const label=n<590?'挥刀':n<600?'撞击':'回到林间'
  const im=el.querySelector('img')
  im.src='plates/rain-cut-'+n+'.webp'
  im.alt=label+'，'+rainClock(n)
  el.querySelector('output').value=rainClock(n)
  slider.setAttribute('aria-valuetext',im.alt)
  for(const b of root.querySelectorAll('[data-frame]'))b.setAttribute('aria-pressed',b.textContent===label)
  for(const b of el.querySelectorAll('[data-step]'))b.disabled=Number(b.dataset.step)<0?n===576:n===607
 }
 for(const b of root.querySelectorAll('[data-frame]'))b.onclick=()=>showFrame(b.dataset.frame)
 for(const b of el.querySelectorAll('[data-step]'))b.onclick=()=>showFrame(Number(slider.value)+Number(b.dataset.step))
 slider.oninput=()=>showFrame(slider.value)
 showFrame(slider.value)
 const back=document.createElement('button')
 back.className='rain-return'
 back.hidden=true
 root.querySelector('.versions').append(back)
 root.querySelectorAll('.rain-stills button').forEach((b,i)=>b.addEventListener('click',()=>{
  back.hidden=false
  back.textContent='返回第 '+pad(i+1)+' 镜 ↓'
  back.onclick=()=>{root.querySelector('video').pause();b.focus({preventScroll:true});b.scrollIntoView({block:'center'})}
 }))
}

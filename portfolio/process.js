const films={
 amazon:{file:'amazon-shoe-wash.mp4',name:'亚马逊 · 净履洗护袋',time:[2,19.5,25.5],parts:[['amazon',22,'产品广告']],steps:['以洗鞋袋三视图、夫妻角色和客厅、洗衣房作为参考，固定产品形态与居家环境。','分开制作夫妻争吵的开场和清洗演示。画布还保留了先演示产品、先抛出痛点等不同开场。','28 秒竖版成片从脏鞋切到刷毛特写，接着展示拉链、机洗和洗后效果，最后给出购买引导。']},
 arena:{file:'fantasy-arena.mp4',name:'虚幻竞技场 · 烬土回响',time:[6,30,78],parts:[['arena',46,'竞技场']],steps:['先确定竞技场的尺度和机甲三视图，用导演台安排两台机甲的站位。','将前一段的尾帧、机位参考和动作片段接到下一镜，拆开处理发射、冲刺和近身撞击。','剪辑时用驾驶舱视角连接外部攻防，结合画布中的高清处理、背景音和无声片段完成声画合成。']},
 sword:{file:'hanging-sword.mp4',name:'悬剑劫',time:[9,66,123],parts:[['sword1',56,'画布一 · 问天宗与天罚之剑'],['sword2',30,'画布二 · 第一视角补镜']],steps:['为少年林轩、白衣青年和师尊分别建立角色参考。以锈剑与天罚巨剑的尺度差异连接现实和回忆。','主画布将宗门覆灭、师徒诀别与拔剑分镜化。逐镜指定开始姿态、视线方向和摄影机运动。','另一张画布拆解第一视角的受击、坠落和从废墟中撑起身体。对照成片，看主观视角怎样过渡到人物近景。']}}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
Object.assign(films,oiiProjects)
function renderFilm(key){
 const {time,parts,steps:story}=films[key]
 box.insertAdjacentHTML('beforeend','<h3>成片截图 · 点击跳转</h3><div class="shots">'+time.map(t=>`<button data-jump="${t}"><img loading="lazy" src="media/${key}-${t}.webp" alt="成片截图">▶ ${formatTime(Math.floor(t))}</button>`).join('')+'</div>'+steps(story)+(oiiProjects[key]?'':'<h3>LibTV 工作流</h3><p>按原画布连线整理，含创作备选方案。选择镜头可查看提示词，也可沿连线切换节点。编号为本站索引，下载清单不含私有素材，不能直接导入 LibTV。</p>'))
 box.querySelectorAll('[data-jump]').forEach(btn=>btn.onclick=()=>{const v=box.querySelector('video');v.currentTime=+btn.dataset.jump;v.scrollIntoView({block:'center'});v.play().catch(()=>{})})
 if(oiiProjects[key])return renderOii(key)
 for(const [id,start,label] of parts){
 const {nodes,edges}=boards[id], panel=document.createElement('article')
 panel.className='board';box.append(panel)
 const choices=nodes.filter(n=>n.prompt).sort((a,b)=>Number(b.type==='video')-Number(a.type==='video'))
 const title=n=>String(n.id).padStart(2,'0')+' · '+esc(n.name||n.type)
 panel.innerHTML=`<b>${label}</b><p>${nodes.length} 个节点　${edges.length} 条连线　${choices.length} 条提示词</p><select aria-label="${label}提示词"><option value="">选择图像或视频节点</option>${choices.map(n=>`<option value="${n.id}">${title(n)}</option>`).join('')}</select><div class="neighbours"></div><div class="actions"><button class="save">下载节点与连线 JSON ↓</button></div>`
 const select=panel.querySelector('select'),view=panel.querySelector('.neighbours')
 function draw(num){
 const n=nodes[num-1];select.value=n.prompt?String(num):''
 const links=dir=>edges.filter(pair=>pair[dir]===num).map(pair=>nodes[pair[1-dir]-1]).map(x=>`<button data-go="${x.id}">${title(x)}</button>`).join('')||'<span>无连接</span>'
 view.innerHTML=`<div class="network"><div>上游输入${links(1)}</div><div>当前节点<strong>${title(n)}</strong></div><div>下游输出${links(0)}</div></div>${n.prompt?'<p>'+esc([n.model,n.mode,n.ratio,n.resolution,n.duration?n.duration+' 秒':''].filter(Boolean).join(' / '))+'</p><pre>'+esc(n.prompt)+'</pre><button class="duplicate">复制此节点提示词</button>':'<p>此节点没有图像或视频生成提示词。</p>'}`
 view.querySelectorAll('[data-go]').forEach(el=>el.onclick=()=>draw(+el.dataset.go))
 const copyBtn=view.querySelector('.duplicate')
 if(copyBtn)copyBtn.onclick=async()=>{try{await navigator.clipboard.writeText(n.prompt);copyBtn.textContent='已复制'}catch{const r=document.createRange();r.selectNodeContents(view.querySelector('pre'));getSelection().removeAllRanges();getSelection().addRange(r);copyBtn.textContent='已选中，请手动复制'}}
 }
 select.onchange=()=>draw(+select.value||start);draw(start)
 panel.querySelector('.save').onclick=()=>{let a=document.createElement('a');a.download=id+'-workflow.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({title:films[key].name,canvas:label,edgeOrder:['source','target'],nodes,edges},null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
 }
}
for(const [i,[key,f]] of Object.entries(films).entries()){
 const index=archive.findIndex(x=>x.src===f.file)
 const btn=document.createElement('button');btn.className='row';btn.dataset.film=key
 btn.innerHTML='<span class="num">'+String(7+i).padStart(2,'0')+'</span>'+(oiiProjects[key]?'OiiOii':'LibTV')+'<span>'+f.name+'</span>↗'
 btn.onclick=()=>playCommercial(index,true);$('#rows').append(btn)
 if(location.hash==='#'+key)window.addEventListener('DOMContentLoaded',()=>playCommercial(index,true),{once:true})
}
window.addEventListener('hashchange',()=>{
 const key=location.hash.slice(1)
 if(!Object.hasOwn(films,key)&&key!=='seaside')return
 if(dialog.open){dialog.addEventListener('close',openLinkedCase,{once:true});dialog.close()}else openLinkedCase()
 function openLinkedCase(){
  if(key==='seaside')openCase(key)
  else playCommercial(archive.findIndex(x=>x.src===films[key].file),true)
 }
})

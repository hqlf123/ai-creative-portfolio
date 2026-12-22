const films={
 amazon:{file:'amazon-shoe-wash.mp4',name:'亚马逊 · 净履洗护袋',time:[2,19.5,25.5],parts:[['amazon',22,'产品广告']],steps:['先把洗鞋袋的三视图、夫妻两人的角色图和客厅、洗衣房的参考图放在 LibTV 画布前端。后面的镜头共用这些图。','夫妻争执和机洗演示分两条线制作。画布里留了几种开头，有的先给产品特写，有的从家里那双脏鞋讲起。','成片从脏鞋切到刷毛，接着拉上拉链、放进洗衣机，最后给洗完的鞋一个近景。片尾用英文提示购买。']},
 arena:{file:'fantasy-arena.mp4',name:'虚幻竞技场 · 烬土回响',time:[6,30,78],parts:[['arena',46,'竞技场']],steps:['先在 LibTV 里摆好竞技场和机甲三视图，再用导演台排两台机甲的站位，决定谁从哪边冲过来。','把上一段的尾帧、机位参考和动作片段一起接到下一镜。发射、冲刺、近身撞击分别生成，逐段核对方向。','机甲在外面交手时，切进驾驶舱看一次撞击。再把画布里做过高清处理的画面、无声片段和背景音剪到一起。']},
 sword:{file:'hanging-sword.mp4',name:'悬剑劫',time:[9,66,123],parts:[['sword1',56,'画布一 · 问天宗与天罚之剑'],['sword2',30,'画布二 · 第一视角补镜']],steps:['少年林轩、白衣青年和师尊各有一组角色参考。锈剑和天罚巨剑的大小相差悬殊，两把剑把眼前的险境和从前的事连在一起。','主画布分宗门覆灭、师徒诀别和拔剑三段。每个镜头都写清人物起初站在哪儿、看向谁、镜头往哪儿走。','第二张画布只做第一视角的补镜。挨了一击，坠下去，从废墟里撑起身体。就在起身的动作里，镜头从林轩眼前切回他的近景。']}}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
Object.assign(films,oiiProjects)
function renderFilm(key){
 const {time,parts,steps:story}=films[key]
 box.insertAdjacentHTML('beforeend','<h3>成片截图 · 点击跳转</h3><div class="shots">'+time.map(t=>`<button data-jump="${t}"><img loading="lazy" src="media/${key}-${t}.webp" alt="成片截图">▶ ${formatTime(Math.floor(t))}</button>`).join('')+'</div>'+(oiiProjects[key]?'':'<h3>LibTV 工作流</h3><p>按原画布的连线整理，保留了备选方案。选中镜头可查看提示词，也能顺着连线切换节点。编号仅作站内索引，下载清单不含私有素材，不能直接导入 LibTV。</p>'))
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

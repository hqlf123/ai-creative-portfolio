// One Kling submission. Sections only change how its single prompt is read.
const rainPrompt=records.rain.trim().replace(/[\r\n]+/g,' ')
const rainLines=records.rain.trim().split(/\r?\n/).filter(Boolean)
const rainChapters=['开场与画风','人物与机位','水上交锋','倒木追斩','林雨落下','作画与声音']
const rainParts=[0,2,rainLines.indexOf('第一段，水上交锋。'),rainLines.indexOf('第二段，倒木追斩。'),rainLines.indexOf('第三段，林雨落下。'),rainLines.length-1,rainLines.length]
const rainShotLines=rainLines.filter(s=>/^\d\d｜/.test(s))
function rainWorkflow(){
 const groups=rainChapters.map((name,i)=>{
  const lines=rainLines.slice(rainParts[i],rainParts[i+1])
  return `<section id="rain-part-${i}" class="script-part" aria-label="${name}">${lines.map(s=>{
   const match=s.match(/^(\d\d)｜([\d.]+)—([\d.]+)秒，(.*)$/)
   if(!match)return /^第.段，/.test(s)?`<h5>${esc(s)}</h5>`:`<p>${esc(s)}</p>`
   const [,n,start,end,body]=match
   return `<div class="kl-shot"><button type="button" data-t="${start}" data-shot="${n}" aria-label="按提示词起始时间回看第 ${n} 镜"><i class="tinyplay"></i>${n}　${start}–${end} 秒</button><p>${esc(body)}</p></div>`
  }).join('')}</section>`
 }).join('')
 return `<section id="workflow" class="rain-work">
  <header class="kl-heading">
   <div><small>杉雨一线　/　KLING 4.5 PREVIEW</small><h3>可灵图生视频</h3></div>
   <div class="kl-links"><a href="plates/rain.pdf?v=45" target="_blank" rel="noopener">工作流 PDF ↗</a><a href="plates/rain-kling.zip" download="杉雨一线_可灵首帧与提示词.zip">下载原图与提示词 ↓</a></div>
  </header>
  <div class="kl-path" aria-label="可灵任务流程">
   <span>首帧线稿 <i>＋</i> 一条 14 镜提示词</span><i>→</i><span>图生视频</span><i>→</i><button type="button" data-t="0">播放 30 秒成片 <i class="tinyplay"></i></button>
  </div>
  <div class="kl-layout">
   <div class="kl-input">
    <div class="kl-tabs" role="group" aria-label="首帧与输出对照"><button type="button" data-input="0" aria-pressed="true">首帧参考图</button><button type="button" data-input="1" aria-pressed="false">可灵输出帧</button></div>
    <figure><a class="photo" href="plates/forest-layout.png" aria-label="放大首帧参考图"><img loading="lazy" width="1672" height="941" src="quick/layout.webp" alt="提交到可灵的首帧原图，杉树林和浅水的黑白线稿"></a>
    <figcaption><span>Forest-Layout.png</span><a download href="plates/forest-layout.png">原图 1672 × 941 ↓</a></figcaption></figure>
   </div>
   <div class="kl-script">
    <div class="kl-title"><h4>原始提示词</h4><button type="button" id="kl-copy">复制全文</button><a href="media/rain.txt" download="杉雨一线_分镜.txt">TXT ↓</a></div>
    <nav class="kl-index" aria-label="提示词段落">${rainChapters.map((name,i)=>`<button type="button" data-part="${i}" aria-controls="rain-part-${i}" aria-pressed="${i===0}">${name}</button>`).join('')}<button type="button" data-part="all" aria-pressed="false">全文</button></nav>
    <div class="kl-text">${groups}</div>
    <small class="kl-foot">共 ${rainPrompt.length} 个字符，一次提交。点击各镜的起始时间，可以对照成片。时间取自原始提示词。</small>
   </div>
   <section class="kl-params">
    <h4>可灵任务记录</h4>
    <dl>
     <div><dt>生成方式</dt><dd>图生视频　image_to_video</dd></div>
     <div><dt>模型</dt><dd>kling-video-v4_5_preview</dd></div>
     <div><dt>图像输入</dt><dd>first_image　× 1</dd></div>
     <div><dt>画面与时长</dt><dd>16:9　/　480p　/　30 秒</dd></div>
     <div><dt>提交时间</dt><dd>2026.12.16　20:07:43</dd></div>
     <div><dt>完成时间</dt><dd>2026.12.16　20:15:01</dd></div>
     <div><dt>任务回查</dt><dd>COMPLETED　/　1 条视频</dd></div>
    </dl>
    <div class="kl-links"><a href="plates/rain-task.json" download="杉雨一线_任务参数.json">提交参数与回查结果 JSON ↓</a></div>
   </section>
  </div>
 </section>`
}
function bindRain(root){
 const work=root.querySelector('.rain-work')
 const parts=work.querySelectorAll('.script-part'),tabs=work.querySelectorAll('[data-part]')
 function switchPart(n){
  for(const b of tabs)b.setAttribute('aria-pressed',String(n)===b.dataset.part)
  parts.forEach((el,i)=>{el.hidden=n!=='all'&&i!==Number(n)})
 }
 for(const b of tabs)b.onclick=()=>switchPart(b.dataset.part)
 switchPart(0)
 const choices=work.querySelectorAll('[data-input]')
 for(const b of choices)b.onclick=()=>{
  for(const btn of choices)btn.setAttribute('aria-pressed',btn===b)
  const output=b.dataset.input==='1'
  const link=work.querySelector('.photo'),img=link.querySelector('img')
  link.href=output?'plates/kling-result.webp':'plates/forest-layout.png'
  link.setAttribute('aria-label',output?'放大可灵输出帧':'放大首帧参考图')
  img.src=output?'plates/kling-result.webp':'quick/layout.webp'
  img.alt=output?'从可灵原始视频提取的第 2.125 秒画面':'提交到可灵的首帧原图，杉树林和浅水的黑白线稿'
  work.querySelector('figcaption').innerHTML=output?'<span>可灵原始输出　/　2.125 秒</span><span>848 × 480</span>':'<span>Forest-Layout.png</span><a download href="plates/forest-layout.png">原图 1672 × 941 ↓</a>'
 }
 const copyButton=work.querySelector('#kl-copy')
 copyButton.onclick=async()=>{
  try{await navigator.clipboard.writeText(rainPrompt);copyButton.textContent='已复制';setTimeout(()=>copyButton.textContent='复制全文',1500)}
  catch{
   let field=work.querySelector('textarea')
   if(!field){field=document.createElement('textarea');field.readOnly=true;field.setAttribute('aria-label','完整提示词');field.value=rainPrompt;work.querySelector('.kl-title').after(field)}
   field.focus();field.select()
   try{if(document.execCommand('copy')){field.remove();copyButton.textContent='已复制';setTimeout(()=>copyButton.textContent='复制全文',1500);return}}catch{}
   copyButton.textContent='已选中，请复制'
  }
 }
 const back=document.createElement('button')
 back.type='button';back.hidden=true;back.className='rain-return'
 root.querySelector('.versions').append(back)
 work.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>{
  back.hidden=false
  back.textContent=b.dataset.shot?'返回第 '+b.dataset.shot+' 镜提示词 ↓':'返回可灵工作流 ↓'
  back.onclick=()=>{b.focus({preventScroll:true});b.scrollIntoView({block:'center'})}
 }))
}

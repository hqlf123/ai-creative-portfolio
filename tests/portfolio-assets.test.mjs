import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";
test("Pages entry and scripts", () => {
  assert.match(fs.readFileSync("docs/index.html", "utf8"), /罗天翔 · AIGC 编导与视觉设计/);
  for (const f of ["app.js", "records.js"]) new vm.Script(fs.readFileSync("docs/" + f, "utf8"));
  for (const f of ["style.css", "resume.pdf", "portfolio.pdf"]) assert.ok(fs.statSync("docs/" + f).size);
  assert.ok(fs.statSync("docs/portfolio.pdf").size < 300000000);
});
test("Frame-indexed videos use fragments from the corresponding full cut",async()=>{
  const {createHash}=await import("node:crypto");
  const clips=vm.runInNewContext(fs.readFileSync("docs/cuts.js","utf8")+"\nindexedCuts");
  assert.deepEqual(Object.values(clips).map(x=>x.duration),[9,41,30]);
  for(const [file,{folder,duration,codec,cuts}] of Object.entries(clips)){
    const sha=createHash("sha256").update(fs.readFileSync("docs/"+file)).digest("hex");
    assert.ok(folder.endsWith("-"+sha.slice(0,10)+"/"));
    assert.equal(cuts[0],0);
    assert.match(codec,/^[\da-f]{6}$/);
    const dir="docs/"+folder;
    assert.equal(fs.readdirSync(dir).length,cuts.length+1);
    assert.equal(fs.readFileSync(dir+"init.m4s").toString("ascii",4,8),"ftyp");
    cuts.forEach((t,i)=>{
      assert.ok(t<(cuts[i+1]??duration));
      assert.equal(fs.readFileSync(dir+i+".m4s").toString("ascii",4,8),"moof");
    });
  }
});
test("Published media and workflow files", () => {
  const files = fs.readdirSync("docs/media");
  const expected = ["rain","time","reel-cut","valley","valley-v","train","wind","wind-v","level","level-v",
    "space","space-v","moon","moon-v","ebb","tea","fell","model-patrol-9s"];
  assert.deepEqual(files.filter(x => x.endsWith(".mp4")).sort(), expected.map(n=>n+".mp4").sort());
  for (const f of files) assert.ok(fs.statSync("docs/media/" + f).size);
  for (const name of ["gate", "alpine"]) JSON.parse(fs.readFileSync("docs/media/" + name + ".json"));
  for (const f of ["time.zip","rain.txt","gate.webp","rain0.webp","time0.webp"]) assert.ok(files.includes(f));
  assert.deepEqual(files.sort(), fs.readdirSync("portfolio/media").sort());
});
test("All project routes, page images, credits and process notes",()=>{
 const ctx=vm.createContext({document:{addEventListener(){}}});
 const html=fs.readFileSync("docs/index.html","utf8");
 assert.match(html,/<script defer src="portfolio\.js\?v=[a-f0-9]{12}">/);
 const bundle=fs.readFileSync("docs/portfolio.js","utf8");
 assert.doesNotMatch(bundle,/offline\['time\.zip'\]=/);
 assert.ok(fs.statSync("docs/downloads.js").size>180000);
 new vm.Script(bundle);
 const end=bundle.lastIndexOf('// app.js\n');
 assert.ok(end>0);
 new vm.Script(bundle.slice(0,end)).runInContext(ctx);
 const {all,recent,byId,flowList}=vm.runInContext("({all,recent,byId,flowList})",ctx);
 assert.equal(recent.length,24);
 assert.equal(all.length,65);
 assert.equal(flowList.length,Object.keys(byId).length);
 assert.equal(all.flatMap(x=>x.videos||[]).length,40);
 for(const id of ["ip","coldx","xiaomi","valley","fell","tea","weather"])assert.ok(byId[id]);
 const check=path=>assert.ok(fs.statSync("docs/"+path).size,path);
 for(const x of all){
  assert.ok(x.steps?.length>1,x.id);
  check(x.cover);
  for (const item of x.images||[])check(item.src);
  for (const item of x.videos||[]){
   check(item.src);check(item.poster);
   if(item.width)for(const i of [0,1,2])check("plates/frame-"+item.src.split("/")[1].slice(0,-4)+"-"+i+".webp")
  }
  if(x.promptFile)check(x.promptFile)
  if(x.threeD)assert.match(x.process,/AI.*建模.*渲染/);
  for(const id of x.related||[])assert.ok(byId[id],id);
  if(x.book){
   check("plates/"+x.book.name+".pdf");
   for(let n=1;n<=x.book.pages;n++)check("plates/"+x.book.name+"-"+String(n).padStart(2,"0")+".webp")
  }
 }
 for(const key of ["wind","valley","ebb"])assert.ok(byId[key].credits.some(c=>/Scott Buckley/.test(c.text)));
 const {picks,filters,rainShotLines,rainPrompt,rainParts,rainWorkflow}=vm.runInContext('({picks,filters,rainShotLines,rainPrompt,rainParts,rainWorkflow})',ctx);
 assert.equal(picks.slice(0,3).map(x=>x.id).join(','),'spring,amazon,mecha');
 assert.equal(picks.some(x=>x.id==='xiaomi'),false);
 assert.ok(byId.spring.videos[0].duration==='04:37');
 assert.match(byId.mecha.title,/机甲创意玩具广告/);
 assert.equal([...new Set(Object.entries(filters).filter(([key])=>!['all','selected'].includes(key)).flatMap(([,a])=>a[1]))].length,all.length);
 const proof=JSON.parse(fs.readFileSync('docs/plates/rain-task.json','utf8'));
 assert.equal(proof.tool,'image_to_video');
 assert.equal(proof.model,'kling-video-v4_5_preview');
 assert.deepEqual(proof.inputs,[{name:'first_image',file:'Forest-Layout.png'}]);
 assert.equal(proof.query_tasks.status,'COMPLETED');
 assert.equal(proof.query_tasks.works.length,1);
 assert.doesNotMatch(JSON.stringify(proof),/https?:|generationId|workRef|accessKey|signatureNonce|[A-Z]:\\\\/i);
 assert.deepEqual(Object.fromEntries(proof.arguments.map(a=>[a.name,a.value])),{prompt:rainPrompt,resolution:'480p',duration:'30',aspect_ratio:'16:9'});
 assert.equal(rainPrompt,fs.readFileSync('docs/media/rain.txt','utf8').trim().replace(/[\r\n]+/g,' '));
 assert.equal(rainPrompt.length,3219);
 assert.equal(rainShotLines.length,14);
 assert.ok(rainParts.every((p,i)=>p>=0&&(!i||rainParts[i-1]<p)));
 const workflow=rainWorkflow()
 assert.equal([...workflow.matchAll(/data-shot=/g)].length,14);
 assert.doesNotMatch(workflow,/rain-study|rain-cut|逐帧对照/);
 for(const path of ['plates/forest-layout.png','plates/kling-result.webp','plates/rain-kling.zip','quick/layout.webp','quick/weather.avif','quick/rain.webp'])check(path);
 assert.equal(fs.readdirSync('docs/quick').some(s=>s.endsWith('.mp4')),false);
 for(const x of all)for(const v of x.videos||[]){
  const original=v.src.startsWith('commercial/')?v.src.replace('commercial/','public/assets/'):'portfolio/'+v.src;
  assert.ok(fs.readFileSync(original).equals(fs.readFileSync('docs/'+v.src)),v.src);
 }
 assert.doesNotMatch(bundle,/quickVideo|speed-choice|mountCut\(/);
 for(const key of ['river','sunset','m07-ashfall','code-2']) assert.equal(byId[key],undefined);
 assert.equal(byId['m07-rally'].videos.length,1);
 assert.equal(byId['m07-rally'].videos[0].seconds,9);
 assert.equal(byId.near.book.pages,11);
 assert.equal(byId.far.book.pages,27);
 assert.match(byId.far.book.chapters[26],/砚海/);
 assert.doesNotMatch(JSON.stringify(byId.near),/砚海|日落有个开关|碗底有条河/);
 assert.equal(byId.ridge.cover,'plates/ridge-run.webp');
 assert.equal(byId.tide.cover,'plates/tide-01.webp');
 assert.equal(byId.tide.book.pages,26);
 assert.equal(byId.tide.threeD,false);
 assert.match(byId.tide.subtitle,/酒店品牌全案/);
 for(const path of ['plates/rain.pdf','plates/tide-print.pdf','plates/tide-coast.webp','hotel/index.html','hotel/stay.js','hotel/stay.css','hotel/mark.svg'])check(path);
 assert.equal(Object.values(filters).map(x=>x[0]).join(','),'精选,AI 三维,AI 视频制作,AI 品牌设计,AI 视觉创作,AI 创意编程,全部');
 assert.ok(filters.brand[1].includes(byId.tide));
 assert.ok(filters.films[1].includes(byId.rain));
 assert.ok(filters.three[1].includes(byId['m07-rally']));
 assert.ok(fs.readFileSync('docs/app.js','utf8').match(/const features=\[\s*\['sword'[^\n]+\n\s*\['weather'[^\n]+\n\s*\['valley'[^\n]+\n\s*\['tide'/));
 new vm.Script(fs.readFileSync('docs/hotel/stay.js','utf8'));
 assert.doesNotMatch(fs.readFileSync("docs/studio/index.html","utf8"),/潮汐来信|TIDAL MAIL/i);
 check("studio/index.html");check("plates/citations.html");
})
test("Full commercial archive and custom poster",()=>{
 const items=vm.runInNewContext(fs.readFileSync("docs/commercial.js","utf8")+"\narchive");
 assert.equal(items.length,29);
 assert.equal(items.filter(w=>w.src).length,22);
 assert.ok(items.slice(0,3).every(w=>w.src.includes("xiaomi-pengcheng")));
 for(const w of items)for(const f of [w.cover,w.src,...w.pages||[]].filter(Boolean))
   assert.equal(fs.statSync("docs/commercial/"+f).size,fs.statSync("public/assets/"+f).size);
 assert.ok(fs.statSync("docs/media/rain-cover.png").size)
})
test("LibTV public workflow references",()=>{
 const boards=vm.runInNewContext(fs.readFileSync("docs/boards.js","utf8")+"\nboards");
 assert.equal(Object.keys(boards).length,4);
 for(const {nodes,edges} of Object.values(boards)){
  for(const [a,b] of edges)assert.ok(nodes[a-1]&&nodes[b-1]);
  assert.doesNotMatch(JSON.stringify(nodes),/https?:\/\/|accessKey|signatureNonce/i)
 }
 new vm.Script(fs.readFileSync('docs/process.js','utf8'));
})
test("OiiOii scripts, frame sets and public fields",()=>{
 const src=fs.readFileSync("docs/oiioii.js","utf8");
 const cases=vm.runInNewContext(src+"\noiiProjects");
 assert.doesNotMatch(src,/hogi:|https?:|spaceId|projectId/i);
 for(const [key,count] of [["shishanju",5],["headphones",7]]){
  const f=cases[key];
  assert.equal(f.sections[0][1].length,3);
  assert.equal(f.sections[1][1].length,count);
  assert.ok(fs.statSync("docs/commercial/"+f.file).size);
  assert.equal(f.time.length,6);
  for(const t of f.time)assert.ok(fs.statSync("docs/media/"+key+"-"+t+".webp").size);
 }
})
test("Visual studies and shared WebUI turnaround",()=>{
 const source=fs.readFileSync("docs/studies.js","utf8");
 new vm.Script(source);
 const {visualStudies,turnStudy}=vm.runInNewContext(source.split("const visualKeys=")[0]+"\n;({visualStudies,turnStudy})");
 assert.equal(Object.keys(visualStudies).length,3);
 for(const entry of Object.values(visualStudies)){
  assert.match(entry.prompt,/--(v|niji) 7/);
  assert.ok(fs.statSync("docs/media/"+entry.asset+".webp").size)
 }
 assert.ok(turnStudy.negative && fs.statSync("docs/media/"+turnStudy.asset+".webp").size)
})


test('Screening routes, original films, proof frames and short studies',()=>{
 const bundle=fs.readFileSync('docs/portfolio.js','utf8')
 const data=vm.runInNewContext(bundle.slice(0,bundle.lastIndexOf('// app.js\n'))+'\n;({lanes,all,byId,reelShots,collections,washIds})',{document:{addEventListener(){}}})
 const {lanes,byId,reelShots,collections,washIds}=data
 assert.equal(new Set(data.all.map(x=>x.id)).size,65)
 for(const [id,lane] of Object.entries(lanes)){
  assert.equal(collections[id][1].length,lane.items.length)
  assert.ok(lane.items.every(k=>byId[k]))
  assert.equal(lane.items.length,new Set(lane.items).size)
  const pdf=fs.readFileSync('docs/editions/'+id+'.pdf')
  assert.ok(pdf.length>100000 && pdf.length<10000000 && pdf.slice(0,5).toString()==='%PDF-')
 }
 for(const id of [...washIds,'skin']){
  assert.ok(byId[id].portrait)
  assert.equal(byId[id].focus[1],'AI 全流程独立制作')
  assert.ok(collections.commercial[1].includes(byId[id]))
 }
 assert.equal(byId.amazon.videos[0].src,'commercial/amazon-shoe-wash.mp4')
 assert.equal(byId.amazon.board,true)
 assert.ok(byId.skin.desc.includes('AI 情景演绎'))
 assert.ok(byId.skin.tools.includes('Seedance 2.0'))
 assert.ok(byId.skin.tools.includes('Seedream 5.5'))
 for(let i=0;i<7;i++)assert.ok(fs.statSync('docs/editions/skin-cut-'+i+'.webp').size)
 for(const [id,times] of Object.entries(reelShots)){
  const [m,s]=byId[id].videos[0].duration.split(':').map(Number)
  assert.equal(times.length,4)
  for(const [i,[t,caption]] of times.entries()){
   assert.ok(t>=0&&t<=m*60+s+0.5&&caption)
   assert.ok(!i||times[i-1][0]<t)
   assert.ok(fs.statSync('docs/editions/'+id+'-'+i+'.webp').size)
  }
 }
 for(const k of ['a','b'])assert.ok(fs.statSync('docs/editions/hook-'+k+'.mp4').size>200000)
})

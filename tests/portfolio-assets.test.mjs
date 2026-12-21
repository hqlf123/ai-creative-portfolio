import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";
test("Pages entry and scripts", () => {
  assert.match(fs.readFileSync("docs/index.html", "utf8"), /罗天翔 · AIGC 设计师/);
  for (const f of ["app.js", "records.js"]) new vm.Script(fs.readFileSync("docs/" + f, "utf8"));
  for (const f of ["style.css", "resume.pdf", "portfolio.pdf"]) assert.ok(fs.statSync("docs/" + f).size);
  assert.ok(fs.statSync("docs/portfolio.pdf").size < 300000000);
});
test("Published media and workflow files", () => {
  const files = fs.readdirSync("docs/media");
  const expected = ["rain","time","reel","valley","valley-v","train","wind","wind-v","level","level-v","river",
    "sunset","sunset-v","space","space-v","moon","moon-v","ebb","tea","fell",
    "model-action","model-arena","model-vector","model-rally"];
  assert.deepEqual(files.filter(x => x.endsWith(".mp4")).sort(), expected.map(n=>n+".mp4").sort());
  for (const f of files) assert.ok(fs.statSync("docs/media/" + f).size);
  for (const name of ["gate", "alpine"]) JSON.parse(fs.readFileSync("docs/media/" + name + ".json"));
  for (const f of ["time.zip","rain.txt","gate.webp","rain0.webp","time0.webp"]) assert.ok(files.includes(f));
  assert.deepEqual(files.sort(), fs.readdirSync("portfolio/media").sort());
});
test("All project routes, page images, credits and process notes",()=>{
 const ctx=vm.createContext({document:{addEventListener(){}}});
 const html=fs.readFileSync("docs/index.html","utf8");
 for(const [,file] of html.matchAll(/<script src="([a-z]+\.js)/g)) {
   const script=new vm.Script(fs.readFileSync("docs/"+file,"utf8"));
   if(file!=="app.js")script.runInContext(ctx);
 }
 const {all,recent,byId,flowList}=vm.runInContext("({all,recent,byId,flowList})",ctx);
 assert.equal(recent.length,27);
 assert.equal(all.length,66);
 assert.equal(flowList.length,Object.keys(byId).length);
 assert.equal(all.flatMap(x=>x.videos||[]).length,43);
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
 for(const key of ["wind","valley","river","ebb"])assert.ok(byId[key].credits.some(c=>/Scott Buckley/.test(c.text)));
 check("studio/index.html");check("plates/citations.html");
})
test("Full commercial archive and custom poster",()=>{
 const items=vm.runInNewContext(fs.readFileSync("docs/commercial.js","utf8")+"\narchive");
 assert.equal(items.length,26);
 assert.equal(items.filter(w=>w.src).length,19);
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


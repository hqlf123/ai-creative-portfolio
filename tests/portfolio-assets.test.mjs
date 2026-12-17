import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";
test("Pages entry and scripts", () => {
  assert.match(fs.readFileSync("docs/index.html", "utf8"), /罗天翔 · AIGC 设计师/);
  for (const f of ["app.js", "records.js"]) new vm.Script(fs.readFileSync("docs/" + f, "utf8"));
  for (const f of ["style.css", "resume.pdf"]) assert.ok(fs.statSync("docs/" + f).size);
});
test("Published media and workflow files", () => {
  const files = fs.readdirSync("docs/media");
  assert.deepEqual(files.filter(x => x.endsWith(".mp4")).sort(), ["rain.mp4","time.mp4"]);
  for (const f of files) assert.ok(fs.statSync("docs/media/" + f).size);
  for (const name of ["gate", "alpine"]) JSON.parse(fs.readFileSync("docs/media/" + name + ".json"));
  for (const f of ["time.zip","rain.txt","gate.webp","rain0.webp","time0.webp"]) assert.ok(files.includes(f));
  assert.deepEqual(files.sort(), fs.readdirSync("portfolio/media").sort());
});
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

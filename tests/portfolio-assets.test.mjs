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
  for (const name of ["gate", "crane", "alpine"]) JSON.parse(fs.readFileSync("docs/media/" + name + ".json"));
  for (const f of ["time.zip","rain.txt","gate.webp","rain0.webp","time0.webp"]) assert.ok(files.includes(f));
  assert.deepEqual(files.sort(), fs.readdirSync("portfolio/media").sort());
});

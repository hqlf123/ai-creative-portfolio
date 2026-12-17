import { cpSync, readFileSync } from "node:fs";
import vm from "node:vm";
cpSync("portfolio","docs",{recursive:true});
const works=vm.runInNewContext(readFileSync("portfolio/commercial.js","utf8")+"\narchive");
for(const work of works){
  for(const name of [work.cover, work.src, ...work.pages || []].filter(Boolean)){
    if(!/^(case-pages\/)?[\w-]+\.(webp|jpg|mp4|png)$/.test(name)) throw Error(name);
    cpSync("public/assets/"+name,"docs/commercial/"+name);
  }
}

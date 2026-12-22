import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import vm from 'node:vm'

function stage(source, destination) {
  mkdirSync(dirname(destination), {recursive: true})
  copyFileSync(source, destination)
}
function copySite(source, destination) {
  for (const entry of readdirSync(source, {withFileTypes:true})) {
    const from = join(source, entry.name), to = join(destination, entry.name)
    if (entry.isDirectory()) copySite(from, to)
    else if (entry.isFile()) stage(from, to)
  }
}
copySite('portfolio', 'docs')
// A single deferred web bundle. The offline copies of downloads are only
// consumed by the file:// event handler in collection.js.
let html=readFileSync('portfolio/index.html','utf8')
const files=[...html.matchAll(/<script src="([a-z]+\.js)[^"]*"><\/script>/g)].map(m=>m[1])
if(files.at(-1)!=='app.js'||!files.includes('records.js'))throw Error('Missing portfolio scripts')
const source=files.map(file=>{
 let body=readFileSync('portfolio/'+file,'utf8')
 if(file==='records.js')body=body.replace(/^offline\[.*$/gm,'')
 return '// '+file+'\n'+body
}).join('\n;\n')
new vm.Script(source)
const version=createHash('sha256').update(source).digest('hex').slice(0,12)
writeFileSync('docs/portfolio.js',source)
html=html.replace(/<script src="[a-z]+\.js[^"]*"><\/script>/g,'')
 .replace(/<link rel="stylesheet" href="style.css[^"]*">/,()=>'<style>'+readFileSync('portfolio/style.css','utf8')+'</style>\n<script defer src="portfolio.js?v='+version+'"></script>')
 .replace('</body>',`<script>if(location.protocol==='file:')addEventListener('DOMContentLoaded',()=>{const s=document.createElement('script');s.src='downloads.js';document.head.append(s)})</script>\n</body>`)
writeFileSync('docs/downloads.js',readFileSync('portfolio/records.js','utf8').split(/\r?\n/).filter(l=>l.startsWith('offline[')).join('\n'))
writeFileSync('docs/index.html',html)
const works = vm.runInNewContext(readFileSync('portfolio/commercial.js','utf8')+'\narchive')
for (const work of works) {
  for (const name of [work.cover, work.src, ...work.pages || []].filter(Boolean)) {
    if (!/^(case-pages\/)?[\w-]+\.(webp|jpg|mp4|png)$/.test(name)) throw Error(name)
    stage('public/assets/'+name, 'docs/commercial/'+name)
  }
}

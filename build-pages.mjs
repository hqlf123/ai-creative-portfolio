import { copyFileSync, mkdirSync, readFileSync, readdirSync } from 'node:fs'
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
const works = vm.runInNewContext(readFileSync('portfolio/commercial.js','utf8')+'\narchive')
for (const work of works) {
  for (const name of [work.cover, work.src, ...work.pages || []].filter(Boolean)) {
    if (!/^(case-pages\/)?[\w-]+\.(webp|jpg|mp4|png)$/.test(name)) throw Error(name)
    stage('public/assets/'+name, 'docs/commercial/'+name)
  }
}

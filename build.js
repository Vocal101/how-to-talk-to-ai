const fs = require("node:fs")
const vm = require("node:vm")
const {Resvg}=require('@resvg/resvg-js')
const read=(path)=>fs.readFileSync(path,"utf8")
const src=(path)=>read("src/"+path)
const b64=(path)=>fs.readFileSync(path).toString("base64")
const names=("sun shield-check bot circle-check-big pen-tool panels-top-left square-terminal telescope feather layout-grid star user-round clock-3 book-open settings-2 menu search x layers plus arrow-up-down chevron-down list ellipsis copy check trash-2 pencil files rotate-ccw arrow-up arrow-down download upload external-link circle-help triangle-alert library-big inbox archive archive-restore corner-down-left chevron-left chevron-right bookmark info eye circle-plus history file-text clipboard-check minus arrow-right save").split(" ")
names.push("pin","book-a","gem","box","bone","camera","gamepad-2","map","gauge","sliders-horizontal")
names.push("wand-sparkles","sparkles","chevron-up","undo-2")
function icon(name){
 const svg=read("node_modules/lucide-static/icons/"+name+".svg")
 return '<symbol id="i-'+name+'" viewBox="0 0 24 24">'+svg.split(/<svg[^>]*>/)[1].split("</svg>")[0]+'</symbol>'
}
const brand=name=>read('node_modules/@lobehub/icons-static-svg/icons/'+name+'.svg').replace(/<title>.+?<\/title>/g,'').replace('<svg ','<svg aria-hidden="true" ')
const esc=s=>s.replace(/[ \t]+$/gm,'').replaceAll('&','&amp;').replaceAll('<','&lt;')
const libraries=['references.js','reading.js','library.js','dictionary.js'].map(src).join('\n')
const {count,pinnedPrompt,auditPrompt,wordCount,guideText}=vm.runInNewContext(libraries + `
 if (starterById.size!==originals.length || !starterById.has(pinnedId) ||
     !originals.every(p=>p.sources.every(s=>references[s]) && categories[p.cat])) throw Error("Invalid library")
 if (termById.size!==terms.length || !terms.every(p=>p.problem && p.meaning && p.body && topics[p.topic] && p.sources.every(s=>references[s]))) throw Error("Invalid dictionary")
 const guideText = ['# Developer dictionary','', 'Find a symptom, learn the term, then copy the instruction into a task. The offline app also lets you search, favorite and combine these instructions.', '']
 for(const [id,[name]] of Object.entries(topics)){
   guideText.push('## '+name,'')
   for(const p of terms.filter(t=>t.topic===id)){
     const links=p.sources.map(k=>'['+references[k][1]+']('+references[k][2]+')')
     guideText.push('### '+p.title,'','*“'+p.problem+'”*','',p.meaning,'','> '+p.body,'',links.join(' · '),'')
   }
 }
 ;({count:originals.length,pinnedPrompt:starterById.get(pinnedId).body,auditPrompt:starterById.get('slop').body,wordCount:terms.length,guideText:guideText.join('\\n')})
`)
const values={
 BUILDER:src('builder.html'),
 MARK:src('mark.svg'),ROBOT:src('robot.svg'),FAVICON:b64('src/mark.svg'),
 CSS:src('style.css').replace('FONT_URL','data:font/woff2;base64,'+b64('node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2'))+'\n'+src('dictionary.css')+'\n'+src('builder.css'),
 OPENAI:brand('openai'),CLAUDE:brand('claude-color'),
 ICONS:names.map(icon).join('\n'),
 LICENSES:esc("DM Sans\n"+read('node_modules/@fontsource-variable/dm-sans/LICENSE')+"\nLucide\n"+read('node_modules/lucide-static/LICENSE')+"\nProduct icons · LobeHub Icons (MIT)\n"+read('src/lobe-license.txt')),
 SCRIPT:'"use strict";\n'+libraries+'\n'+src('glossary.js')+'\n'+src('compose.js')+'\n'+src('app.js')+'\n'+src('builder.js')
}
new vm.Script(values.SCRIPT)
const page=src('page.html').replace('%%BUILDER%%',values.BUILDER).replace(/@i\(([\w-]+)\)/g,(_,n)=>'<svg class="i" aria-hidden="true"><use href="#i-'+n+'"/></svg>').replace(/%%(\w+)%%/g,(_,k)=>values[k])
fs.writeFileSync('How to Talk to AI.html',page)
fs.writeFileSync('ultimate-prompt.txt',pinnedPrompt+'\n')
fs.writeFileSync('ai-slop-audit.txt',auditPrompt+'\n')
fs.writeFileSync('DICTIONARY.md',guideText)
const pngs=[16,24,32,48,64,128,256].map(width=>new Resvg(src('mark.svg'),{fitTo:{mode:"width",value:width}}).render().asPng())
const head=Buffer.alloc(6+16*pngs.length)
head.writeUInt16LE(1,2)
head.writeUInt16LE(pngs.length,4)
let offset=head.length
pngs.forEach((buf,n)=>{
 const i=6+16*n
 head[i]=head[i+1]=[16,24,32,48,64,128,0][n]
 head.writeUInt16LE(1,i+4)
 head.writeUInt16LE(32,i+6)
 head.writeUInt32LE(buf.length,i+8)
 head.writeUInt32LE(offset,i+12)
 offset+=buf.length
})
fs.writeFileSync('Prompt Bank.ico',Buffer.concat([head,...pngs]))
console.log("Built offline app with", count, "prompts and",wordCount,"terms",Buffer.byteLength(page),"bytes")

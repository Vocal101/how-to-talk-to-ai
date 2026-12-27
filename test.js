// Dependency-free checks for the source catalogue and offline exports.
const { readFileSync }=require('node:fs')
const { runInNewContext }=require('node:vm')
const assert=require('node:assert/strict')
const read=path=>readFileSync(path,'utf8').replaceAll('\r\n','\n')
const sources=['references','reading','library','dictionary','glossary'].map(k=>read('src/'+k+'.js')).join('\n')
const {terms,topics,lookup,originals,references,hasDemo,pinnedId}=runInNewContext(sources+'\n;({terms,topics,lookup,originals,references,hasDemo,pinnedId})')
const ids=new Set()
for(const entry of [...originals,...terms]){
 assert.ok(!ids.has(entry.id),entry.id)
 ids.add(entry.id)
 assert.ok(entry.title.trim()&&entry.body.trim()&&entry.sources.length,entry.title)
 for(const k of entry.sources)assert.equal(new URL(references[k][2]).protocol,'https:',k)
}
for(const term of terms){
 assert.ok(term.meaning&&term.problem&&topics[term.topic])
 assert.equal(lookup(term.title,'all')[0]?.id,term.id)
}
for(const [symptom,expected] of Object.entries({
 'how do I make the shadows softer':'penumbra',
 'my shadows look too sharp':'penumbra',
 'shiny plastic':'rough',
 'my character is floating':'contact',
 'floating feet':'ik',
 'the water reflection disappears':'ssr',
 'stretched textures':'uv',
 'foot sliding':'root',
 'my game is laggy':'frame',
 'jump too late':'coyote',
 'the page jumps':'cls'
})){
 assert.equal(lookup(symptom,'all')[0]?.id,'word-'+expected,symptom)
}
assert.ok(lookup('floating feet','all').some(p=>p.id==='word-collider'))
assert.ok(lookup('shadow','lighting').every(t=>t.topic==='lighting'))
assert.equal(lookup('zzzzzzz','all').length,0)
for(const [filename,id] of [['ultimate-prompt.txt',pinnedId],['ai-slop-audit.txt','slop']]){
 assert.equal(read(filename).trim(), originals.find(p=>p.id===id).body.trim())
}
const exported=read('DICTIONARY.md')
for(const word of terms)assert.ok(exported.includes('> '+word.body),word.title)
const html=read('How to Talk to AI.html')
for(const entry of [...terms,...originals])assert.ok(html.includes(entry.title),entry.title)
console.log('Passed checks for',originals.length,'prompts,',terms.length,'terms,',terms.filter(hasDemo).length,'demos and',Object.keys(references).length,'source records.')

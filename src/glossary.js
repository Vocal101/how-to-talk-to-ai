let topic='all'
const sampleQueries=['Floating feet','Shiny plastic','Missed jumps','Page jumps']
const commonWords=new Set('i a an the and of how you is are do does my its it from like for in under on when into over make more why look looks feel feels me want that just fix this with can what there to so too has get out up at every all some much very help please these seem seems'.split(' '))
const wordRoots={
 softer:'soft',soften:'soft',softness:'soft',fuzzy:'blur',glossiness:'shine',slippery:'skating',jittery:'jitter',snag:'stuck',snags:'stuck',catches:'stuck',clipping:'clip',clips:'clip',reflections:'reflection',unresponsive:'lag',hitching:'hitch',jank:'stutter',stuttery:'stutter',slows:'slow',slowly:'slow',modeling:'model',textures:'texture',texturing:'texture',shading:'shade',stretching:'stretch',stretched:'stretch',staircase:'jagged',
 'feet':'foot','footsteps':'foot','floating':'float','floats':'float','hovering':'hover','hovers':'hover','missing':'miss','missed':'miss','jumps':'jump','jumping':'jump','jumpy':'jitter','jumped':'jump','runs':'run','running':'run','walking':'walk','sliding':'slide','slides':'slide','disappear':'vanish','disappears':'vanish','disappearing':'vanish','vanishes':'vanish','laggy':'lag','lags':'lag','lagging':'lag','shiny':'shine','shining':'shine','glossy':'shine','jagged':'jagged','flickering':'flicker','flickers':'flicker','stutters':'stutter','stuttering':'stutter','characters':'character','objects':'object','gameplay':'game','hero':'player','avatar':'character','3d':'3d','color':'colour','grey':'gray','animations':'animation','animated':'animation','feet’s':'foot','blurry':'blur','blurs':'blur','skates':'skating','vibecoding':'vibe','edges':'edge'
}
function normalizeText(text){
 return text.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim()
}
function wordTokens(text){
 return [...new Set(normalizeText(text).split(' ').filter(t=>t&&!commonWords.has(t)).map(t=>wordRoots[t]||(t.length>4&&t.endsWith('s')&&!t.endsWith('ss')?t.slice(0,-1):t)))]
}
const searchIndex=new Map(terms.map(p=>[p.id,[p.title,p.problem,p.aliases,p.meaning,topics[p.topic][0],p.body].map(wordTokens)]))
function wordScore(p,query,tokens=wordTokens(query)){
 if(!query)return 1
 if(!tokens.length)return 0
 const fields=searchIndex.get(p.id)
 let matches=0,score=0
 for(const token of tokens){
  let points=0
  for(const [index,field] of fields.entries()){
   const weight=[12,9,7,4,3,1][index]
   if(field.includes(token))points=Math.max(points,weight)
   else if(token.length>=3&&field.some(w=>w.startsWith(token)))points=Math.max(points,weight*.6)
  }
  if(points){matches++;score+=points}
 }
 if(matches<Math.max(1,Math.ceil(tokens.length*.5)))return 0
 const q=normalizeText(query)
 if(normalizeText(p.title).startsWith(q))score+=40
 if(normalizeText(p.problem).includes(q)||normalizeText(p.aliases).includes(q))score+=15
 return score+matches*18
}
function lookup(query,group){
 const filtered=terms.filter(p=>group==='all'||p.topic===group)
 if(!query)return filtered
 const tokens=wordTokens(query)
 const ranked=filtered.map(p=>({p,score:wordScore(p,query,tokens)})).filter(x=>x.score).sort((a,b)=>b.score-a.score)
 const threshold=(ranked[0]?.score||0)*(tokens.length===1 ? .32 : .59)
 return ranked.filter(x=>x.score>=threshold).map(x=>x.p)
}
function updateDictionaryUi(active,query,words){
 const heading=active?'Developer dictionary':'How to talk to AI'
 const example=$('#examples'),tabs=$('#word-tools'),matches=$('#matches')
 $('.intro h1').textContent=heading
 $('.intro p').textContent=active?'Describe what you see. Find the term and copy a precise request.':tab==='all'&&!query?'Turn everyday language into a prompt, or pick one from the library.':'Copy a prompt or stack a few to add to your message.'
 $('.intro').classList.toggle('dictionary-intro',active)
 search.placeholder=active?'Search a term or describe a problem...':'Search prompts or terms...'
 search.setAttribute('aria-label',active?'Search terms and symptoms':'Search prompts')
 example.hidden=tabs.hidden=!active
 if(active){
  if(!example.children.length)example.innerHTML='<span>Try</span>'+sampleQueries.map((s,i)=>'<button data-do="try-word" data-id="'+i+'">'+s+'</button>').join('')
  if(!tabs.children.length)tabs.innerHTML=[['all',['All topics','book-a','']],...Object.entries(topics)].map(([id,[label,glyph,tone]])=>'<button class="topic-button '+tone+'" data-do="word-topic" data-id="'+id+'">'+icon(glyph)+label+'</button>').join('')
  for(const item of tabs.children)item.setAttribute('aria-pressed',item.dataset.id===topic)
 }
 const defaultLabel=active?(query?'Best match':'By topic'):'Recommended'
 $('#sort option[value=default]').textContent=defaultLabel
 matches.hidden=true
 if(!active&&tab==='all'&&query&&words.length){
  matches.hidden=false
  matches.innerHTML='<button data-do="words">'+icon('book-a')+'<strong>'+words.length+' dictionary '+(words.length===1?'match':'matches')+'</strong><span>'+words.slice(0,3).map(p=>esc(p.title)).join(' · ')+'</span>'+icon('arrow-right')+'</button>'
 }
 if(active&&(topic==='ux'||/\b(slop|vibe|vibecod)/i.test(query))&&!state.hidden.includes('slop')){
  matches.hidden=false
  matches.innerHTML='<button data-do="read" data-id="slop">'+icon('clipboard-check')+'<strong>'+esc(title(find('slop')))+'</strong><span>Check a whole site or app</span>'+icon('arrow-right')+'</button>'
 }
}
function topicBadge(p){
 const [name,glyph,tone]=topics[p.topic]
 return '<span class="badge '+tone+'">'+icon(glyph)+name+'</span>'
}
function wordCard(p){
 const demo=hasDemo(p)
 return '<article class="word" data-prompt="'+p.id+'">'+
 '<div class="card-top">'+topicBadge(p)+'<div>'+favBtn(p)+'</div></div>'+
 '<button class="read" data-id="'+p.id+'" data-do="read"><span class="card-title">'+esc(p.title)+'</span>'+
 '<span class="problem">“'+esc(p.problem)+'”</span><span class="definition">'+esc(p.meaning)+'</span></button>'+
 '<div class="card-bottom">'+stackBtn(p)+'<div class="word-buttons">'+
 '<button class="inspect-word" data-id="'+p.id+'" data-do="read">'+(demo?icon('sliders-horizontal')+'Demo':'Preview')+'</button>'+
 btn('copy','Copy prompt','copy','copy',p.id)+'</div></div></article>'
}
function wordPreview(p){
 const sample='<div class="preview-bar">'+topicBadge(p)+favBtn(p)+'</div><p class="quote">“'+esc(p.problem)+'”</p><p class="explain">'+esc(p.meaning)+'</p>'
 const prompt='<div class="request"><h3>What to ask '+esc(state.agent)+'</h3><div class="verbatim">'+esc(p.body)+'</div></div>'
 const related='<div class="notes"><h3>Further reading</h3>'+p.sources.map(k=>linkTo(k)).join('')+'</div>'
 show('read',p.title,sample+demoMarkup(p)+prompt+related,btn('word-save','Customize','pencil','quiet',p.id)+'<div class="grow"></div>'+stackBtn(p)+btn('copy','Copy','copy','dark',p.id),'wide')
 editingId=p.id
 if(hasDemo(p)){
  const slider=$('#demo-input')
  slider.oninput=()=>updateDiagram(p,Number(slider.value))
  slider.oninput()
 }
}
// Interactive illustrations explain relationships. Values are examples, not engine presets.
const demos={
 contact:['Contact shadow strength',80,'Watch the dark area under the ball anchor it to the floor.'],
 bias:['Gap under the object',32,'An exaggerated gap illustrates the detached shadow that too much bias can cause.'],
 penumbra:['Shadow softness',38,'Compare the edge of the cast shadow while the contact point stays dark.'],
 rough:['Roughness',25,'Watch the same highlight spread out as the surface gets rougher.'],
 fov:['Horizontal field of view',50,'Top view of a camera. A wider angle fits more objects in the frame from the same position.'],
 coyote:['Delay after leaving the ledge',38,'This example allows a jump for 100 ms after leaving the ground.'],
 buffer:['Time before landing',32,'This example remembers a jump pressed up to 100 ms before landing.'],
 mesh:['Segments around the ring',42,'Each line is an edge. The triangles approximate a curved surface.'],
 vertex:['Segments around the ring',20,'Dots mark vertices. Three edges enclose each triangle in this mesh.'],
 lod:['Camera distance',60,'As distance increases, fewer triangles can describe the same object at a smaller screen size.']
}
function hasDemo(p){return Object.hasOwn(demos,p.id.slice(5))}
function demoMarkup(p){
 if(!hasDemo(p))return ''
 const [name,value,caption]=demos[p.id.slice(5)]
 return '<div class="demobox"><div id="diagram" aria-hidden="true"></div><label for="demo-input">'+name+'<output id="demo-value" for="demo-input"></output></label><input id="demo-input" type="range" min="0" max="100" value="'+value+'"><p>'+caption+'</p></div>'
}
function updateDiagram(p,v){
 const mode=p.id.slice(5),t=v/100
 let art='',result=''
 if(['mesh','vertex','lod'].includes(mode)){
  const n=mode==='lod'?(v<25?32:v<54?16:v<77?10:6):5+Math.round(t*19)
  const radius=mode==='lod'?63-45*t:57
  const points=Array.from({length:n},(_,i)=>[240+radius*Math.cos(i*2*Math.PI/n),75+radius*Math.sin(i*2*Math.PI/n)])
  art='<polygon fill="#ffe16d" stroke="#383420" stroke-width="2" points="'+points.map(pt=>pt.join(',')).join(' ')+'"/>'+points.map(([x,y])=>'<path d="M240 75 L'+x+' '+y+'" stroke="#705621" stroke-width="1.1"/><circle cx="'+x+'" cy="'+y+'" r="2.7" fill="#292819"/>').join('')+'<circle cx="240" cy="75" r="3"/>'
  result=n+' triangles'
 }else if(mode==='fov'){
  const degrees=30+Math.round(90*t),span=118*Math.tan(degrees*Math.PI/360)
  art='<path d="M240 137 L'+(240-span)+' 19 H'+(240+span)+' Z" fill="#ffe99a" stroke="#956e15" stroke-width="1.8"/><circle cx="240" cy="137" r="7"/>'
  for(let i=-4;i<=4;i++)art+='<circle cx="'+(240+i*42)+'" cy="32" r="11" fill="'+(Math.abs(i*42)<span*105/118?'#26271f':'#bcbdb7')+'"/>'
  result=degrees+'°'
 }else if(['coyote','buffer'].includes(mode)){
  const late=mode==='coyote',x=late?80+320*t:400-320*t,ground=late?80:400
  const success=v<=50
  result=(v*2)+' ms · '+(success?'Jump accepted':'Outside window')
  art='<g font-family="DM Sans, sans-serif" font-size="16" text-anchor="middle"><path d="M55 83 H425" stroke="#b5b6b1" stroke-width="4"/><rect x="'+(late?80:240)+'" y="71" width="160" height="24" fill="#93d9af" rx="5"/><path d="M'+ground+' 55v50" stroke="#29281d" stroke-width="2"/><circle cx="'+x+'" cy="83" r="9" fill="'+(success?'#12633c':'#b83d24')+'" stroke="white" stroke-width="2"/><text x="'+x+'" y="40">Jump press</text><text x="'+ground+'" y="129">'+(late?'Left ledge':'Landing')+'</text><text x="240" y="129">100 ms</text></g>'
 }else{
  const gap=mode==='bias'?t*85:0,blur=mode==='penumbra'?1+11*t:6
  const darkness=mode==='contact'?t:mode==='bias'?0:.75
  const shine=mode==='rough'?5+38*t:12
  const x=mode==='bias'?168:211
  result=mode==='rough'?t.toFixed(2):v+'%'
  art='<defs><radialGradient id="ball" cx=".28" cy=".21" r=".78"><stop stop-color="#ffed96"/><stop offset=".65" stop-color="#ffcd26"/><stop offset="1" stop-color="#c08204"/></radialGradient><radialGradient id="shine"><stop stop-color="white" stop-opacity="'+(1.05-shine/68)+'"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient><filter id="soft" x="-60%" y="-200%" width="220%" height="500%"><feGaussianBlur stdDeviation="'+blur+'"/></filter></defs><path d="M0 88H480V150H0Z" fill="#e8e8df"/><ellipse cx="'+(x+68+gap)+'" cy="119" rx="82" ry="11" fill="#534e39" opacity=".36" filter="url(#soft)"/><ellipse cx="'+x+'" cy="119" rx="33" ry="6" fill="#30240f" opacity="'+darkness+'" filter="url(#soft)"/><circle cx="'+x+'" cy="68" r="51" fill="url(#ball)"/><circle cx="'+(x-16)+'" cy="48" r="'+shine+'" fill="url(#shine)"/>'
 }
 $('#diagram').innerHTML='<svg viewBox="0 0 480 150" xmlns="http://www.w3.org/2000/svg">'+art+'</svg>'
 $('#demo-value').textContent=result
 $('#demo-input').setAttribute('aria-valuetext',result)
}

const $ = (query)=>document.querySelector(query)
const $$ = (query)=>[...document.querySelectorAll(query)]
const key='prompt-bank:1'
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const icon=n=>'<svg class="i" aria-hidden="true"><use href="#i-'+n+'"/></svg>'
const dialog=$('#modal'),menu=$('#menu'),search=$('#q')
const navs={all:['All prompts','layout-grid'],dictionary:['Dictionary','book-a'],fav:['Favorites','star'],mine:['My prompts','user-round'],recent:['Recently used','clock-3']}
const initial=()=>({agent:'Codex',view:'grid',sort:'default',items:[],hidden:[],stars:[],recent:[],stack:[],goal:''})
const catEntries=Object.entries(categories)
let state=initial(),tab='all',noticeTimer,unable=false,older='',activeModal='',editingId='',returnTo='',dirty=false
function validate(data){
 if(!data || !Array.isArray(data.items)|| !['Codex','Claude Code'].includes(data.agent)||!['grid','list'].includes(data.view)||!['default','recent','edited','az'].includes(data.sort)||typeof data.goal!=='string'||data.goal.length>30000)throw Error()
 const out=initial(), ids=new Set([...starterById.keys(),...termById.keys()]),seen=new Set()
 for(const x of data.items){
  if(!x||typeof x.id!=='string'||(!starterById.has(x.id)&&!/^user-[a-z0-9-]+$/.test(x.id))||seen.has(x.id)||!Object.hasOwn(categories,x.cat)||typeof x.cat!=='string'||typeof x.title!=='string'||!x.title.trim()||x.title.length>120||typeof x.body!=='string'||!x.body.trim()||x.body.length>40000)throw Error()
  out.items.push({id:x.id,title:x.title,body:x.body,cat:x.cat,edited:Number.isFinite(x.edited)?x.edited:0})
  seen.add(x.id)
  ids.add(x.id)
 }
 for(const list of ['hidden','recent','stars','stack']){
  if(!Array.isArray(data[list])||data[list].some(id=>!ids.has(id)))throw Error()
  out[list]=[...new Set(data[list])]
 }
 for(const name of ['agent','view','sort','goal'])out[name]=data[name]
 return out
}
try{
 older=localStorage.getItem(key)||''
 if(older)state=validate(JSON.parse(older))
}catch{unable=true}
function persist(){
 try{
  if(unable || (localStorage.getItem(key)||'')!==older)throw Error()
  const next=JSON.stringify(state)
  localStorage.setItem(key,next)
  older=next
 }catch{
  unable=true
  $('#alert').hidden=false
 }
}
const warn=document.createElement('div')
warn.id='alert'
warn.hidden=!unable
warn.innerHTML='Changes here may be temporary. Storage is unavailable, full or changed in another window. <button data-do="export">Back up this session</button> before reloading.'
$('#page').insertBefore(warn,$('main'))
function allItems(){
 const edited=new Set(state.items.map(p=>p.id))
 return [...state.items,...originals.filter(p=>!edited.has(p.id))]
}
const find=id=>state.items.find(p=>p.id===id)||starterById.get(id)||termById.get(id)
const toggle=(arr,id)=>arr.includes(id)?arr.filter(x=>x!==id):[...arr,id]
const isMine=p=>state.items.some(x=>x.id===p.id)
const label=cat=>categories[cat][0]
function adapt(s,agent=state.agent){
 // Keep URLs, file paths, email addresses and longer words intact.
 return s.replace(/(?:https?:\/\/|www\.)[^\s<>]+|(?<!\S)(?:\S*[\\@]|[./~]\S*\/)\S*|\b(?:codex|claude[ \t]+code)\b/gi,m=>/^(codex|claude[ \t]+code)$/i.test(m)?agent:m)
}
const body=p=>adapt(p.body)
const title=p=>adapt(p.title)
function highlight(s){
 return esc(adapt(s)).replace(/\b(Codex|Claude Code)\b/g,'<mark>$1</mark>')
}
function badge(cat){
 const [name,glyph,tone]=categories[cat]
 return '<span class="badge '+tone+'">'+icon(glyph)+name+'</span>'
}
function ib(action,glyph,text,id='',extra=''){
 return '<button class="ib" data-do="'+action+'" data-id="'+id+'" title="'+esc(text)+'" aria-label="'+esc(text)+'" '+extra+'>'+icon(glyph)+'</button>'
}
function btn(action,label,glyph='',type='outline',id=''){
 return '<button class="btn '+type+'" data-do="'+action+'" data-id="'+id+'">'+(glyph?icon(glyph):'')+esc(label)+'</button>'
}
function favBtn(p){
 const fav=state.stars.includes(p.id)
 return ib('favorite','star',fav?'Remove from favorites':'Add to favorites',p.id,'aria-pressed="'+fav+'"')
}
function stackBtn(p){
 const added=state.stack.includes(p.id)
 return '<button class="add" data-id="'+p.id+'" data-do="add" aria-pressed="'+added+'">'+icon(added?'check':'plus')+(added?'In stack':'Add to stack')+'</button>'
}
function card(p){
 if(p.topic)return wordCard(p)
 const pinned=p.id===pinnedId
 const tag=pinned?'<span class="badge pin-label">'+icon('pin')+'Pinned</span>':badge(p.cat)
 return '<article class="'+(pinned?'pinned':'')+'" data-prompt="'+p.id+'">'+
  '<div class="card-top">'+tag+'<div>'+favBtn(p)+ib('more','ellipsis','More actions',p.id,'aria-haspopup="true"')+'</div></div>'+
  '<button class="read" data-do="read" data-id="'+p.id+'"><span class="card-title">'+esc(title(p))+'</span><span class="excerpt">'+highlight(p.body)+'</span></button>'+
  '<div class="card-bottom">'+stackBtn(p)+btn('copy','Copy','copy','copy',p.id)+'</div></article>'
}
function selectItems(list,id){
 if(id==='all')return list
 if(id==='dictionary')return terms
 if(id==='mine')return list.filter(isMine)
 if(id==='recent')return state.recent.map(i=>termById.get(i)||list.find(p=>p.id===i)).filter(Boolean)
 if(id==='fav')return [...list,...terms].filter(p=>state.stars.includes(p.id))
 return list.filter(p=>p.cat===id)
}
function navRow(list,[id,[name,glyph,color]]){
 const count=selectItems(list,id).length
 return '<button data-do="tab" data-id="'+id+'" '+(id===tab?'aria-current="page"':'')+'><span class="nav-ic '+(color||'')+'">'+icon(glyph)+'</span>'+name+'<span class="nav-num">'+count+'</span></button>'
}
function paintNav(){
 const list=allItems().filter(p=>!state.hidden.includes(p.id))
 const shortcut='<button data-do="build"><span class="nav-ic">'+icon('wand-sparkles')+'</span>Prompt builder</button>'
 $('#nav').innerHTML='<div>'+shortcut+Object.entries(navs).map(t=>navRow(list,t)).join('')+'</div><div><h3>Categories</h3>'+catEntries.map(t=>navRow(list,t)).join('')+'</div>'
 for(const b of $$('[data-do="agent"]'))b.setAttribute('aria-pressed',b.dataset.id===state.agent)
 for(const b of $$('[data-do="view"]'))b.setAttribute('aria-pressed',b.dataset.id===state.view)
 $('#stackNum').textContent=state.stack.length
 $('.stack-btn').classList.toggle('has-items',!!state.stack.length)
}
const keywords={tools:'full access computer software programs install permission download laptop browser chrome',independent:'double check double-check second opinion fresh eyes feedback review peer subagent sub-agent audit',skills:'plugins install discover find',auto:'autonomy independent do it yourself continue permission',browserqa:'qa user journey playwright',a11y:'wcag accessibility',sources:'references citations fact check',bug:'debug debugging error',newchat:'independent review',reviewcode:'pull request pr',voice:'humanize',short:'concise',speed:'fast performance',reader:'feedback',dual:'independent reviewers'}
function draw(){
 const browsing=tab==='dictionary'
 const terms=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
 let list=selectItems(allItems().filter(p=>!state.hidden.includes(p.id)),tab)
 const query=search.value.trim()
 const words=browsing||(query&&tab==='all')?lookup(query,browsing?topic:'all'):[]
 updateDictionaryUi(browsing,query,words)
 $('#builder').hidden=tab!=='all'||Boolean(query)
 if(browsing)list=words
 else if(terms.length)list=list.filter(p=>{
  if(p.topic)return wordScore(p,query)>0
  const hay=[title(p),body(p),label(p.cat),p.tip||'',keywords[p.id]||'',p.id==='slop'?'vibe-coded vibe coded vibecoding ai generated generic template':''].join(' ').toLowerCase()
  return terms.every(t=>hay.includes(t))
 })
 const sort=state.sort
 if(sort==='az')list.sort((a,b)=>title(a).localeCompare(title(b)))
 if(sort==='edited')list.sort((a,b)=>(b.edited||0)-(a.edited||0))
 if(sort==='recent')list.sort((a,b)=>(state.recent.indexOf(a.id)+1||1e6)-(state.recent.indexOf(b.id)+1||1e6))
 // Pin only inside matching results so filters and archives still work.
 const top=list.findIndex(p=>p.id===pinnedId)
 if(top>0)list.unshift(...list.splice(top,1))
 $('#sort').value=sort
 $('#sortLabel').textContent=sort==='default'&&tab==='recent'?'Recently used':$('#sort').selectedOptions[0].textContent
 $('#total').textContent=list.length
 $('#heading').textContent=browsing?(query?'Matching terms':topic==='all'?'All terms':topics[topic][0]):terms.length&&tab==='all'?'Search results':(navs[tab]||categories[tab])[0]
 $('.search button').hidden=!search.value
 $('kbd').hidden=!!search.value
 $('#collection').className=state.view+(browsing?' dictionary':'')
 if(!list.length){
  if(browsing){
   $('#collection').innerHTML='<div class="empty">'+icon('search')+'<h3>No matching terms</h3><p>Try a shorter description, a synonym or a different topic.</p>'+btn('word-reset','Show all terms','book-a')+'</div>'
   return
  }
  if(tab==='all'&&words.length){$('#collection').innerHTML=words.slice(0,4).map(wordCard).join('');return}
  let [heading,note,action,caption]=terms.length?['No matching prompts','Try a shorter search or clear the keywords.','clear','Clear search']:({
   fav:['Keep your go-to prompts here','Select the star on any prompt to favorite it.','home','Browse all prompts'],
   mine:['Save your first prompt','Create a prompt or edit one from the library.','new','New prompt'],
   recent:['Nothing copied yet','Prompts you copy will appear here.','home','Browse all prompts']
  }[tab]||['No prompts here','Create a new prompt or restore one in Settings & backup.','new','New prompt'])
  $('#collection').innerHTML='<div class="empty">'+icon(terms.length?'search':'inbox')+'<h3>'+heading+'</h3><p>'+note+'</p>'+btn(action,caption,'','outline')+(terms.length&&tab!=='all'?btn('allsearch','Search all prompts','','quiet'):'')+'</div>'
 }else $('#collection').innerHTML=list.map(card).join('')
}
function render(){paintNav();draw();updateBuilderAgent()}
function save(){persist();render()}
function toast(msg,action='',caption='',id=''){
 clearTimeout(noticeTimer)
 const place=dialog.open?dialog:document.body
 const el=$('#toast')
 place.append(el)
 el.innerHTML=icon('check')+'<span>'+esc(msg)+'</span>'+(action?btn(action,caption,'','quiet',id):'')
 el.hidden=false
 noticeTimer=setTimeout(()=>el.hidden=true,action?4500:2100)
}
function closeMobile(){
 document.body.classList.remove('browsing')
 $('#shade').hidden=true
 $('#page').inert=false
}
function go(id,clear=true){
 if(id!==tab)topic='all'
 tab=id
 if(clear)search.value=''
 closeMobile()
 render()
 window.scrollTo(0,0)
}
function closeModal(force=false){
 if(!force&&dirty&&!confirm('Discard your unsaved changes?'))return
 dirty=false
 activeModal=''
 editingId=''
 $('#toast').hidden=true
 document.body.append($('#toast'))
 dialog.close()
 dialog.innerHTML=''
}
function show(kind,heading,inner,footer='',size=''){
 closeMobile()
 $('#toast').hidden=true
 document.body.append($('#toast'))
 activeModal=kind
 dirty=false
 dialog.className=size
 dialog.innerHTML='<div class="dialog-head"><h2 id="modalTitle">'+esc(heading)+'</h2>'+ib('close','x','Close')+'</div><div class="content">'+inner+'</div>'+(footer?'<div class="dialog-foot">'+footer+'</div>':'')
 if(!dialog.open)dialog.showModal()
 $('.content').scrollTop=0
 $('.dialog-head button').focus({preventScroll:true})
}
function linkTo(id,full=false){
 const [author,name,url,desc]=references[id]
 return '<div class="source"><a rel="noopener noreferrer" target="_blank" href="'+esc(url)+'">'+esc(author)+' · '+esc(name)+icon('external-link')+'</a>'+(full?'<p>'+esc(desc)+'</p>':'')+'</div>'
}
function preview(p){
 if(p.topic)return wordPreview(p)
 const related=p.sources?'<div class="notes"><h3>When to use it</h3><p>'+esc(p.tip)+'</p><h3>Further reading</h3>'+p.sources.map(k=>linkTo(k)).join('')+'</div>':''
 const text='<div class="preview-bar">'+badge(p.cat)+favBtn(p)+'</div><div class="verbatim">'+highlight(p.body)+'</div>'+related
 show('read',title(p),text,btn('edit','Edit','pencil','quiet',p.id)+'<div class="grow"></div>'+stackBtn(p)+btn('copy','Copy','copy','dark',p.id))
 editingId=p.id
}
function edit(p=null,duplicate=false,combined='',built=null){
 const existing=p&&!duplicate
 returnTo=combined&&!built?'stack':''
 const name=p?(duplicate?'Copy of ':'')+title(p):''
 const text=combined||(p?body(p):'')
 const category=p?.cat||(p?.topic?(p.topic==='ux'?'website':p.topic==='code'?'coding':'general'):categories[tab]?tab:'general')
 const form='<form id="editor">'+
 '<label>Title<input type="text" maxlength="120" id="name" required placeholder="Give your prompt a name" value="'+esc(name.slice(0,120))+'"></label>'+
 '<label>Category<select id="category">'+catEntries.map(([k,[n]])=>'<option value="'+k+'" '+(category===k?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+
 '<label>Prompt<textarea id="text" rows="8" maxlength="40000" required placeholder="Write the instructions you want to reuse…">'+esc(text)+'</textarea></label>'+
 '<p class="hint">'+icon('info')+'Type Codex or Claude Code. The agent switch updates both names in your title and prompt.</p></form>'
 show('edit',existing?'Edit prompt':built?'Save to my prompts':combined?'Save stack as a prompt':'New prompt',form,
 btn('cancel-edit','Cancel','','quiet')+'<button class="btn yellow" type="submit" form="editor">Save prompt</button>')
 editingId=existing?p.id:''
 if(built){$('#name').value=built.name;$('#category').value=built.category}
 $('#editor').oninput=()=>dirty=true
 $('#editor').onsubmit=e=>{
  e.preventDefault()
  const name=$('#name').value.trim(),text=$('#text').value.trim()
  if(!name||!text){const item=!name?$('#name'):$('#text');item.value='';item.reportValidity();return}
  if(text.length>40000){toast('Please shorten the prompt to 40,000 characters.');return}
  const id=editingId||'user-'+crypto.randomUUID()
  state.items=[{id,title:name,body:text,cat:$('#category').value,edited:Date.now()},...state.items.filter(x=>x.id!==id)]
  closeModal(true)
  persist()
  go('mine')
  toast('Prompt saved','read','View',id)
 }
 $('#name').focus()
}
function actions(el,p){
 if(menu.matches(':popover-open'))menu.hidePopover()
 const orig=starterById.has(p.id)
 menu.innerHTML=btn('read','View prompt','eye','quiet',p.id)+btn('edit','Edit','pencil','quiet',p.id)+btn('duplicate','Duplicate','files','quiet',p.id)+(orig&&isMine(p)?btn('reset','Restore original','rotate-ccw','quiet',p.id):'')+btn('hide',orig?'Archive':'Move to trash',orig?'archive':'trash-2','quiet red-text',p.id)
 menu.dataset.y=String(scrollY)
 menu.showPopover()
 const r=el.getBoundingClientRect()
 menu.style.left=Math.max(8,Math.min(innerWidth-menu.offsetWidth-8,r.right-menu.offsetWidth))+'px'
 menu.style.top=(r.bottom+menu.offsetHeight+6>innerHeight?r.top-menu.offsetHeight-5:r.bottom+4)+'px'
 menu.querySelector('button').focus({preventScroll:true})
}
function markUsed(ids){
 state.recent=[...ids,...state.recent.filter(id=>!ids.includes(id))].slice(0,100)
 persist()
 paintNav()
 if(tab==='recent'||state.sort==='recent')draw()
}
async function copyText(text,ids,button,successMessage=''){
 let ok=false
 try{await navigator.clipboard.writeText(text);ok=true}catch{
  const t=document.createElement('textarea')
  t.value=text;t.style.cssText='position:fixed;top:0;left:0;opacity:0'
  ;(dialog.open?dialog:document.body).append(t)
  t.focus(); t.select()
  try{ok=document.execCommand('copy')}catch{}
  t.remove()
  button?.focus({preventScroll:true})
 }
 if(!ok){
  show('manual','Copy manually','<p>Clipboard access is blocked. Use Ctrl+C or your device’s copy command.</p><textarea id="fallback" rows="9" readonly>'+esc(text)+'</textarea>',btn('close','Done','','dark'))
  $('#fallback').select()
  return
 }
 if(ids.length)markUsed(ids)
 if(button?.isConnected){
  const orig=button.innerHTML
  button.innerHTML=icon('check')+'Copied'
  button.disabled=true
  setTimeout(()=>{button.innerHTML=orig;button.disabled=false},1250)
 }
 toast(successMessage||(ids.length>1?'Stack copied':'Copied to clipboard'))
}
function combinedText(){
 return [adapt(state.goal.trim()),...state.stack.map(id=>body(find(id)))].filter(Boolean).join('\n\n')
}
function stackWarnings(){
 const subset=a=>state.stack.some(id=>a.includes(id)&&!isMine(find(id)))
 const out=[]
 if(subset(['ultimate'])&&subset(['read','inspect','plan','local','private','draft','preview']))out.push('The pinned prompt allows broad access and asks for completed work. Check the narrower instructions in this stack before copying.')
 if(subset(['read','inspect','plan'])&&subset(['tools','install','auto','independent','rollback','browserqa','bug','testfirst','polish','setup','docs','visual','team','simplify','diff','unblock','audit','edges']))out.push('One prompt asks for a pause or read-only work. Another permits changes. Choose one approach.')
 if(subset(['local'])&&subset(['tools','install','browser','skills','sources','current','parallelresearch','expert']))out.push('Local-only work conflicts with downloads or online research.')
 if(subset(['files'])&&subset(['sources','current','expert','parallelresearch','counter']))out.push('You asked for outside research and for supplied materials only.')
 if(subset(['paste'])&&subset(['proof','numbers','audit','last','resume','independent','definition','sources','inspect']))out.push('Paste-ready output may leave out the evidence another prompt asks for.')
 return out.map(t=>'<p class="conflict">'+icon('triangle-alert')+t+'</p>').join('')
}
const presets=[
 ['Review an AI-built website','website',['slop','independent']],
 ['Ground a floating character','design',['word-collider','word-ik','word-contact']],
 ['Improve game materials','design',['word-pbr','word-rough','word-probe']],
 ['Everyday assistant','permission',['tools','auto']],
 ['Design with a second opinion','design',['direction','visual']],
 ['Website checkup','website',['responsive','browserqa','a11y']],
 ['Independent double-check','review',['independent','audit']],
 ['Research for a decision','research',['sources','counter','synthesis']]
]
function quickStart(){
 return '<div class="quick"><h3>Start with a stack</h3><p>Choose a set to preview and customize, or use <strong>Add to stack</strong> on any prompt.</p>'+presets.map(([name,cat,ids],i)=>{
  const [,glyph,tone]=categories[cat]
  return '<button class="quick-row" data-do="preset" data-id="'+i+'"><span class="badge '+tone+'">'+icon(glyph)+'</span><span><strong>'+name+'</strong><small>'+ids.map(id=>esc(title(find(id)))).join(' · ')+'</small></span>'+icon('chevron-right')+'</button>'
 }).join('')+'</div>'
}
function stack(){
 const items=state.stack.map((id,i)=>{
  const p=find(id)
  return '<div class="part"><span class="num">'+(i+1)+'</span><span class="name">'+esc(title(p))+'</span>'+ib('up','arrow-up','Move up',id,i===0?'disabled':'')+ib('down','arrow-down','Move down',id,i===state.stack.length-1?'disabled':'')+ib('remove','x','Remove from stack',id)+'</div>'
 }).join('')
 const task='<label>Your message <span class="subtle">(optional)</span><textarea maxlength="30000" id="goal" rows="3" placeholder="Start with your normal request, or leave this blank to copy just the add-ons.">'+esc(state.goal)+'</textarea></label>'
 const preview='<h3>Clipboard preview</h3><div id="composed" class="verbatim">'+esc(combinedText())+'</div>'
 const empty=quickStart()
 show('stack','Prompt stack',items?task+'<div class="parts">'+items+'</div>'+stackWarnings()+preview:(state.goal?task:'')+empty,
 items?btn('clear-stack','Clear','','quiet')+'<div class="grow"></div>'+btn('save-stack','Save as prompt','','outline')+btn('copy-stack','Copy stack','copy','dark'):'','wide')
 if($('#goal'))$('#goal').oninput=e=>{state.goal=e.target.value;if(items)$('#composed').textContent=combinedText();persist()}
}
function changeStack(id,delta){
 const inner=$('.content')
 const scroll=inner.scrollTop
 const i=state.stack.indexOf(id)
 if(!delta)state.stack=state.stack.filter(x=>x!==id)
 else if(i+delta>=0&&i+delta<state.stack.length){
  const [el]=state.stack.splice(i,1)
  state.stack.splice(i+delta,0,el)
 }
 save()
 stack()
 $('.content').scrollTop=scroll
 if(delta)dialog.querySelector('[data-do="'+(delta>0?'down':'up')+'"][data-id="'+id+'"]')?.focus({preventScroll:true})
}
function guide(){
 show('guide','Guide & sources',
 '<div class="notes guide"><h3>Start with the task</h3><p>Say what you want and what a good result looks like. Copy a single prompt after your request, or use <strong>Add to stack</strong> to combine a few. Open Stack to arrange them, add your request and preview exactly what will be copied.</p>'+
 '<h3>Turn a description into a prompt</h3><p>Open <strong>Prompt builder</strong> and type a goal, a problem and any constraints. The app matches English phrases to the dictionary and drafts instructions locally. You can remove terms, add your own picks, choose a goal or edit the final prompt. The matches are suggestions, so check the draft before using it.</p><p>Press Ctrl+Enter to copy. Save keeps a reusable version in My prompts. Unsaved builder drafts last until you close or reload the app.</p>'+
 '<div class="example"><strong>Try it on a website</strong><p>“Fix the sign-up form so a failed submission keeps what I typed.”</p><p>Add <strong>Test in a real browser</strong> for a working demonstration. If the change matters, add <strong>Independent review</strong> for another set of eyes.</p>'+btn('recipe','Add both to stack','layers','outline')+'</div>'+
 '<h3>Find the right word</h3><p>Choose <strong>Dictionary</strong> and describe a symptom such as “floating feet” or “the glass looks wrong.” The search uses local keywords and synonyms. Compare the definitions, open a term to preview its prompt and check the linked references. Use Customize to save your own version. Sliders are illustrations, and the values are examples.</p>'+
 '<h3>Switch agents</h3><p>Pick Codex or Claude Code at the top. The switch changes the name in prompts, including your own, and in the copied stack. Dictionary instructions work with either agent. The app doesn’t connect to an agent or send your text anywhere.</p>'+
 '<h3>Choose how much access to allow</h3><p><strong>Look, don’t touch</strong> asks for inspection only. <strong>Work in this project only</strong> allows local edits and checks. <strong>Tools &amp; laptop access</strong> also allows relevant apps and trusted installs, with approval for higher-impact actions.</p><p>These are instructions. Actual access depends on the agent, connected tools, approval settings and operating system. Set restrictions in the product when they need to be enforced. Keep passwords and private details out of saved prompts.</p>'+
 linkTo('permissions')+linkTo('rules')+
 '<h3>Get a genuine second opinion</h3><p>Use <strong>Independent review</strong> to ask for a separate read-only agent. Supply the brief and the actual result. Let the reviewer find issues before hearing the author’s verdict. Then have the author verify and fix them. Subagents can use extra time and tokens, and may use the same model.</p><p>If delegation isn’t available, open a fresh chat and send the original request, the work and <strong>Review without editing</strong>. Bring verified findings back to the original chat. A self-check is useful but has less independence.</p>'+
 linkTo('agents')+linkTo('sub')+
 '<h3>Keep useful instructions</h3><p>Try one prompt on a typical task and check whether the outcome improves. Edit it for your workflow or save a whole stack as one new prompt. Press <kbd>/</kbd> to search and <kbd>Esc</kbd> to close a window.</p>'+
 '<h3>Research library</h3><p>These '+originals.length+' original prompts and '+terms.length+' dictionary entries draw on the following '+Object.keys(references).length+' sources. Some features depend on the engine, version and target hardware. The order highlights useful starting points.</p>'+
 Object.keys(references).map(k=>linkTo(k,true)).join('')+'</div>','','wide')
}
function backup(){
 const archived=state.hidden.map(find).filter(Boolean)
 show('settings','Settings & backup','<div class="notes settings"><h3>Local storage</h3><p>Your '+state.items.length+' custom or edited prompts, favorites, recents, stack and preferences are stored in this browser for this file. Export a backup before moving the app, clearing browser data or changing browsers. Backups include your draft message and are plain text.</p>'+
 '<div class="pair">'+btn('export','Export backup','download','dark')+btn('import','Import backup','upload')+'</div><h3>Recently used</h3><p>Copy history keeps links to prompts. Clearing it leaves the prompts intact.</p>'+btn('clear-recent','Clear history','history')+
 '<h3>Archive & trash ('+archived.length+')</h3>'+(archived.length?archived.map(p=>'<div class="part"><span class="name">'+esc(title(p))+'</span>'+btn('restore','Restore','archive-restore','quiet',p.id)+(!starterById.has(p.id)?ib('delete','trash-2','Permanently delete',p.id):'')+'</div>').join(''):'<p>Archived library prompts and removed custom prompts appear here.</p>')+
 '<details><summary>App credits & licenses</summary><pre>'+esc($('#licenses').content.textContent)+'</pre></details></div>')
}
function exportFile(){
 const payload=JSON.stringify({app:'Prompt Bank',version:1,data:state},null,2)
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([payload],{type:'application/json'}))
 a.download='Prompt-Bank-'+new Date().toISOString().slice(0,10)+'.json'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
$('#load').onchange=async(e)=>{
 const file=e.target.files[0]
 e.target.value=''
 if(!file)return
 let incoming
 try{
  const x=JSON.parse(await file.text())
  if(x.app!=='Prompt Bank'||x.version!==1)throw Error()
  incoming=validate(x.data)
 }catch{
  alert('This file is not a valid Prompt Bank backup. Your library is unchanged.')
  return
 }
 if(!confirm('Restore this backup with '+incoming.items.length+' custom or edited prompts and '+incoming.stars.length+' favorites? It will replace this browser’s current library, stack and preferences. Export your current backup first if you want to keep both.'))return
 try{
  const next=JSON.stringify(incoming)
  localStorage.setItem(key,next)
  older=next;unable=false;warn.hidden=true
 }catch{
  alert('Storage unavailable or full. Your current library is unchanged.')
  return
 }
 state=incoming
 closeModal()
 go('all')
 toast('Backup restored')
}
function purge(id){
 for(const k of ['recent','stars','stack','hidden'])state[k]=state[k].filter(x=>x!==id)
 state.items=state.items.filter(x=>x.id!==id)
}
function openMobile(){
 $('#shade').hidden=false
 document.body.classList.add('browsing')
 $('#page').inert=true
 $('#side [aria-current]').focus()
}
document.addEventListener('click',event=>{
 const el=event.target.closest('[data-do]')
 if(!el||el.disabled)return
 const action=el.dataset.do,id=el.dataset.id,p=find(id)
 if(menu.matches(':popover-open')&&action!=='more')menu.hidePopover()
 if(el.closest('#toast'))$('#toast').hidden=true
 switch(action){
 case 'build':go('all');focusBuilder();break
 case 'words':go('dictionary',false);break
 case 'word-topic':topic=id;draw();$('#word-tools [aria-pressed=true]')?.focus({preventScroll:true});break
 case 'word-reset':topic='all';go('dictionary');break
 case 'try-word':topic='all';search.value=sampleQueries[id];draw();search.focus();break
 case 'word-save':edit(p,true);$('#name').value=title(p);break
 case 'tab':go(id);break
 case 'home':go('all');break
 case 'allsearch':go('all',false);break
 case 'mobile-menu':openMobile();break
 case 'mobile-close':closeMobile();break
 case 'clear':search.value='';search.focus();draw();break
 case 'agent':
  if(state.agent!==id){state.agent=id;save();toast('Prompts updated for '+id)}
  break
 case 'view':state.view=id;save();break
 case 'read':preview(p);break
 case 'favorite':
  state.stars=toggle(state.stars,id);save()
  if(activeModal==='read')$('.preview-bar').innerHTML=(p.topic?topicBadge(p):badge(p.cat))+favBtn(p)
  else document.querySelector('article[data-prompt="'+id+'"] [data-do="favorite"]')?.focus({preventScroll:true})
  break
 case 'more':actions(el,p);break
 case 'copy':copyText(body(p),[id],el);break
 case 'new':edit();break
 case 'edit':edit(p);break
 case 'duplicate':edit(p,true);break
 case 'cancel-edit':
  if(returnTo==='stack'&&(!dirty||confirm('Discard these edits and return to your stack?')))stack()
  else if(returnTo!=='stack')closeModal()
  break
 case 'hide':
  state.hidden.unshift(id)
  state.stack=state.stack.filter(k=>k!==id)
  save();toast(starterById.has(id)?'Prompt archived':'Moved to trash','restore','Undo',id);break
 case 'restore':
  state.hidden=state.hidden.filter(x=>x!==id);save()
  if(activeModal==='settings')backup()
  toast('Prompt restored');break
 case 'delete':
  if(!starterById.has(id)&&confirm('Permanently delete “'+title(p)+'”? This cannot be undone.')){
   purge(id);save();backup()
  }
  break
 case 'reset':
  if(confirm('Replace your edits with the original library prompt?')){
   state.items=state.items.filter(x=>x.id!==id)
   save();toast('Original prompt restored','read','View',id)
  }
  break
 case 'add':
  state.stack=toggle(state.stack,id)
  save()
  if(activeModal==='read')$('.dialog-foot .add').outerHTML=stackBtn(p)
  else document.querySelector('article[data-prompt="'+id+'"] [data-do="add"]')?.focus({preventScroll:true})
  toast(state.stack.includes(id)?'Added to stack':'Removed from stack','stack','View stack');break
 case 'preset':
 case 'recipe':{
  const ids=action==='recipe'?['browserqa','independent']:presets[Number(id)][2]
  if(ids.some(k=>state.hidden.includes(k))&&!confirm('This stack includes archived prompts. Restore them and continue?'))break
  state.stack=[...new Set([...state.stack,...ids])]
  state.hidden=state.hidden.filter(k=>!ids.includes(k));save();stack();break
 }
 case 'stack':stack();break
 case 'remove':changeStack(id,0);break
 case 'up':changeStack(id,-1);break
 case 'down':changeStack(id,1);break
 case 'clear-stack':
  if(confirm('Clear the stack and draft message? Your saved prompts will stay in the library.')){
   state.stack=[];state.goal='';save();closeModal();toast('Stack cleared')
  }
  break
 case 'save-stack':edit(null,false,combinedText());break
 case 'copy-stack':copyText(combinedText(),[...state.stack],el);break
 case 'guide':guide();break
 case 'backup':backup();break
 case 'export':exportFile();break
 case 'import':$('#load').click();break
 case 'clear-recent':state.recent=[];save();backup();toast('History cleared');break
 case 'close':closeModal();break
 }
})
dialog.addEventListener('cancel',e=>{e.preventDefault();closeModal()})
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()
})
document.addEventListener('keydown',e=>{
 if(dialog.open)return
 if(e.target.closest?.('#builder')&&e.target.matches('textarea,input,select'))return
 if(e.key==='Escape'){
  if(document.body.classList.contains('browsing'))closeMobile()
  if(document.activeElement===search){search.value='';draw();search.blur()}
 }
 if((e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&document.activeElement!==search)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){
  e.preventDefault()
  closeMobile()
  search.focus();search.select()
 }
})
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}})
window.addEventListener('storage',e=>{
 if(e.key!==key)return
 if(dialog.open||unable){unable=true;warn.hidden=false;return}
 try{
  state=e.newValue?validate(JSON.parse(e.newValue)):initial()
  older=e.newValue||'';render()
 }catch{unable=true;warn.hidden=false}
})
search.addEventListener('input',()=>{draw();window.scrollTo(0,0)})
$('#sort').addEventListener('change',e=>{state.sort=e.target.value;save()})
window.addEventListener('resize',()=>{if(innerWidth>940)closeMobile();if(menu.matches(':popover-open'))menu.hidePopover()})
window.addEventListener('scroll',()=>{if(menu.matches(':popover-open')&&Math.abs(scrollY-Number(menu.dataset.y))>3)menu.hidePopover()},{passive:true})

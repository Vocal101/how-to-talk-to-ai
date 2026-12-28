const plain=$('#plain'),generated=$('#generated'),intent=$('#intent')
const termPicker=$('#word-picker'),termInput=$('#word-picker input')
const reviewCheck=$('#review-check'),collapseBuilder=$('#collapse-builder')
const saveGenerated=$('#save-generated'),copyGenerated=$('#copy-generated')
let chosen=[],added=[],omitted=[],previousDraft=null,autoText='',lastAgent=state.agent
function rememberDraft(){
 previousDraft={input:plain.value,output:generated.value,added:[...added],omitted:[...omitted],review:reviewCheck.checked,mode:intent.value}
 $('#restore-builder').hidden=false
}
function undoDraft(){
 if(!previousDraft)return
 const d=previousDraft
 plain.value=d.input;added=d.added;omitted=d.omitted;reviewCheck.checked=d.review;intent.value=d.mode
 previousDraft=null
 $('#restore-builder').hidden=true
 refreshBuilder()
 generated.value=adapt(d.output)
 outputStatus()
}
function outputStatus(){
 const manual=generated.value!==autoText
 $('#regenerate').hidden=!manual
 saveGenerated.disabled=!generated.value.trim()
 if(!copyGenerated.dataset.busy)copyGenerated.disabled=saveGenerated.disabled
 $('#build-agent').textContent='Prompt for '+state.agent+(manual?' · Edited':'')
}
function adaptHeight(){
 plain.style.height='auto'
 plain.style.height=Math.min(170,Math.max(57,plain.scrollHeight+2))+'px'
 if($('#live-prompt').hidden)return
 generated.style.height='auto'
 generated.style.height=Math.max(160,Math.min(window.innerHeight*.4,generated.scrollHeight+2))+'px'
}
function updateBuilderAgent(){
 if(state.agent===lastAgent)return
 lastAgent=state.agent
 if(!plain.value.trim())return
 const manual=autoText!==generated.value?adapt(generated.value):null
 refreshBuilder()
 if(manual!==null){generated.value=manual;outputStatus()}
}
function refreshBuilder(){
 const raw=plain.value.trim()
 const active=Boolean(raw)
 $('#live-prompt').hidden=!active
 $('#suggestions').hidden=active
 $('#clear-builder').hidden=!plain.value
 if(!active){
  added=[];omitted=[];chosen=[];autoText=generated.value=''
  showPicker(false)
  adaptHeight()
  return
 }
 const ctx=taskContext(raw)
 const picked=matchTerms(raw,ctx)
 const ids=[...new Set([...picked.map(p=>p.id).filter(id=>!omitted.includes(id)),...added])]
 chosen=ids.map(id=>termById.get(id))
 $('#chosen-words').innerHTML=chosen.map(p=>'<button class="term-tag '+topics[p.topic][2]+'" title="'+esc(p.meaning)+'" data-drop="'+p.id+'" aria-label="Remove '+esc(p.title)+'">'+esc(p.title)+icon('x')+'</button>').join('')||'<span class="no-terms">No terms selected</span>'
 $('#auto-terms').hidden=!(added.length||omitted.length)
 if(!termPicker.hidden)showTermChoices()
 intent.options[0].textContent='Auto · '+modeNames[ctx.auto]
 intent.querySelector('[value=do]').disabled=ctx.protectedMode
 if(ctx.protectedMode&&intent.value==='do')intent.value='auto'
 const note=$('#builder-notice')
 note.textContent=ctx.protectedMode?'Your request asks to leave the project unchanged.':(!chosen.length&&!omitted.length?'Using a general brief. Name a specific problem or add a term for more technical detail.':'')
 note.hidden=!note.textContent
 const opts={mode:intent.value,agent:state.agent,review:reviewCheck.checked}
 autoText=buildTaskPrompt(adapt(raw),chosen,opts)
 generated.value=autoText
 outputStatus();adaptHeight()
}
function changeBuilder(){
 if(autoText!==generated.value&&generated.value)rememberDraft()
 refreshBuilder()
}
function showTermChoices(){
 const q=termInput.value.trim()
 const hits=q?lookup(q,'all'):terms
 const available=hits.filter(t=>!chosen.includes(t))
 $('#term-options').innerHTML=available.map(p=>'<button data-choose="'+p.id+'"><span><strong>'+esc(p.title)+'</strong><small>'+esc(p.problem)+'</small></span>'+icon('plus')+'</button>').join('')||'<p>No more matches. Try a different word.</p>'
 $('#term-options').scrollTop=0
}
function showPicker(open){
 termPicker.hidden=!open
 $('#pick-word').setAttribute('aria-expanded',String(open))
 if(open){termInput.value='';showTermChoices();termInput.focus()}
}
function setBuilderOpen(open){
 $('#build-form').hidden=!open
 collapseBuilder.setAttribute('aria-expanded',String(open))
 collapseBuilder.setAttribute('aria-label',(open?'Collapse':'Expand')+' prompt builder')
 if(open)adaptHeight()
}
function focusBuilder(){
 setBuilderOpen(true)
 plain.focus({preventScroll:true})
 $('#builder').scrollIntoView({block:'start'})
}
function useExample(index){
 plain.value=taskExamples[index][1]
 intent.value='auto';added=[];omitted=[]
 refreshBuilder();focusBuilder()
}
$('#suggestions').insertAdjacentHTML('beforeend',taskExamples.map(([name],i)=>'<button data-example="'+i+'">'+esc(name)+'</button>').join(''))
$('#builder').addEventListener('click',e=>{
 const button=e.target.closest('button')
 if(!button)return
 const {example,drop,choose}=button.dataset
 if(example!==undefined)useExample(+example)
 if(drop){
  rememberDraft()
  added=added.filter(id=>id!==drop)
  omitted.push(drop);refreshBuilder()
  $('#pick-word').focus({preventScroll:true})
 }
 if(choose){
  if(chosen.length>=10){toast('Remove a term to add another.');return}
  rememberDraft()
  omitted=omitted.filter(id=>id!==choose)
  added.push(choose);showPicker(false);refreshBuilder()
  $('#pick-word').focus({preventScroll:true})
 }
})
collapseBuilder.onclick=()=>setBuilderOpen($('#build-form').hidden)
$('#restore-builder').onclick=()=>{setBuilderOpen(true);undoDraft()}
$('#clear-builder').onclick=()=>{
 rememberDraft()
 plain.value=''
 reviewCheck.checked=false
 intent.value='auto'
 setBuilderOpen(true)
 refreshBuilder()
 plain.focus()
}
$('#regenerate').onclick=()=>{rememberDraft();refreshBuilder()}
$('#auto-terms').onclick=()=>{rememberDraft();added=[];omitted=[];refreshBuilder()}
$('#pick-word').onclick=()=>showPicker(termPicker.hidden)
$('#word-picker .ib').onclick=()=>{showPicker(false);$('#pick-word').focus()}
termInput.oninput=showTermChoices
termInput.onkeydown=e=>{
 if(e.key==='Enter'){e.preventDefault();$('#term-options button')?.click()}
}
$('#builder').addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!termPicker.hidden){e.preventDefault();showPicker(false);$('#pick-word').focus()}
 if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&!$('#live-prompt').hidden){
  e.preventDefault()
  copyGenerated.click()
 }
})
plain.addEventListener('beforeinput',()=>{
 if(autoText!==generated.value&&generated.value)rememberDraft()
})
plain.oninput=()=>{if(!plain.value.trim()){intent.value='auto';reviewCheck.checked=false}refreshBuilder()}
generated.oninput=outputStatus
intent.onchange=reviewCheck.onchange=changeBuilder
saveGenerated.onclick=()=>{
 const raw=plain.value.trim()
 const kind=taskFamily(taskContext(raw),chosen)
 const category=kind==='game'?'design':kind
 const name=cleanBrief(raw).split('\n')[0].replace(/[.?!]$/,'').slice(0,90)
 edit(null,false,generated.value,{category,name})
}
copyGenerated.onclick=async()=>{
 copyGenerated.dataset.busy='1'
 await copyText(generated.value,[],copyGenerated,'Prompt copied')
 setTimeout(()=>{delete copyGenerated.dataset.busy;outputStatus()},1300)
}
window.addEventListener('resize',()=>{if(!$('#builder').hidden)adaptHeight()})
render()
if(matchMedia('(pointer:fine)').matches&&document.activeElement===document.body)plain.focus({preventScroll:true})

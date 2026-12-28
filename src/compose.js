// The builder runs offline. Match complete phrases, individual symptoms and
// dictionary wording separately so a second request cannot drown out the first.
const taskExamples=[
 ['Floating feet','My character looks like he’s floating above the stairs and his feet slide when he walks. Keep the current animations.'],
 ['Generic website','Make my bakery website look less like an AI template. Make it easier to order on a phone.'],
 ['Game lighting','I want softer shadows in my game and the metal armor looks like shiny plastic. Keep it running at 60 FPS.'],
 ['Lost changes','When I edit a task it says saved, but my changes disappear when I refresh.']
]
const writingTask=/\b(?:write|draft|rewrite|compose|summarize|proofread|edit|create|craft|prepare|make)\b.{0,55}\b(?:emails?|letters?|essays?|stories|story|blog posts?|speeches|speech|article|headlines?|social posts?|paragraph|copywriting|newsletter|proposal|resume|captions?|messages?|post|podcast script)\b|\b(?:rewrite this|proofread|make this sound|summari[sz]e this)\b/
const webTask=/\b(?:websites?|web sites?|web ?apps?|web ?pages?|landing pages?|home ?pages?|sites?|checkout|sign ?up|dashboard|ecommerce|online store|online shop|navbar|browser|css|html|hero section|portfolio site|vibe cod\w*|ai slop|responsive layout|blog|web design|ui|ux|frontend|front end)\b/
const gameTask=/\b(?:games?|gameplay|game dev|gaming|character|avatar|player|fps|platformer|roblox|godot|unity|unreal|blender|three js|3d|2d|npc|enemies|sprites?|terrain|level design|pixel art|hitbox|jumping|animation|combat|collisions?|colliders?|grass|foliage|shadows?|reflections?|lighting|render|textures?|shader|mesh)\b/
const codeTask=/\b(?:apps?|software|code|bugs?|debug|errors?|server|api|database|data|scripts?|python|typescript|javascript|backend|crash\w*|test suite|cli|sync|repository|repo|codebase|program|function|file|sign in|login)\b/
const taskHints=[
 // A group's first term is the strongest lead. Other terms are plausible checks.
 [/(\b(?:float\w*|hover\w*|levitat\w*|gap|off the ground)\b.{0,60}\b(?:character|player|feet|foot|hero|avatar|ground|floor|terrain|stairs?|object|person|walking|npc|model|prop)\b|\b(?:character|feet|foot|hero|player|person|npc|avatar|model|objects?|props?)\b.{0,60}\b(?:float\w*|hover\w*|levitat\w*|off the ground|not touching|above the floor))/, 'contact collider ik'],
 [/\b(?:feet|foot|legs?|walking|character)\b.{0,45}\b(?:slope\w*|uneven|stairs?|steps?|hill|plant\w*|terrain|sink\w*)\b|\b(?:stairs?|slopes?|uneven)\b.{0,35}\b(?:feet|foot)\b/,'ik collider'],
 [/\b(?:feet|foot|walk\w*|run\w*|character)\b.{0,45}\b(?:slid\w*|skat\w*|slip\w*|moonwalk\w*)\b|\b(?:slid\w*|skating)\b.{0,30}\b(?:feet|foot|walk\w*)\b/,'root blend'],
 [/\b(?:shadow\w*|light\w*)\b.{0,45}\b(?:soft\w*|sharp\w*|harsh|hard|crisp|blur\w*|cut out|fake|realistic|natural)\b|\b(?:soft\w*|sharp\w*|harsh|crisp|hard|realistic|natural)\b.{0,25}\bshadows?\b/,'penumbra contact'],
 [/\bshadows?\b.{0,35}\b(?:detach\w*|float\w*|gap|disconnect\w*|separat\w*|acne|stripe\w*)\b|\b(?:gap|detached|floating)\b.{0,18}\bshadows?\b/,'bias contact'],
 [/\b(?:blocky|pixel\w*|jagged)\b.{0,22}\bshadows?\b|\bshadows?\b.{0,25}\b(?:blocky|jagged|pixel\w*)\b/,'mapres cascade'],
 [/\b(?:lighting|lights?|scene|room|interior|level)\b.{0,35}\b(?:realistic|flat|natural|lifeless|dark|cinematic|depth|dull|black|better)\b|\b(?:realistic|cinematic|better|natural|moody|flat|dramatic)\b.{0,30}\b(?:light\w*|scene|shadows?)\b/,'gi key ambient'],
 [/\b(?:god rays|sunbeams|sun rays|light shafts|rays of light|sunlight through|beams? of (?:light|sun)|volumetric)\b/,'fog sun'],
 [/\b(?:skin|ears?|wax)\b.{0,25}\b(?:plastic|realistic|fake|waxy)\b/,'sss rough'],
 [/\b(?:shiny|glossy|plastic|plasticky|plasticity|toy like|matte|glossiness|too reflective|wet looking)\b/,'rough pbr'],
 [/\b(?:metal\w*|steel|armor|armour|chrome|gold)\b.{0,45}\b(?:look\w*|reflection\w*|dull|shine|real|fake|paint)\b|\b(?:realistic|dull|shiny|plastic)\b.{0,25}\b(?:metal|steel|armor|armour)\b/,'metal rough probe'],
 [/\b(?:water|puddle\w*|lake|ocean|river|sea|pond)\b.{0,55}\b(?:natural|realistic|reflect\w*|fake|clear|waves?|mirror\w*)\b|\b(?:reflect\w*|realistic|clear)\b.{0,40}\b(?:water|puddle\w*|lake|ocean|river|sea|pond)\b/,'fresnel planar ssr'],
 [/\breflect\w*\b.{0,50}\b(?:disappear\w*|vanish\w*|camera|screen|move|missing|cut off|flicker\w*)\b/,'ssr probe'],
 [/\b(?:mirror|mirrors|mirrored floor)\b/,'planar'],
 [/\b(?:glass|transparent crystal)\b/,'refraction fresnel'],
 [/\b(?:model|3d asset|3d object|materials?|textures?)\b.{0,42}\b(?:realistic|real|fake|lifelike|cheap|flat|toy)\b|\b(?:realistic|lifelike)\b.{0,20}\b(?:3d models?|materials?|textures?)\b/,'pbr rough normal'],
 [/\b(?:stretched|warped|distorted|stretching)\b.{0,25}\btextures?\b|\btextures?\b.{0,35}\b(?:stretch\w*|warp\w*|distort\w*)\b/,'uv density seams'],
 [/\b(?:import\w*|export\w*)\b.{0,40}\b(?:model\w*|3d|blender|asset\w*)\b/,'gltf scale'],
 [/\b(?:stiff|robotic|jerky|awkward|snaps?|smooth\w*)\b.{0,26}\b(?:animation\w*|walk\w*|motion)\b|\banimation\w*\b.{0,33}\b(?:stiff|robotic|jerky|snaps?|smooth\w*)\b/,'keyframe blend'],
 [/\b(?:game\w*|player|character|controls?|movement|running)\b.{0,42}\b(?:slippery|floaty|clunky|sluggish|snappy|tight|responsiv\w*|ice|stop\w*)\b|\b(?:snapp\w*|tight\w*|better|responsive|smoother)\b.{0,17}\b(?:movement|controls?)\b/,'accel buffer'],
 [/\b(?:jump\w*)\b.{0,55}\b(?:late|edge|ledge|after|platform|fall\w*|forgiving)\b|\b(?:ledge|edge|late|platform)\b.{0,39}\bjump\w*\b/,'coyote'],
 [/\bjump\w*\b.{0,45}\b(?:early|before|land\w*|input|press\w*|ignor\w*)\b|\b(?:land\w*|early|miss\w*|ignor\w*)\b.{0,35}\bjump\w*\b/,'buffer'],
 [/\b(?:jumping|jumps?)\b.{0,32}\b(?:better|floaty|responsiv\w*|clunky|miss\w*|bad|mushy)\b|\b(?:better|more responsive|floaty)\b.{0,15}\bjumps?\b/,'jump coyote buffer'],
 [/\b(?:bullets?|projectiles?|arrows?)\b.{0,45}\b(?:through|miss\w*|fast|wall\w*)\b/,'ccd ray'],
 [/\b(?:attack\w*|combat|punch\w*|hits?|sword|fight\w*)\b.{0,50}\b(?:weight\w*|punch\w*|impact\w*|weak|juic\w*|satisfying|better|powerful)\b/,'hitstop frames hitbox'],
 [/\bcamera\b.{0,44}\b(?:through|walls?|clip\w*|obstruct\w*)\b/,'spring clip'],
 [/\bcamera\b.{0,45}\b(?:jerk\w*|twitch\w*|jitter\w*|shak\w*|smooth\w*|follow\w*)\b/,'dead interpolate'],
 [/\b(?:game\w*|fps|frame\w*|3d|level|performance|scene|render\w*)\b.{0,70}\b(?:slow\w*|lag\w*|stutter\w*|dip\w*|drop\w*|freez\w*|hitch\w*|choppy|smooth\w*|optimi\w*)\b|\b(?:low|bad|slow|unstable|better|improve|increase|optimi\w*|boost)\b.{0,30}\b(?:game|fps|performance|frame rate)\b|\b\d{2,3}\s?fps\b/,'frame'],
 [/\b(?:lots of|many|thousands of|a ton of|forest|dense|hundreds of)\b.{0,26}\b(?:trees?|enemies|grass|models?|props?|instances?|objects?)\b/,'instance draw lod'],
 [/\b(?:ai slop|ai generated|ai built|ai made|like ai|vibe cod\w*|vibecod\w*|generic|template\w*|cookie cutter|clutter\w*|cheap|unprofessional|more premium|more professional|dated|modern\w*)\b/,'hierarchy type spacing'],
 [/\b(?:websites?|sites?|landing page|homepage|home page|online store|portfolio|web app|dashboard)\b/,'hierarchy breakpoint'],
 [/\b(?:landing page|sign ups?|order online|call to action|get more sales|checkout|conversio\w*|bookings?|buy button)\b/,'cta hierarchy'],
 [/\b(?:booking|buy|order|purchase|subscribe)\b.{0,22}\b(?:phone|mobile|easier|button)\b/,'cta breakpoint'],
 [/\b(?:feet|character|player|figure|person|npc|avatar|legs?|walking|walk)\b.{0,45}\b(?:through|into|stuck|clip\w*|sink\w*)\b.{0,18}\b(?:walls?|ground|doors?|stairs?|objects?|floor|terrain)\b/,'collider'],
 [/\b(?:legs?|feet|shoes?)\b.{0,35}\b(?:ground|floor|stairs?|step|terrain)\b/,'ik collider'],
 [/\b(?:natural|realistic|real|better|accurate|dynamic|light\w*)\b.{0,40}\breflections?\b|\breflections?\b.{0,25}\b(?:realistic|natural|missing|better)\b/,'probe rough'],
 [/\b(?:my game|world|3d scene|level)\b.{0,25}\b(?:look|visuals?|graphics)\b.{0,30}\b(?:amazing|better|awesome|improve|realistic|nicer|beautiful|cinematic)\b/,'gi pbr key'],
 [/\b(?:grass|leaves|foliage|vegetation)\b.{0,30}\b(?:fake|natural|realistic|plastic)\b/,'pbr instance'],
 [/\b(?:gameplay|game|combat)\b.{0,35}\b(?:fun|boring|addictive|repetitive|engaging)\b/,'loop'],
 [/\b(?:speed up|slow|lag\w*)\b.{0,40}\bsearch\b/,'debounce race'],
 [/\b(?:buggy|crash\w*|freezing|stops working)\b/,'repro regress'],
 [/\b(?:made|built|generated|designed|written) by ai\b/,'hierarchy type spacing'],
 [/\b(?:mobile|phones?|tablets?|smaller screens?|width\w*|horizontal scroll|responsive|overflows?)\b/,'breakpoint'],
 [/\b(?:accessible|accessibility|a11y|wcag|screen readers?)\b/,'semantic focus contrast'],
 [/\b(?:web\w*|sites?|page|app|loading|layout)\b.{0,36}\b(?:jump\w*|shift\w*|mov\w* around)\b/,'cls'],
 [/\b(?:web\w*|site|page|dashboard|load\w*)\b.{0,44}\b(?:lag\w*|slow\w*|speed|faster|performance|forever|long time)\b|\b(?:faster|slow|speed up|optim\w*)\b.{0,22}\b(?:page|site|website|loading)\b/,'lcp inp cls'],
 [/\b(?:disappear\w*|reset\w*|lost|los\w*|forget\w*|save\w*|gone|vanish\w*|keep|remember\w*)\b.{0,56}\b(?:refresh\w*|reload\w*|reopen\w*|restart\w*|data|changes?|draft\w*)\b|\b(?:refresh\w*|reload\w*|restart\w*|reopen\w*|changes?|data)\b.{0,45}\b(?:disappear\w*|forget\w*|reset\w*|gone|lost|save\w*|vanish\w*)\b/,'persist'],
 [/\b(?:twice|duplicate\w*|double click\w*|two orders|double submit\w*|double charge\w*)\b/,'idem transaction'],
 [/\bsearch\w*\b.{0,45}\b(?:wrong|old|new|latest|typing|keystroke|slow|lag\w*|stale|request\w*)\b/,'race debounce'],
 [/\b(?:fake|mock|hardcoded|hard coded|placeholder)\s+(?:data|numbers|orders|metrics|stats)|\b(?:dummy data|demo data)\b/,'mock contract'],
 [/\b(?:roles?|users?|admins?|user accounts?|permissions?)\b.{0,40}\b(?:access|only|permission\w*|edit|other|protected|admin|signed in)\b/,'auth'],
 [/\b(?:broken|dead|unresponsive|non functional)\s+(?:buttons?|links?|controls?)|\b(?:button|links?|click\w*)\b.{0,30}\b(?:nothing|doesnt work|broken|do not work|wont work)\b/,'e2e affordance'],
 [/\b(?:fix|reproduce|debug|track down|solve)\b.{0,35}\b(?:bugs?|errors?|crash\w*|regression)\b/,'repro regress']
]
const termKey=p=>p.id.slice(5)
const getWord=k=>termById.get('word-'+k)
const termLabels=terms.map(p=>[p,normalizeText(p.title),normalizeText(p.problem)])
const taskNoise=new Set('go going need trying could would should seem really actually kind just sorta something using making add build create change turn please work project ive im help problems issue regarding do improve update doing functionality stuff thing things keep dont able still fix way much better right now working'.split(' '))
const weakSignal=new Set('game player character model 2d 3d app website web page code software data bad different show show me screen user text see new good file problem thing object level move game run play better place project button mobile phone design work use site'.split(' '))
const genericTerms=new Set(['exposure','base','key','fill','root','blend','frames','type','mapres','spec','frame','grade','loop','cache','draw','dead','emit','sun','skin','cam','shadow','scale','hard','block','store','tile','mock','contract','path'])
const hasWord=(s,phrase)=>(' '+s+' ').includes(' '+phrase+' ')
function taskContext(raw){
 const norm=normalizeText(raw)
 const writing=writingTask.test(norm)
 const research=/\b(?:research|sources for|find sources|look up|literature review|compare prices)\b/.test(norm)
 const site=webTask.test(norm)
 const game=gameTask.test(norm)||/\b(?:feet|legs?|walking|walk)\b.{0,45}\b(?:ground|stairs?|walls?|floor)\b/.test(norm)
 const code=codeTask.test(norm)
 const protectedMode=/\b(?:read only|just tell me|dont do anything|no (?:code |file |project )?(?:changes?|edits?|implementation)|without (?:making )?(?:any )?(?:changes|edits|writing code))\b/.test(norm)||
  /\b(?:dont|do not|never|without|avoid)\s+(?:(?:actually|directly|yet|making|make|any|file|code|real|project|source|the|a)\s+){0,3}(?:changes?|edits?|modify|modifying|changing|editing|implementation|implement|touch|touching|writing code|write code)(?: (?:anything|it|any(?: files)?|(?:my |the )?(?:codebase|files?|code|repository|project)|yet|at all|directly))?(?:$| (?:just|only|and|until|before|first|please)\b)/.test(norm)
 const advice=/^(?:could you |can you |please )?(?:explain|teach|tell me|how (?:do|can|does|could|would|should)|what (?:is|are|does|would)|why (?:is|are|do|does)|help me understand|walk me through)\b/.test(norm)
 const plan=/\b(?:plan only|make (?:me )?a plan|implementation plan|plan (?:this|how|for|out)|give me a plan|propose a plan|draft a plan|plan first|just plan)\b/.test(norm)||/^(?:(?:please|help me|can you|could you) )?plan\b/.test(norm)
 const review=/\b(?:audit|inspect|critique|review|double check|check for|look for problems|evaluate)\b/.test(norm)&&!/\b(?:fix|resolve|implement|make changes|correct|patch|rebuild|redesign|improve)\b/.test(norm)
 const auto=plan?'plan':advice?'explain':protectedMode||review?'review':'do'
 return {norm,writing,research,site,game,code,auto,protectedMode}
}
function matchTerms(raw,context=taskContext(raw)){
 const {norm,writing,research,site,game,code}=context
 if(!norm)return []
 const scores=new Map()
 const eligible=(p)=>{
  if(!game&&/\b(?:ground|wall|floor|stairs?)\b/.test(norm)&&['collider','ik'].includes(termKey(p)))return true
  if(p.topic==='ux')return !game||site
  if(p.topic==='code')return !game||site||code||['persist','auth','regress','repro','e2e'].includes(termKey(p))
  return game||!(site||code)
 }
 const offer=(p,score)=>{
  if(p&&score>0)scores.set(p.id,Math.max(scores.get(p.id)||0,score))
 }
 const clauses=raw.split(/[\n.!?;,]+|\b(?:and also|and|plus|but|also|while)\b/i).map(normalizeText).filter(Boolean)
 const active=clauses.filter(s=>!/\b(?:dont touch|do not touch|leave alone|without (?:altering|touching|changing|using)|dont (?:change|use|edit)|do not (?:change|use|edit)|keep .+ unchanged)\b/.test(s))
 const positive=(active.length?active.join(' '):norm).replace(/\b(?:without|dont|do not) (?:using|use|touching|changing|change|modify|editing)\b.*$/,'').trim()
 const tokens=wordTokens(positive).filter(w=>!taskNoise.has(w))
 for(const [p,label,problem] of termLabels){
  const exact=norm===label||norm===problem
  if(exact){offer(p,300);continue}
  if(!eligible(p)||writing||research)continue
  const simple=normalizeText(p.title.split(' (')[0])
  if(hasWord(positive,label)||hasWord(positive,problem)||simple.length>4&&hasWord(positive,simple)){
   if(simple.includes(' ')||!genericTerms.has(termKey(p))&&simple.length>4)offer(p,119)
  }
  const abbrev=p.title.match(/\(([A-Z0-9]{2,})\)$/)?.[1]
  if(abbrev&&hasWord(positive,abbrev.toLowerCase()))offer(p,125)
 }
 if(writing||research)return [...scores].map(([id])=>termById.get(id))
 for(const [rule,keys] of taskHints){
  if(!rule.test(positive))continue
  if(keys==='breakpoint'&&!site&&!/\b(?:layout|button|tap|menu|navigation|design|screen width|desktop|smaller screens?|overflow|responsive|scroll)\b/.test(positive))continue
  if(keys==='hierarchy breakpoint'&&/\b(?:load\w*|slow\w*|speed|performance|refresh|sav\w*|data|crash\w*|error\w*|bug\w*|login|broken|double click)\b/.test(positive))continue
  if(keys==='hierarchy type spacing'&&!site&&!/\b(?:ui|web|design|redesign|layout|brand|interface|slop|template)\b/.test(positive))continue
  if(keys==='penumbra contact'&&!/\bshadows?\b/.test(positive))continue
  if(keys==='gi key ambient'&&/\b(?:character|weapon|props?)\b/.test(positive)&&!/\b(?:lights?|lighting|scene|room)\b/.test(positive))continue
  keys.split(' ').forEach((k,index)=>{
   const p=getWord(k)
   if(eligible(p)){
    if(k==='penumbra'&&/\b(?:pixelated|detach\w*|shadow bias)\b/.test(positive))return
    if(k==='spring'&&!/\bcamera\b/.test(positive))return
    if(index===2&&k==='ik'&&!/\b(?:character|player|feet|foot|npc|avatar|stairs|legs|person)\b/.test(positive))return
    if(k==='ik'&&/\b(?:stairs|slopes?|uneven)\b/.test(positive))offer(p,108)
    else offer(p,100-index*14)
   }
  })
 }
 // Weigh distinctive words in short clauses. Use a higher threshold for
 // incidental matches in long descriptions. All 128 terms participate.
 for(const piece of [...active,positive].slice(0,36)){
  const keys=wordTokens(piece).filter(w=>!taskNoise.has(w))
  if(!keys.length)continue
  const specific=keys.filter(w=>!weakSignal.has(w)&&w.length>=3)
  if(!specific.length)continue
  const candidates=[]
  for(const p of terms){
   if(!eligible(p))continue
   if(termKey(p)==='spring'&&!/\b(?:camera|view|third person)\b/.test(positive))continue
   if(termKey(p)==='breakpoint'&&!site&&!/\b(?:layout|button|screen|responsive|design|menu|desktop|web|scroll)\b/.test(positive))continue
   const [name,symptom,aliases]=searchIndex.get(p.id)
   const inField=w=>name.includes(w)||symptom.includes(w)||aliases.includes(w)
   const found=keys.filter(inField)
   const strong=specific.filter(inField)
   if(!strong.length)continue
   const one=keys.length===1&&specific[0].length>=4&&name.includes(specific[0])
   if(!one&&found.length<2)continue
   if(!one&&strong.length===1&&found.length===2&&keys.length>5)continue
   const pts=found.length*6+strong.length*7+strong.filter(w=>name.includes(w)).length*6+strong.filter(w=>symptom.includes(w)).length*3
   candidates.push([p,pts])
  }
  candidates.sort((a,b)=>b[1]-a[1])
  const [best,lead]=candidates[0]||[]
  if(best&&(lead>=26||tokens.length===1))offer(best,Math.min(94,lead+39))
 }
 // A clear domain is better than forcing an unrelated technical suggestion.
 if(!scores.size&&tokens.length){
  const subject=positive
  const byIntent=[
   [/\b(?:game feel|platformer|player controls|character controller)\b/,'accel coyote buffer'],
   [/\b(?:water|reflections?)\b/,'fresnel probe'],
   [/\b(?:shadows?)\b/,'contact penumbra'],
   [/\b(?:lighting|lights?)\b/,'key gi'],
   [/\b(?:3d model|3d asset|mesh)\b/,'mesh pbr'],
   [/\b(?:game|games|video game)\b/,'loop blockout'],
   [/\b(?:ui|interface|app layout|dashboard|web design)\b/,'hierarchy spacing'],
   [/\b(?:debug|fix|broken|crash|error)\b/,'repro regress']
  ]
  const fallback=byIntent.find(([rx])=>rx.test(subject))
  if(fallback&&(game||site||code))for(const id of fallback[1].split(' '))if(eligible(getWord(id)))offer(getWord(id),50)
 }
 return [...scores].sort((a,b)=>b[1]-a[1]).filter((pair,i,all)=>pair[1]>=Math.min(all[0][1]*.65,75)).slice(0,4).map(([id])=>termById.get(id))
}
function taskFamily(context,chosen){
 if(context.writing)return 'writing'
 if(context.research)return 'research'
 const has=group=>chosen.some(p=>group.includes(p.topic))
 if(context.site&&!context.game&&!has(['code']))return 'website'
 if(has(['ux']))return 'website'
 if(has(['lighting','materials','models','rig','camera','feel','world','performance']))return 'game'
 if(has(['code'])||context.code)return 'coding'
 if(context.game)return 'game'
 if(/\b(?:logo|brand|design|illustration|poster|visual|graphic|flyer|redesign)\b/.test(context.norm))return 'design'
 return 'general'
}
const taskPhrases=[
 [/^(?:i(?:’|')?m trying to|i am trying to|i would like (?:you )?to|i(?:’|')d like (?:you )?to|i want (?:you )?to|i need (?:you )?to|help me|can (?:you|we)|could (?:you|we)|would you|please)\s+(?:please\s+)?/i,''],
 [/\b(?:kinda|kind of|sort of|really)\s+(?=(?:make|fix|improve|want|need)\b)/gi,''],
 [/\bmake (?:the |my )?shadows (?:look |feel |a little |a bit )*(?:softer|less harsh|less sharp)\b/i,'soften the edges of the cast shadows'],
 [/\bmake (?:the |my )?(?:site|website|page) (?:look |feel )?(?:less generic|less like (?:an? )?ai (?:template|slop)|less ai generated)\b/i,'give the website a distinctive visual hierarchy and a consistent design language']
]
function cleanBrief(raw){
 const original=raw.trim()
 let s=original.replace(/^(?:(?:okay|ok|hey|so)[, ]+)+/i,'')
 for(const [rule,repl] of taskPhrases)s=s.replace(rule,repl)
 if(!s.trim())s=original
 if(/^(make|design|build|create|change|add|fix|write|give|improve|turn|update|soften|help|find|review|audit|explain|plan|remove|draft|compare|research|test|check|implement|optimi[sz]e|show)\b/i.test(s))s=s.replace(/\?$/,'')
 s=s.trim()
 return s[0].toUpperCase()+s.slice(1)+(/[.?!…:;)\]}>\x60]$/.test(s)||/\n/.test(s)?'':'.')
}
const modeNames={do:'Complete task',review:'Review only',explain:'Explain',plan:'Plan only'}
const technicalBrief={
 'contact':'Check actual ground clearance before adjusting contact shadows. Keep them tight at the point of contact and stable as the camera moves.',
 'ik':'Check foot placement on slopes and steps. Use inverse kinematics only during planted steps, with bounded hip correction and a clean blend back to the original clip.',
 'collider':'Overlay the collision shape on the mesh and verify the foot offset and step clearance before moving any geometry.',
 'root':'Compare stride length and controller velocity against root motion. Keep each planted foot stationary in world space and avoid applying movement twice.',
 'penumbra':'Match the penumbra to the apparent light size and the distance between caster and receiver. Keep contact edges tight and tune the falloff away from the object.',
 'rough':'Separate roughness by material and wear. Compare the width and intensity of highlights under one moving light so the surfaces read as different materials.',
 'metal':'Check metalness for exposed metal, paint and corrosion separately. Verify there is a suitable environment to reflect before adjusting the base color.',
 'pbr':'Validate the base color, roughness, metalness and normal inputs under neutral lighting before compensating with post-processing.',
 'hierarchy':'Organize content around the visitor’s main decision. Give the primary action a clear visual priority and remove decorative competition.',
 'type':'Choose a consistent type scale for headings, body text and controls. Check line length and long headings at narrow widths.',
 'spacing':'Use a consistent spacing scale and shared alignment lines. Group related controls and separate unrelated sections.',
 'breakpoint':'Set responsive breakpoints where content stops fitting. Check narrow phones, desktop and the widths between them for overflow and cramped targets.',
 'frame':'Profile a repeatable scene. Separate CPU and GPU time, identify the worst spikes and compare typical and 95th-percentile frame times under the same conditions.',
 'persist':'Trace the write and reload paths to the intended storage layer. Confirm success only after a real save and preserve the draft if a write fails.',
 'buffer':'Keep a short, tunable buffer for an early press. Consume each input once when it becomes valid and expire stale presses.',
 'coyote':'Allow a short, tunable grace period after leaving a ledge. Consume the jump once and prevent accidental extra jumps.'
}
const checksByTask={
 website:'Verify the main journey in a real browser on mobile and desktop. Check keyboard access and the visible result, then identify any remaining gaps.',
 coding:'Verify a representative case and a failure case. Run the relevant checks and report what passed, what changed and anything you could not test.',
 game:'Test the result in motion on the target platform. Compare the same scene before and after, including a difficult case, and flag any performance tradeoff.',
 writing:'Return a ready-to-use draft in the requested voice and format. Keep names, numbers and dates accurate. Flag missing facts instead of inventing them.',
 research:'Use primary sources where available. Link each deciding claim to its source, check dates and call out conflicting evidence or uncertainty.',
 design:'Check the result at its intended size and in context. Deliver the finished work and identify any assets or details that still need confirmation.',
 general:'Deliver the finished result in the requested format. Check it against my requirements and flag any missing information that affects the outcome.'
}
function buildTaskPrompt(raw,chosen,options={}){
 const input=raw.trim()
 if(!input)return ''
 const cx=taskContext(input)
 const family=taskFamily(cx,chosen)
 const mode=cx.protectedMode&&options.mode==='do'?cx.auto:modeNames[options.mode]?options.mode:cx.auto
 const lead={
  do:{game:'implement and test this in the project’s engine. Preserve the existing art direction and respect the target hardware.',website:'implement this around the site’s real content, audience and primary user journey.',coding:'inspect the current implementation and make the smallest complete change that meets this request.',writing:'write for the intended reader and lead with the point that matters to them.',research:'investigate the question below and give me a defensible answer.',design:'develop a visual direction grounded in the audience and purpose.',general:'complete the following task and preserve the constraints I’ve specified.'}[family],
  review:'review the following without editing files or changing the project. Report only what you can substantiate.',
  explain:'explain the following in plain language. Define the technical terms as you go and leave the project unchanged.',
  plan:'create a practical plan for the following request. Stop before implementation and leave the project unchanged.'
 }[mode]
 const agent=options.agent||'Codex'
 const goal=cleanBrief(input)
 const direct=mode==='do'&&/^(?:make|design|build|create|change|add|fix|write|give|improve|turn|update|soften|help|find|remove|draft|compare|research|test|implement|optimi[sz]e|speed up|replace|rewrite)\b/i.test(goal)
 const sections=direct?[agent+', '+goal[0].toLowerCase()+goal.slice(1)]:[agent+', '+lead,goal]
 const directives=chosen.map(p=>{
  const id=termKey(p)
  if(mode==='review')return '• '+p.title+' — '+p.meaning+' Check for evidence in this project before reporting a problem.'
  if(mode==='plan')return '• '+p.title+' — '+p.meaning
  if(mode==='explain')return '• '+p.title+' — '+p.meaning
  return '• '+p.title+' — '+(technicalBrief[id]||p.body)
 })
 if(directives.length)sections.push(({review:'Investigate these possibilities against the actual evidence.',plan:'Consider these techniques where they fit the brief.',explain:'Relate these concepts to my example and clarify their limits.',do:'Check the following in the current project and apply only the changes that fit.'})[mode]+'\n'+directives.join('\n'))
 if(family==='website'&&/\b(?:ai slop|like ai|ai generated|generic|vibe cod\w*|vibecod\w*|template\w*|ai built|ai template)\b/.test(cx.norm)&&mode!=='explain'){
  sections.push('Look for interchangeable hero copy, repeated card grids, excessive badges, unsupported claims, mock data and buttons that do nothing. Distinguish real usability problems from intentional styling. Keep the parts that already serve the audience.')
 }
 const selected=key=>chosen.some(p=>termKey(p)===key)
 let finish=checksByTask[family]
 if(family==='game'){
  if(selected('ik')||selected('root')||selected('collider')&&selected('contact'))finish='Show the same walk cycle on flat ground, stairs and a slope. Verify planted feet stay grounded without sliding and that jumps still clear the ground.'
  else if(selected('frame'))finish='Repeat the same route at the same resolution and quality settings. Report the measured change, the remaining bottleneck and any tradeoff in visual quality.'
  else if(selected('coyote')||selected('buffer'))finish='Test presses just before, inside and just after each allowed window. Confirm one press produces at most one jump and check more than one frame rate.'
  else if(chosen.some(p=>['lighting','materials'].includes(p.topic)))finish='Compare matched before-and-after views with the same camera and exposure. Check the result in motion and report the frame-time cost. Flag anything you could not test.'
 }
 if(selected('persist')&&family==='coding')finish='Save an example, reload, reopen the app and check the exact value. Simulate a failed write with test data and add a regression test for the original issue.'
 const check=mode==='review'?'Rank findings by impact. For each, include the location, evidence, reproduction steps where relevant and the smallest recommended fix. Separate confirmed problems from untested assumptions.':mode==='plan'?'Order the steps by dependency. Include the tradeoffs, acceptance criteria and a concrete test for each outcome. Call out decisions that need my input.':mode==='explain'?'Use a concrete example and show how to tell which explanation applies. End with the first thing I should check.':finish
 sections.push(check)
 if(options.review)sections.push('Ask a separate read-only reviewer to compare the result with my original brief. Wait for evidence and verify each finding. '+(mode==='do'?'Correct confirmed issues within scope and recheck them. ':'Keep this pass read-only. ')+'If no separate reviewer is available, clearly identify any self-review.')
 return sections.join('\n\n')
}

(()=>{
const memberPhotos={
  "images/golden-age.jpg": "images/member-golden.webp",
  "images/transformation.jpg": "images/member-transformation.webp"
}
function safePhoto(path){
 if(Object.hasOwn(memberPhotos,path))return memberPhotos[path]
 if(/^images\/[a-z0-9_-]+\.(jpg|png|webp)$/i.test(path)||/^https:\/\/ykhlxlquougnxmmwlkhx\.supabase\.co\/storage\/v1\/object\/public\/fury-media\/[a-z0-9-]+\.jpg$/i.test(path))return esc(path)
 return 'images/logo.webp'
}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const cta=(x,label)=>'<a class="btn fill" href="#" data-wa="Hi Fury Fitness, I am interested in '+esc(x.name)+'.">'+label+'</a>'
const photo=x=>x.photo?'<img loading="lazy" class="program-photo" src="'+safePhoto(x.photo)+'" alt="">':''
function price(x){
 const details=(x.details||'').replace(/^\+?\s*GST\s*[^\w]*/i,'').replace(/lowest cost per month/i,'Annual membership')
 return '<div class="card price rv'+(x.best?' pop':'')+'">'+(x.best?'<em>POPULAR</em>':'')+'<small>'+esc(x.name)+'</small><p>'+esc(details)+'</p>'+cta(x,'Enquire')+'</div>'
}
function program(x){
 const options=(x.options??x.rates?.map(r=>r.label)??[]).filter(Boolean)
 const actions=options.length?options.map(label=>'<div class="option-line"><span>'+esc(label)+'</span>'+cta({name:x.name+' ('+label+')'},'Enquire')+'</div>').join(''):cta(x,'Enquire')
 return '<article class="card pk rv"><div class="'+(x.photo?'program-intro':'')+'">'+photo(x)+'<div><div class="tgs">'+(x.tag?'<small class="tg">'+esc(x.tag)+'</small>':'')+'</div><h3>'+esc(x.name)+'</h3></div></div><ul>'+(x.details||'').split('\n').filter(Boolean).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul><div class="enquiries">'+actions+'</div></article>'
}
function coachId(x,i){
 return ['manikandan','jothi-priya','christopher-raj'].includes(x.profile)?x.profile:'trainer-'+i
}
function portraits(x){
 const list=(x.photos||[x.photo]).filter(Boolean).slice(0,4)
 if(!list.length)return ''
 const slides=list.map((src,i)=>'<a href="'+safePhoto(src)+'" target="_blank" rel="noopener" '+(i?'hidden':'')+'><img class="program-photo" loading="lazy" src="'+safePhoto(src)+'" alt="'+esc(x.name)+' photo '+(i+1)+'" style="display:block;height:100%;max-height:none;object-fit:contain"></a>').join('')
 const controls=list.length<2?'':'<div style="display:flex;justify-content:center;gap:6px;margin-top:8px">'+list.map((_,i)=>'<button type="button" data-slide="'+i+'" aria-label="Photo '+(i+1)+'">'+(i+1)+'</button>').join('')+'<button type="button" data-toggle></button></div>'
 return '<div class="portraits"><div style="aspect-ratio:4/5;max-height:420px;display:grid;grid-template-rows:minmax(0,1fr);background:#111;border-radius:10px;overflow:hidden;margin:auto">'+slides+'</div>'+controls+'</div>'
}
function startSlides(){
 document.querySelectorAll('.portraits').forEach(box=>{
  const toggle=box.querySelector('[data-toggle]')
  if(!toggle)return
  const slides=box.querySelectorAll('a'),buttons=box.querySelectorAll('[data-slide]')
  let current=0,timer,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
  function show(i){
   current=i
   slides.forEach((a,j)=>{a.hidden=i!==j;a.style.display=i===j?'block':'none'})
   buttons.forEach((b,j)=>{
    b.setAttribute('aria-pressed',String(i===j))
    b.style.background=i===j?'#ffda60':'#222'
    b.style.color=i===j?'#000':'white'
   })
  }
  function play(){
   clearInterval(timer)
   toggle.textContent=paused?'Play':'Pause'
   if(!paused)timer=setInterval(()=>{
    if(!box.isConnected)return clearInterval(timer)
    if(!document.hidden)show((current+1)%slides.length)
   },2000)
  }
  box.querySelectorAll('button').forEach(b=>b.style.cssText='min-width:36px;min-height:38px;border:0;border-radius:6px;background:#222;color:white;padding:6px;cursor:pointer')
  buttons.forEach((b,i)=>b.onclick=()=>{show(i);paused=true;play()})
  toggle.onclick=()=>{paused=!paused;play()}
  show(0);play()
 })
}
function trainer(x,i){
 const facts=[x.highlights,x.experience].filter(Boolean).join('\n').split('\n').filter(Boolean)
 return '<article class="profile-row" id="'+coachId(x,i)+'">'+portraits(x)+'<div><small class="role">'+esc(x.role)+'</small><h2>'+esc(x.name)+'</h2><strong>'+esc(x.specialty)+'</strong><p>'+esc(x.details)+'</p>'+
 (facts.length?'<ul>'+facts.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'')+
 (x.expertise?'<p><b>Specialities</b><br>'+esc(x.expertise)+'</p>':'')+cta(x,'Enquire')+'</div></article>'
}
function honours(rows=[]){
 return rows.map(x=>'<li>'+(x.photo?'<a href="'+safePhoto(x.photo)+'" target="_blank" rel="noopener" aria-label="View full image for '+esc(x.name)+'"><img src="'+safePhoto(x.photo)+'" alt="'+esc(x.name)+'" loading="lazy" style="display:block;width:100%;max-height:380px;object-fit:contain;border-radius:10px;margin-bottom:14px;background:#101010"></a>':'')+'<strong>'+esc(x.name)+'</strong><p>'+esc(x.details)+'</p></li>').join('')
}
function getBlocks(db){
 const blocks={
 count:db.packages.length,
 serviceNames:db.packages.map(x=>x.name),
 memberships:db.memberships.filter(x=>!x.trial).map(price).join(''),
 trials:db.memberships.filter(x=>x.trial).map(price).join(''),
 cards:db.packages.map(x=>'<article class="card rv">'+photo(x)+'<div class="in"><h3>'+esc(x.name)+'</h3><p>'+esc(x.summary)+'</p>'+cta(x,'Enquire')+'</div></article>').join(''),
 packages:db.packages.map(program).join(''),
 options:[...db.packages,...db.trainers].map(x=>'<option>'+esc(x.name)+'</option>').join(''),
 trainers:db.trainers.map(trainer).join(''),
 coachLinks:db.trainers.map((x,i)=>'<a href="#'+coachId(x,i)+'">'+esc(x.role)+'</a>').join(''),
 achievements:honours(db.achievements),
 certifications:honours(db.certifications)

 }
 for(const key of ['racks','cardio','weights','strength','cables','entry']){
 blocks[key]=db.gallery.filter(x=>x.category===key).map(x=>'<a href="'+safePhoto(x.photo)+'"><img src="'+safePhoto(x.photo)+'" alt="'+esc(x.name)+'" loading="lazy"></a>').join('\n')
 }
 return blocks
}
async function refresh(){
 const db=await FuryCloud.read()
 const blocks=getBlocks(db)
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_COMMENT)
 const starts=[]
 while(walker.nextNode())if(walker.currentNode.data.startsWith('start-'))starts.push(walker.currentNode)
 for(const start of starts){
  const key=start.data.slice(6)
  let end=start.nextSibling
  while(end&&!(end.nodeType===8&&end.data==='end-'+key))end=end.nextSibling
  if(!end||!(key in blocks))continue
  const range=document.createRange()
  range.setStartAfter(start);range.setEndBefore(end)
  const fragment=range.createContextualFragment(String(blocks[key]))
  fragment.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa))
  fragment.querySelectorAll('.rv').forEach(el=>el.classList.add('in'))
  range.deleteContents()
  end.before(fragment)
 }
 startSlides()
 document.dispatchEvent(new CustomEvent('fury-services',{detail:{names:blocks.serviceNames,entries:db.services}}))
 document.dispatchEvent(new CustomEvent('fury-content',{detail:{plans:db.memberships.filter(x=>!x.trial).map(x=>x.name)}}))
}
if(typeof module!=='undefined')module.exports=getBlocks
else refresh().catch(err=>console.warn('Showing the saved site copy.',err.message))
})()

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
function trainer(x,i){
 const id=x.profile==='christopher-raj'?x.profile:'trainer-'+i
 const credentials=(x.experience||'').split('\n').filter(Boolean).map(t=>'<li>'+esc(t)+'</li>').join('')
 return '<article class="profile-row" id="'+id+'">'+photo(x)+'<div><h2>'+esc(x.name)+'</h2><strong>'+esc(x.specialty)+'</strong><p>'+esc(x.details)+'</p><ul>'+credentials+'</ul>'+cta(x,'Enquire')+'</div></article>'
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
 trainers:db.trainers.filter(x=>!['manikandan','jothi-priya'].includes(x.profile)).map(trainer).join('')

 }
 for(const key of ['racks','cardio','weights','strength','cables','entry']){
 blocks[key]=db.gallery.filter(x=>x.category===key).map(x=>'<a href="'+safePhoto(x.photo)+'"><img src="'+safePhoto(x.photo)+'" alt="'+esc(x.name)+'" loading="lazy"></a>').join('\n')
 }
 return blocks
}
async function refresh(){
 const db=await FuryCloud.read()
 for(const id of ['manikandan','jothi-priya']){
  const article=document.querySelector('article#'+id)
  if(!article)continue
  const link=document.querySelector('.coach-links a[href="#'+id+'"]')
  const coach=db.trainers.find(x=>x.profile===id)
  if(!coach){article.remove();link?.remove();continue}
  const title=article.querySelector('h1,.coach-name'),oldName=title.textContent
  title.textContent=coach.name
  if(link)link.textContent=coach.name
  article.querySelector('.roles').replaceChildren(...coach.specialty.split(' · ').map(role=>{
   const span=document.createElement('span');span.textContent=role;return span
  }))
  const button=article.querySelector('[data-wa]')
  button.textContent='Train with '+coach.name
  button.dataset.wa=button.dataset.wa.replace(oldName,()=>coach.name)
  button.href=wa(button.dataset.wa)
  const bio=article.querySelector('.intro > div')
  bio.querySelectorAll('p').forEach(el=>el.remove())
  for(const text of [coach.details,coach.experience].filter(Boolean).join('\n').split('\n').filter(Boolean)){
   const para=document.createElement('p');para.textContent=text;bio.append(para)
  }
  if(coach.photo)bio.insertAdjacentHTML('afterbegin',photo(coach))
  article.querySelectorAll('p:not(.roles)').forEach(el=>{
   if(!bio.contains(el)&&!el.children.length)el.textContent=el.textContent.replaceAll(oldName,()=>coach.name)
  })
 }
 const blocks=getBlocks(db)
 const links=document.querySelector('.coach-links')
 if(links){
  links.querySelectorAll('[data-extra]').forEach(a=>a.remove())
  db.trainers.filter(x=>!['manikandan','jothi-priya'].includes(x.profile)).forEach((x,i)=>{
   const a=document.createElement('a')
   a.dataset.extra='';a.href=x.profile==='christopher-raj'?'#christopher-raj':'#trainer-'+i
   a.textContent=x.name;links.append(a)
  })
 }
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
 document.dispatchEvent(new CustomEvent('fury-services',{detail:{names:blocks.serviceNames,entries:db.services}}))
 document.dispatchEvent(new CustomEvent('fury-content',{detail:{plans:db.memberships.filter(x=>!x.trial).map(x=>x.name)}}))
}
if(typeof module!=='undefined')module.exports=getBlocks
else refresh().catch(err=>console.warn('Showing the saved site copy.',err.message))
})()

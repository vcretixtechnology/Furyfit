(()=>{
function safePhoto(path){
 if(/^images\/[a-z0-9_-]+\.(jpg|png|webp)$/i.test(path)||/^https:\/\/ykhlxlquougnxmmwlkhx\.supabase\.co\/storage\/v1\/object\/public\/fury-media\/[a-z0-9-]+\.jpg$/i.test(path))return esc(path)
 return 'images/logo.png'
}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=a=>a.map(n=>'₹'+Number(n).toLocaleString('en-IN')).join(' – ')
const cta=(x,label)=>'<a class="btn fill" href="#" data-wa="Hi Fury Fitness, I am interested in '+esc(x.name)+'.">'+label+'</a>'
const photo=x=>x.photo?'<img loading="lazy" class="program-photo" src="'+safePhoto(x.photo)+'" alt="">':''
const off=x=>x.discount?'<span class="off">'+Number(x.discount)+'% OFF</span>':''
function rates(x){
 return '<div class="rows">'+x.rates.map(r=>'<div class="row"><span>'+esc(r.label)+'</span><b>'+money(r.sale)+(x.discount?'<s class="mp">'+money(r.list)+'</s>':'')+'</b></div>').join('')+'</div>'
}
function price(x){
 const r=x.rates[0]
 return '<div class="card price rv'+(x.best?' pop':'')+'">'+(x.best?'<em>BEST VALUE</em>':'')+'<small>'+esc(x.name)+'</small><div class="mrp">'+(x.discount?'<s>'+money(r.list)+'</s>'+off(x):'')+'</div><div class="amt">'+money(r.sale)+'</div><p>'+esc(x.details)+'</p>'+cta(x,x.trial?'Book trial':'Join now')+'</div>'
}
function program(x){
 return '<div class="card pk rv"><div class="'+(x.photo?'program-intro':'')+'">'+photo(x)+'<div><div class="tgs">'+(x.tag?'<small class="tg">'+esc(x.tag)+'</small>':'')+(x.discount?'<small class="tg red">'+Number(x.discount)+'% OFF</small>':'')+'</div><h3>'+esc(x.name)+'</h3></div></div>'+rates(x)+(x.note?'<p class="nt">'+esc(x.note)+'</p>':'')+'<ul>'+x.details.split('\n').filter(Boolean).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'+cta(x,'Enquire')+'</div>'
}
function trainer(x){
 return '<article class="card pk coach">'+photo(x)+'<div class="tgs"><small class="tg">'+esc(x.specialty)+'</small></div><h3>'+esc(x.name)+'</h3><p>'+esc(x.experience)+'</p><p class="bio">'+esc(x.details)+'</p>'+cta(x,'Ask about coaching')+'</article>'
}
function getBlocks(db){
 const offers=new Set([...db.memberships,...db.packages].map(x=>x.discount))
 const blocks={
 offer:offers.size===1&&[...offers][0]?Number([...offers][0])+'% off on all plans':'View plans and offers',
 count:db.packages.length,
 memberships:db.memberships.filter(x=>!x.trial).map(price).join(''),
 trials:db.memberships.filter(x=>x.trial).map(price).join(''),
 cards:db.packages.map(x=>'<a class="card rv" '+(!x.photo?'style="display:block"':'')+' href="packages.html">'+photo(x)+'<div class="in"><h3>'+esc(x.name)+'</h3><p>'+esc(x.summary)+'</p></div></a>').join(''),
 packages:db.packages.map(program).join(''),
 options:[...db.packages,...db.trainers].map(x=>'<option>'+esc(x.name)+'</option>').join(''),
 trainers:db.trainers.map(trainer).join('')||'<article class="card pk coach"><h2>Looking for a coach?</h2><p class="bio">Tell us your goals and preferred training time. Our team will help you choose a trainer.</p>'+cta({name:'personal training'},'Find a trainer')+'</article>'
 }
 for(const key of ['racks','cardio','weights','strength','cables','entry']){
 blocks[key]=db.gallery.filter(x=>x.category===key).map(x=>'<a href="'+safePhoto(x.photo)+'"><img src="'+safePhoto(x.photo)+'" alt="'+esc(x.name)+'" loading="lazy"></a>').join('\n')
 }
 return blocks
}
async function refresh(){
 const blocks=getBlocks(await FuryCloud.read())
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
 document.dispatchEvent(new Event('fury-content'))
}
refresh().catch(err=>console.warn('Showing the saved site copy.',err.message))
})()

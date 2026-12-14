const fs=require('fs'),path=require('path')
const root=path.resolve(__dirname,'../fury-fitness')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=a=>a.map(n=>'₹'+n.toLocaleString('en-IN')).join(' – ')
const cta=(x,label)=>'<a class="btn fill" href="#" data-wa="Hi Fury Fitness, I am interested in '+esc(x.name)+'.">'+label+'</a>'
const photo=x=>x.photo?'<img loading="lazy" class="program-photo" src="'+esc(x.photo)+'" alt="">':''
const off=x=>x.discount?'<span class="off">'+x.discount+'% OFF</span>':''
function rates(x){
 return '<div class="rows">'+x.rates.map(r=>'<div class="row"><span>'+esc(r.label)+'</span><b>'+money(r.sale)+(x.discount?'<s class="mp">'+money(r.list)+'</s>':'')+'</b></div>').join('')+'</div>'
}
function price(x){
 const r=x.rates[0]
 return '<div class="card price rv'+(x.best?' pop':'')+'">'+(x.best?'<em>BEST VALUE</em>':'')+'<small>'+esc(x.name)+'</small><div class="mrp">'+(x.discount?'<s>'+money(r.list)+'</s>'+off(x):'')+'</div><div class="amt">'+money(r.sale)+'</div><p>'+esc(x.details)+'</p>'+cta(x,x.trial?'Book trial':'Join now')+'</div>'
}
function program(x){
 return '<div class="card pk rv"><div class="'+(x.photo?'program-intro':'')+'">'+photo(x)+'<div><div class="tgs">'+(x.tag?'<small class="tg">'+esc(x.tag)+'</small>':'')+(x.discount?'<small class="tg red">'+x.discount+'% OFF</small>':'')+'</div><h3>'+esc(x.name)+'</h3></div></div>'+rates(x)+(x.note?'<p class="nt">'+esc(x.note)+'</p>':'')+'<ul>'+x.details.split('\n').filter(Boolean).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'+cta(x,'Enquire')+'</div>'
}
function trainer(x){
 return '<article class="card pk coach">'+photo(x)+'<div class="tgs"><small class="tg">'+esc(x.specialty)+'</small></div><h3>'+esc(x.name)+'</h3><p>'+esc(x.experience)+'</p><p class="bio">'+esc(x.details)+'</p>'+cta(x,'Ask about coaching')+'</article>'
}
function render(db){
 const offers=new Set([...db.memberships,...db.packages].map(x=>x.discount))
 const blocks={
 offer:offers.size===1&&[...offers][0]?[...offers][0]+'% off on all plans':'View plans and offers',
 count:db.packages.length,
 memberships:db.memberships.filter(x=>!x.trial).map(price).join(''),
 trials:db.memberships.filter(x=>x.trial).map(price).join(''),
 cards:db.packages.map(x=>'<a class="card rv" '+(!x.photo?'style="display:block"':'')+' href="packages.html">'+photo(x)+'<div class="in"><h3>'+esc(x.name)+'</h3><p>'+esc(x.summary)+'</p></div></a>').join(''),
 packages:db.packages.map(program).join(''),
 options:[...db.packages,...db.trainers].map(x=>'<option>'+esc(x.name)+'</option>').join(''),
 trainers:db.trainers.map(trainer).join('')||'<article class="card pk coach"><h2>Looking for a coach?</h2><p class="bio">Tell us your goals and preferred training time. Our team will help you choose a trainer.</p>'+cta({name:'personal training'},'Find a trainer')+'</article>'
 }
 for(const key of ['racks','cardio','weights','strength','cables','entry']){
 blocks[key]=db.gallery.filter(x=>x.category===key).map(x=>'<a href="'+esc(x.photo)+'"><img src="'+esc(x.photo)+'" alt="'+esc(x.name)+'" loading="lazy"></a>').join('\n')
 }
 const files={}
 for(const page of ['index','memberships','packages','contact','gallery','trainers','js/main']){
 const file=path.join(root,page+(page==='js/main'?'.js':'.html'))
 files[file]=fs.readFileSync(file,'utf8').replace(/<!--start-(\w+)-->[\s\S]*?<!--end-\1-->/g,(_,k)=>'<!--start-'+k+'-->'+(blocks[k]??'')+'<!--end-'+k+'-->')
 }
 return files
}
function publish(db){
 const files=render(db)
 files[path.join(__dirname,'data.json')]=JSON.stringify(db,null,2)
 const old={}
 try{for(const [file,body] of Object.entries(files)){
 const prev=fs.readFileSync(file,'utf8')
 if(prev===body)continue
 old[file]=prev
 fs.writeFileSync(file+'.tmp',body)
 fs.renameSync(file+'.tmp',file)
 }}catch(e){for(const [file,body] of Object.entries(old))fs.writeFileSync(file,body);throw e}
}
module.exports={root,publish,render}
if(require.main===module)publish(require('./data.json'))

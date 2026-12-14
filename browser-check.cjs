const fs=require('fs'),http=require('http')
const seed=require('./manager/data.json')
const mock=()=>{window.errors=[];window.onerror=m=>errors.push(m);window.onunhandledrejection=e=>errors.push(String(e.reason));sessionStorage.fury_intro='1';window.confirm=()=>true
window.fetch=async(url,o={})=>{
 const res=x=>new Response(JSON.stringify(x))
 if(url.includes('/token'))return res({access_token:'test'})
 if(url.includes('/rpc/')||url.includes('/logout'))return res(true)
 if(url.includes('/storage/'))return res({})
 if(!url.includes('/rest/'))throw Error('unexpected fetch')
 if(o.method==='PATCH'){window.snapshot=JSON.parse(o.body)}
 return res([window.snapshot])
}}
async function test(){
 const log=s=>{document.querySelector('pre').textContent+=s+'\n';fetch('/result',{method:'POST',body:s})}
 const wait=ms=>new Promise(r=>setTimeout(r,ms))
 for(const width of [390,1366,320,768,1024])for(const page of ['index','memberships','packages','trainers','gallery','about','contact','admin']){
 const frame=document.querySelector('iframe');frame.width=width
 try{
 await new Promise(resolve=>{frame.onload=resolve;frame.src='/'+page+'.html'})
 const win=frame.contentWindow,d=win.document,q=s=>d.querySelector(s),all=s=>[...d.querySelectorAll(s)]
 const ok=(b,m)=>{if(!b)throw Error(m)}
 const click=s=>q(s).click()
 const fill=(s,v)=>{q(s).value=v;q(s).dispatchEvent(new win.Event('input',{bubbles:true}))}
 const layout=()=>{if(d.documentElement.scrollWidth>width+2)log(page+' overflow '+width+' '+d.documentElement.scrollWidth)}
 await wait(65);layout()
 if(page!=='admin'){
 ok(all('nav li').length===7&&all('footer h4').length===3,'menu/footer')
 if(width<=1100){click('#bg');ok(q('nav.open'),'mobile navigation');click('#bg')}
 else ok(q('nav').getBoundingClientRect().right<=q('.nav>.btn').getBoundingClientRect().left+1,'nav collision')
 ok(all('[data-wa]').every(a=>a.href.startsWith('https://wa.me/')),'WhatsApp')
 await Promise.all(all('img[src]').map(i=>i.decode().catch(()=>{throw Error(i.src)})))
 }
 if(page==='index'){ok(all('.showcase img').length===2&&all('.programs a').length===8,'slides/cards');if(width===390){await wait(4600);ok(q('.trio.active'),'rotation')}}
 if(page==='gallery'){ok(all('.gym-gallery a').length===30&&all('video').length===3,'media');click('.gym-gallery a');ok(q('dialog').open,'open');click('[data-step="-1"]');ok(q('output').textContent.startsWith('30 /'),'wrap');click('[data-close]');ok(!q('dialog').open,'close')}
 if(page==='contact'){ok(q('#a2 a')&&all('option').length===10&&!q('form').checkValidity(),'contact form')}
 if(page==='memberships')ok(all('.price').length===7,'plans')
 if(page==='packages')ok(all('.pk').length===8,'packages')
 if(page==='trainers')ok(q('.coach a'),'coach')
 if(page==='about')ok(q('.avatar img'),'owner')
 if(page==='admin'){
 if(q('#dashboard').hidden){fill('[name=email]','demo@example.org');fill('[name=password]','demo');q('#signin').requestSubmit();await wait(50)}
 ok(!q('#dashboard').hidden,'login');layout()
 for(const k of ['trainers','memberships','packages','gallery']){
 click('[data-tab='+k+']');layout();let count=all('.record').length;click('#add');fill('[name=name]','Test')
 if(k==='trainers'){ok(!q('#rates')&&!q('[name=discount]'),'trainer rates');fill('[name=specialty]','Coach')}
 if(k==='gallery'){const dt=new win.DataTransfer();const blob=await (await fetch('/images/logo.png')).blob();dt.items.add(new win.File([blob],'photo.png',{type:'image/png'}));q('#file').files=dt.files;q('#file').dispatchEvent(new win.Event('change'));await wait(150)}
 if(q('#rates')){fill('[name=list]','1000');fill('[name=discount]','15');ok(q('output').textContent.includes('850'),'discount');if(k==='packages'){click('.range-toggle');fill('[name=max]','500');ok(!q('#form').checkValidity(),'range validation');fill('[name=max]','2000');ok(q('output').textContent.includes('1,700'),'range')}}
 ok(q('#editor').scrollWidth<=q('#editor').clientWidth+1,k+' dialog overflow')
 q('#form').requestSubmit();await wait(60);ok(all('.record').length===count+1,k+' save '+q('#error').textContent)
 all('[data-edit]').at(-1).click();fill('[name=name]','Updated');q('#form').requestSubmit();await wait(40);ok(all('.record h3').at(-1).textContent==='Updated',k+' edit')
 all('[data-remove]').at(-1).click();await wait(40);ok(all('.record').length===count,k+' remove')
 }}
 ok(!win.errors.length,win.errors.join(' '))
 log(width+' '+page+' OK')
 }catch(e){log(width+' '+page+' FAIL '+e.message+' '+frame.contentWindow.errors)}
 }
 log('DONE')
}
const s=http.createServer((req,res)=>{
 const name=req.url.slice(1)
 if(!name){res.setHeader('Content-Type','text/html');return res.end('<pre>Checking Fury</pre><iframe height="800"></iframe><script>('+test+')()</script>')}
 if(name==='result'){req.on('data',b=>console.log(b.toString()));return res.end()}
 if(!/^(?:(?:images|js|css|videos)\/)?[\w.-]+$/.test(name)||!fs.existsSync('fury-fitness/'+name)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',({js:'text/javascript',html:'text/html; charset=utf-8',css:'text/css',mp4:'video/mp4',jpg:'image/jpeg',png:'image/png'})[name.split('.').pop()])
 if(name.endsWith('.html'))return res.end(fs.readFileSync('fury-fitness/'+name,'utf8').replace(/<link[^>]*https:[^>]*>/g,'').replace(/<iframe.*?<\/iframe>/g,'').replace('<body>','<body><script>window.snapshot='+JSON.stringify({revision:1,content:seed})+';('+mock+')()</script>'))
 fs.createReadStream('fury-fitness/'+name).pipe(res)
})
s.listen(49724,'127.0.0.1',()=>console.log('http://127.0.0.1:49724/'));setTimeout(()=>s.close(),360000)

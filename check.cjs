const fs=require('fs'),assert=require('node:assert/strict'),cp=require('child_process')
const proc=cp.spawn(process.execPath,['manager/server.cjs','--test'],{windowsHide:true})
proc.stderr.pipe(process.stderr)
proc.stdout.once('data',async b=>{
try{
 const {origin}=new URL(b.toString().trim().split('\n').pop())
 const get=async file=>{const r=await fetch(origin+'/'+file);assert.equal(r.status,200,file);return r.text()}
 for(const page of ['index','gallery','contact','memberships','packages','trainers','about','admin']){
 const html=await get(page+'.html')
 assert(html.includes('js/cloud.js'))
 for(const [,link] of html.split('<script>')[0].matchAll(/(?:src|href|poster)="([^"]+)"/g))if(!/^(https?:|#|tel:|mailto:)/.test(link)){
   const [path,anchor]=link.split('#')
   const file='fury-fitness/'+path
   assert(fs.existsSync(file),link)
   if(anchor)assert(fs.readFileSync(file,'utf8').includes('id="'+anchor+'"'),link)
 }
 if(page==='admin')new Function(html.split('<script>')[1].split('</script>')[0])
 else assert(html.includes('js/content.js'))
 }
 for(const file of ['auth.json','manager/auth.json','api','data.json'])assert.equal((await fetch(origin+'/'+file)).status,404)
 const script=await get('js/content.js')
 const render=new Function(script.slice(script.indexOf('const memberPhotos'),script.indexOf('async function refresh'))+';return getBlocks')()
 const db=await require('./fury-fitness/js/cloud.js').read()
 console.log('Cloud photos',db.gallery.filter(x=>x.photo.startsWith('https')).length); const blocks=render(db)
 const visible=db.packages
 assert.equal(blocks.count,visible.length)
 assert.deepEqual(blocks.serviceNames,visible.map(x=>x.name))
 assert.doesNotMatch(blocks.cards+blocks.packages+blocks.options,/member-mom/i)
 assert.equal(['racks','cardio','weights','strength','cables','entry'].reduce((sum,k)=>sum+(blocks[k].match(/<img /g)||[]).length,0),db.gallery.length)
 console.log('Local pages, assets, admin isolation and cloud rendering passed',db.revision,db.gallery.length,db.memberships.length,db.packages.length)
}finally{proc.kill()}
})


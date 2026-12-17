const fs=require('fs'),path=require('path')
const root=path.resolve(__dirname,'../fury-fitness')
const getBlocks=require('../fury-fitness/js/content.js')
function render(db){
 const blocks=getBlocks(db)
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

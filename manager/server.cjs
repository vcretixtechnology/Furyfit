const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../fury-fitness')
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',jpg:'image/jpeg',png:'image/png',webp:'image/webp',woff2:'font/woff2',mp4:'video/mp4'}
const server=http.createServer(async(req,res)=>{
 const send=(code,msg)=>{res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(msg))}
 const origin='http://127.0.0.1:'+server.address().port
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Frame-Options','DENY')
 res.setHeader('X-Content-Type-Options','nosniff')
 if('http://'+req.headers.host!==origin)return send(403,'Invalid host')
 try{
 const url=req.url.split('?')[0]
 const name=url==='/'?'index.html':url.slice(1)
 if(!/^(?:(?:css|images|videos|js)\/)?[\w-]+\.(html|js|jpg|png|css|webp|woff2|mp4)$/.test(name))return send(404,'Missing')
 const file=path.join(root,name)
 if(!fs.existsSync(file))return send(404,'Missing')
 res.setHeader('Content-Type',types[name.split('.').pop()])
 fs.createReadStream(file).pipe(res)
 }catch(e){send(400,e.message)}
})
server.listen(0,'127.0.0.1',()=>{
 const url='http://127.0.0.1:'+server.address().port+'/admin.html'
 console.log('Fury Fitness admin is running. Keep this window open. Press Ctrl+C to stop.\n'+url)
 if(!process.argv.includes('--test'))require('child_process').spawn('rundll32.exe',['url.dll,FileProtocolHandler',url],{windowsHide:true})
})

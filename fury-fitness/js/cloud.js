const FuryCloud=(()=>{
 const host='https://ykhlxlquougnxmmwlkhx.supabase.co'
 const apikey='sb_publishable_Tp-ynPEv-xUYAwFBj0VZLQ_nJVUBeNG'
 const table='/rest/v1/fury_site?id=eq.1'
 let session=null,renewing=null
 function clearSession(){
  session=null
  sessionStorage.removeItem('furyKey')
  sessionStorage.removeItem('furySession')
 }
 function remember(data){
  if(!data.access_token||!data.refresh_token)throw Error('Please sign in again.')
  const next={access:data.access_token,refresh:data.refresh_token,
   expires:Number(data.expires_at)*1000||Date.now()+Number(data.expires_in||3600)*1000}
  sessionStorage.setItem('furySession',JSON.stringify(next))
  sessionStorage.removeItem('furyKey')
  session=next
  return next.access
 }
 function restore(){
  try{session=JSON.parse(sessionStorage.getItem('furySession'))}catch{session=null}
  if(session?.access&&session.refresh)return session.access
  clearSession()
  return ''
 }
 function expired(err){
  return err.status===401||/exp.*claim timestamp|jwt expired|token (has )?expired/i.test(err.message)
 }
 async function renew(){
  if(renewing)return renewing
  const previous=session
  renewing=(async()=>{
   try{
    const data=await send('/auth/v1/token?grant_type=refresh_token',null,'POST',{refresh_token:previous.refresh})
    if(session!==previous)throw Error('Session changed. Please retry.')
    return remember(data)
   }catch(err){
    if(session===previous&&[400,401,403].includes(err.status)){
     clearSession()
     throw Object.assign(Error('Session expired. Please sign in again.'),{reauth:true})
    }
    throw err
   }
  })().finally(()=>{renewing=null})
  return renewing
 }
 async function call(path,token,...args){
  if(!token)return send(path,null,...args)
  if(!session)throw Object.assign(Error('Please sign in again.'),{reauth:true})
  if(session.expires<=Date.now()+60000)await renew()
  const access=session.access
  try{return await send(path,access,...args)}
  catch(err){
   if(!expired(err))throw err
   if(session?.access===access)await renew()
   if(!session)throw Object.assign(Error('Please sign in again.'),{reauth:true})
   return send(path,session.access,...args)
  }
 }
 async function send(path,token,method='GET',body,headers={}){
  const response=await fetch(host+path,{method,cache:'no-store',headers:{apikey,...(token?{Authorization:'Bearer '+token}:{}),...(body?{'Content-Type':'application/json'}:{}),...headers},body:body instanceof Blob?body:JSON.stringify(body)})
  const result=await response.json().catch(()=>null)
  if(!response.ok)throw Object.assign(new Error(result?.msg||result?.message||'Supabase request failed'),{status:response.status})
  return result
 }
 async function login(email,password){
  const data=await call('/auth/v1/token?grant_type=password',null,'POST',{email:email.trim().toLowerCase(),password})
  if(!await send('/rest/v1/rpc/fury_is_admin',data.access_token,'POST',{}))throw Error('Admin access required.')
  return remember(data)
 }
 async function authorize(token){
  if(!token||!await call('/rest/v1/rpc/fury_is_admin',token,'POST',{}))throw Object.assign(Error('Admin access required.'),{status:401})
 }
 const christopher={
  "profile": "christopher-raj",
  "name": "Christopher Raj",
  "photo": "images/christopher-raj-grey.png",
  "specialty": "Personal Trainer | State-level Physique Competitor",
  "details": "Christopher coaches clients in Chennai and online. He builds workout and nutrition plans around your goals, schedule and equipment, with regular check-ins to track fat loss, muscle gain and strength. He also prepares athletes for state-level bodybuilding competitions.",
  "experience": "One year of coaching experience\nTwo state-level Men's Physique competitions\nNASM Essentials of Corrective Exercise\nCFR Nutrition and Supplement Course"
}
 const defaults=[
  {
    "profile": "manikandan",
    "name": "Manikandan",
    "specialty": "Natural Bodybuilding Coach · Personal Trainer · Physique Transformation Specialist",
    "details": "Manikandan is a natural bodybuilding coach and personal trainer who has competed in more than 20 bodybuilding competitions across India. He brings his experience on the district and national stage to every client’s training programme.",
    "experience": "He has coached athletes who went on to win medals at state and national bodybuilding and powerlifting championships.\nHis approach combines scientific training principles, disciplined nutrition and consistent practice. He tailors each plan to the individual so clients can sustain their progress."
  },
  {
    "profile": "jothi-priya",
    "name": "Jothi Priya",
    "specialty": "Fitness Trainer · National-Level Powerlifting Athlete",
    "details": "Jothi Priya is a fitness trainer and national-level powerlifter at Fury Fitness. In her first year of coaching, she has brought the discipline of competitive lifting to everyday training.",
    "experience": "She helps clients learn each movement, build strength gradually and gain confidence as they work towards their own fitness goals."
  }
]
 const profileInfo={
  manikandan:{role:'Head Coach',highlights:'20+ bodybuilding competitions across India\nDistrict and national recognition\nCoached state and national medal winners in bodybuilding and powerlifting\nTraining in CFR, NASM and natural bodybuilding',expertise:'Physique development, fat loss, postnatal fitness, competition preparation and lifestyle coaching'},
  'jothi-priya':{role:'Women’s Coach',highlights:'Two gold and two silver medals in national powerlifting\nOne year of coaching experience',expertise:'Women’s fitness, strength and conditioning, powerlifting, weight loss and muscle building'},
  'christopher-raj':{role:'Senior Coach',expertise:'Personal training, corrective exercise, nutrition planning and competition preparation'}
 }
 function prepareProfiles(db){
  db.achievements??=[
   {name:'National powerlifting medals',details:'Jothi Priya won two gold and two silver medals at national level.'},
   {name:'State and national podiums',details:'Manikandan coached medal winners in bodybuilding and powerlifting.'}]
  db.certifications??=[
   {name:'NASM Essentials of Corrective Exercise',details:'Christopher Raj'},
   {name:'CFR Nutrition and Supplement Course',details:'Christopher Raj'}]

  delete db.gallery
  db.galleryImages??=[]
  db.googleReviews??=[]
  db.services??=db.packages.map(p=>({name:p.name,target:p.name}))
  if(!db.christopherAdded){
   const existing=db.trainers.find(t=>t.profile===christopher.profile||t.name.trim().toLowerCase()==='christopher raj')
   if(!existing)db.trainers.push({...christopher})
   else existing.photo ||= christopher.photo
  }
  if(!db.profilesManaged){
  const normalize=s=>s.toLowerCase().replace(/[\s-]+/g,'')
  for(const coach of defaults){
   const match=db.trainers.find(x=>normalize(x.name)===normalize(coach.name))
   if(match)Object.assign(match,{...coach,...match,profile:coach.profile})
   else db.trainers.push({...coach})
  }
  }
  db.trainers=db.trainers.map(t=>({role:"Coach",...profileInfo[t.profile],...t}))
  return db
 }
 async function read(token){
  const [row]=await call(table,token)
  if(!row)throw Error('Fury site record missing.')
  return prepareProfiles({...row.content,revision:row.revision})
 }
 async function save(token,db,kind,{item,index,upload}){
  const {revision,...content}=structuredClone(db)
  if(!['googleReviews','galleryImages','achievements','certifications','services','trainers','memberships','packages'].includes(kind))throw Error('Unknown section')
  const rows=content[kind]
  if(index< -1||index>=rows.length||!Number.isInteger(index))throw Error('Invalid selection')
  if(kind==='packages'&&index>=0){
   for(const service of content.services){
    if(service.target===rows[index].name)service.target=item?.name||''
   }
  }
  if(kind==='services'&&item){
   item.name=item.name.trim()
   if(rows.some((x,i)=>i!==index&&x.name.toLowerCase()===item.name.toLowerCase()))throw Error('This service already exists.')
   if(item.target&&!content.packages.some(p=>p.name===item.target))throw Error('Choose a valid package.')
  }
  if(item){
   if(!item.name.trim())throw Error('Enter a name or description.')
   if(kind==='trainers'&&rows.some((t,i)=>i!==index&&t.name.trim().toLowerCase()===item.name.trim().toLowerCase()))throw Error('This trainer already has a profile.')
   if(kind==='googleReviews'){
    item.name=item.name.trim()
    item.details=item.details.trim()
    item.topic=item.topic.trim()
    if(!item.details||!item.topic||!(/^[1-5]$/).test(item.rating))throw Error('Check the rating, review text and topic.')
    if(rows.some((r,i)=>i!==index&&r.name===item.name&&r.details===item.details))throw Error('This review is already saved.')
   }
   if(kind==='galleryImages'){
    item.name=item.name.trim()
    item.details=(item.details||'').trim()
    if(!item.details)throw Error('Enter an image description.')
    if(!upload&&!item.photo)throw Error('Choose a gallery image.')
   }
   async function storePhoto(upload){
    const file=new Blob([Uint8Array.from(atob(upload),c=>c.charCodeAt(0))],{type:'image/jpeg'})
    const name='fury-media/'+crypto.randomUUID()+'.jpg'
    await call('/storage/v1/object/'+name,token,'POST',file,{'Content-Type':'image/jpeg'})
    return host+'/storage/v1/object/public/'+name
   }
   if(kind==='trainers'&&Array.isArray(item.photos)){
    if(item.photos.length>4)throw Error('Choose up to four photos.')
    const saved=[]
    for(const src of item.photos){
     saved.push(src.startsWith('data:image/jpeg;base64,')?await storePhoto(src.split(',')[1]):src)
    }
    item.photos=saved
    item.photo=saved[0]||''
   }else if(upload)item.photo=await storePhoto(upload)
   if(index===-1)rows.push(item)
   else rows[index]=item
  }else if(index>=0)rows.splice(index,1)
  return commit(token,{...content,revision})
 }
 async function replaceTransformations(token,db,files){
  if(files.length!==2)throw Error('Choose exactly two photos.')
  const transformationPhotos=[]
  for(const file of files){
   const image=await createImageBitmap(file)
   const canvas=document.createElement('canvas')
   const scale=Math.min(1,1920/Math.max(image.width,image.height))
   canvas.width=Math.round(image.width*scale)
   canvas.height=Math.round(image.height*scale)
   canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height)
   image.close()
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.95))
   if(!blob)throw Error('Could not process photo.')
   const path='fury-media/'+crypto.randomUUID()+'.jpg'
   await call('/storage/v1/object/'+path,token,'POST',blob,{'Content-Type':'image/jpeg'})
   transformationPhotos.push(host+'/storage/v1/object/public/'+path)
  }
  return commit(token,{...db,transformationPhotos})
 }
 async function commit(token,db){
  const {revision,...content}=db
  content.profilesManaged=true
  content.christopherAdded=true
  const [saved]=await call(table+'&revision=eq.'+revision,token,'PATCH',{content,revision:revision+1},{Prefer:'return=representation'})
  if(!saved)throw Error('The site changed elsewhere. Refresh before editing again.')
  return {...saved.content,revision:saved.revision}
 }
 return {restore,clearSession,replaceTransformations,prepareProfiles,login,read,commit,authorize,save,logout:token=>call('/auth/v1/logout?scope=local',token,'POST')}
})()
if(typeof module!=='undefined')module.exports=FuryCloud


const FuryCloud=(()=>{
 const host='https://ykhlxlquougnxmmwlkhx.supabase.co'
 const apikey='sb_publishable_Tp-ynPEv-xUYAwFBj0VZLQ_nJVUBeNG'
 const table='/rest/v1/fury_site?id=eq.1'
 async function call(path,token,method='GET',body,headers={}){
  const response=await fetch(host+path,{method,cache:'no-store',headers:{apikey,...(token?{Authorization:'Bearer '+token}:{}),...(body?{'Content-Type':'application/json'}:{}),...headers},body:body instanceof Blob?body:JSON.stringify(body)})
  const result=await response.json().catch(()=>null)
  if(!response.ok)throw Object.assign(new Error(result?.msg||result?.message||'Supabase request failed'),{status:response.status})
  return result
 }
 async function login(email,password){
  const data=await call('/auth/v1/token?grant_type=password',null,'POST',{email:email.trim().toLowerCase(),password})
  await authorize(data.access_token)
  return data.access_token
 }
 async function authorize(token){
  if(!token||!await call('/rest/v1/rpc/fury_is_admin',token,'POST',{}))throw Object.assign(Error('Admin access required.'),{status:401})
 }
 async function read(token){
  const [row]=await call(table,token)
  if(!row)throw Error('Fury site record missing.')
  return {...row.content,revision:row.revision}
 }
 async function save(token,db,kind,{item,index,upload}){
  const {revision,...content}=structuredClone(db)
  if(!['trainers','gallery','memberships','packages'].includes(kind))throw Error('Unknown section')
  const rows=content[kind]
  if(index< -1||index>=rows.length||!Number.isInteger(index))throw Error('Invalid selection')
  if(item){
   if(!item.name.trim())throw Error('Enter a name or description.')
   if(kind==='memberships'||kind==='packages'){
    if(!item.rates.length)throw Error('Add a price first.')
    for(const rate of item.rates){
     if(rate.list.length!==rate.sale.length||rate.list[1]<rate.list[0]||rate.sale[1]<rate.sale[0]||rate.sale.some((n,i)=>n>rate.list[i]||(!item.discount&&n!==rate.list[i])))throw Error('Check the price and discount. The second amount must be at least the first.')
    }
   }
   if(upload){
    const file=new Blob([Uint8Array.from(atob(upload),c=>c.charCodeAt(0))],{type:'image/jpeg'})
    const name='fury-media/'+crypto.randomUUID()+'.jpg'
    await call('/storage/v1/object/'+name,token,'POST',file,{'Content-Type':'image/jpeg'})
    item.photo=host+'/storage/v1/object/public/'+name
   }
   if(kind==='gallery'&&!item.photo)throw Error('Select a photo.')
   if(index===-1)rows.push(item)
   else rows[index]=item
  }else if(index>=0)rows.splice(index,1)
  const [saved]=await call(table+'&revision=eq.'+revision,token,'PATCH',{content,revision:revision+1},{Prefer:'return=representation'})
  if(!saved)throw Error('The site changed elsewhere. Refresh before editing again.')
  return {...saved.content,revision:saved.revision}
 }
 return {login,read,authorize,save,logout:token=>call('/auth/v1/logout?scope=local',token,'POST')}
})()
if(typeof module!=='undefined')module.exports=FuryCloud


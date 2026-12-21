(() => {
 const ask=document.querySelector('#ask-fury')
 const message=ask.querySelector('textarea')
 message.oninput=()=>message.setCustomValidity('')
 ask.onsubmit=e=>{
  e.preventDefault()
  if(!message.value.trim()){
   message.setCustomValidity('Please enter a question.')
   message.reportValidity()
   return
  }
  window.open(wa(message.value.trim()),'_blank','noopener')
 }
 const track=document.querySelector('#podium-track')
 const toggle=document.querySelector('#rotate')
 let timer
 function step(back=false){
  if(back)track.prepend(track.lastElementChild)
  else track.append(track.firstElementChild)
 }
 function play(active){
  clearInterval(timer)
  timer=active?setInterval(()=>{if(!document.hidden)step()},5000):null
  toggle.textContent=active?'Pause':'Play'
 }
 toggle.onclick=()=>play(!timer)
 document.querySelector('#prev-photo').onclick=()=>{play(false);step(true)}
 document.querySelector('#next-photo').onclick=()=>{play(false);step()}
 play(!matchMedia('(prefers-reduced-motion: reduce)').matches)
 const grid=document.querySelector('.feedback')
 const template=grid.querySelector('article')
 document.addEventListener('fury-reviews',({detail})=>{
  for(const review of detail){
   const card=template.cloneNode(true)
   card.className=''
   card.removeAttribute('style')
   const name=review.name.trim()
   card.querySelector('.reviewer span').textContent=name.split(/\s+/).slice(0,2).map(s=>Array.from(s)[0]).join('').toUpperCase()
   card.querySelector('strong').textContent=name
   const stars=card.querySelector('.stars')
   const score=Number(review.rating)
   if(!Number.isInteger(score)||score<1||score>5)continue
   stars.textContent='★'.repeat(score)+'☆'.repeat(5-score)
   stars.setAttribute('aria-label',score+' out of 5 stars')
   card.querySelector('blockquote').textContent='“'+review.details+'”'
   card.querySelector('small span').textContent=review.topic
   grid.prepend(card)
  }
 })
})()

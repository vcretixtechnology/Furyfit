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

;(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 for(const card of document.querySelectorAll('#podium figure')){
  const slides=Array.from(card.querySelectorAll('img,video'))
  if(slides.length<2)continue
  const label=card.querySelector('figcaption').textContent
  const controls=document.createElement('div')
  controls.className='slide-controls'
  card.append(controls)
  let index=0,playing=!reduced.matches,visible=!window.IntersectionObserver,timer
  function button(icon,name,action){
   const el=document.createElement('button')
   el.type='button'
   el.textContent=icon
   el.setAttribute('aria-label',name+' '+label+' slideshow')
   el.onclick=action
   controls.append(el)
   return el
  }
  function show(delta=0){
   clearTimeout(timer)
   index=(index+delta+slides.length)%slides.length
   const run=playing&&visible&&!document.hidden
   slides.forEach((slide,i)=>{
    slide.dataset.active=String(i===index)
    slide.setAttribute('aria-hidden',String(i!==index))
    if(slide.tagName==='VIDEO'){
     slide.muted=true
     if(run&&i===index)slide.play().catch(()=>{})
     else slide.pause()
    }
   })
   toggle.textContent=playing?'Ⅱ':'▶'
   toggle.setAttribute('aria-label',(playing?'Pause ':'Play ')+label+' slideshow')
   if(run)timer=setTimeout(()=>show(1),3000)
  }
  button('‹','Previous',()=>{playing=false;show(-1)})
  const toggle=button('','Play',()=>{playing=!playing;show()})
  button('›','Next',()=>{playing=false;show(1)})
  document.addEventListener('visibilitychange',()=>show())
  if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   show()
  }).observe(card)
  show()
 }
})()

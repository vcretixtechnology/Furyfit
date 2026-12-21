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
 const avatarColors=Array.from(grid.querySelectorAll('.reviewer span'),el=>el.style.backgroundColor)
 const template=grid.querySelector('article')
 document.addEventListener('fury-reviews',({detail})=>{
  grid.replaceChildren()
  for(const review of detail){
   const card=template.cloneNode(true)
   card.className=''
   card.removeAttribute('style')
   const name=review.name.trim()
   const avatar=card.querySelector('.reviewer span')
   avatar.style.backgroundColor=avatarColors[grid.childElementCount % avatarColors.length]
   avatar.textContent=name.split(/\s+/).slice(0,2).map(s=>Array.from(s)[0]).join('').toUpperCase()
   card.querySelector('strong').textContent=name
   const stars=card.querySelector('.stars')
   const score=Number(review.rating)
   if(!Number.isInteger(score)||score<1||score>5)continue
   stars.textContent='★'.repeat(score)+'☆'.repeat(5-score)
   stars.setAttribute('aria-label',score+' out of 5 stars')
   card.querySelector('blockquote').textContent='“'+review.details+'”'
   card.querySelector('small span').textContent=review.topic
   grid.append(card)
  }
 })
})()

;(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 for(const card of document.querySelectorAll('#podium figure')){
  const slides=Array.from(card.querySelectorAll('img,video'))
  if(slides.length<2&&card.id!=='transformation-slides')continue
  const label=card.querySelector('figcaption').textContent

  let index=0,playing=!reduced.matches,visible=!window.IntersectionObserver,timer
  function show(delta=0){
   clearTimeout(timer)
   index=(index+delta+slides.length)%slides.length
   if(slides.length<2)return
   card.tabIndex=0
   card.setAttribute('role','button')
   card.style.cursor='pointer'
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
   card.setAttribute('aria-label',(playing?'Pause ':'Play ')+label+' slideshow')
   if(run)timer=setTimeout(()=>show(1),3000)
  }
  if(card.id==='transformation-slides')document.addEventListener('fury-transformations',async ({detail})=>{
   const photos=detail.map((src,i)=>{
    const img=new Image()
    img.src=src
    img.alt='Member before and after training, comparison '+(i+1)
    img.style.cssText='object-fit:contain;object-position:center;background:white'
    return img
   })
   try{await Promise.all(photos.map(img=>img.decode()))}catch{return}
   slides.forEach(slide=>slide.remove())
   slides.splice(0,slides.length,...photos)
   card.prepend(...photos)
   index=0
   show()
  })
  card.addEventListener('click',()=>{playing=!playing;show()})
  card.addEventListener('keydown',event=>{
   if(event.key==='Enter'||event.key===' '){
    event.preventDefault()
    if(!event.repeat)card.click()
   }
  })
  document.addEventListener('visibilitychange',()=>show())
  if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   show()
  }).observe(card)
  show()
 }
})()

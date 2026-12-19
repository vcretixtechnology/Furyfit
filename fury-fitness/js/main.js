/* ===== EDIT THESE ===== */
const FURY={phone:"917845760207",phoneShow:"+91 78457 60207",email:"furylifestyle13@gmail.com",
addr:"No 1/554, 2nd Floor, Mambakkam Main Road, Medavakkam, Vengaivasal, Chennai 600100",
hours:["Monday: 5 AM – 10 PM","Tuesday: 5 AM – 10 PM","Wednesday: 5 AM – 10 PM","Thursday: 5 AM – 10 PM","Friday: 5 AM – 10 PM","Saturday: 5 AM – 10 PM","Sunday: 6 AM – 1 PM"],insta:"https://www.instagram.com/furyfitness.medavakkam",
maps:"https://maps.app.goo.gl/7aUAYMtLotZAYZSPA"};
const wa=t=>`https://wa.me/${FURY.phone}?text=${encodeURIComponent(t)}`;
const pages=[["Home","index.html"],["Memberships","memberships.html"],["Packages","packages.html"],["Trainers","trainers.html"],["About","about.html"],["Gallery","gallery.html"],["Contact","contact.html"]];
const cur=location.pathname.split("/").pop()||"index.html";
document.body.insertAdjacentHTML("afterbegin",`<div id="loader" aria-hidden="true"><div class="ld"><svg class="gold-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" /><circle cx="50" cy="50" r="48" pathLength="100" /></svg><img src="images/logo-full.png" alt="Fury Fitness" fetchpriority="high"></div></div>
<header><div class="wrap nav"><a class="brand" href="index.html"><img src="images/logo.webp" alt="Fury Fitness logo"><span>FURY FITNESS</span></a>
<nav id="nav"><ul>${pages.map(p=>`<li><a href="${p[1]}" class="${p[1]==cur?"on":""}">${p[0]}</a></li>`).join("")}</ul></nav>
<button type="button" class="btn fill" data-join aria-haspopup="dialog">Join now</button><button class="burger" aria-label="Menu" id="bg"><span></span><span></span></button></div></header>`);
const footerPaths={
  "Trainers":"M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a8 6 0 0 1 16 0v2",
  "Home": "M3 10 12 3l9 7v11h-6v-8H9v8H3Z",
  "Memberships": "M2 5h20v14H2zM2 10h20M6 15h4",
  "Packages": "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10M7.5 5l9 4",
  "About": "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.4",
  "Gallery": "M3 4h18v16H3zM3 17l5-5 4 4 4-5 5 5M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  "Contact": "M3 4h18v13H9l-6 4zM7 9h10M7 13h6",
  "Instagram": "M8 2h8q6 0 6 6v8q0 6-6 6H8q-6 0-6-6V8q0-6 6-6ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17.5 6.5v.3",
  "pin": "M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  "phone": "M3 3h5l2 5-3 2q2 5 7 7l2-3 5 2v5Q4 22 3 3Z",
  "email": "M2 5h20v14H2zM2 5l10 8L22 5",
  "hours": "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2"
};
const footerIcon=name=>`<svg class="footer-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${footerPaths[name]}"/></svg>`;
document.body.insertAdjacentHTML("beforeend",`<a class="wa" href="${wa("Hi Fury Fitness, I'd like to know about memberships.")}" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" width="32" height="32" fill="#fff" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>
<footer><div class="wrap"><div class="fg"><div><a class="brand" href="index.html"><img src="images/logo.webp" alt=""><span>FURY FITNESS</span></a><p style="margin-top:14px">Fury Fitness, Vengaivasal, Chennai.</p></div>
<div><h4>Explore</h4><ul>${pages.map(p=>`<li><a href="${p[1]}">${footerIcon(p[0])}${p[0]}</a></li>`).join("")}</ul></div>
<div><h4>Follow</h4><ul><li><a href="${FURY.insta}" target="_blank" rel="noopener">${footerIcon("Instagram")}Instagram</a></li><li><a href="${FURY.maps}" target="_blank" rel="noopener">${footerIcon("pin")}Google Maps</a></li><li><a href="${wa("Hi Fury Fitness")}"><svg viewBox="0 0 24 24" class="footer-icon" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>WhatsApp</a></li></ul></div>
<div><h4>Visit</h4><p class="visit-links"><span>${footerIcon("pin")}${FURY.addr}</span><a href="tel:+${FURY.phone}">${footerIcon("phone")}${FURY.phoneShow}</a><a href="mailto:${FURY.email}">${footerIcon("email")}${FURY.email}</a><span>${footerIcon("hours")}${FURY.hours.join("<br>")}</span></p></div></div>
<div class="copy">© 2026 Fury Fitness, Medavakkam. All rights reserved.</div></div></footer>`);
let seen=false;try{seen=!!sessionStorage.getItem("fury_intro_wings_v1")}catch(e){}
const ld=document.getElementById("loader");
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const introTargets=document.querySelectorAll('.hero-location,.hero .wrap > p,.hero .cta,.hero .badges,body > .page-h:not(.artwork) h1,body > .page-h p,.feature article:first-of-type .page-h :is(.label,h1,.roles,.btn)');
function forwardHero(){
  const title=document.querySelector('.crest h1')
  const mark=document.querySelector('.crest .hero-mark')
  if(!title || !mark || !mark.animate)return
  const words=Array.from(title.childNodes).map(node=>{
    if(node.nodeType===1)return node
    const word=document.createElement('span')
    word.style.color='inherit'
    word.textContent=node.textContent.trim()
    return word
  })
  title.replaceChildren(...words.flatMap((word,i)=>i?[' ',word]:[word]))
  const effects=[mark,...words].map((el,i)=>{
    if(i)el.style.display='inline-block'
    return el.animate([
      {transform:'perspective(750px) translateZ(-360px) translateY(16px)',opacity:0},
      {transform:'perspective(750px) translateZ(12px)',opacity:1,offset:.74},
      {transform:'perspective(750px) translateZ(0)',opacity:1}
    ],{duration:i?620:760,delay:i?120+i*135:0,easing:'cubic-bezier(.2,.7,.25,1)',fill:'backwards'})
  })
  motionPreference.addEventListener('change',()=>effects.forEach(a=>a.cancel()),{once:true})
}
function enterPage(){
  if(!motionPreference.matches && scrollY<=80){
    forwardHero()
    document.querySelector('.hero-title')?.classList.add('arriving');
  }
  if(!window.anime || motionPreference.matches || scrollY>80 || !introTargets.length) return;
  const finish=()=>introTargets.forEach(el=>{
    el.style.removeProperty('opacity');
    el.style.removeProperty('transform');
  });
  const entrance=anime({
    targets:introTargets,translateY:[22,0],opacity:[0,1],
    easing:'easeOutCubic',duration:560,delay:(el,i)=>el.closest(".crest") ? 650+i*95 : i*75,complete:finish
  });
  motionPreference.addEventListener('change',()=>{
    entrance.pause();
    finish();
  },{once:true});
}
if(seen || motionPreference.matches || location.hash){
  ld.remove();
  enterPage();
}else{
  try{sessionStorage.setItem('fury_intro_wings_v1','1')}catch(e){}
  // Never wait for remote photos or third-party resources to dismiss the intro.
  setTimeout(()=>{
    ld.classList.add('done');
    setTimeout(()=>ld.remove(),400);
    enterPage();
  },1250);

}
const menuButton=document.getElementById("bg"), menuPanel=document.getElementById("nav");
menuButton.setAttribute("aria-controls","nav");
const services=document.createElement('details');
services.className='services';
services.innerHTML='<summary>Services</summary><div class="service-list"></div>';
const servicesItem=document.createElement('li');
servicesItem.append(services);
menuPanel.querySelector('li').after(servicesItem);
const serviceSlug=name=>'service-'+name.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function updateServices(names,entries=names.map(name=>({name,target:name}))){
  const links=services.querySelector('.service-list');
  const used=new Set();
  const ids=names.map((name,i)=>{
    let id=serviceSlug(name);
    if(id==='service-'||used.has(id))id+='-'+i;
    used.add(id);
    return id;
  });
  const cards=document.querySelectorAll('.programs .pk');
  cards.forEach((card,i)=>{if(ids[i])card.id=ids[i]});
  const items=entries.map(({name,target})=>{
    const i=names.indexOf(target);
    const link=document.createElement('a');
    link.textContent=name;
    link.href=i<0?'contact.html':'packages.html#'+ids[i];
    return link;
  });
  links.replaceChildren(...items);
  servicesItem.hidden=!items.length;
}
updateServices(["Women's Wellness","Fit Mom","Active Men","Golden Age","Transformation","Sports Injury Rehabilitation","Competition Preparation","General Training"]);
document.addEventListener('fury-services',event=>{
  updateServices(event.detail.names,event.detail.entries);
  if(location.hash.startsWith('#service-')){
    document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
  }
});
services.addEventListener('focusout',event=>{
  if(event.relatedTarget && !services.contains(event.relatedTarget))services.open=false;
});
function toggleMenu(open){
  if(!open)services.open=false;
  menuPanel.classList.toggle("open",open);
  menuButton.setAttribute("aria-expanded",String(open));
}
toggleMenu(false);
menuButton.onclick=()=>toggleMenu(!menuPanel.classList.contains("open"));
document.addEventListener("keydown",event=>{
  if(event.key==="Escape" && services.open){
    services.open=false;
    services.querySelector("summary").focus();
    return;
  }
  if(event.key==="Escape" && menuPanel.classList.contains("open")){
    toggleMenu(false);
    menuButton.focus();
  }
});
document.addEventListener("click",event=>{
  if(services.contains(event.target) && !event.target.closest('a'))return;
  if(!menuButton.contains(event.target)) toggleMenu(false);
});
document.querySelectorAll("[data-wa]").forEach(a=>a.href=wa(a.dataset.wa));
document.querySelectorAll(".ph img,.avatar img").forEach(i=>i.onerror=()=>i.remove());
// Use the edge each item crossed, so direction works for both scrolling and keyboard jumps.
const revealSelector = [
  '.rv','.feedback article','.feature ol li','.faq-list details','.visit-copy',
  '.about-floor','.gym-gallery a','.visit-pair','.closing','.page-h .coach-name',
  '.section-row .sec-h','.feature section h2','.tour-clips video','.info',
  '.workout','.programs .card','.price','.section-actions','.review-links'
].join(',');
const reveals = new Set();
const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries=>{
  for(const entry of entries){
    const el=entry.target;
    if(entry.isIntersecting){
      el.classList.add('in');
    }else{
      el.classList.toggle('returning',entry.boundingClientRect.bottom <= 0);
      el.classList.remove('in');
    }
  }
}) : null;
function trackReveals(){
  // Supabase can replace cards after the initial page paint.
  for(const el of reveals){
    if(!el.isConnected){
      revealObserver?.unobserve(el);
      reveals.delete(el);
    }
  }
  document.querySelectorAll(revealSelector).forEach(el=>{
    if(reveals.has(el))return;
    if(el.matches('.grid:has(.workout)')){
      el.classList.remove('rv','in');
      return;
    }
    el.classList.add('rv');
    if(!revealObserver){el.classList.add('in');return}
    reveals.add(el);
    revealObserver.observe(el);
  });
}
trackReveals();
document.addEventListener('fury-content',trackReveals);
function enquiryText(title, details, note = '') {
  const lines = ['*Fury Fitness | ' + title + '*', '']
  for (const [label, value] of Object.entries(details)) {
    lines.push('*' + label + ':* ' + value.trim())
  }
  if (note.trim()) lines.push('', '*Message*', note.trim())
  lines.push('', 'Please contact me with the next steps. Thank you!')
  return lines.join('\n')
}
const f = document.getElementById('enq')
if (f) f.onsubmit = e => {
  e.preventDefault()
  const d = new FormData(f)
  location.href = wa(enquiryText('Contact Enquiry', {
    'Name': d.get('n'), 'Mobile': d.get('p'), 'Interested in': d.get('g')
  }))
}
const A=document.getElementById("a1");if(A){A.textContent=FURY.addr;a2.innerHTML=`<a href="tel:+${FURY.phone}">${FURY.phoneShow}</a><br><a href="mailto:${FURY.email}">${FURY.email}</a>`;a3.innerHTML=FURY.hours.join("<br>")}

// Membership enquiry shared by the navigation, hero and plan cards.
{
 const dialog=document.createElement('dialog')
 dialog.className='join-dialog'
 dialog.setAttribute('aria-labelledby','join-title')
 dialog.innerHTML=`
 <form method="dialog">
  <button type="button" aria-label="Close form" class="join-close">×</button>
  <div class="join-intro"><h2 id="join-title">Join Fury Fitness</h2>
  <p>Share your details and our team will reply on WhatsApp to confirm your plan.</p></div>
  <label>Full name <b>*</b><input name="fullname" autocomplete="name" required maxlength="80" autofocus></label>
  <label>Mobile number <b>*</b><input name="mobile" type="tel" autocomplete="tel" required maxlength="22" placeholder="+91 98765 43210"></label>
  <label>Primary goal <b>*</b><select name="goal" required>
   <option value="">Select a goal</option><option>General fitness</option><option>Weight loss</option><option>Muscle gain</option><option>Strength training</option><option>Competition preparation</option><option>Other</option>
  </select></label>
  <label>Membership plan<select name="plan"></select></label>
  <label class="wide">Preferred workout time<select name="time">
   <option>Morning</option><option>Afternoon</option><option>Evening</option><option>Flexible</option>
  </select></label>
  <label class="wide">Message (optional)<textarea name="note" rows="3" maxlength="500"></textarea></label>
  <button class="wide join-send" type="submit">Continue on WhatsApp</button>
  <p class="wide join-help">Review your message and tap Send in WhatsApp to contact Fury Fitness at ${FURY.phoneShow}.</p>
 </form>`
 document.body.append(dialog)
 const form=dialog.querySelector('form'), fields=form.elements
 const icon=document.querySelector('a.wa svg')?.cloneNode(true)
 if(icon)dialog.querySelector('.join-send').prepend(icon)
 let plans=['1 MONTH','3 MONTHS','6 MONTHS','12 MONTHS']
 function setPlans(selected){
  const options=[...new Set([...plans,selected].filter(Boolean))]
  fields.plan.replaceChildren(new Option('Not decided yet'),...options.map(p=>new Option(p)))
  fields.plan.value=selected||'Not decided yet'
 }
 document.addEventListener('fury-content',e=>{
  if(!e.detail?.plans)return
  plans=e.detail.plans
  if(dialog.open)setPlans(fields.plan.selectedIndex>0?fields.plan.value:'')
 })
 document.addEventListener('click',e=>{
  const trigger=e.target.closest('[data-join]')
  if(!trigger)return
  setPlans(trigger.closest('.price')?.querySelector('small')?.textContent)
  dialog.showModal()
  dialog.scrollTop=0
 })
 dialog.querySelector('.join-close').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 form.oninput=e=>e.target.setCustomValidity('')
 form.onsubmit=e=>{
  e.preventDefault()
  const name=fields.fullname.value.trim(),phone=fields.mobile.value.trim()
  if(!name)fields.fullname.setCustomValidity('Enter your full name.')
  if(!/^\+?\d{10,15}$/.test(phone.replace(/[\s()-]/g,'')))fields.mobile.setCustomValidity('Enter 10 to 15 digits, including the country code if needed.')
  if(!form.reportValidity())return
  const text = enquiryText('Membership Enquiry', {
   'Name': name, 'Mobile': phone, 'Primary goal': fields.goal.value,
   'Membership plan': fields.plan.value, 'Preferred workout time': fields.time.value
  }, fields.note.value)
  window.open(wa(text),'_blank','noopener,noreferrer')
 }
}

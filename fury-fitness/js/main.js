/* ===== EDIT THESE ===== */
const FURY={phone:"917845760207",phoneShow:"+91 78457 60207",email:"furylifestyle13@gmail.com",
addr:"No 1/554, 2nd Floor, Mambakkam Main Road, Vengaivasal, Chennai 600100",
hours:["Mon–Sat: 5 AM – 10 PM","Sun: 6 AM – 1 PM"],insta:"https://www.instagram.com/furyfitness.medavakkam",
maps:"https://maps.app.goo.gl/7aUAYMtLotZAYZSPA"};
const wa=t=>`https://wa.me/${FURY.phone}?text=${encodeURIComponent(t)}`;
const pages=[["Home","index.html"],["Memberships","memberships.html"],["Packages","packages.html"],["Trainers","trainers.html"],["About","about.html"],["Gallery","gallery.html"],["Contact","contact.html"]];
const cur=location.pathname.split("/").pop()||"index.html";
document.body.insertAdjacentHTML("afterbegin",`<div id="loader"><div class="ld"><img src="images/logo-full.png" alt="Fury Fitness"><b>FURY FITNESS</b><i></i></div></div>
<div class="strip"><span>Fury Fitness &middot; Medavakkam, Chennai &middot; <a href="memberships.html"><!--start-offer-->15% off on all plans<!--end-offer--></a></span><span class="top-hours">${FURY.hours.map(time=>`<span>${time}</span>`).join("")}</span></div>
<header><div class="wrap nav"><a class="brand" href="index.html"><img src="images/logo.png" alt="Fury Fitness logo"><span>FURY FITNESS</span></a>
<nav id="nav"><ul>${pages.map(p=>`<li><a href="${p[1]}" class="${p[1]==cur?"on":""}">${p[0]}</a></li>`).join("")}</ul></nav>
<a class="btn fill" href="${wa("Hi Fury Fitness, I want to join the gym.")}">Join now</a><button class="burger" aria-label="Menu" id="bg"><span></span><span></span></button></div></header>`);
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
<footer><div class="wrap"><div class="fg"><div><a class="brand" href="index.html"><img src="images/logo.png" alt=""><span>FURY FITNESS</span></a><p style="margin-top:14px">Fury Fitness, Vengaivasal, Chennai.</p></div>
<div><h4>Explore</h4><ul>${pages.map(p=>`<li><a href="${p[1]}">${footerIcon(p[0])}${p[0]}</a></li>`).join("")}</ul></div>
<div><h4>Follow</h4><ul><li><a href="${FURY.insta}" target="_blank" rel="noopener">${footerIcon("Instagram")}Instagram</a></li><li><a href="${FURY.maps}" target="_blank" rel="noopener">${footerIcon("pin")}Google Maps</a></li><li><a href="${wa("Hi Fury Fitness")}"><svg viewBox="0 0 24 24" class="footer-icon" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>WhatsApp</a></li></ul></div>
<div><h4>Visit</h4><p class="visit-links"><span>${footerIcon("pin")}${FURY.addr}</span><a href="tel:+${FURY.phone}">${footerIcon("phone")}${FURY.phoneShow}</a><a href="mailto:${FURY.email}">${footerIcon("email")}${FURY.email}</a><span>${footerIcon("hours")}${FURY.hours.join("<br>")}</span></p></div></div>
<div class="copy">© 2026 Fury Fitness, Medavakkam. All rights reserved.</div></div></footer>`);
let seen=false;try{seen=!!sessionStorage.getItem("fury_intro")}catch(e){}
const ld=document.getElementById("loader");
if(seen){ld.remove()}else{try{sessionStorage.setItem("fury_intro","1")}catch(e){}
window.addEventListener("load",()=>setTimeout(()=>{ld.classList.add("done");setTimeout(()=>ld.remove(),800)},1900))}
document.getElementById("bg").onclick=()=>document.getElementById("nav").classList.toggle("open");
document.querySelectorAll("[data-wa]").forEach(a=>a.href=wa(a.dataset.wa));
document.querySelectorAll(".ph img,.avatar img").forEach(i=>i.onerror=()=>i.remove());
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}));
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
const f=document.getElementById("enq");if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
location.href=wa(`Hi Fury Fitness, I'm ${d.get("n")} (${d.get("p")}). I am interested in: ${d.get("g")}. Please contact me.`)};
const A=document.getElementById("a1");if(A){A.textContent=FURY.addr;a2.innerHTML=`<a href="tel:+${FURY.phone}">${FURY.phoneShow}</a><br><a href="mailto:${FURY.email}">${FURY.email}</a>`;a3.innerHTML=FURY.hours.join("<br>")}

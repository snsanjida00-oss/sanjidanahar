// ===== EDIT YOUR DETAILS HERE =====
const CONFIG={email:"",whatsapp:"",cv:"",facebook:"",instagram:"",linkedin:""}; // whatsapp: 8801XXXXXXXXX, cv: "cv.pdf"
// images: ["images/a.jpg","images/b.jpg"]
const PROJECTS=[
["Bloom Logo","Logo Design","A simple, flexible mark for a boutique."],
["Cafe Identity","Branding","Colors, type and stationery for a cafe."],
["Eid Campaign","Social Media","A matching set of festive posts."],
["Event Poster","Poster & Flyer","Bold layout for a local event."],
["Studio Cards","Business Card","A clean two-sided card."],
["School ID","ID Card","Readable ID cards for students and staff."],
["Honey Pack","Packaging","Label and box design for a food product."],
["CV Layout","Other Designs","A clear, modern resume design."]
].map(p=>({title:p[0],cat:p[1],text:p[2],images:[]}));
const SKILLS={"Logo Design":85,"Brand Identity":80,"Adobe Illustrator":85,"Adobe Photoshop":85,"Canva":90,"Social Media Design":85,"Print Design":80,"Marketing Materials":80,"Creative Design":85}; // bar length: change freely
const SERVICES=[["✒️","Logo Design","Distinctive marks for your business."],["🎨","Brand Identity Design","A consistent look everywhere."],["📱","Social Media Post Design","Posts that stop the scroll."],["📰","Poster & Flyer Design","Clear, eye-catching promotion."],["💼","Business Card Design","A strong first impression."],["📄","CV & Resume Design","Present your experience clearly."],["🪪","ID Card Design","Neat cards for teams and schools."],["📦","Packaging Design","Packs that stand out on shelves."],["🖼️","Banner Design","Large and digital banners."],["📣","Marketing Materials","Brochures, leaflets and more."]];
const REVIEWS=["The design matched our idea perfectly.","Fast, friendly and careful with details.","Our posts now look professional."];
// ===== END OF EDITABLE DATA =====
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const nav=["Home","About","Services","Skills","Portfolio","Experience","Contact"].map(n=>`<a href="#${n.toLowerCase()}">${n}</a>`).join("");
$("#links").innerHTML=$("#fl").innerHTML=nav;
$("#sk").innerHTML=Object.entries(SKILLS).map(([k,v])=>`<div class="card"><h3>${k}</h3><div class="bar"><i style="width:${v}%"></i></div></div>`).join("");
$("#sv").innerHTML=SERVICES.map(([i,t,d])=>`<div class="card">${i}<h3>${t}</h3><p>${d}</p></div>`).join("");
$("#tm").innerHTML=REVIEWS.map(r=>`<div class="card"><p>“${r}”</p><h3>Client name</h3><small>Sample testimonial</small></div>`).join("");
const pic=(p,s)=>s?`<img class="ph" src="${s}" alt="${p.title}" loading="lazy">`:`<div class="ph" role="img" aria-label="${p.title} sample">${p.title}</div>`;
function show(c){$("#works").innerHTML=PROJECTS.map((p,i)=>c=="All Projects"||p.cat==c?`<article class="card">${pic(p,p.images[0])}<h3>${p.title}</h3><p>${p.cat}. ${p.text}</p><button class="btn" data-p="${i}">View Project</button></article>`:"").join("");all("#filters button").forEach(b=>b.classList.toggle("fill",b.textContent==c))}
$("#filters").innerHTML=["All Projects","Logo Design","Branding","Social Media","Poster & Flyer","Business Card","ID Card","Packaging","Other Designs"].map(c=>`<button class="btn">${c}</button>`).join("");show("All Projects");
all(".social").forEach(e=>e.innerHTML=["facebook","instagram","linkedin"].map(n=>`<button class="btn" data-s="${n}">${n[0].toUpperCase()+n.slice(1)}</button>`).join(""));
let timer;function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(timer);timer=setTimeout(()=>t.style.display="none",3000)}
const go=(u,n)=>u?window.open(u,"_blank","noopener"):toast(n+" has not been added yet");
const mail=(q="")=>CONFIG.email?location.href=`mailto:${CONFIG.email}${q}`:toast("Email has not been added yet");
document.addEventListener("click",e=>{const b=e.target.closest("button,#links a");if(!b)return;
if(b.closest("#links")||b.id=="menu")$("#links").classList.toggle("open",b.id=="menu"&&!$("#links").classList.contains("open"));
if(b.closest("#filters"))show(b.textContent);
if(b.dataset.s)go(CONFIG[b.dataset.s],b.textContent);
if("cv"in b.dataset)go(CONFIG.cv,"CV");
if(b.id=="wa")go(CONFIG.whatsapp&&"https://wa.me/"+CONFIG.whatsapp,"WhatsApp");
if(b.id=="mail")mail();
if(b.id=="mode")document.documentElement.classList.toggle("light");
if(b.dataset.p){const p=PROJECTS[b.dataset.p];$("#dlg").innerHTML=(p.images.length?p.images:[""]).map(s=>pic(p,s)).join("<br>")+`<h3>${p.title}</h3><p>${p.cat}. ${p.text}</p><form method="dialog"><button class="btn">Close</button></form>`;$("#dlg").showModal()}});
$("#f").onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);mail(`?subject=${encodeURIComponent(d.get("s"))}&body=${encodeURIComponent(d.get("m")+"\n\n"+d.get("n")+" ("+d.get("e")+")")}`)};
$("#yr").textContent=new Date().getFullYear();

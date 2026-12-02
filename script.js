const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== EDITA AQUÍ TUS DATOS ===== */
// Pega el enlace de ALFITELL solo si la empresa te autoriza a publicarlo
const ALFITELL_URL = '';
const GH = 'https://github.com/fzzzman11/';
const projects = [
 {name:'ALFITELL', side:'def', cat:'Desarrollo', short:'Plataforma web de inventario, instalaciones y finanzas.', text:'Sistema de gestión con módulos de inventario, clientes, instalaciones, gastos, pagos, reportes en tiempo real y usuarios con permisos por rol. Incluye un escáner de códigos de barras que usa la cámara del celular o la computadora.', tags:['React','Node.js','PostgreSQL','JavaScript','HTML','CSS'], url:ALFITELL_URL},
 {name:'Auditor de rendimiento web', side:'off', cat:'Auditoría', short:'Analiza APIs, experiencia de usuario y bloqueos de interfaz.', text:'Herramienta para aplicaciones Angular. Mide tiempos de respuesta de cada API y TTFB, revisa el tamaño del DOM, la memoria y los recursos pesados, y detecta bloqueos de la interfaz de más de 50 ms.', tags:['Python','JavaScript']},
 {name:'NetGuard-IDS', side:'def', cat:'Defensa', short:'Detección de intrusiones con alertas en tiempo real.', text:'Detecta escaneos de puertos (SYN, UDP, XMAS y Null) y floods ICMP y HTTP, y muestra las alertas en un panel web. Proyecto académico.', tags:['Python','Flask','Scapy','Linux'], url:GH+'netguard-ids'},
 {name:'Shadow-HoneyLog', side:'def', cat:'Defensa', short:'Honeypot SSH con reportes de intentos de acceso.', text:'Registra intentos fallidos de acceso SSH y genera un reporte con las direcciones IP y usuarios más repetidos.', tags:['Bash','Linux'], url:GH+'honeylog'},
 {name:'WiFi Audit Lab', side:'off', cat:'Auditoría', short:'Interfaz guiada para auditoría WPA/WPA2 en laboratorio.', text:'Aplicación académica que guía las fases de una auditoría con aircrack-ng, solo para redes propias o autorizadas.', tags:['Python','PyQt6','Linux'], url:GH+'wifi-audit-gui'},
 {name:'SENATEVIL', side:'off', cat:'Auditoría', short:'Kit de auditoría para sistemas Linux desde la terminal.', text:'Menú interactivo para revisar usuarios, permisos, registros, puertos e integridad de archivos, con informes en TXT y HTML.', tags:['Bash','Linux'], url:GH+'Kit-herramientas---Ciberseguridad'}
];
const skills = {'Lenguajes':['Python','Bash','JavaScript','HTML','CSS'], 'Datos y sistemas':['PostgreSQL','Linux'], 'Redes':['Redes CCNA'], 'Pentesting':['Burp Suite','gobuster','subfinder','httpx'], 'Análisis forense':['Autopsy']};
const offensiveTools = {'Reconocimiento':['subfinder','httpx','gobuster'], 'Pruebas web':['Burp Suite'], 'Redes inalámbricas':['aircrack-ng'], 'Automatización':['Python','Bash']};
const certs = [
 {file:'certificado-redhat.PNG', name:'Red Hat System Administration I (RH124)', date:'5 ago 2025'},
 {file:'certificado-ciscp.PNG', name:'Junior Cybersecurity Analyst Career Path', date:'4 jun 2025'},
 {file:'ciberseguridad.jpg', name:'Fundamentos de Ciberseguridad', date:'4 jun 2025'},
 {file:'ccna-switching.jpg', name:'CCNA: Conmutación, Enrutamiento y Redes Inalámbricas', date:'3 jun 2025'},
 {file:'ccna-redes.jpg', name:'CCNA: Introducción a las redes', date:'26 may 2025'},
  {file:'python.jpg', name:'Fundamentos de Python 1', date:'2 oct 2024'}
];

/* Detalle de cada experiencia (texto en primera persona) */
const experiences = {
 win:{
  img:'assets/experiencia-win.PNG', alt:'Panel de la plataforma ALFITELL',
  when:'17 ago – 4 dic 2026', title:'Win', role:'Prácticas en seguridad de la información',
  detail:'En Win hice mis prácticas en seguridad de la información. Me encargué del monitoreo y la auditoría de la red, revisando el tráfico y los equipos para detectar comportamientos anómalos. Además desarrollé ALFITELL, una plataforma web de gestión con módulos de inventario, clientes e instalaciones, e integré un escáner de códigos de barras que registra los productos en tiempo real usando la cámara.'
 },
 innovated:{
  img:'assets/experiencia-innovated.PNG', alt:'Captura de auditoría de seguridad web',
  when:'16 feb – 19 jun 2026', title:'Corporación Tecnológica Innovated S.A.C.', role:'Pentester junior, auditoría de seguridad',
  detail:'En Corporación Tecnológica Innovated trabajé como pentester junior. Audité las aplicaciones web que desarrollaba la empresa combinando pruebas manuales con herramientas de automatización en Python. Documenté y reporté los errores y fallos que encontraba, priorizando su impacto para que el equipo pudiera corregirlos a tiempo.'
 }
};

/* Foto personal: assets/foto-cv-fabio.jpg (optimizada desde assets/foto-cv-fabio.png) */
const photo = new Image();
photo.onload = () => $('#avatar').replaceChildren(photo);
photo.alt = 'Foto de Fabio Narváez'; photo.src = 'assets/foto-cv-fabio.jpg';

function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2200)}

/* Tema */
function setTheme(t){document.documentElement.dataset.theme=t;$('#theme').textContent=t==='dark'?'Modo claro':'Modo oscuro';try{localStorage.setItem('theme',t)}catch{}}
let saved;try{saved=localStorage.getItem('theme')}catch{}
setTheme(saved||'light');
const flip=()=>{if(document.documentElement.dataset.mode)resetLado(false);setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')};
$('#theme').onclick=flip;

/* Intro de bienvenida con el logo */
const intro=$('#intro');let introClosed=false;
function closeIntro(){
 if(introClosed||!intro)return;introClosed=true;
 intro.classList.add('done');document.body.classList.remove('no-scroll');
 setTimeout(()=>intro.remove(),800);
}
if(intro){document.body.classList.add('no-scroll');setTimeout(closeIntro,calm?500:1800)}

/* Menú, progreso y sección activa */
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#nav').onclick=()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)};
function onScroll(){
 const max=document.documentElement.scrollHeight-innerHeight;
 $('#progress').style.transform=`scaleX(${max?scrollY/max:0})`;
 let cur='';$$('main section').forEach(s=>{if(s.hidden)return;const top=s.getBoundingClientRect().top;if(top<innerHeight*.8)s.classList.add('seen');if(top<innerHeight*.4)cur=s.id});
 $$('#nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+cur));
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* Texto que se escribe */
const roles=['Pentester Junior','especialista en seguridad ofensiva','creador de herramientas'];
if(!calm){let r=0,i=roles[0].length,del=true;(function type(){const w=roles[r];i+=del?-1:1;$('#typed').textContent=w.slice(0,i);let wait=del?35:70;if(!del&&i===w.length){del=true;wait=1800}else if(del&&i===0){del=false;r=(r+1)%roles.length;wait=300}setTimeout(type,wait)})()}

/* Red animada */
const cv=$('#net'),cx=cv.getContext('2d');let W,H,nodes=[],mouse={x:-999,y:-999},pulses=[],visible=true;
function size(){const d=devicePixelRatio||1;W=cv.offsetWidth;H=cv.offsetHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);nodes=Array.from({length:Math.min(90,W*H/13000|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))}
function draw(){
 if(visible){cx.clearRect(0,0,W,H);cx.strokeStyle=cx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--accent');
  nodes.forEach((a,i)=>{if(!calm){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1}
   const near=Math.hypot(a.x-mouse.x,a.y-mouse.y)<170;
   for(let j=i+1;j<nodes.length;j++){const b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){cx.globalAlpha=(1-d/120)*.25;line(a,b)}}
   if(near){cx.globalAlpha=.55;line(a,mouse)}
   cx.globalAlpha=near?.9:.35;cx.beginPath();cx.arc(a.x,a.y,near?3.5:2,0,7);cx.fill()});
  pulses=pulses.filter(p=>p.r<260);pulses.forEach(p=>{p.r+=4;cx.globalAlpha=1-p.r/260;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.stroke()});}
 if(!calm)requestAnimationFrame(draw)
}
function line(a,b){cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
const hero=$('.hero'),at=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
hero.onpointermove=e=>{mouse=at(e)};hero.onpointerleave=()=>{mouse={x:-999,y:-999}};hero.onpointerdown=e=>{pulses.push({...at(e),r:0})};
new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(hero);
let lastW=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lastW){lastW=innerWidth;size();if(calm)draw()}});size();draw();

/* Ventana de detalle */
const modal=$('#modal');
function openModal(html){$('#modalBody').innerHTML=html;modal.showModal()}
$$('dialog .close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}));

/* Detalle de experiencia con imagen + explicación */
const expModal=$('#exp-modal'), expBody=$('#exp-modal-body');
function openExperience(id){
 const e=experiences[id]; if(!e) return;
 expBody.innerHTML=`<div class="exp-detail"><figure class="exp-detail-media"><img src="${e.img}" alt="${e.alt}"></figure><div class="exp-detail-body"><time>${e.when}</time><h3>${e.title}</h3><p class="sub">${e.role}</p><p>${e.detail}</p></div></div>`;
 expModal.showModal();
}
$$('[data-exp]').forEach(el=>{
 const go=()=>openExperience(el.dataset.exp);
 el.addEventListener('click',go);
 el.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}});
});

/* Seguridad defensiva y ofensiva */
function openProject(p){
 openModal(`<h3>${p.name}</h3><p>${p.text}</p><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>${p.url?`<a class="btn solid" href="${p.url}" target="_blank" rel="noopener">Abrir proyecto</a>`:''}`)
}
function projectCard(p){
 const b=document.createElement('button');b.className='pcard';
 b.innerHTML=`<span><b>${p.name}</b><small>${p.short}</small></span><span class="go">Ver →</span>`;
 b.onclick=()=>openProject(p);return b
}
function renderSides(){
 $('#defProjects').replaceChildren(...projects.filter(p=>p.side==='def').map(projectCard));
 $('#offProjects').replaceChildren(...projects.filter(p=>p.side==='off').map(projectCard));
 $('#defSkills').replaceChildren(...Object.entries(skills).filter(([g])=>g!=='Pentesting').map(([g,list])=>{
  const d=document.createElement('div');d.className='skill-group';
  d.innerHTML=`<h4>${g}</h4><div class="skill-chips">${list.map(s=>`<span>${s}</span>`).join('')}</div>`;return d
 }));
 $('#offTools').replaceChildren(...Object.entries(offensiveTools).map(([g,list])=>{
  const d=document.createElement('div');d.className='tool-group';
  d.innerHTML=`<h4>${g}</h4><div class="tool-chips">${list.map(s=>`<span>${s}</span>`).join('')}</div>`;return d
 }));
}
renderSides();

/* Selector cielo / infierno */
const panels={def:$('#defensiva'),off:$('#ofensiva')};
function showLado(mode){
 const panel=panels[mode]; if(!panel) return;
 Object.entries(panels).forEach(([k,el])=>{if(el) el.hidden=(k!==mode)});
 panel.classList.add('seen');
 document.documentElement.dataset.mode=mode;
 setTheme(mode==='off'?'dark':'light');
 panel.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));
 requestAnimationFrame(()=>panel.scrollIntoView({behavior:'smooth',block:'start'}));
}
function resetLado(scroll=true){
 delete document.documentElement.dataset.mode;
 Object.values(panels).forEach(el=>{if(el) el.hidden=true});
 if(scroll) $('#lados').scrollIntoView({behavior:'smooth',block:'start'});
}
$$('[data-lado]').forEach(b=>b.onclick=()=>showLado(b.dataset.lado));
$$('[data-volver]').forEach(b=>b.onclick=()=>resetLado());

/* Certificados */
certs.forEach(c=>{const b=document.createElement('button');b.className='cert';b.innerHTML=`<img src="assets/${c.file}" alt="Certificado ${c.name}" loading="lazy"><b>${c.name}</b><small>${c.date}</small>`;
 b.onclick=()=>openModal(`<img src="assets/${c.file}" alt="Certificado ${c.name}">`);$('#certList').append(b)});

/* Terminal */
const answers={
 help:'Comandos: whoami, skills, experiencia, proyectos, certificados, contacto, tema, clear',
  whoami:'Fabio Santos Narváez Díaz\nPentester Junior, Trujillo, Perú.',
 skills:Object.entries(skills).map(([k,v])=>`${k}: ${v.join(', ')}`).join('\n'),
 experiencia:'Win (2026): seguridad de la información\nInnovated (2026): auditoría de seguridad',
 proyectos:projects.map(p=>'- '+p.name).join('\n'),
 certificados:certs.map(c=>'- '+c.name).join('\n'),
 contacto:'fazzztos11@gmail.com\ngithub.com/fzzzman11'
};
function say(text,cls){const d=document.createElement('div');d.textContent=text;if(cls)d.className=cls;$('#out').append(d);$('#out').scrollTop=1e6}
function run(raw){const c=raw.trim().toLowerCase();if(!c)return;if(c==='clear'){$('#out').replaceChildren();return}say('$ '+c,'q');if(c==='tema'){flip();say('Tema cambiado.')}else say(Object.hasOwn(answers,c)?answers[c]:'Comando no encontrado. Escribe help.')}
$('#termForm').onsubmit=e=>{e.preventDefault();run($('#cmd').value);$('#cmd').value=''};
$$('[data-cmd]').forEach(b=>b.onclick=()=>run(b.dataset.cmd));
say('Bienvenido. Escribe help o toca un comando.');

/* Buscador (Ctrl+K) */
const pal=$('#palette'),items=[...$$('#nav a').map(a=>({t:'Ir a '+a.textContent,f:()=>location.hash=a.hash})),...projects.map(p=>({t:'Proyecto: '+p.name,f:()=>openProject(p)})),{t:'Abrir CV',f:()=>window.open('cv.html','_blank')},{t:'Cambiar tema',f:flip}];
const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();let found=[],sel=0;
function list(){found=items.filter(i=>norm(i.t).includes(norm($('#search').value)));sel=Math.max(0,Math.min(sel,found.length-1));
 $('#results').replaceChildren(...found.map((i,n)=>{const li=document.createElement('li'),b=document.createElement('button');b.textContent=i.t;if(n===sel)b.className='sel';b.onclick=()=>{pal.close();i.f()};li.append(b);return li}));
 $('.sel')?.scrollIntoView({block:'nearest'})}
function openPal(){if(modal.open||pal.open)return;$('#search').value='';sel=0;list();pal.showModal()}
$('#openCmd').onclick=openPal;$('#search').oninput=()=>{sel=0;list()};
$('#search').onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel+=e.key==='ArrowDown'?1:-1;list()}if(e.key==='Enter'){e.preventDefault();$('.sel')?.click()}};
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPal()}});

/* Contacto */
$('#copy').onclick=()=>navigator.clipboard?.writeText('fazzztos11@gmail.com').then(()=>toast('Correo copiado'),()=>toast('No se pudo copiar'))??toast('No se pudo copiar');

/* Aparición al hacer scroll */
const revealIO=calm?null:new IntersectionObserver(entries=>{
 entries.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');revealIO.unobserve(e.target)})
},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
function reveal(selector,root=document){
 [...root.querySelectorAll(selector)].forEach((el,i)=>{
  if(el.dataset.reveal)return;el.dataset.reveal='1';el.classList.add('reveal');
  if(calm){el.classList.add('in');return}
  el.style.setProperty('--d',Math.min(i,7)*70+'ms');revealIO.observe(el)
 })
}
reveal('.side-head');
reveal('.pcard',$('#defProjects'));
reveal('.skill-group',$('#defSkills'));
reveal('.tool-group',$('#offTools'));
reveal('.off-sub');
reveal('.pcard',$('#offProjects'));
reveal('.exp-card');
reveal('.cert',$('#certList'));
reveal('#sobre .two > div');
reveal('#contacto .two > div');

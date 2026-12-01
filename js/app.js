/* NELSON.OS — lógica del escritorio: datos, ventanas, barra de tareas, reloj, arranque y protector de pantalla */
/* ---------------- DATA ---------------- */
const ICONS = {
  txt:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="3" y="1" width="9" height="14" fill="#fff" stroke="#000" stroke-width="1"/><rect x="10" y="1" width="3" height="3" fill="#c3c3c3"/><rect x="5" y="5" width="6" height="1" fill="#1a1aa8"/><rect x="5" y="7" width="6" height="1" fill="#1a1aa8"/><rect x="5" y="9" width="4" height="1" fill="#1a1aa8"/><rect x="5" y="11" width="5" height="1" fill="#1a1aa8"/></svg>`,
  folder:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="1" y="3" width="6" height="2" fill="#e8b830"/><rect x="1" y="4" width="14" height="10" fill="#ffd84a" stroke="#000" stroke-width=".8"/><rect x="1" y="6" width="14" height="1" fill="#e8b830"/></svg>`,
  cert:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="1" y="2" width="14" height="10" fill="#fff" stroke="#000" stroke-width=".8"/><rect x="3" y="4" width="8" height="1" fill="#000"/><rect x="3" y="6" width="6" height="1" fill="#777"/><circle cx="12" cy="10" r="2.5" fill="#ff2fa8"/><rect x="10" y="12" width="1.5" height="3" fill="#ff2fa8"/><rect x="12.5" y="12" width="1.5" height="3" fill="#ff2fa8"/></svg>`,
  chip:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="3" y="3" width="10" height="10" fill="#1b1b1b"/><rect x="5" y="5" width="6" height="6" fill="#b6ff3b"/><g fill="#c3c3c3"><rect x="1" y="4" width="2" height="1"/><rect x="1" y="7" width="2" height="1"/><rect x="1" y="10" width="2" height="1"/><rect x="13" y="4" width="2" height="1"/><rect x="13" y="7" width="2" height="1"/><rect x="13" y="10" width="2" height="1"/><rect x="4" y="1" width="1" height="2"/><rect x="7" y="1" width="1" height="2"/><rect x="10" y="1" width="1" height="2"/><rect x="4" y="13" width="1" height="2"/><rect x="7" y="13" width="1" height="2"/><rect x="10" y="13" width="1" height="2"/></g></svg>`,
  mail:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="1" y="3" width="14" height="10" fill="#fff" stroke="#000" stroke-width=".8"/><path d="M1 3 L8 9 L15 3" fill="none" stroke="#000" stroke-width="1"/><rect x="11" y="9" width="4" height="4" fill="#ff2fa8"/></svg>`,
  trash:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="3" y="4" width="10" height="11" fill="#d8d8d8" stroke="#000" stroke-width=".8"/><rect x="2" y="2" width="12" height="2" fill="#a7a7a7" stroke="#000" stroke-width=".8"/><rect x="5" y="6" width="1" height="7" fill="#777"/><rect x="8" y="6" width="1" height="7" fill="#777"/><rect x="11" y="6" width="1" height="7" fill="#777"/></svg>`,
  exe:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="1" y="2" width="14" height="12" fill="#c3c3c3" stroke="#000" stroke-width=".8"/><rect x="1" y="2" width="14" height="3" fill="#1a1aa8"/><rect x="3" y="7" width="4" height="4" fill="#b6ff3b"/><rect x="9" y="7" width="4" height="1" fill="#000"/><rect x="9" y="9" width="3" height="1" fill="#000"/></svg>`,
  phone:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="4" y="1" width="8" height="14" fill="#1b1b1b"/><rect x="5" y="3" width="6" height="9" fill="#b6ff3b"/><rect x="7" y="13" width="2" height="1" fill="#777"/></svg>`,
  shield:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M8 1 L14 3 L14 8 Q14 13 8 15 Q2 13 2 8 L2 3 Z" fill="#3a6fd8" stroke="#000" stroke-width=".8"/><path d="M5 8 L7 10 L11 5" fill="none" stroke="#fff" stroke-width="1.5"/></svg>`,
  web:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><circle cx="8" cy="8" r="6.5" fill="#3a6fd8" stroke="#000" stroke-width=".8"/><path d="M1.5 8h13M8 1.5v13M3 4.5h10M3 11.5h10" stroke="#b6ff3b" stroke-width=".8" fill="none"/></svg>`,
  net:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="6" y="1" width="4" height="3" fill="#ff2fa8" stroke="#000" stroke-width=".6"/><rect x="1" y="11" width="4" height="3" fill="#3a6fd8" stroke="#000" stroke-width=".6"/><rect x="11" y="11" width="4" height="3" fill="#3a6fd8" stroke="#000" stroke-width=".6"/><rect x="6" y="11" width="4" height="3" fill="#3a6fd8" stroke="#000" stroke-width=".6"/><path d="M8 4v4M3 11V8h10v3M8 8v3" stroke="#000" stroke-width=".8" fill="none"/></svg>`,
  test:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="2" y="1" width="12" height="14" fill="#fff" stroke="#000" stroke-width=".8"/><path d="M4 4l1 1 2-2M4 8l1 1 2-2M4 12l1 1 2-2" stroke="#0a9a3a" stroke-width="1" fill="none"/><rect x="8" y="4" width="4" height="1" fill="#000"/><rect x="8" y="8" width="4" height="1" fill="#000"/><rect x="8" y="12" width="4" height="1" fill="#000"/></svg>`,
  db:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><ellipse cx="8" cy="3.5" rx="5.5" ry="2" fill="#ffd84a" stroke="#000" stroke-width=".8"/><path d="M2.5 3.5v9c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2v-9" fill="#ffd84a" stroke="#000" stroke-width=".8"/><path d="M2.5 7c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2M2.5 10c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2" fill="none" stroke="#000" stroke-width=".6"/></svg>`
};

const PROJECTS = [
  {id:'gluciapp', file:'GluciApp.apk', icon:'phone', title:'GluciApp', when:'Proyecto de tesis · 2026',
   desc:'Aplicación Android que estima, a partir de la carga glucémica de la cena, si la glucosa en ayunas del día siguiente estará en un rango seguro. Pensada para adultos mayores en Guatemala.',
   did:['Desarrollo completo en Kotlin + Jetpack Compose con arquitectura MVVM','Autenticación y datos con Firebase (Authentication + Cloud Firestore)','Pruebas unitarias con JUnit sobre el módulo de predicción','Documentación técnica: UML, DFD, diccionario de datos','Validada con una usuaria real de la tercera edad'],
   stack:['Kotlin','Jetpack Compose','MVVM','Firebase','JUnit','Scrum'],
   video:'https://www.youtube.com/watch?v=XNnABxSKkdQ'},
  {id:'gym', file:'power_gym_seguro.html', icon:'shield', title:'Sistema web seguro — The Power Gym', when:'Seminario de Tecnologías de Información · 2026',
   desc:'Sistema web para gestionar clientes, membresías, pagos y bitácora de un gimnasio real, construido con OWASP ASVS y ciclo de desarrollo seguro (SSDLC). Está en producción y el personal lo usa a diario.',
   did:['Product Owner: prioricé el backlog y diseñé las pantallas del frontend','Módulo Perímetro y Dashboard: protección de archivos ocultos y del puerto del servidor, reportes al administrador','Pentesting con Nmap, Gobuster y sqlmap','Contraseñas con bcrypt, roles y bitácora de solo lectura'],
   stack:['HTML','CSS','JavaScript','Python','MySQL','OWASP ASVS','Railway'],
   shots:[
     ['img/power-gym/01-login.jpg','Inicio de sesión con contraseña cifrada y acceso por rol'],
     ['img/power-gym/02-panel.jpg','Panel de inicio con el resumen del gimnasio'],
     ['img/power-gym/03-clientes.jpg','Módulo de clientes (datos personales ocultos)'],
     ['img/power-gym/04-pagos.jpg','Registro de pagos que actualiza la membresía'],
     ['img/power-gym/05-usuarios.jpg','Administración de usuarios del sistema (correos ocultos)'],
     ['img/power-gym/06-bitacora.jpg','Bitácora de solo lectura con fecha, usuario, rol e IP'],
     ['img/power-gym/07-nmap.jpg','Pentesting: Nmap confirma el puerto 3306 filtrado'],
     ['img/power-gym/08-gobuster.jpg','Pentesting: Gobuster sin archivos ni rutas expuestas']
   ]},
  {id:'auditoria', file:'auditoria_erp.log', icon:'shield', title:'Auditoría de un ERP académico', when:'Seguridad y Auditoría de Sistemas · 2026',
   desc:'Rol de auditor sobre los módulos de otros equipos dentro de un ERP en C# de tres capas.',
   did:['Auditoría del componente Consultas y del módulo Ventas y Cuentas por Cobrar','Revisión de separación de capas (MVC) y estándares de código','Revisión del funcionamiento del software'],
   stack:['C#','Arquitectura en capas','Auditoría','Git'],
   shots:[
     ['img/auditoria/01-checklist.jpg','Checklist de la segunda revisión del componente Consultas'],
     ['img/auditoria/02-hallazgo.jpg','Revisión de estandarización con corrección señalada'],
     ['img/auditoria/03-arquitectura-mvc.jpg','Verificación de la arquitectura MVC en el código'],
     ['img/auditoria/04-resultados.jpg','Resultados finales: esperado vs. alcanzado']
   ]},
  {id:'tarjetas', file:'emision_tarjetas.bpmn', icon:'test', title:'Emisión de tarjetas de crédito', when:'Ingeniería de Software · 2026',
   desc:'Análisis y optimización del proceso bancario de emisión de tarjetas de crédito, de la solicitud a la activación.',
   did:['Análisis BPM de punta a punta y propuesta de automatización con verificación antifraude','Diagramas BPMN, casos de uso, UML y modelo entidad-relación','EDT, ruta crítica, cronograma y presupuesto con curva S'],
   stack:['BPMN','UML','Gestión de proyectos']},
  {id:'bonanza', file:'bonanza_web.html', icon:'web', title:'Restaurante Bonanza', when:'Desarrollo Web · 2025',
   desc:'Sitio web para un restaurante, desarrollado en equipo.',
   did:['Frontend con HTML, CSS y JavaScript','Modelo de datos y scripts en MySQL'],
   stack:['HTML','CSS','JavaScript','MySQL']},
  {id:'hotel', file:'erp_hotel_san_carlos.exe', icon:'db', title:'ERP Hotel San Carlos', when:'Análisis de Sistemas II · 2025',
   desc:'Sistema ERP de escritorio para un hotel, desarrollado por todo el curso en C# con arquitectura MVC por capas y DLL, sobre MySQL. Mi parte fue el componente Consultas Complejas y el submódulo de Cuentas por Cobrar del Módulo Comercial.',
   did:['Desarrollé el componente Consultas Complejas con MVC: arma consultas simples y compuestas sin escribir SQL, con condiciones AND/OR, 12 comparadores (igual, contiene, entre, es nulo…), agrupación y ordenamiento',
        'Las consultas se guardan en la base de datos para volver a ejecutarlas, editarlas o eliminarlas, con validaciones de errores',
        'El componente fue aprobado con certificado para pasar a implementación; escribí su manual de usuario',
        'Módulo Comercial: desarrollé el submódulo Cuentas por Cobrar (recibos, pagos parciales, saldos por cliente, antigüedad de saldos y cierre de caja) y sus diagramas UML'],
   stack:['C#','Windows Forms','MVC','DLL','MySQL','UML','Git/GitHub'],
   videoFile:'video/consultas-complejas.mp4',
   shots:[
     ['img/hotel-san-carlos/01-consulta-filtrada.jpg','Consultas Complejas: búsqueda con condición y consultas guardadas'],
     ['img/hotel-san-carlos/02-comparadores.jpg','Los 12 tipos de comparador disponibles'],
     ['img/hotel-san-carlos/03-rango-fechas.jpg','Consulta por rango de fechas con el comparador "Entre"'],
     ['img/hotel-san-carlos/04-consultas-guardadas-mysql.jpg','Las consultas guardadas en la tabla consultas_guardadas de MySQL'],
     ['img/hotel-san-carlos/05-secuencias-cxc.jpg','Diagrama de secuencias del submódulo Cuentas por Cobrar'],
     ['img/hotel-san-carlos/06-infografia-cxc.jpg','Infografía del submódulo CxC, DLL, MDI y Git']
   ]},
  {id:'red', file:'red_multisede.net', icon:'net', title:'Red multisede', when:'Redes / Telecomunicaciones · 2026',
   desc:'Diseño de la red de una organización con varias sedes.',
   did:['Diseño jerárquico con VLANs y OSPF','Balance de enlace y auditoría de la red'],
   stack:['Cisco','VLAN','OSPF']}
];

const CERTS = [
  ['CCNA R&S: Introduction to Networks','Cisco Networking Academy · Carta de mérito','2020'],
  ['PCAP: Programming Essentials in Python','Cisco Networking Academy','2020'],
  ['NDG Linux Unhatched','Cisco Networking Academy','2020'],
  ['Get Connected','Cisco Networking Academy','2020'],
  ['IT Essentials: PC Hardware and Software','Cisco Networking Academy','2019'],
  ['Curso de aprendizaje HTML','Codecademy','2025'],
  ['Cero Papel Inteligente: gestión documental, firmas digitales, automatización e IA','Curso de capacitación · 9 h','2026']
];

const SKILLS = {
  'Lenguajes':[['C#',7],['Kotlin',6],['Python',6],['SQL',8],['JavaScript',5],['HTML / CSS',7]],
  'Datos':[['SQL Server',7],['MySQL',7],['Firestore',6]],
  'Calidad y seguridad':[['Casos de prueba',7],['JUnit',5],['OWASP ASVS',6],['Nmap / sqlmap',6],['Auditoría de código',6]],
  'Infraestructura':[['Linux',6],['Redes Cisco',7]]
};

const DESK = [
  ['w-about','leeme.txt','txt'],
  ['w-projects','Proyectos','folder'],
  ['w-certs','Certificados','cert'],
  ['w-skills','Habilidades','chip'],
  ['w-contact','contacto.exe','mail'],
  ['w-trash','Papelera','trash']
];

/* ---------------- BUILD ---------------- */
const $ = s => document.querySelector(s);
const iconsEl = $('#icons');
DESK.forEach(([id,label,ic])=>{
  const b=document.createElement('button'); b.className='icon';
  b.innerHTML=ICONS[ic]+`<span>${label}</span>`;
  b.addEventListener('click',()=>{ document.querySelectorAll('.icon').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); if(matchMedia('(pointer:coarse)').matches) openWin(id);});
  b.addEventListener('dblclick',()=>openWin(id));
  b.addEventListener('keydown',e=>{if(e.key==='Enter')openWin(id)});
  iconsEl.appendChild(b);
});

const ex=$('#explorer');
PROJECTS.forEach(p=>{
  const f=document.createElement('button'); f.className='file';
  f.innerHTML=ICONS[p.icon]+`<span>${p.file}</span>`;
  const go=()=>openProject(p);
  f.addEventListener('dblclick',go); f.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
  if(matchMedia('(pointer:coarse)').matches) f.addEventListener('click',go);
  ex.appendChild(f);
});
$('#projcount').textContent=PROJECTS.length+' objeto(s)';

/* Saca el ID de cualquier link de YouTube (youtu.be, watch?v=, shorts, embed) */
function ytId(url){
  const m=(url||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m?m[1]:null;
}
function videoBlock(p){
  if(p.videoFile) return `<h3 style="margin-top:12px">Demo en video</h3>
    <div class="video"><video src="${p.videoFile}" controls preload="metadata" playsinline></video></div>`;
  const id=ytId(p.video); if(!id) return '';
  const link=`https://www.youtube.com/watch?v=${id}`;
  return `<h3>Demo en video</h3>
    <div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="Video de ${p.title}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>
    <a class="ascii" href="${link}" target="_blank" rel="noopener">╔══════════════════════════╗
║  ▶ VER EN YOUTUBE        ║
╚══════════════════════════╝</a>`;
}
function shotsBlock(p){
  if(!p.shots||!p.shots.length) return '';
  return `<h3 style="margin-top:12px">Capturas</h3><div class="gallery">${p.shots.map((s,i)=>`<button class="thumb" data-i="${i}" title="${s[1]}"><img src="${s[0]}" alt="${s[1]}" loading="lazy"></button>`).join('')}</div>`;
}
/* Visor de imágenes */
let vw={p:null,i:0};
function showShot(){
  const s=vw.p.shots[vw.i];
  $('#vimg').src=s[0]; $('#vimg').alt=s[1]; $('#vcap').textContent=s[1];
  $('#vcount').textContent=(vw.i+1)+' / '+vw.p.shots.length;
  const w=$('#w-img'); w.dataset.title=s[0].split('/').pop()+' — Visor de imágenes'; w.querySelector('.t').textContent=w.dataset.title; renderTasks();
}
function openViewer(p,i){vw={p,i};openWin('w-img');showShot();}
function stepShot(d){if(!vw.p)return;vw.i=(vw.i+d+vw.p.shots.length)%vw.p.shots.length;showShot();}
function openProject(p){
  const w=$('#w-proj'); w.dataset.title=p.file; w.querySelector('.t').textContent=p.file;
  $('#projbody').innerHTML=`<h1>${p.title}</h1><p style="color:#555">${p.when}</p><p>${p.desc}</p>
    <h3>Qué hice</h3><ul style="margin:4px 0 12px;padding-left:22px">${p.did.map(d=>`<li>${d}</li>`).join('')}</ul>
    <div>${p.stack.map(s=>`<span class="tag">${s}</span>`).join('')}</div>${videoBlock(p)}${shotsBlock(p)}`;
  $('#projbody').querySelectorAll('.thumb').forEach(t=>t.addEventListener('click',()=>openViewer(p,+t.dataset.i)));
  openWin('w-proj');
}

const cb=$('#certbody');
CERTS.forEach(([n,o,y])=>{
  const d=document.createElement('div'); d.className='cert';
  d.innerHTML=`<div style="width:24px;height:24px">${ICONS.cert}</div><div><b>${n}</b><br><small>${o}</small></div><span class="yr">${y}</span>`;
  cb.appendChild(d);
});
$('#certcount').textContent=CERTS.length+' registros';

const sb=$('#skillbody');
Object.entries(SKILLS).forEach(([g,list])=>{
  const h=document.createElement('h2'); h.textContent=g; h.style.marginTop='8px'; sb.appendChild(h);
  list.forEach(([n,v])=>{
    const m=document.createElement('div'); m.className='meter';
    m.innerHTML=`<span>${n}</span><div class="track">${Array.from({length:10},(_,i)=>`<i class="${i<v?'':'off'}"></i>`).join('')}</div>`;
    sb.appendChild(m);
  });
});
const soft=document.createElement('div');
soft.innerHTML=`<hr class="dash"><h2>También</h2><span class="tag">Coordinación de equipos</span><span class="tag">Requerimientos</span><span class="tag">Scrum</span><span class="tag">UML / BPMN</span><span class="tag">Git</span><span class="tag">Autodidacta</span>`;
sb.appendChild(soft);

/* ---------------- WINDOW MANAGER ---------------- */
let z=10;
const wins=[...document.querySelectorAll('.win')];
wins.forEach(w=>{
  w.querySelector('.t').textContent=w.dataset.title;
  w.addEventListener('mousedown',()=>focusWin(w));
  w.querySelectorAll('.bar button').forEach(b=>b.addEventListener('click',e=>{
    e.stopPropagation(); const a=b.dataset.act;
    if(a==='close'){w.classList.remove('open','min');renderTasks();}
    if(a==='min'){w.classList.add('min');renderTasks();}
    if(a==='max'){ if(w.dataset.max){Object.assign(w.style,JSON.parse(w.dataset.max));delete w.dataset.max;} else {w.dataset.max=JSON.stringify({left:w.style.left,top:w.style.top,width:w.style.width,height:w.style.height});Object.assign(w.style,{left:'0px',top:'0px',width:'100vw',height:'calc(100vh - 40px)'});} }
  }));
  const bar=w.querySelector('.bar');
  bar.addEventListener('pointerdown',e=>{
    if(e.target.tagName==='BUTTON'||matchMedia('(max-width:760px)').matches) return;
    focusWin(w); bar.setPointerCapture(e.pointerId); bar.style.cursor='grabbing';
    const ox=e.clientX-w.offsetLeft, oy=e.clientY-w.offsetTop;
    const mv=ev=>{w.style.left=Math.max(-w.offsetWidth+80,Math.min(innerWidth-80,ev.clientX-ox))+'px';w.style.top=Math.max(0,Math.min(innerHeight-80,ev.clientY-oy))+'px';};
    const up=()=>{bar.removeEventListener('pointermove',mv);bar.style.cursor='';};
    bar.addEventListener('pointermove',mv); bar.addEventListener('pointerup',up,{once:true});
  });
});
function focusWin(w){wins.forEach(x=>x.classList.remove('active'));w.classList.add('active');w.style.zIndex=++z;renderTasks();}
function openWin(id){const w=document.getElementById(id);w.classList.add('open');w.classList.remove('min');focusWin(w);closeStart();}
function renderTasks(){
  const t=$('#tasks'); t.innerHTML='';
  wins.filter(w=>w.classList.contains('open')).forEach(w=>{
    const b=document.createElement('button'); b.className='tbtn'+(w.classList.contains('active')&&!w.classList.contains('min')?' pressed':'');
    b.innerHTML=`<span style="width:16px;height:16px;display:inline-block">${ICONS[w.dataset.icon]||''}</span>${w.dataset.title}`;
    b.onclick=()=>{ if(w.classList.contains('min')){w.classList.remove('min');focusWin(w);} else if(w.classList.contains('active')){w.classList.add('min');w.classList.remove('active');renderTasks();} else focusWin(w); };
    t.appendChild(b);
  });
}

/* ---------------- START MENU ---------------- */
const sl=$('#startlist');
[...DESK.slice(0,5).map(([id,l,ic])=>[l,ic,()=>openWin(id)]), null,
 ['Protector de pantalla','chip',()=>{closeStart();startSaver();}],
 ['Cerrar todo','trash',()=>{wins.forEach(w=>w.classList.remove('open','min'));renderTasks();closeStart();}]
].forEach(it=>{
  const li=document.createElement('li');
  if(!it){li.innerHTML='<hr>';sl.appendChild(li);return;}
  const b=document.createElement('button'); b.innerHTML=`<span style="width:22px;height:22px;display:inline-block">${ICONS[it[1]]}</span>${it[0]}`; b.onclick=it[2];
  li.appendChild(b); sl.appendChild(li);
});
function closeStart(){$('#startmenu').classList.remove('open');$('#start').classList.remove('pressed');}
$('#start').onclick=e=>{e.stopPropagation();$('#startmenu').classList.toggle('open');$('#start').classList.toggle('pressed');};
document.addEventListener('click',e=>{if(!e.target.closest('#startmenu'))closeStart();});

/* ---------------- CLOCK ---------------- */
function tick(){const d=new Date();$('#clock').textContent=d.toLocaleTimeString('es-GT',{hour:'2-digit',minute:'2-digit'});$('#date').textContent=d.toLocaleDateString('es-GT',{day:'2-digit',month:'short'});}
tick(); setInterval(tick,10000);

/* ---------------- COPY ---------------- */
$('#copymail').onclick=async()=>{
  const m=$('#copymsg');
  try{await navigator.clipboard.writeText('nelsongodinez10m@gmail.com');m.innerHTML='<span class="p">&gt;</span> Copiado al portapapeles.';}
  catch(e){m.innerHTML='<span class="p">&gt;</span> nelsongodinez10m@gmail.com';}
};

/* ---------------- SCREENSAVER (idle 60s) ---------------- */
let idle; const saver=$('#saver'), cv=$('#sv'), cx=cv.getContext('2d'); let raf;
function startSaver(){
  saver.classList.add('on'); cv.width=innerWidth; cv.height=innerHeight;
  const words=['QA','SQL','C#','KOTLIN','LINUX','TEST','BUG?','OK','PASS'];
  const pts=Array.from({length:40},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,dx:(Math.random()-.5)*2.4,dy:(Math.random()-.5)*2.4,w:words[Math.floor(Math.random()*words.length)],c:['#b6ff3b','#ff2fa8','#3a6fd8','#ffe600'][Math.floor(Math.random()*4)]}));
  (function loop(){cx.fillStyle='rgba(0,0,0,.18)';cx.fillRect(0,0,cv.width,cv.height);cx.font='28px VT323, monospace';
    pts.forEach(p=>{p.x+=p.dx;p.y+=p.dy;if(p.x<0||p.x>cv.width-40)p.dx*=-1;if(p.y<20||p.y>cv.height)p.dy*=-1;cx.fillStyle=p.c;cx.fillText(p.w,p.x,p.y);});
    raf=requestAnimationFrame(loop);})();
}
function stopSaver(){if(saver.classList.contains('on')){saver.classList.remove('on');cancelAnimationFrame(raf);}}
function resetIdle(){stopSaver();clearTimeout(idle);idle=setTimeout(startSaver,60000);}
['mousemove','keydown','pointerdown','wheel','touchstart'].forEach(ev=>addEventListener(ev,resetIdle,{passive:true}));

/* ---------------- BOOT ---------------- */
const lines=[
  'NELSON.OS BIOS v26.11 — (c) Nelson Godínez',
  '',
  'Verificando memoria ........ 640K OK',
  'Detectando unidades ........ C:\\PROYECTOS  [7]',
  'Cargando certificaciones ... [7]',
  'Cargando pruebas unitarias . <span class="hi">PASS</span>',
  'Buscando bugs .............. 0 críticos',
  '',
  'Iniciando escritorio...'
];
let bi=0, booted=false;
function bootStep(){
  if(booted) return;
  if(bi<lines.length){$('#bootlog').innerHTML+=lines[bi++]+'<br>';setTimeout(bootStep,bi<2?300:170);}
  else setTimeout(finishBoot,450);
}
function finishBoot(){
  if(booted) return; booted=true;
  $('#boot').classList.add('gone');
  openWin('w-about'); resetIdle();
}
$('#boot').addEventListener('click',finishBoot);
addEventListener('keydown',()=>{if(!booted)finishBoot();},{once:true});
let seen=false; try{seen=sessionStorage.getItem('booted')==='1';sessionStorage.setItem('booted','1');}catch(e){}
if(seen) finishBoot(); else bootStep();

$('#vprev').onclick=()=>stepShot(-1); $('#vnext').onclick=()=>stepShot(1);
addEventListener('keydown',e=>{const w=$('#w-img');if(!w.classList.contains('open')||!w.classList.contains('active'))return;if(e.key==='ArrowLeft')stepShot(-1);if(e.key==='ArrowRight')stepShot(1);if(e.key==='Escape'){w.classList.remove('open');renderTasks();}});

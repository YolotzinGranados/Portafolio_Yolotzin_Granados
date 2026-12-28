const projects = {
  vehiculo: {
    category: 'PROYECTO PRINCIPAL · IOT',
    title: 'VehiculoIntegral',
    intro: 'Plataforma web integral para el control y monitoreo de vehículos IoT, diseñada para vincular servicios de software con hardware físico.',
    problem: 'Centralizar el control del vehículo, sus movimientos y su historial, y explorar nuevas formas de interacción con el hardware.',
    work: ['Desarrollo e integración de la interfaz web y módulos de administración.', 'API FastAPI, persistencia en RDS MySQL y eventos en tiempo real vía WSS.', 'Asistente SOL, laboratorio de visión por computadora y laboratorio sensorial.', 'Integración de una representación 3D del vehículo con Three.js.'],
    learning: 'Arquitectura Full Stack, comunicación cliente-servidor, integración de servicios cloud, interfaces de control, autenticación y pruebas automatizadas.',
    tags: ['FastAPI', 'Python', 'MySQL', 'AWS EC2', 'ESP8266', 'JavaScript', 'Three.js'],
    links: [{label:'Repositorio GitHub',url:'https://github.com/YolotzinGranados/VehiculoIntegral'}],
    note: 'Proyecto en consolidación. La validación física, la entrega de comandos y la representación digital se evalúan por separado.'
  },
  erp: {
    category: 'SISTEMA EMPRESARIAL · FULL STACK',
    title: 'ERP & E-commerce',
    intro: 'Proyecto académico de gestión empresarial y comercio electrónico, concebido para integrar distintos canales de venta y procesos administrativos.',
    problem: 'Organizar los datos de clientes, inventarios, productos y ventas bajo una estructura relacional.',
    work: ['Diseño de módulos administrativos de ventas, inventario, clientes y reportes.', 'Desarrollo de la capa de backend en PHP y acceso a datos MySQL.', 'Desarrollo de una tienda web con catálogo y carrito.', 'Exploración de roles, permisos y facturación.'],
    learning: 'Modelado relacional, operaciones empresariales, desarrollo de API, controles de acceso e interfaces web.',
    tags: ['PHP', 'MySQL', 'PDO', 'HTML', 'CSS', 'JavaScript'],
    links:[{label:'Repositorio ERP',url:'https://github.com/YolotzinGranados/ERP-Monsters-Inc'},{label:'Repositorio tienda',url:'https://github.com/YolotzinGranados/tienda-de-Monsters-Inc'}],
    note:'Caso académico; el diseño visual y los flujos de facturación no implican certificación de un sistema comercial.'
  },
  gastro: {
    category:'APLICACIÓN WEB · REACT',
    title:'GastroHub',
    intro:'Interfaz de gestión restaurantera para concentrar tareas de operación y administración.',
    problem:'Facilitar la navegación entre módulos de personal, reservas, cuentas y finanzas.',
    work:['Desarrollo del frontend con React y Vite.', 'Organización de rutas, navegación y vistas por perfil.', 'Integración de peticiones a la API mediante Axios.', 'Vistas de reservaciones, empleados, ventas, cuentas, insumos y reportes.'],
    learning:'Desarrollo por componentes, enrutamiento, consumo de servicios REST y diseño de interfaces empresariales.',
    tags:['React', 'Vite', 'Axios', 'React Router', 'CSS'],
    links:[],
    note:'Repositorio privado. La demostración y los detalles del backend se incorporarán cuando se autorice su publicación.'
  },
  vr: {
    category:'COMPUTACIÓN GRÁFICA · WEBXR',
    title:'Videojuego 3D & VR',
    intro:'Experiencia interactiva 3D basada en laberintos, con exploración, animación de personajes y una adaptación a realidad virtual.',
    problem:'Aplicar conceptos de gráficos computacionales a una experiencia interactiva y experimentar con WebXR.',
    work:['Generación de laberintos y escenarios.', 'Detección de colisiones y movimiento del jugador.', 'Patrullaje de enemigos, monedas y lógica de juego.', 'Integración de modelos 3D, animaciones y WebXR.'],
    learning:'Renderizado 3D, interfaces interactivas, detección de colisiones, lógica de juego y tecnologías inmersivas.',
    tags:['Three.js','JavaScript','WebXR','GLTF'],
    links:[{label:'Videojuego 3D',url:'https://github.com/YolotzinGranados/videojuego-3D'},{label:'Versión VR',url:'https://github.com/YolotzinGranados/RV_videojuego'}],
    note:'Las dos versiones representan etapas del desarrollo del proyecto.'
  },
  leng: {
    category:'ALGORITMOS · PYTHON',
    title:'Lenguajes y Autómatas',
    intro:'Intérprete académico de un lenguaje propio para explorar el procesamiento de instrucciones.',
    problem:'Transformar texto escrito en un lenguaje definido por reglas en elementos interpretables y detectar errores.',
    work:['Definición de patrones léxicos mediante expresiones regulares.', 'Identificación de elementos del lenguaje y reporte de errores.', 'Validación sintáctica básica y ejecución de instrucciones.', 'Gestión de variables y operaciones aritméticas.'],
    learning:'Lenguajes formales, expresiones regulares, estructuras de control, algoritmos y diseño de intérpretes.',
    tags:['Python','Regex','Análisis léxico','Análisis sintáctico'],
    links:[{label:'Repositorio GitHub',url:'https://github.com/YolotzinGranados/lengAutomatas'}]
  }
};
const dialog=document.querySelector('#project-dialog');
const dialogBody=document.querySelector('#dialog-body');
let lastTrigger=null;
function el(tag,text,cls){const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node;}
function openProject(id,trigger){
  const p=projects[id];if(!p)return;
  lastTrigger=trigger;
  const nodes=[el('div',p.category,'kicker'),el('h2',p.title),el('p',p.intro)];
  nodes[1].id='dialog-title';
  nodes.push(el('h3','Problemática'),el('p',p.problem),el('h3','Desarrollo realizado'));
  const list=el('ul');p.work.forEach(s=>list.append(el('li',s)));nodes.push(list,el('h3','Competencias adquiridas'),el('p',p.learning));
  const tags=el('div','','tags');p.tags.forEach(s=>tags.append(el('span',s)));nodes.push(tags);
  if(p.note)nodes.push(el('p',p.note,'modal-note'));
  if(p.links.length){const links=el('div','','actions');p.links.forEach((l,i)=>{const a=el('a',l.label,'button '+(i?'secondary':'primary'));a.href=l.url;a.target='_blank';a.rel='noopener';links.append(a);});nodes.push(links)}
  dialogBody.replaceChildren(...nodes);dialog.showModal();document.body.classList.add('no-scroll');dialog.querySelector('.dialog-close').focus();
}
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>openProject(button.dataset.project,button)));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{document.body.classList.remove('no-scroll');lastTrigger?.focus();});
const button=document.querySelector('.menu-button'),links=document.querySelector('.nav-links');
function closeMenu(){links.classList.remove('open');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Abrir menú');}
button.addEventListener('click',()=>{const open=links.classList.toggle('open');button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');});
links.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){links.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));}}),{rootMargin:'-20% 0px -55% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));}

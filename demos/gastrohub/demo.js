const byId=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'}).format(n);
const seed=()=>({reservations:[{name:'Cliente A',time:'13:30',people:2,status:'Confirmada'},{name:'Cliente B',time:'15:00',people:5,status:'Pendiente'},{name:'Cliente C',time:'18:00',people:4,status:'Confirmada'}],staff:[{name:'Empleado A',role:'Servicio',present:true},{name:'Empleado B',role:'Cocina',present:true},{name:'Empleado C',role:'Recepción',present:false}],accounts:[{table:2,amount:540,paid:false},{table:4,amount:320,paid:false},{table:1,amount:270,paid:true}]});
let data=seed();
const announce=s=>byId('status').textContent=s;
function cell(tr,text){const td=document.createElement('td');td.textContent=text;tr.append(td);return td;}
function action(tr,label,fn){const td=cell(tr,'');const b=document.createElement('button');b.type='button';b.textContent=label;b.className='secondary compact';b.addEventListener('click',fn);td.append(b);}
function tag(tr,text,variant=''){const td=cell(tr,'');const span=document.createElement('span');span.className='tag '+variant;span.textContent=text;td.append(span);}
function rows(target,items,fn){const tbody=byId(target);tbody.replaceChildren();items.forEach((item,i)=>{const tr=document.createElement('tr');fn(tr,item,i);tbody.append(tr)});}
function render(){
 rows('reservations',data.reservations,(tr,r)=>{cell(tr,r.name);cell(tr,r.time+' / '+r.people);tag(tr,r.status,r.status==='Confirmada'?'done':r.status==='Cancelada'?'cancel':'');if(r.status==='Cancelada')cell(tr,'—');else action(tr,r.status==='Pendiente'?'Confirmar':'Cancelar',()=>{r.status=r.status==='Pendiente'?'Confirmada':'Cancelada';render();announce('Reservación actualizada.');});});
 rows('staff',data.staff,(tr,r)=>{cell(tr,r.name);cell(tr,r.role);tag(tr,r.present?'Presente':'Ausente',r.present?'done':'');action(tr,r.present?'Registrar salida':'Registrar entrada',()=>{r.present=!r.present;render();announce('Asistencia actualizada.');});});
 rows('accounts',data.accounts,(tr,r)=>{cell(tr,'Mesa '+r.table);cell(tr,money(r.amount));tag(tr,r.paid?'Cerrada':'Abierta',r.paid?'done':'');if(r.paid)cell(tr,'—');else action(tr,'Cerrar cuenta',()=>{r.paid=true;render();announce('Cuenta de prueba cerrada. No se procesó ningún pago.');});});
 byId('k-res').textContent=data.reservations.filter(r=>r.status!=='Cancelada').length;
 byId('k-staff').textContent=data.staff.filter(r=>r.present).length;
 byId('k-money').textContent=money(data.accounts.filter(r=>!r.paid).reduce((s,r)=>s+r.amount,0));
}
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-tab]').forEach(t=>{const active=t===b;t.setAttribute('aria-selected',String(active));t.classList.toggle('secondary',!active);byId(t.dataset.tab).hidden=!active;});announce('');}));
byId('new-res').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);data.reservations.push({name:f.get('name').trim()||'Cliente demo',time:f.get('time'),people:Number(f.get('people')),status:'Pendiente'});render();announce('Reservación ficticia agregada.');});
byId('new-account').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const table=Number(f.get('table'));if(data.accounts.some(r=>r.table===table&&!r.paid)){announce('La mesa ya tiene una cuenta abierta.');return;}data.accounts.push({table,amount:Number(f.get('amount')),paid:false});render();announce('Cuenta ficticia agregada.');});
byId('reset').addEventListener('click',()=>{data=seed();render();announce('Datos de prueba restablecidos.');});render();

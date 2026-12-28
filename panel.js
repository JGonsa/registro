'use strict';
/* Panel privado. Quién entra se decide en la base de datos, no aquí. */
const HORA={...CONFIG};
let estancias=[],ruta={v:'carga'},enlaceLang='es',fichas=null,copiados={},sesion=null;
const url=e=>new URL('./',location.href).href.split('#')[0]+'#'+e.token;
const est=id=>estancias.find(e=>e.id===id);
function leer(fm,d){for(const el of fm.elements){if(!el.name)continue;d[el.name]=el.type==='checkbox'?el.checked:el.value.trim()}}
const borrarUI=(e,b,av)=>ruta.conf?`<div class="caja"><b>${av}</b><button class="btn malo" data-a="borrarsi">Sí, borrar</button><button class="btn sec" data-a="borrarno">No, dejarlo</button></div>`:`<button class="btn ${e.estado==='esperando'?'sec':''}" data-a="borrar">${b}</button>`;

/* sesión */
const LS='panel-huespedes';
function guardaSesion(s){sesion=s?{acceso:s.access_token,refresco:s.refresh_token,fin:Date.now()+s.expires_in*1000}:null;
 try{s?localStorage.setItem(LS,sesion.refresco):localStorage.removeItem(LS)}catch(_){}}
let refrescando=null;
const refrescar=r=>refrescando||(refrescando=llamar('/auth/v1/token?grant_type=refresh_token',{cuerpo:{refresh_token:r}}).then(guardaSesion).finally(()=>refrescando=null));
async function db(r,o={}){try{if(sesion.fin-Date.now()<60000)await refrescar(sesion.refresco);return await llamar(r,{...o,acceso:sesion.acceso})}
 catch(e){if(e.estado===401||(r&&/refresh token/i.test(e.message))){guardaSesion(null);ir({v:'entrar',mal:'La sesión ha caducado. Entra otra vez.'});e.visto=true}throw e}}
const fallo=e=>{if(!e.visto)aviso(e.estado?'No se ha podido hacer. Vuelve a intentarlo.':'No hay conexión. Comprueba internet.')};

const casa=e=>CONFIG.casas[e.casa];
/* mismo orden que en SES.HOSPEDAJES */
const contrato=e=>[['Referencia',e.ref],['Fecha y hora de entrada',es(e.ent)+', '+casa(e).entrada],['Fecha y hora de salida',es(e.sal)+', '+casa(e).salida],['Fecha del contrato',es(e.contrato)],['Número de personas',String(e.n)]];
const datos=p=>{const r=[['Nombre',p.nombre],['Primer apellido',p.ap1],['Segundo apellido',p.ap2],['Fecha de nacimiento',es(p.nac)],['Nacionalidad',pais(p.nacion)],['Sexo',T.es[p.sexo]],['Tipo documento',p.tipo&&T.es[p.tipo]],['Documento',p.num],['Soporte del documento',p.sop],['Teléfono',p.tel],['Correo',p.mail],['Parentesco (con '+p.adulto+')',p.par&&T.es[p.par]],['Dirección',p.dir],['Información adicional',p.dir2],['País',pais(p.pais)],['Provincia',p.prov],[p.pais==='ES'?'Municipio':'Localidad',p.loc],['Código postal',p.cp]];
 return r.filter(x=>x[1])};
const bloque=(titulo,i,filas)=>`<section class="persona"><h3>${esc(titulo)}</h3>${filas.map(([k,v],j)=>{const c=copiados[i+'.'+j];return `<button class="dato ${c?'hecho':''}" data-a="cop" data-x="${i}.${j}"><span><small>${esc(k)}</small>${esc(v)}</span><i>${c?'Copiado':'Copiar'}</i></button>`}).join('')}</section>`;
/* copia cifrada (AES-256) en un archivo que se abre solo con la contraseña */
async function descargaCopia(e,clave){
 const b64=u=>btoa(Array.from(new Uint8Array(u),c=>String.fromCharCode(c)).join('')),sal=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),V=600000;
 const texto=[casa(e).ses,...[contrato(e),...fichas.map(datos)].map(b=>b.map(([k,v])=>k+': '+v).join('\n'))].join('\n\n');
 const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(clave),'PBKDF2',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:sal,iterations:V},base,{name:'AES-GCM',length:256},false,['encrypt']);
 const c=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(texto));
 const doc=`<!DOCTYPE html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Registro ${e.ent}</title><body style="font:18px sans-serif;max-width:600px;margin:24px auto;padding:0 16px"><h1>Registro de la estancia del ${es(e.ent)}</h1><form><label>Contraseña<br><input type="password" style="font:inherit;padding:8px"></label> <button style="font:inherit;padding:8px">Abrir</button></form><pre style="font:inherit;white-space:pre-wrap"></pre><script>const d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));document.querySelector('form').onsubmit=async v=>{v.preventDefault();const o=document.querySelector('pre');try{const b=await crypto.subtle.importKey('raw',new TextEncoder().encode(document.querySelector('input').value),'PBKDF2',false,['deriveKey']);const k=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:d('${b64(sal)}'),iterations:${V}},b,{name:'AES-GCM',length:256},false,['decrypt']);o.textContent=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:d('${b64(iv)}')},k,d('${b64(c)}')))}catch(e){o.textContent='La contraseña no es correcta.'}}<\/script></body></html>`;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([doc],{type:'text/html'}));a.download='registro-'+e.casa+'-'+e.ent+'.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function pinta(){app.innerHTML=V[ruta.v]()}
function ir(r){ruta=r;errs={};pinta();scrollTo(0,0)}
const V={
carga(){return '<p class="sub">Cargando...</p>'},
falta(){return '<h1>Falta la configuración</h1><p>Rellena todos los valores que ponen CAMBIAR en el archivo config.js.</p>'},
sinred(){return '<h1>No hay conexión</h1><p>Comprueba internet. Si funciona, puede que el proyecto de Supabase esté en pausa.</p><button class="btn" data-a="lista">Volver a intentarlo</button>'},
entrar(){return `<h1>Huéspedes de la casa</h1><p>${esc(ruta.mal||'Entra con tu correo y tu contraseña.')}</p><form data-f="entrar">${campo('correo','Correo','','type="email" autocomplete="username" required')}${campo('clave','Contraseña','','type="password" autocomplete="current-password" required')}<button class="btn" style="margin-top:28px">Entrar</button></form>`},
lista(){const act=estancias.filter(e=>['esperando','recibido'].includes(e.estado)),fin=estancias.filter(e=>!act.includes(e)).reverse();
 const li=e=>{const s={esperando:['esp','Esperando a que rellenen los datos'],recibido:['ya','Datos recibidos. Falta subirlos'],borrado:['ok','Subido y datos borrados'],caducado:['esp','Caducada. Datos borrados sin marcar como subidos']}[e.estado];
  const t=`<b>${esc(e.alias||'Estancia terminada')}</b>${esc(casa(e).ses)}<br>Del ${corta(e.ent)} al ${corta(e.sal)}, ${nper(e.n)}<br><span class="estado ${s[0]}">${s[1]}</span>`;
  return `<li>${act.includes(e)?`<button class="est" data-a="ver" data-x="${e.id}">${t}</button>`:`<div class="est">${t}</div>`}</li>`};
 return `<h1>Huéspedes de la casa</h1><button class="btn" data-a="nueva">Nueva estancia</button><h2>Estancias</h2>`+(act.length?`<ul class="lista">${act.map(li).join('')}</ul>`:'<p class="sub">No hay ninguna abierta. Crea una para tener su enlace.</p>')+(fin.length?`<details><summary>Terminadas</summary><ul class="lista">${fin.map(li).join('')}</ul></details>`:'')+'<p style="margin-top:28px"><button class="enlace" data-a="salir">Cerrar sesión</button></p>'},
nueva(){const d=ruta.d;return `<h1>Nueva estancia</h1><form data-f="nueva" novalidate>${sel('casa','Casa',d.casa,Object.entries(CONFIG.casas).map(([k,c])=>[k,c.ses]),'Elige la casa')}${campo('alias','Nombre para reconocerla',d.alias,'autocomplete="off" placeholder="Por ejemplo, Familia García"')}
 <div class="fila"><div>${campo('ent','Entrada',d.ent,'type="date"')}</div><div>${campo('sal','Salida',d.sal,'type="date"')}</div></div>
 <div class="fila"><div>${campo('contrato','Fecha de la reserva',d.contrato,'type="date"')}</div><div>${campo('ref','Referencia',d.ref,'autocomplete="off" maxlength="50"')}</div></div>
 <div class="etq" id="ln">Personas que se quedan <small>(niños también)</small></div><div class="paso"><button type="button" data-a="menos" aria-label="Quitar una persona">−</button><output aria-labelledby="ln">${d.n}</output><button type="button" data-a="mas" aria-label="Añadir una persona">+</button></div>
 <button class="btn" style="margin-top:28px">Crear enlace</button><button type="button" class="btn sec" data-a="lista">Cancelar</button></form>`},
ver(){const e=est(ruta.id);
 let h=`<button class="enlace" data-a="lista">Volver a estancias</button><h1>${esc(e.alias)}</h1><p><b>${esc(casa(e).ses)}</b><br>Del ${corta(e.ent)} (${casa(e).entrada}) al ${corta(e.sal)} (${casa(e).salida}), ${nper(e.n)}</p>`;
 if(e.estado==='esperando'){const m=f(T[enlaceLang].msg,{casa:casa(e).nombre,u:url(e)});
  return h+`<h2>Mándales este mensaje</h2><label for="ml">Idioma del mensaje</label><select id="ml" data-c="ml">${[['es','Español'],['en','Inglés'],['fr','Francés']].map(([a,b])=>`<option value="${a}" ${a===enlaceLang?'selected':''}>${b}</option>`).join('')}</select>
  <div class="caja" style="margin-top:12px;white-space:pre-line">${esc(m)}</div><button class="btn" data-a="cmsg">Copiar mensaje</button><a class="btn sec" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(m)}">Enviar por WhatsApp</a>
  <h2>Datos</h2><p class="sub">Aparecerán aquí cuando los huéspedes los envíen.</p>${borrarUI(e,'Eliminar estancia','Se elimina la estancia y su enlace deja de funcionar.')}`}
 h+=`<div class="caja"><b>Súbelo antes del ${corta(mas(e.ent,1))} a las ${casa(e).entrada}.</b> Son 24 horas desde la entrada. Toca cada dato para copiarlo y pegarlo en SES.HOSPEDAJES.</div>`;
 h+=bloque('Datos del contrato','c',contrato(e))+'<p class="sub" style="margin-top:8px">El tipo de pago lo eliges tú en SES.HOSPEDAJES. Aquí no se guarda.</p>';
 fichas.forEach((p,i)=>{h+=bloque(nom(p)+(edad(p.nac,e.ent)<18?' (menor)':''),i,datos(p))});
 return h+`<h2>Cuando lo hayas subido</h2><p>Si tenéis que conservar el registro, descarga antes una copia protegida con contraseña.</p><button class="btn sec" data-a="copia">Descargar copia protegida</button>${ruta.copia?`<form data-f="copia" class="caja" style="margin-top:12px">${campo('c1','Contraseña para la copia','','type="password" autocomplete="new-password" minlength="12" required','(mínimo 12 caracteres)')}<p class="sub" style="margin-top:8px">Guárdala bien. Sin ella no se puede abrir.</p><button class="btn">Descargar</button></form>`:''}<p style="margin-top:20px">Borra los datos de aquí. Si se te olvida, se borran solos el ${corta(mas(e.ent,CONFIG.diasBorrado))}, aunque no los hayas subido.</p>${borrarUI(e,'Ya está subido, borrar datos','Se borran los datos de '+nper(e.n)+'. No se pueden recuperar.')}
 <details><summary>Hay un error en los datos</summary><p>Si es pequeño, corrígelo al subirlo. Si no, puedes borrar lo enviado y que lo rellenen otra vez con el mismo enlace.</p><button class="btn sec" data-a="reabrir">Borrar lo enviado y reabrir</button></details>`}
};
async function lista(){try{estancias=await db('/rest/v1/estancias?select=*&order=ent',{metodo:'GET'});fichas=null;copiados={};ir({v:'lista'})}catch(e){if(!e.visto)ir({v:'sinred'})}}
async function ver(id){const e=est(id);if(e.estado==='recibido'){const r=await db('/rest/v1/fichas?select=personas&estancia_id=eq.'+id,{metodo:'GET'});if(!r.length)return lista();fichas=r[0].personas}copiados={};ir({v:'ver',id})}
app.addEventListener('submit',async ev=>{ev.preventDefault();const fm=ev.target,b=fm.querySelector('.btn');
 if(fm.dataset.f==='entrar'){const d={};leer(fm,d);b.disabled=true;try{guardaSesion(await llamar('/auth/v1/token?grant_type=password',{cuerpo:{email:d.correo,password:fm.elements.clave.value}}));await lista()}
  catch(e){ir({v:'entrar',mal:e.estado?'El correo o la contraseña no son correctos.':'No hay conexión. Comprueba internet.'})}return}
 if(fm.dataset.f==='copia'){b.disabled=true;try{await descargaCopia(est(ruta.id),fm.elements.c1.value);ruta.copia=false;const y=scrollY;pinta();scrollTo(0,y);aviso('Copia descargada. Comprueba que se abre.')}catch(e){aviso('No se ha podido crear la copia');b.disabled=false}return}
 const d=ruta.d;leer(fm,d);errs={};if(!d.casa)errs.casa='Elige la casa.';if(!d.contrato)errs.contrato='Elige la fecha.';if(!d.ref)errs.ref='Pon una referencia.';if(!d.alias)errs.alias='Pon un nombre.';if(!d.ent)errs.ent='Elige la fecha.';else if(mas(d.ent,CONFIG.diasBorrado)<=hoy())errs.ent='Ya ha pasado.';if(!d.sal)errs.sal='Elige la fecha.';else if(d.sal<=d.ent)errs.sal='Tiene que ser después de la entrada.';
 if(Object.keys(errs).length){pinta();foco();return}b.disabled=true;
 try{const r=await db('/rest/v1/estancias',{cuerpo:{token:token(),casa:d.casa,ref:d.ref,contrato:d.contrato,alias:d.alias.slice(0,80),ent:d.ent,sal:d.sal,n:d.n},cab:{Prefer:'return=representation'}});estancias.push(r[0]);ir({v:'ver',id:r[0].id})}
 catch(e){if(e.estado===403)aviso('Tu usuario no tiene permiso en esta casa.');else fallo(e);b.disabled=false}});
app.addEventListener('change',ev=>{if(ev.target.dataset.c==='ml'){enlaceLang=ev.target.value;pinta()}});
app.addEventListener('click',async ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const x=b.dataset.x,e=ruta.id&&est(ruta.id);
 const guarda=()=>{const fm=app.querySelector('form');if(fm)leer(fm,ruta.d)},quieto=()=>{const y=scrollY;pinta();scrollTo(0,y)};
 const A={lista,nueva:()=>ir({v:'nueva',d:{casa:'',alias:'',ref:'Airbnb',contrato:hoy(),ent:hoy(),sal:mas(hoy(),2),n:2}}),ver:()=>ver(x),
 menos:()=>{guarda();ruta.d.n=Math.max(1,ruta.d.n-1);pinta();$('[data-a=menos]').focus()},mas:()=>{guarda();ruta.d.n=Math.min(CONFIG.maxPersonas,ruta.d.n+1);pinta();$('[data-a=mas]').focus()},
 cmsg:async()=>aviso(await copiar(f(T[enlaceLang].msg,{casa:casa(e).nombre,u:url(e)}))?'Mensaje copiado':'No se ha podido copiar'),
 cop:async()=>{const[i,j]=x.split('.'),ok=await copiar((i==='c'?contrato(e):datos(fichas[i]))[j][1]);if(ok){copiados[x]=1;quieto();$(`[data-x="${x}"]`).focus({preventScroll:true})}aviso(ok?'Copiado':'No se ha podido copiar')},
 copia:()=>{ruta.copia=!ruta.copia;quieto();if(ruta.copia)$('#c1').focus()},
 borrar:()=>{ruta.conf=true;quieto();$('[data-a=borrarno]').focus()},borrarno:()=>{ruta.conf=false;quieto()},
 borrarsi:async()=>{if(e.estado==='esperando')await db('/rest/v1/estancias?estado=eq.esperando&id=eq.'+e.id,{metodo:'DELETE'});else await db('/rest/v1/rpc/cerrar_estancia',{cuerpo:{p_id:e.id}});await lista();aviso('Borrado')},
 reabrir:async()=>{await db('/rest/v1/rpc/reabrir_estancia',{cuerpo:{p_id:e.id}});fichas=null;e.estado='esperando';ir({v:'ver',id:e.id});aviso('Formulario abierto otra vez')},
 salir:async()=>{const a=sesion.acceso;guardaSesion(null);estancias=[];ir({v:'entrar'});try{await llamar('/auth/v1/logout',{acceso:a})}catch(_){}}};
 b.disabled=true;try{await A[b.dataset.a]()}catch(err){fallo(err)}finally{b.disabled=false}});
(async()=>{if(JSON.stringify(CONFIG).includes('CAMBIAR'))return ir({v:'falta'});ir({v:'carga'});let r=null;try{r=localStorage.getItem(LS)}catch(_){}
 if(!r)return ir({v:'entrar'});try{await refrescar(r);await lista()}catch(e){if(e.estado){guardaSesion(null);ir({v:'entrar'})}else{sesion={refresco:r,fin:0};ir({v:'sinred'})}}})();

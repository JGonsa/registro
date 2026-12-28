'use strict';
/* Página del huésped. El código de la estancia va detrás de # para que no viaje al servidor de la web. */
const persona=(o={})=>({nombre:'',ap1:'',ap2:'',sinap2:false,sindir2:false,sincp:false,sexo:'',dia:'',mes:'',anio:'',nacion:'',tipo:'',num:'',sop:'',sindoc:false,misma:false,dir:'',dir2:'',cp:'',prov:'',loc:'',pais:'',tel:'',mail:'',adulto:'',par:'',ok:false,...o});
const CLAVE='ficha-'+location.hash.slice(1);
const codigo=location.hash.slice(1);
let e=null,guia='',ruta={v:'hcarga'},lang=['es','en','fr'].find(l=>(navigator.language||'').startsWith(l))||(navigator.language?'en':'es');
const idiomas=()=>`<div class="idiomas">${[['es','Español'],['en','English'],['fr','Français']].map(([c,t])=>`<button data-a="lang" data-x="${c}" lang="${c}" aria-pressed="${lang===c}">${t}</button>`).join('')}</div>`;
const tiles=(e,i)=>`<div class="azulejos">${e.personas.map((p,k)=>azulejo(p.ok,(p.ok&&k===i-1?'hecho ':'')+(k===i?'actual':''))).join('')}</div>`;
const priv=()=>{const t=T[lang];return `<details><summary>${t.priv}</summary>${t.privt.map(x=>`<p>${esc(f(x,{r:CONFIG.responsable,c:CONFIG.contacto,d:CONFIG.diasBorrado}))}</p>`).join('')}</details>`};
function pinta(){document.documentElement.lang=lang;app.innerHTML=V[ruta.v]()}
function ir(r){ruta=r;errs={};pinta();scrollTo(0,0)}
/* borrador en esta pestaña, por si el móvil recarga mientras buscan el pasaporte. Se borra al enviar. */
const borrador={guarda(){try{sessionStorage.setItem(CLAVE,JSON.stringify(e.personas))}catch(_){}},lee(){try{return JSON.parse(sessionStorage.getItem(CLAVE))}catch(_){return null}},borra(){try{sessionStorage.removeItem(CLAVE)}catch(_){}}};
const casilla=(k,p)=>`<label class="check"><input type="checkbox" name="${k}" ${p[k]?'checked':''}>${T[lang][k]}</label>`;
const V={
hinicio(){const t=T[lang];
 return idiomas()+friso()+`<p><b>${esc(CONFIG.casas[e.casa].nombre)}</b><br>${f(t.del,{a:corta(e.ent,lang),b:corta(e.sal,lang)})}, ${nper(e.n,lang)}</p><h1>${t.hola}</h1><p>${t.intro}</p><p>${t.ten}</p><button class="btn" data-a="emp">${t.empezar}</button>${priv()}`},
hper(){const i=ruta.i,t=T[lang],p=ruta.d,a=e.personas[0];
 const completa=p.dia&&p.mes&&/^\d{4}$/.test(p.anio),ed=completa?edad(nacIso(p),e.ent):99,nino=i>0&&ed<14,menor=i>0&&ed<18;
 const meses=[...Array(12)].map((_,m)=>[m+1,new Date(2000,m,1).toLocaleDateString(lang,{month:'long'})]);
 const ad=e.personas.map((q,k)=>[k,nom(q),q]).filter(([k,,q])=>k!==i&&q.ok&&edad(nacIso(q),e.ent)>=18);
 return idiomas()+tiles(e,i)+`<h1>${f(t.persona,{i:i+1,n:e.n})}</h1>${i===0?`<p class="sub">${t.titular}</p>`:''}<form data-f="hper" novalidate autocomplete="${i?'off':'on'}">
 ${campo('nombre',t.nombre,p.nombre,'autocapitalize="words" '+(i?'':'autocomplete="given-name"'))}${campo('ap1',t.ap1,p.ap1,'autocapitalize="words" '+(i?'':'autocomplete="family-name"'))}${p.sinap2?'':campo('ap2',t.ap2,p.ap2,'autocapitalize="words"')}${casilla('sinap2',p)}
 ${sel('sexo',t.sexo,p.sexo,[['M',t.M],['H',t.H],['O',t.O]],t.elige)}
 <div class="etq">${t.nac}</div><div class="fila"><input name="dia" id="dia" aria-label="${t.dia}" placeholder="${t.dia}" inputmode="numeric" maxlength="2" value="${esc(p.dia)}" ${inv('nac')}><select name="mes" id="mes" aria-label="${t.mes}" style="flex:1.7" ${inv('nac')}><option value="">${t.mes}</option>${meses.map(([a,b])=>`<option value="${a}" ${p.mes==a?'selected':''}>${b}</option>`).join('')}</select><input name="anio" id="anio" aria-label="${t.anio}" placeholder="${t.anio}" inputmode="numeric" maxlength="4" value="${esc(p.anio)}" ${inv('nac')}></div>${errH('nac')}
 ${sel('nacion',t.nacion,p.nacion,paises(lang),t.elige)}
 <h2>${t.doc}</h2>${nino?`<label class="check"><input type="checkbox" name="sindoc" ${p.sindoc?'checked':''}>${t.sindoc}</label>`:''}
 ${nino&&p.sindoc?'':sel('tipo',t.tipo,p.tipo,['DNI','PAS','TIE','ODOC'].map(k=>[k,t[k]]),t.elige)+campo('num',t.num,p.num,'autocomplete="off" autocapitalize="characters" spellcheck="false"')+(['DNI','TIE'].includes(p.tipo)?campo('sop',t.sop,p.sop,'autocomplete="off" autocapitalize="characters" spellcheck="false"',p.tipo==='DNI'?t.soph:''):'')}
 ${menor?`<h2>${t.menor}</h2>${sel('adulto',t.adulto,p.adulto,ad,t.elige)}${sel('par',t.par,p.par,['HIJO','NIETO','SOBR','HERM','TUT','OTRO'].map(k=>[k,t[k]]),t.elige)}`:''}
 <h2>${t.vive}</h2>${i?`<label class="check"><input type="checkbox" name="misma" ${p.misma?'checked':''}><span>${esc(f(t.misma,{x:a.nombre}))}</span></label>`:''}
 ${i&&p.misma?'':sel('pais',t.pais,p.pais,paises(lang),t.elige)+(p.pais==='ES'?sel('prov',t.prov,p.prov,[...PROV].sort((x,y)=>x.localeCompare(y,'es')).map(x=>[x,x]),t.elige):'')+campo('loc',p.pais==='ES'?t.muni:t.loc,p.loc,'autocapitalize="words" '+(i?'':'autocomplete="address-level2"'))+campo('dir',t.dir,p.dir,'autocapitalize="words" '+(i?'':'autocomplete="address-line1"'))+(p.sindir2?'':campo('dir2',t.dir2,p.dir2,i?'':'autocomplete="address-line2"'))+casilla('sindir2',p)+(p.sincp&&p.pais!=='ES'?'':campo('cp',t.cp,p.cp,(p.pais==='ES'?'inputmode="numeric" ':'')+(i?'':'autocomplete="postal-code"')))+(p.pais&&p.pais!=='ES'?casilla('sincp',p):'')}
 ${nino?'':`<h2>${t.cont}</h2>${campo('tel',t.tel,p.tel,'type="tel" '+(i?'':'autocomplete="tel"'),t.telh)}${campo('mail',t.mail,p.mail,'type="email" autocapitalize="off" '+(i?'':'autocomplete="email"'),t.opc3)}`}
 <button class="btn" style="margin-top:28px">${t.sig}</button><button type="button" class="btn sec" data-a="atras">${t.atras}</button></form>`},
hcarga(){return `<p class="sub">${T[lang].carga}</p>`},
herror(){const t=T[lang];return idiomas()+`<h1>${t.econ}</h1><button class="btn" data-a="otra">${t.otra}</button>`},
hcerrado(){const t=T[lang];return idiomas()+friso()+`<h1>${t.cerrado}</h1><p>${t.cerradop}</p>`},
hrev(){const t=T[lang];return idiomas()+tiles(e,e.n)+`<h1>${t.revisa}</h1><p>${t.revp}</p><ul class="lista">${e.personas.map((p,i)=>`<li style="padding:14px 0"><b>${esc(nom(p))}</b><br>${es(nacIso(p))}${p.num?`<br>${t[p.tipo]} ${esc(p.num)}`:''}<br><button class="enlace" data-a="edit" data-x="${i}">${t.cambiar}<span style="position:absolute;clip-path:inset(50%)"> ${esc(p.nombre)}</span></button></li>`).join('')}</ul><button class="btn" data-a="enviar">${t.enviar}</button>${priv()}`},
hfin(){const t=T[lang];return idiomas()+friso()+`<h1>${t.listo}</h1><p>${t.listop}</p>`+(guia?`<a class="btn" href="${guia}" target="_blank" rel="noopener">${t.guia}</a>`:'')}

};
function leer(fm,d){for(const el of fm.elements){if(!el.name)continue;d[el.name]=el.type==='checkbox'?el.checked:el.value.trim()}}
function letraOk(tipo,n){const m=(tipo==='DNI'?/^(\d{8})([A-Z])$/:/^([XYZ]\d{7})([A-Z])$/).exec(n);if(!m)return false;return 'TRWAGMYFPDXBNJZSQVHLCKE'[+m[1].replace(/^[XYZ]/,c=>'XYZ'.indexOf(c))%23]===m[2]}
function validar(e,i,p){const t=T[lang],r={},ob=k=>{if(!p[k])r[k]=t.oblig};
 ['nombre','ap1','ap2','loc','dir'].forEach(k=>p[k]=mayus(p[k]||''));
 ['nombre','ap1','sexo','nacion'].forEach(ob);if(p.sinap2)p.ap2='';else ob('ap2');
 const d=+p.dia,m=+p.mes,a=+p.anio,x=new Date(a,m-1,d);let ed=99;
 if(!(a>1900&&x.getDate()===d&&x.getMonth()===m-1&&iso(x)<=hoy()))r.nac=t.efecha;else{ed=edad(nacIso(p),e.ent);if(i===0&&ed<18)r.nac=t.eadulto}
 const nino=i>0&&ed<14,menor=i>0&&ed<18;
 if(!nino)p.sindoc=false;
 if(p.sindoc){p.tipo=p.num=p.sop=''}else{ob('tipo');p.num=p.num.toUpperCase().replace(/[\s.\-]/g,'');ob('num');
  if(p.num&&(p.tipo==='DNI'||p.tipo==='TIE')&&!letraOk(p.tipo,p.num))r.num=t.edni;else if(p.num&&!/^[A-Z0-9]{5,20}$/.test(p.num))r.num=t.edoc;
  if(p.tipo==='DNI'||p.tipo==='TIE'){p.sop=(p.sop||'').toUpperCase().replace(/[\s.\-]/g,'');ob('sop');if(p.sop&&!(p.tipo==='DNI'?/^[A-Z]{3}\d{6}$/:/^[A-Z0-9]{6,12}$/).test(p.sop))r.sop=t.esop}else p.sop=''}
 if(menor){ob('adulto');ob('par')}else{p.adulto='';p.par=''}
 if(i===0)p.misma=false;if(!p.misma){['dir','loc','pais'].forEach(ob);if(p.sindir2)p.dir2='';else ob('dir2');if(p.pais!=='ES'){p.prov='';if(p.sincp)p.cp='';else ob('cp')}else{p.sincp=false;ob('prov');ob('cp');if(p.cp&&!provincia(p.cp))r.cp=t.ecp}}else p.dir=p.dir2=p.cp=p.prov=p.loc=p.pais=''
 if(nino){p.tel=p.mail=''}else{ob('tel');if(p.tel&&!/^\+?\d{9,15}$/.test(p.tel.replace(/[\s().\-]/g,'')))r.tel=t.etel;if(p.mail&&!/^\S+@\S+\.\S{2,}$/.test(p.mail))r.mail=t.email}
 return r}
function sigue(){
 e.personas.forEach(q=>{if(q.ok&&q.adulto!==''&&edad(nacIso(e.personas[q.adulto]),e.ent)<18){q.ok=false;q.adulto=''}});
 borrador.guarda();const k=e.personas.findIndex(q=>!q.ok);k<0?ir({v:'hrev'}):ir({v:'hper',i:k,d:{...e.personas[k]}})}
/* lo que se manda: direcciones copiadas y parentesco con nombre, para que el panel no tenga que deducir nada */
const paraEnviar=()=>e.personas.map(p=>{const m=p.misma?e.personas[0]:p;return{nombre:p.nombre,ap1:p.ap1,ap2:p.ap2,sexo:p.sexo,nac:nacIso(p),nacion:p.nacion,tipo:p.tipo,num:p.num,sop:p.sop,dir:m.dir,dir2:m.dir2,loc:m.loc,prov:m.prov||'',cp:m.cp,pais:m.pais,tel:p.tel,mail:p.mail,adulto:p.adulto===''?'':nom(e.personas[p.adulto]).slice(0,200),par:p.par}});
async function carga(){ir({v:'hcarga'});
 if(!/^[A-Za-z0-9]{22}$/.test(codigo))return ir({v:'hcerrado'});
 try{const r=await llamar('/rest/v1/rpc/ver_estancia',{cuerpo:{p_token:codigo}});
  if(!r)return ir({v:'hcerrado'});guia=CONFIG.casas[r.casa].guia;if(r.estado==='recibido'){borrador.borra();return ir({v:'hfin'})}
  const b=borrador.lee();e={...r,personas:Array.isArray(b)&&b.length===r.n?b:[...Array(r.n)].map(()=>persona())};ir({v:'hinicio'})}
 catch(x){ir({v:'herror'})}}
app.addEventListener('submit',ev=>{ev.preventDefault();const d=ruta.d;leer(ev.target,d);errs=validar(e,ruta.i,d);
 if(Object.keys(errs).length){pinta();foco();return}d.ok=true;e.personas[ruta.i]={...d};sigue()});
/* el aviso de error desaparece al corregir el campo */
app.addEventListener('input',ev=>{const n=ev.target.name,k=['dia','mes','anio'].includes(n)?'nac':n;if(!errs[k])return;delete errs[k];const m=$('#e-'+k);if(m)m.remove();
 (k==='nac'?['dia','mes','anio']:[n]).forEach(x=>{const c=$('#'+x);if(c){c.removeAttribute('aria-invalid');c.removeAttribute('aria-describedby')}})});
app.addEventListener('change',ev=>{if(ruta.v==='hper'&&['dia','mes','anio','sindoc','misma','tipo','pais','sinap2','sindir2','sincp'].includes(ev.target.name)){leer(ev.target.form,ruta.d);
 setTimeout(()=>{if(ruta.v!=='hper')return;const id=document.activeElement&&document.activeElement.id,fm=app.querySelector('form');if(!fm)return;leer(fm,ruta.d);const y=scrollY;pinta();scrollTo(0,y);if(id&&$('#'+id))$('#'+id).focus({preventScroll:true})},180)}
 if(ruta.v==='hper'){leer(ev.target.form,ruta.d);const c=e.personas[ruta.i];e.personas[ruta.i]={...ruta.d,ok:false};borrador.guarda();e.personas[ruta.i]=c}});
app.addEventListener('click',async ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const x=b.dataset.x;
 const guarda=()=>{const fm=app.querySelector('form');if(fm)leer(fm,ruta.d)};
 ({lang:()=>{guarda();lang=x;errs={};pinta()},emp:sigue,otra:carga,
 atras:()=>{guarda();e.personas[ruta.i]={...ruta.d,ok:false};borrador.guarda();ruta.i===0?ir({v:'hinicio'}):ir({v:'hper',i:ruta.i-1,d:{...e.personas[ruta.i-1]}})},
 edit:()=>ir({v:'hper',i:+x,d:{...e.personas[x]}}),
 enviar:async()=>{b.disabled=true;b.textContent=T[lang].enviando;
  try{await llamar('/rest/v1/rpc/enviar_ficha',{cuerpo:{p_token:codigo,p_personas:paraEnviar()}});borrador.borra();e=null;ir({v:'hfin'})}
  catch(err){if(/enlace_no_valido/.test(err.message))return carga();b.disabled=false;b.textContent=T[lang].enviar;let a=$('#fallo');if(!a){a=document.createElement('p');a.id='fallo';a.className='err';a.setAttribute('role','alert');b.after(a)}a.textContent=T[lang].econ}}})[b.dataset.a]()});
addEventListener('hashchange',()=>location.reload());
carga();

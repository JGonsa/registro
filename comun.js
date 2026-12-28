'use strict';
const T={
es:{sop:'Número de soporte',soph:'(en el DNI, 3 letras y 6 números)',esop:'Revisa el soporte. En el DNI son 3 letras y 6 números, por ejemplo ABC123456.',dir2:'Piso, puerta, escalera',cp:'Código postal',ecp:'Revisa el código postal.',opc2:'(si hay)',muni:'Municipio',sinap2:'No tiene segundo apellido',sindir2:'No tiene piso, puerta ni escalera',sincp:'En su país no hay código postal',opc3:'(opcional)',prov:'Provincia',carga:'Cargando...',enviando:'Enviando...',econ:'No hay conexión con la página. Comprueba internet y vuelve a intentarlo.',otra:'Volver a intentarlo',hola:'Antes de llegar, necesitamos tus datos',intro:'La ley española nos obliga a comunicar quién se aloja en la casa. Se tarda unos dos minutos por persona.',ten:'Ten a mano el DNI o pasaporte de cada persona. No te pediremos fotos del documento.',
 del:'Del {a} al {b}',una:'1 persona',n:'{n} personas',empezar:'Empezar',persona:'Persona {i} de {n}',titular:'Empieza por un adulto.',
 nombre:'Nombre',ap1:'Primer apellido',ap2:'Segundo apellido',opc:'(si tienes)',sexo:'Sexo',elige:'Elige una opción',H:'Hombre',M:'Mujer',O:'Otro',
 nac:'Fecha de nacimiento',dia:'Día',mes:'Mes',anio:'Año',nacion:'Nacionalidad',doc:'Documento',tipo:'Tipo de documento',DNI:'DNI español',PAS:'Pasaporte',ODOC:'Otro documento',TIE:'TIE / NIE',num:'Número de documento',sindoc:'Es menor de 14 años y no tiene documento',
 vive:'Residencia habitual',misma:'Vive en la misma dirección que {x}',dir:'Dirección',loc:'Localidad',pais:'País',cont:'Contacto',tel:'Teléfono',telh:'(con prefijo si no es español)',mail:'Correo electrónico',
 menor:'Quién acompaña al menor',adulto:'Adulto que le acompaña',par:'Es su...',HIJO:'Hijo o hija',NIETO:'Nieto o nieta',SOBR:'Sobrino o sobrina',HERM:'Hermano o hermana',TUT:'Menor bajo su tutela',OTRO:'Otra relación',
 sig:'Guardar y seguir',atras:'Volver',revisa:'Revisa y envía',revp:'Comprueba que los datos coinciden con los documentos.',cambiar:'Cambiar',enviar:'Enviar datos',
 listo:'Datos enviados. ¡Nos vemos en Rota!',listop:'No tienes que hacer nada más. Si ves algún error, avísanos y te abrimos el formulario de nuevo.',guia:'Ver la guía de la casa',
 oblig:'Rellena este campo.',edni:'La letra no coincide con el número. Revísalo.',edoc:'Revisa el número. Solo letras y números.',email:'Revisa el correo, por ejemplo ana@correo.com',etel:'Revisa el teléfono.',efecha:'Revisa la fecha.',eadulto:'La primera persona tiene que ser mayor de edad.',
 priv:'Qué hacemos con tus datos',privt:['Responsable: {r}. Contacto: {c}.','Los usamos solo para cumplir el Real Decreto 933/2021, que obliga a comunicar los datos de los viajeros al Ministerio del Interior.','Los borramos de esta página en cuanto los comunicamos y, como máximo, {d} días después de tu entrada.','Puedes pedir acceso, rectificación o supresión escribiéndonos, y reclamar ante la Agencia Española de Protección de Datos.'],
 cerrado:'Este enlace ya no está activo',cerradop:'Escríbenos si necesitas uno nuevo.',
 msg:'¡Hola! Para preparar vuestra llegada a {casa} necesitamos los datos de cada huésped (lo pide la ley española). Se rellenan aquí en unos minutos:\n{u}\n¡Gracias!'},
en:{sop:'Support number',soph:'(3 letters and 6 digits on a DNI)',esop:'Check the support number. On a DNI it is 3 letters and 6 digits, for example ABC123456.',dir2:'Flat, door, staircase',cp:'Postcode',ecp:'Check the postcode.',opc2:'(if any)',muni:'Municipality',sinap2:'Has no second surname',sindir2:'Has no flat, door or staircase',sincp:'There are no postcodes in their country',opc3:'(optional)',prov:'Province',carga:'Loading...',enviando:'Sending...',econ:'We can’t reach the page. Check your internet connection and try again.',otra:'Try again',hola:'Before you arrive, we need your details',intro:'Spanish law requires us to report who stays at the house. It takes about two minutes per person.',ten:'Have each person’s ID card or passport ready. We won’t ask for photos of it.',
 del:'{a} to {b}',una:'1 person',n:'{n} people',empezar:'Start',persona:'Person {i} of {n}',titular:'Start with an adult.',
 nombre:'First name',ap1:'Surname',ap2:'Second surname',opc:'(if you have one)',sexo:'Sex',elige:'Choose an option',H:'Male',M:'Female',O:'Other',
 nac:'Date of birth',dia:'Day',mes:'Month',anio:'Year',nacion:'Nationality',doc:'Document',tipo:'Document type',DNI:'Spanish DNI',PAS:'Passport',ODOC:'Other document',TIE:'TIE / NIE',num:'Document number',sindoc:'Is under 14 and has no document',
 vive:'Home address',misma:'Lives at the same address as {x}',dir:'Address',loc:'Town or city',pais:'Country',cont:'Contact',tel:'Phone',telh:'(with country code)',mail:'Email',
 menor:'Who is with the child',adulto:'Accompanying adult',par:'The child is their...',HIJO:'Son or daughter',NIETO:'Grandchild',SOBR:'Nephew or niece',HERM:'Brother or sister',TUT:'Child under their guardianship',OTRO:'Other relationship',
 sig:'Save and continue',atras:'Back',revisa:'Check and send',revp:'Make sure the details match the documents.',cambiar:'Change',enviar:'Send details',
 listo:'Details sent. See you in Rota!',listop:'There is nothing else to do. If you spot a mistake, tell us and we will reopen the form.',guia:'See the house guide',
 oblig:'Fill in this field.',edni:'The letter does not match the number. Please check it.',edoc:'Check the number. Letters and digits only.',email:'Check the email, for example ana@mail.com',etel:'Check the phone number.',efecha:'Check the date.',eadulto:'The first person must be 18 or over.',
 priv:'What we do with your details',privt:['Data controller: {r}. Contact: {c}.','We use them only to comply with Spanish Royal Decree 933/2021, which requires traveller details to be reported to the Ministry of the Interior.','We delete them from this page once reported and no later than {d} days after your arrival.','You can ask us for access, correction or deletion, and complain to the Spanish Data Protection Agency (AEPD).'],
 cerrado:'This link is no longer active',cerradop:'Message us if you need a new one.',
 msg:'Hi! To get ready for your stay at {casa} we need each guest’s details (required by Spanish law). You can fill them in here in a few minutes:\n{u}\nThank you!'},
fr:{sop:'Numéro de support',soph:'(3 lettres et 6 chiffres sur un DNI)',esop:'Vérifiez le numéro de support. Sur un DNI, 3 lettres et 6 chiffres, par exemple ABC123456.',dir2:'Étage, porte, escalier',cp:'Code postal',ecp:'Vérifiez le code postal.',opc2:'(le cas échéant)',muni:'Commune',sinap2:'N’a pas de deuxième nom',sindir2:'Pas d’étage, de porte ni d’escalier',sincp:'Pas de code postal dans son pays',opc3:'(facultatif)',prov:'Province',carga:'Chargement...',enviando:'Envoi...',econ:'Connexion impossible. Vérifiez votre accès à internet et réessayez.',otra:'Réessayer',hola:'Avant votre arrivée, il nous faut vos coordonnées',intro:'La loi espagnole nous oblige à déclarer les personnes qui logent dans la maison. Comptez deux minutes par personne.',ten:'Préparez la pièce d’identité ou le passeport de chacun. Nous ne demandons pas de photo du document.',
 del:'Du {a} au {b}',una:'1 personne',n:'{n} personnes',empezar:'Commencer',persona:'Personne {i} sur {n}',titular:'Commencez par un adulte.',
 nombre:'Prénom',ap1:'Nom de famille',ap2:'Deuxième nom',opc:'(si vous en avez un)',sexo:'Sexe',elige:'Choisissez une option',H:'Homme',M:'Femme',O:'Autre',
 nac:'Date de naissance',dia:'Jour',mes:'Mois',anio:'Année',nacion:'Nationalité',doc:'Document',tipo:'Type de document',DNI:'DNI espagnol',PAS:'Passeport',ODOC:'Autre document',TIE:'TIE / NIE',num:'Numéro du document',sindoc:'A moins de 14 ans et n’a pas de document',
 vive:'Domicile habituel',misma:'Habite à la même adresse que {x}',dir:'Adresse',loc:'Ville',pais:'Pays',cont:'Contact',tel:'Téléphone',telh:'(avec l’indicatif du pays)',mail:'E-mail',
 menor:'Qui accompagne l’enfant',adulto:'Adulte accompagnant',par:'L’enfant est son...',HIJO:'Fils ou fille',NIETO:'Petit-fils ou petite-fille',SOBR:'Neveu ou nièce',HERM:'Frère ou sœur',TUT:'Mineur sous sa tutelle',OTRO:'Autre lien',
 sig:'Enregistrer et continuer',atras:'Retour',revisa:'Vérifiez et envoyez',revp:'Vérifiez que tout correspond aux documents.',cambiar:'Modifier',enviar:'Envoyer',
 listo:'C’est envoyé. À bientôt à Rota !',listop:'Vous n’avez rien d’autre à faire. En cas d’erreur, dites-le-nous et nous rouvrirons le formulaire.',guia:'Voir le guide de la maison',
 oblig:'Remplissez ce champ.',edni:'La lettre ne correspond pas au numéro. Vérifiez-le.',edoc:'Vérifiez le numéro. Lettres et chiffres uniquement.',email:'Vérifiez l’e-mail, par exemple ana@mail.com',etel:'Vérifiez le téléphone.',efecha:'Vérifiez la date.',eadulto:'La première personne doit être majeure.',
 priv:'Ce que nous faisons de vos données',privt:['Responsable : {r}. Contact : {c}.','Elles servent uniquement à respecter le décret royal espagnol 933/2021, qui impose de déclarer les voyageurs au ministère de l’Intérieur.','Nous les supprimons de cette page dès la déclaration et au plus tard {d} jours après votre arrivée.','Vous pouvez demander l’accès, la rectification ou la suppression, et saisir l’agence espagnole de protection des données (AEPD).'],
 cerrado:'Ce lien n’est plus actif',cerradop:'Écrivez-nous si vous en voulez un nouveau.',
 msg:'Bonjour ! Pour préparer votre arrivée à {casa}, il nous faut les coordonnées de chaque voyageur (la loi espagnole l’exige). Cela prend quelques minutes ici :\n{u}\nMerci !'}};

/* utilidades */
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const f=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>o[k]);
const p2=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const dt=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const mas=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)};
const hoy=()=>iso(new Date());
const corta=(s,l='es')=>dt(s).toLocaleDateString(l==='en'?'en-GB':l,{day:'numeric',month:'long'});
const es=s=>s.split('-').reverse().join('/');
const token=()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';let r='';while(r.length<22){const b=crypto.getRandomValues(new Uint8Array(1))[0];if(b<a.length*4)r+=a[b%a.length]}return r};
const edad=(n,ref)=>{const a=dt(n),b=dt(ref);let e=b.getFullYear()-a.getFullYear();if(b<new Date(b.getFullYear(),a.getMonth(),a.getDate()))e--;return e};
const ISO='AF AL DE AD AO AG SA DZ AR AM AU AT AZ BS BD BB BH BE BZ BJ BY BO BA BW BR BN BG BF BI BT CV KH CM CA QA TD CL CN CY CO KM KP KR CI CR HR CU DK DM EC EG SV AE ER SK SI ES US EE SZ ET PH FI FJ FR GA GM GE GH GD GR GT GN GQ GW GY HT HN HU IN ID IQ IR IE IS IL IT JM JP JO KZ KE KG KI KW LA LS LV LB LR LY LI LT LU MK MG MY MW MV ML MT MA MH MU MR MX FM MD MC MN ME MZ MM NA NR NP NI NE NG NO NZ OM NL PK PW PS PA PG PY PE PL PT GB CF CZ CG CD DO RW RO RU WS KN SM VC LC ST SN RS SC SL SG SY SO LK ZA SD SS SE CH SR TH TW TZ TJ TL TG TO TT TN TM TR TV UA UG UY UZ VU VA VE VN YE DJ ZM ZW'.split(' ');
const pais=(c,l='es')=>new Intl.DisplayNames([l],{type:'region'}).of(c);
const paises=l=>ISO.map(c=>[c,pais(c,l)]).sort((a,b)=>a[1].localeCompare(b[1],l));
let tAviso;function aviso(t){$('#aviso').textContent=t;clearTimeout(tAviso);tAviso=setTimeout(()=>$('#aviso').textContent='',2200)}
async function copiar(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}a.remove();return ok}}
function azulejo(on,cls=''){const c=on?['#1D44A0','#EDB233','#fff','#246B4A']:['#E3E9F1','#CFD8E5','#F5F8FA','#CFD8E5'];
 const pet='M20 20C12 15 12 6 20 2C28 6 28 15 20 20Z';
 return `<svg class="${cls}" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="${c[2]}" d="M0 0h40v40H0z"/><path fill="${c[0]}" d="M0 0h13A13 13 0 0 1 0 13zM40 0v13A13 13 0 0 1 27 0zM40 40H27A13 13 0 0 1 40 27zM0 40V27A13 13 0 0 1 13 40z"/>${[0,90,180,270].map(r=>`<path fill="${c[0]}" transform="rotate(${r} 20 20)" d="${pet}"/><path fill="${c[3]}" transform="rotate(${r+45} 20 20)" d="M20 20C17 15 18 10 20 7C22 10 23 15 20 20Z"/>`).join('')}<circle cx="20" cy="20" r="4.5" fill="${c[1]}"/></svg>`}
const friso=()=>`<div class="friso" style="background-image:url('data:image/svg+xml,${encodeURIComponent(azulejo(true)).replace(/'/g,'%27')}')"></div>`;


/* llamadas a la base de datos */
async function llamar(ruta,{metodo='POST',cuerpo,acceso,cab={}}={}){
  const r=await fetch(CONFIG.supabaseUrl+ruta,{method:metodo,cache:'no-store',headers:{apikey:CONFIG.supabaseClave,'Content-Type':'application/json',...(acceso?{Authorization:'Bearer '+acceso}:{}),...cab},body:cuerpo===undefined?undefined:JSON.stringify(cuerpo)});
  const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(_){}
  if(!r.ok){const e=new Error((j&&(j.message||j.msg||j.error_description))||'error '+r.status);e.estado=r.status;throw e}
  return j}
/* la provincia sale de los dos primeros números del código postal */
const PROV='Araba/Álava,Albacete,Alicante/Alacant,Almería,Ávila,Badajoz,Illes Balears,Barcelona,Burgos,Cáceres,Cádiz,Castellón/Castelló,Ciudad Real,Córdoba,A Coruña,Cuenca,Girona,Granada,Guadalajara,Gipuzkoa,Huelva,Huesca,Jaén,León,Lleida,La Rioja,Lugo,Madrid,Málaga,Murcia,Navarra,Ourense,Asturias,Palencia,Las Palmas,Pontevedra,Salamanca,Santa Cruz de Tenerife,Cantabria,Segovia,Sevilla,Soria,Tarragona,Teruel,Toledo,Valencia/València,Valladolid,Bizkaia,Zamora,Zaragoza,Ceuta,Melilla'.split(',');
const provincia=cp=>/^\d{5}$/.test(cp)?PROV[+cp.slice(0,2)-1]||'':'';
const nper=(n,l='es')=>n===1?T[l].una:f(T[l].n,{n});
const nacIso=p=>p.anio+'-'+p2(p.mes)+'-'+p2(p.dia);
const nom=p=>[p.nombre,p.ap1,p.ap2].filter(Boolean).join(' ');
/* "garcía de la torre" pasa a "García de la Torre". Si ya hay alguna mayúscula, no se toca. */
const mayus=s=>s!==s.toLowerCase()?s:s.replace(/(^|[\s'’\-])(\p{L}+)/gu,(m,a,w,pos)=>pos>0&&/^(de|del|la|las|los|el|y|e|i|da|do|dos|du|des|van|von)$/.test(w)?m:a+w[0].toUpperCase()+w.slice(1));
let errs={};
function foco(){const b=app.querySelector('[aria-invalid=true]');if(b){b.focus({preventScroll:true});b.scrollIntoView({block:'center'})}}
/* campos */
const errH=k=>errs[k]?`<p class="err" id="e-${k}">${esc(errs[k])}</p>`:'';
const inv=k=>errs[k]?`aria-invalid="true" aria-describedby="e-${k}"`:'';
const campo=(k,l,v,at='',peq='')=>`<label for="${k}">${l} ${peq?`<small>${peq}</small>`:''}</label><input id="${k}" name="${k}" value="${esc(v)}" ${inv(k)} ${at}>${errH(k)}`;
const sel=(k,l,v,ops,ph)=>`<label for="${k}">${l}</label><select id="${k}" name="${k}" ${inv(k)}><option value="">${ph}</option>${ops.map(([a,b])=>`<option value="${a}" ${String(v)===String(a)?'selected':''}>${esc(b)}</option>`).join('')}</select>${errH(k)}`;


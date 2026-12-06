/* FitTrack · Deportivo El Tepalcate (Chimalhuacán): horario, actividades, plan semanal y documentos para inscribirte */
const TEP_GR=[
['⚽','Deportes en cancha y pista',[['Fútbol','Estadio y cancha de fútbol 5'],['Atletismo','Pista de tartán: carreras, salto de longitud y de altura'],['Baloncesto',''],['Voleibol',''],['Frontón',''],['Tocho bandera','']]],
['🥋','Artes marciales y deportes de combate',[['Boxeo',''],['Lucha libre',''],['Karate',''],['Taekwondo',''],['Wushu / Sanda',''],['Artes marciales mixtas','']]],
['🏊','Acuáticas y acondicionamiento',[['Natación','Clases en la alberca semiolímpica'],['Gimnasia',''],['Halterofilia',''],['Zumba',''],['Skateboarding',''],['Parkour','']]]];
const TEP_ALL=TEP_GR.flatMap(g=>g[2].map(x=>x[0]));
const TEP_DOCS=['Acta de nacimiento','CURP','Comprobante de domicilio','2 fotografías tamaño infantil','Identificación oficial (o del tutor si eres menor de edad)','Certificado o evaluación médica'];
const DIAS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const mapsUrl='https://www.google.com/maps/search/'+encodeURIComponent('Complejo Deportivo El Tepalcate Chimalhuacán');
function tepBanner(){return`<div class="tep tepbg" style="background-image:linear-gradient(135deg,#0a5a44d9,#0a5a8ad9),url('/static/img/tepalcate/estadio.jpg')"><h3>🏟️ Deportivo El Tepalcate</h3><p>${tepOpen()?'🟢 Abierto ahora · hoy '+tepHoy():'🔴 Cerrado ahora · hoy '+tepHoy()}</p>${bt('tab','tep','Ver horario, actividades y documentos','btn s" style="background:#fff;color:#12072e')}</div>`}
function tep(){const u=me(),dh=(new Date().getDay()+6)%7,nd=TEP_DOCS.filter((_,i)=>u.tdocs[i]).length;
 return`<h2>🏟️ El Tepalcate</h2>${tepFotos()}
 <div class="tep"><h3>Complejo Deportivo El Tepalcate</h3><p>Chimalhuacán, Estado de México. Espacio público para la convivencia y la actividad física.</p><span class="tag" style="background:#0004">${tepOpen()?'🟢 Abierto ahora':'🔴 Cerrado ahora'}</span> <span class="tag" style="background:#0004">📅 ${u.tdays.length} visitas</span></div>
 <div class="card"><h3>🕒 Horario</h3>${DIAS.map((d,i)=>`<div class="row sp li"><b${i===dh?' style="color:var(--c)"':''}>${d}${i===dh?' · hoy':''}</b><span class="mut">${TEP_H[i][1]} – ${TEP_H[i][2]}</span></div>`).join('')}<p class="mut" style="margin:.6rem 0 0">Horario general de las instalaciones. Confirma el horario de cada clase con la administración.</p></div>
 ${TEP_GR.map(g=>`<div class="card"><h3>${g[0]} ${g[1]}</h3><p class="mut" style="margin:.2rem 0 .5rem">Toca las que te interesan (+10 XP).</p><div class="row wrap">${g[2].map(x=>bt('tepj',x[0],x[0],'tg'+(u.tep.includes(x[0])?' on':''))).join('')}</div>${g[2].filter(x=>x[1]).map(x=>`<p class="mut" style="margin:.4rem 0 0"><b>${x[0]}:</b> ${x[1]}</p>`).join('')}</div>`).join('')}
 <div class="card"><h3>🗓️ Mi plan de la semana</h3><p class="mut" style="margin:.2rem 0 .5rem">Toca un día para cambiar la actividad.</p><div class="row wrap">${DIAS.map((d,i)=>bt('tepd',i,d.slice(0,3)+': '+(u.tplan[i]||'Descanso'),'btn s gh')).join('')}</div></div>
 <div class="card"><div class="row sp"><h3>📄 Documentos para inscribirte</h3><span>${nd}/${TEP_DOCS.length}</span></div><div class="bar"><i style="width:${nd/TEP_DOCS.length*100}%"></i></div>${TEP_DOCS.map((x,i)=>`<label class="chk"><input type="checkbox" data-act="tepdoc" data-v="${i}" ${u.tdocs[i]?'checked':''}> ${x}</label>`).join('')}<p class="mut" style="margin:.6rem 0 0">${nd===TEP_DOCS.length?'¡Listo! Ya tienes todos tus documentos 🎉':'Marca cada documento cuando lo tengas listo.'}</p></div>
 <div class="row wrap" style="margin-bottom:1rem">${bt('tepci','','📍 Check-in de hoy')}<a class="btn gh" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Cómo llegar</a></div>
 <p class="mut">Consulta con un profesional de la salud antes de iniciar una actividad intensa.</p>`}
A.tepj=v=>{const u=me(),i=u.tep.indexOf(v);if(i>-1)u.tep.splice(i,1);else{u.tep.push(v);gain(10,'tep'+v)}save()};
A.tepd=v=>{const u=me(),L=['Descanso'].concat(u.tep.length?u.tep:TEP_ALL),c=L.indexOf(u.tplan[v]||'Descanso');u.tplan[v]=L[(c+1)%L.length];save()};
A.tepdoc=(v,b)=>{const u=me();u.tdocs[v]=b.checked?1:0;if(TEP_DOCS.every((_,i)=>u.tdocs[i])){gain(20,'tepdocs');confetti()}save()};
A.tepci=()=>{const u=me();if(!u.tdays.includes(today()))u.tdays.push(today());gain(15,'tepci'+today());save()};

const TEP_H=[['Lunes','06:00','22:00'],['Martes','06:00','22:00'],['Miércoles','06:00','22:00'],['Jueves','06:00','22:00'],['Viernes','06:00','22:00'],['Sábado','06:00','20:00'],['Domingo','06:00','17:00']];
const tepHoy=()=>{const h=TEP_H[(new Date().getDay()+6)%7];return h[1]+' – '+h[2]};
const tepOpen=()=>{const d=new Date(),h=TEP_H[(d.getDay()+6)%7],m=d.getHours()*60+d.getMinutes(),f=x=>+x.slice(0,2)*60+ +x.slice(3);return m>=f(h[1])&&m<f(h[2])};
const TEP_FOTOS=[['estadio.jpg','Estadio y cancha de fútbol'],['pista.jpg','Pista de tartán'],['alberca.jpg','Alberca semiolímpica']];
function tepFotos(){return`<div class="tepimgs">${TEP_FOTOS.map(f=>`<figure><img src="/static/img/tepalcate/${f[0]}" alt="${f[1]}" loading="lazy"><figcaption>${f[1]}</figcaption></figure>`).join('')}</div>`}

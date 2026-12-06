/* FitTrack · Prevención de adicciones, enlace al resto del proyecto y crédito "Creada por NovaTech".
   El correo de contacto se toma de CONTACT_EMAIL (archivo .env). Si está vacío, no se muestra. */
const NT_EMAIL=($d.body.dataset.contactEmail||'').trim();
const NT_APP_URL=$d.body.dataset.appUrl||'/';
const PREV_SEC=[
 ['🧠','Qué es una adicción','Una adicción es la dificultad para controlar el consumo de una sustancia o una conducta, aunque cause problemas en la salud, la escuela, el trabajo o las relaciones. No es falta de voluntad: afecta al cerebro y se puede tratar.'],
 ['🚬','Sustancias que más preocupan','Tabaco y vapeadores, alcohol, mariguana y drogas sintéticas pueden dañar la salud física y mental, sobre todo en la adolescencia, cuando el cerebro aún se está desarrollando. Mezclar sustancias o consumirlas antes de manejar aumenta mucho el riesgo.'],
 ['📱','Adicciones sin sustancia','Las apuestas, los videojuegos y el uso excesivo del celular y de las redes sociales también pueden volverse un problema cuando quitan tiempo al sueño, al estudio, al deporte o a la convivencia.'],
 ['⚠️','Señales de alerta','Cambios fuertes de humor, aislarse de amigos y familia, bajar el rendimiento escolar, mentir sobre lo que haces, dejar actividades que antes disfrutabas y sentir que no puedes parar aunque quieras.',1],
 ['🛡️','Cómo protegerte','Mantente activo: el deporte, el sueño suficiente y una buena alimentación ayudan a manejar el estrés. Aprende a decir no sin dar explicaciones, rodéate de personas que te respeten y habla con alguien de confianza cuando algo te preocupe.'],
 ['✋','Cómo decir que no','Una respuesta corta y firme es suficiente: «No, gracias, no me interesa». Puedes proponer otro plan (jugar un partido, salir a caminar) o simplemente irte. Cuidar tu salud es una decisión que no necesitas justificar.']];
const PREV_LINES=[
 ['Emergencias','911','911','Si hay peligro inmediato para ti o para otra persona.',1],
 ['Línea de la Vida','800 911 2000','8009112000','Orientación gratuita y confidencial sobre adicciones y salud mental, las 24 horas.']];
function prevHtml(){
 return'<div class="pvh"><div class="pvi">🧠</div><div><div class="big">Prevención de adicciones</div><p>Información para cuidarte a ti y a las personas que te rodean. Informarte es el primer paso para decidir con libertad.</p></div></div>'+
 PREV_SEC.map(s=>'<div class="pvc'+(s[3]?' al':'')+'"><h3>'+s[0]+' '+esc(s[1])+'</h3><p>'+esc(s[2])+'</p></div>').join('')+
 '<h3 style="margin:1rem 0 .5rem">📞 Dónde pedir ayuda</h3><p class="mut" style="margin-top:0">Llamadas gratuitas. Verifica los números en fuentes oficiales por si cambian.</p>'+
 PREV_LINES.map(l=>'<a class="pvt'+(l[4]?' ur':'')+'" href="tel:'+l[2]+'"><small>'+esc(l[0])+'</small><b>'+esc(l[1])+'</b>'+esc(l[3])+'<br><span>Llamar ahora</span></a>').join('')+
 '<p class="mut"><small>Este contenido es informativo y no reemplaza la atención de un profesional de la salud.</small></p>'+bt('close','','Cerrar','btn gh')}
function prevCard(){
 return`<div class="card"><div class="row"><div class="ico">🧠</div><div class="grow"><h3>Prevención de adicciones</h3><div class="mut">Información para cuidarte y a quién llamar.</div></div>${bt('prevad','','Ver','btn s')}</div></div>`}
function ntFooter(){
 return'<div class="ntf">Desarrollado por <b>NovaTech</b>'+(NT_EMAIL?' · <a href="mailto:'+esc(NT_EMAIL)+'">'+esc(NT_EMAIL)+'</a>':'')+'</div>'}
A.prevad=function(){modal(prevHtml())};

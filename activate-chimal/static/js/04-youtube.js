/* FitTrack · videos de YouTube, reels, base de datos de videos, confeti y cronómetro de cocina */
const ytq=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const exUrl=e=>ytq(e[7]||(e[1]+' ejercicio en casa tutorial'));
const YT=[['🎤 K-pop con Bomfit','bomfit 봄핏 kpop dance workout'],['🧘 Yoga para principiantes','yoga para principiantes en casa'],['🔥 HIIT 15 minutos','hiit 15 minutos sin equipo'],['🤸 Estiramientos','rutina de estiramientos completa'],['🏃 Cardio en casa','cardio en casa sin equipo'],['🍑 Glúteos y piernas','rutina glúteos y piernas en casa']];
const STK=['🔥','💪','🏆','🎉','😂','❤️','👏','🥵'],MOODS=['😄','🙂','😐','😴','😫'],INTS=['Gym','Yoga','Running','K-pop','Baile','Fútbol','Ciclismo','Natación','Calistenia','Cocina sana'];
const MOODTIP={'😄':'¡Qué bien! Aprovecha esa energía para entrenar 💪','🙂':'Buen día para una rutina ligera y mantener la racha.','😐':'Un paseo de 10 minutos puede ayudarte a animarte.','😴':'Quizá hoy toca yoga suave y dormir temprano.','😫':'Respira profundo, toma agua y elige algo suave 💧'};


let svT,CK,_idb;



function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<28;i++){const s=$d.createElement('span');s.className='cf';s.textContent=rnd(['🎉','✨','💪','🔥','⭐','💖']);s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';$d.body.appendChild(s);setTimeout(()=>s.remove(),3000)}}
function readFit(file,max,q,cb){const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=$d.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',q))};im.onerror=()=>toast('No se pudo leer esa imagen');im.src=rd.result};rd.readAsDataURL(file)}
const infoTags=u=>[u.gender,u.city&&'📍 '+u.city,u.sport&&'⭐ '+u.sport].concat(u.ints||[]).filter(Boolean).map(t=>`<span class="tg">${esc(t)}</span>`).join('');
function readProf(){const u=me(),v=id=>{const e=$('#'+id);return e?e.value:null},n=v('pn');if(n===null)return;u.name=n.trim()||u.name;u.bio=(v('pb')||'').trim();u.goal=v('pg');u.gender=v('pgen')||'';u.city=(v('pcity')||'').trim();u.sport=(v('psp')||'').trim();if(v('page')!==null)u.age=v('page')}


function startCook(r){clearInterval(CK);let left=r.min*60;modal(`<h2>⏲ ${esc(r.t)}</h2><div class="big" id="ckt" style="font-size:4rem;text-align:center">${fmt(left)}</div><p><b>Ingredientes:</b> ${esc(r.ing)}</p><p><b>Preparación:</b> ${esc(r.pas)}</p>${bt('close','','Cerrar','btn gh')}`);
 CK=setInterval(()=>{const e=$('#ckt');if(!e)return clearInterval(CK);left--;e.textContent=fmt(Math.max(0,left));if(left<=0){clearInterval(CK);if(navigator.vibrate)navigator.vibrate([200,100,200]);gain(10,'ck'+r.id+today());confetti();toast('¡Listo para disfrutar! 🍽️')}},1000)}


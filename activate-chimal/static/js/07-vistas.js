/* FitTrack · pantallas: inicio, entrenar, hábitos, comer, retos, social, chat, perfil */



function weekChart(u){const D=['D','L','M','X','J','V','S'],days=[6,5,4,3,2,1,0].map(o=>{const d=dk(o);return{l:D[new Date(d+'T12:00').getDay()],m:Math.round(u.log.filter(x=>x.d===d).reduce((s,x)=>s+x.s,0)/60)}}),mx=Math.max(20,...days.map(x=>x.m));
 return`<div class="wk">${days.map(x=>`<div><small>${x.m}</small><i style="height:${x.m/mx*60}px"></i>${x.l}</div>`).join('')}</div><small class="mut">Minutos entrenados por día</small>`}

function home(){const u=me(),t=today(),l=lvl(u),r=routine(),act=RETOS.filter(x=>u.ch[x.id]&&u.ch[x.id].d<x.n);
 return`<div class="hero"><div class="row">${av(db.session)}<div>Hola, ${esc(first(u.name))} 👋</div></div><h1>Nivel ${l.n}</h1><div class="bar"><i style="width:${l.p}%"></i></div><small>${u.xp} XP · faltan ${l.next} XP para el nivel ${l.n+1}</small></div>
 <div class="grid">${[['🔥',streak(u),'días de racha','s1'],['⏱️',minsToday(u),'min entrenados hoy','s2'],['💧',(u.water[t]||0)+'/8','vasos de agua','s3'],['🏅',u.log.length,'entrenamientos','s4']].map(s=>`<div class="stat ${s[3]}"><span style="font-size:1.6rem">${s[0]}</span><div class="big" style="font-size:1.8rem">${s[1]}</div>${s[2]}</div>`).join('')}</div>
 ${avisosCard()}${tepBanner()}<div class="card"><h3>Rutina del día · 3 min</h3><p class="mut">${r.map(i=>exById(i)[1]).join(' · ')}</p><div class="row wrap">${bt('routine','','▶ Empezar rutina')}${bt('rand','','🎲 Sorpréndeme','btn gh')}</div></div>
 <div class="card"><h3>Tu semana</h3>${weekChart(u)}</div>
 <div class="card"><h3>Consejo del día</h3><p style="margin:.3rem 0 0">${TIPS[new Date().getDate()%TIPS.length]}</p></div>
 <div class="card"><h3>Retos activos</h3>${act.length?act.map(x=>`<div style="margin-top:.6rem"><div class="row sp"><span>${x.t}</span><span class="mut">${u.ch[x.id].d}/${x.n}</span></div><div class="bar"><i style="width:${u.ch[x.id].d/x.n*100}%"></i></div></div>`).join(''):'<p class="mut">Aún no tienes retos. Únete a uno en la pestaña Retos.</p>'}</div>${prevCard()}`}

function exList(){const q=S.q.toLowerCase();return EX.filter(e=>(S.cat==='Todos'||e[2]===S.cat)&&(e[1].toLowerCase().includes(q)||e[3].toLowerCase().includes(q))).map(e=>`<div class="card row" data-act="yt" data-v="${e[0]}" style="cursor:pointer" tabindex="0" role="button" aria-label="Ver video de ${e[1]} en YouTube"><div class="ico">${ICON[e[2]]}</div><div class="grow"><b>${e[1]}</b><div class="mut">${e[3]} · ${LV[e[4]]} · ${e[5]} kcal/min</div><div class="mut">▶ Toca para ver el video</div></div>${bt('exo',e[0],'⏱ Entrenar','btn s gh')}</div>`).join('')||'<p class="mut">No hay ejercicios con esa búsqueda.</p>'}
function train(){return`<h2>Entrenar</h2><div class="card"><h3>¿Sin ganas de pensar?</h3><p class="mut">Te armo una rutina de 4 ejercicios de 45 segundos cada uno.</p><div class="row wrap">${bt('routine','','▶ Rutina del día')}${bt('rand','','🎲 Rutina sorpresa','btn gh')}</div></div>
 ${ytCard()}
 <div class="seg">${CATS.map(c=>bt('cat',c,c,S.cat===c?'btn s':'btn s gh')).join('')}</div>
 <input id="q" placeholder="Buscar ejercicio o músculo…" value="${esc(S.q)}" aria-label="Buscar ejercicio"><div id="exl">${exList()}</div>`}

function habits(){const u=me(),t=today(),H=HAB.concat(u.hab),d=u.habits[t]||[],w=u.water[t]||0,sl=u.sleep[t]??7;
 return`<h2>Hábitos</h2><div class="card"><div class="row sp"><h3>💧 Agua</h3><span>${w}/8 vasos</span></div><div class="row wrap" style="margin-top:.6rem">${[1,2,3,4,5,6,7,8].map(i=>`<button class="gl ${i<=w?'f':''}" data-act="wat" data-v="${i}" aria-label="Vaso ${i}">💧</button>`).join('')}</div></div>
 <div class="card"><div class="row sp"><h3>😴 Sueño</h3><b id="slv">${sl} h</b></div><input type="range" id="sl" min="0" max="12" step="0.5" value="${sl}" aria-label="Horas de sueño"><small class="mut">${sl>=7?'¡Buen descanso!':'Intenta dormir al menos 7 horas.'}</small></div>
 <div class="card"><h3>¿Cómo te sientes hoy?</h3><div class="row wrap" style="margin-top:.5rem">${MOODS.map(m=>bt('mood',m,m,'btn gh'+(u.mood[t]===m?' on':''))).join('')}</div>${u.mood[t]?`<p class="mut" style="margin:.5rem 0 0">${MOODTIP[u.mood[t]]}</p>`:''}</div>
 <div class="card"><div class="row sp"><h3>Mis hábitos de hoy</h3><span>${d.length}/${H.length}</span></div><div class="bar"><i style="width:${d.length/H.length*100}%"></i></div><div class="row" style="gap:.5rem;margin:.6rem 0">${[6,5,4,3,2,1,0].map(o=>{const n=(u.habits[dk(o)]||[]).length;return`<div style="text-align:center;flex:1;font-size:.7rem"><div class="tag" style="display:block;${n>=H.length?'background:var(--c);color:#12072e':''}">${n}</div>${['D','L','M','X','J','V','S'][new Date(dk(o)+'T12:00').getDay()]}</div>`}).join('')}</div>
 ${H.map((h,i)=>`<label class="chk"><input type="checkbox" data-act="hab" data-v="${i}" ${d.includes(i)?'checked':''}> ${esc(h)}</label>`).join('')}
 <div class="row" style="margin-top:.8rem"><input id="nh" placeholder="Agrega tu propio hábito" maxlength="40" style="margin:0">${bt('addh','','Agregar')}</div></div>`}

function eat(){const u=me(),T=['Todas','Desayuno','Comida','Cena','Snack'],R=REC.concat(u.myrec);
 const cart=u.shop.length?`<div class="card"><div class="row sp"><h3>🛒 Lista de compras</h3>${bt('shopc','','Vaciar','btn s gh')}</div>${u.shop.map((x,i)=>`<label class="chk"><input type="checkbox" data-act="shopt" data-v="${i}" ${x.ok?'checked':''}> <span style="${x.ok?'text-decoration:line-through;opacity:.6':''}">${esc(x.t)}</span></label>`).join('')}</div>`:'';
 const form=`<details class="card"><summary>➕ Crear mi propia receta</summary><label for="rt">Nombre</label><input id="rt" maxlength="50"><label for="ri">Ingredientes (separados por coma)</label><input id="ri"><label for="rp">Preparación</label><textarea id="rp" rows="3"></textarea><div class="row"><div class="grow"><label for="rtp">Tipo</label><select id="rtp">${T.slice(1).map(x=>`<option>${x}</option>`).join('')}</select></div><div class="grow"><label for="rm">Minutos</label><input id="rm" type="number" min="1" max="180" value="15"></div></div>${bt('addrec','','Guardar receta')}</details>`;
 return'<h2>Recetas saludables</h2><p class="mut" style="margin-top:-.4rem">Toca “▶ Ver cómo hacerla” para abrir YouTube y elegir el video que más te guste.</p>'+cart+`<div class="seg">${T.map(c=>bt('rcat',c,c,S.rf===c?'btn s':'btn s gh')).join('')}</div>`+R.filter(r=>S.rf==='Todas'||r.tp===S.rf).map(r=>{const f=u.favs.includes(r.id),st=u.rate[r.id]||0;
  return`<div class="card"><div class="row sp"><h3>${esc(r.t)}</h3><span class="tag">${r.tp}</span></div><p class="mut" style="margin:.3rem 0">${r.min} min${r.kc?' · '+r.kc+' kcal':''}${r.mine?' · hecha por ti':''}</p>
  <div>${[1,2,3,4,5].map(n=>`<button class="star" data-act="rate" data-v="${r.id}:${n}" aria-label="${n} estrellas">${n<=st?'★':'☆'}</button>`).join('')}</div>
  <details><summary>Ver receta paso a paso</summary><p><b>Ingredientes:</b> ${esc(r.ing)}</p><p style="margin-bottom:.2rem"><b>Preparación:</b></p><ol style="margin:.2rem 0 .6rem;padding-left:1.2rem">${r.pas.split(/(?<=\.)\s+/).filter(Boolean).map(s=>`<li>${esc(s)}</li>`).join('')}</ol></details>
  <div class="row wrap" style="margin-top:.5rem">${bt('fav',r.id,f?'❤️ Guardada':'🤍 Guardar',f?'btn s on':'btn s gh')}${bt('rvid',r.id,'▶ Ver cómo hacerla','btn s')}${bt('cook',r.id,'⏲ Cocinar','btn s gh')}${bt('cart',r.id,'🛒 Lista','btn s gh')}${r.mine?bt('delrec',r.id,'Borrar','btn s gh'):''}</div></div>`}).join('')+form}

function retos(){const u=me(),t=today();
 return'<h2>Retos</h2>'+RETOS.map(r=>{const c=u.ch[r.id],fin=c&&c.d>=r.n,hoy=c&&c.last===t;
  return`<div class="card"><h3>${r.t}</h3><p class="mut" style="margin:.3rem 0 .7rem">${r.d} Duración: ${r.n} días.</p>
  ${c?`<div class="bar"><i style="width:${c.d/r.n*100}%"></i></div><div class="row sp wrap"><span class="mut">${fin?'¡Reto completado! 🏆':c.d+' de '+r.n+' días'}</span><span class="row">${bt('checkin',r.id,hoy?'Hecho hoy ✔':'Marcar hoy','btn s'+(hoy||fin?'" disabled="':''))}</span></div>`
  :`<div class="row wrap">${bt('join',r.id,'Unirme al reto')}</div>`}</div>`}).join('')+`<div class="card"><h3>🏅 Ranking</h3>${rank()}</div>`}







function imcBox(u){if(!u.w||!u.h)return'<p class="mut">Escribe tu peso y estatura para ver tu IMC y cuánta agua te conviene tomar.</p>';const i=u.w/((u.h/100)**2),c=i<18.5?'bajo':i<25?'normal':i<30?'sobrepeso':'obesidad';
 return`<p>IMC: <b>${i.toFixed(1)}</b> (${c}) · Agua sugerida: <b>${(u.w*0.035).toFixed(1)} L al día</b></p><small class="mut">Es solo una referencia y no reemplaza a un profesional de la salud.</small>`}


function rank(){return'<div id="rk"><p class="mut">Cargando ranking…</p></div>'}
async function loadRank(){const e=$('#rk');if(!e)return;const u=me();
 try{const r=await fetch('/api/leaderboard'),j=await r.json();e.innerHTML=j.length?j.map((p,i)=>`<div class="row" style="padding:.35rem 0;${p.name===u.name?'color:var(--c);font-weight:800':''}"><b style="width:1.5rem">${i+1}</b><span class="grow">${esc(p.name)}${p.name===u.name?' (tú)':''}</span><b>${p.xp} XP</b></div>`).join(''):'<p class="mut">Aún no hay participantes.</p>'}
 catch(x){e.innerHTML=`<div class="row"><b style="width:1.5rem">1</b><span class="grow">${esc(u.name)} (tú)</span><b>${u.xp} XP</b></div><p class="mut">Conéctate a internet para ver a los demás.</p>`}}
function render(){
 const a=$('#app');
 if(!db.session||!me()){$d.documentElement.dataset.theme='';$d.documentElement.style.removeProperty('--g');a.innerHTML=authView();return}
 const uu=me(),rs=$d.documentElement.style;$d.documentElement.dataset.theme=uu.theme;
 if(uu.c1&&uu.c2)rs.setProperty('--g','linear-gradient(135deg,'+uu.c1+','+uu.c2+')');else rs.removeProperty('--g');
 if(uu.verified===false){a.innerHTML=verifyView();return}
 const V={home,train,habits,eat,retos,tep,perfil,admin},un=unread();
 a.innerHTML=`<main><header class="row sp"><div class="big" style="font-size:1.6rem">⚡ FitTrack</div><div class="row">${bt('notes','','🔔'+(un?' <b>'+un+'</b>':''),'btn gh s')}${uu.admin?bt('tab','admin','🛠️','btn gh s'):''}${bt('prevad','','🧠','btn gh s')}${bt('sup','','🛟','btn gh s')}</div></header>${banner()}${V[S.tab]()}${ntFooter()}</main><nav aria-label="Secciones">${[['home','🏠','Inicio'],['train','🏋️','Entrenar'],['habits','✅','Hábitos'],['eat','🥗','Comer'],['retos','🏆','Retos'],['tep','🏟️','Tepalcate'],['perfil','👤','Perfil']].map(([k,i,l])=>`<button data-act="tab" data-v="${k}" class="${S.tab===k?'on':''}"><span>${i}</span>${l}</button>`).join('')}</nav>`;
 if(S.tab==='retos')loadRank();
 if(S.tab==='admin')loadAdmin();
}


function perfil(){const u=me(),l=lvl(u);
 return`<div class="cover" style="background:${coverCss(u)}"></div><div class="avwrap">${av(db.session,1)}</div>
 <h2 style="margin-bottom:.2rem">${esc(u.name)} ${u.admin?'<span class="tag">🛠️ Admin</span>':''}</h2><p class="mut">${esc(u.bio||'Sin descripción todavía')} · Meta: ${esc(u.goal)}</p><div style="margin-bottom:.8rem">${infoTags(u)}</div>
 <div class="row wrap" style="margin-bottom:1rem">${bt('edit','','✏️ Editar perfil')}${bt('out','','Cerrar sesión','btn gh')}</div>
 <div class="grid" style="grid-template-columns:repeat(3,1fr)">${[[l.n,'nivel'],[u.xp,'XP'],[streak(u),'racha']].map(s=>`<div class="card" style="text-align:center;padding:.6rem;margin:0"><b class="big">${s[0]}</b><div class="mut">${s[1]}</div></div>`).join('')}</div>
 <div class="card"><div class="row sp"><h3>Nivel ${l.n}</h3><span class="mut">${u.xp} XP</span></div><div class="bar"><i style="width:${l.p}%"></i></div></div>
 <div class="card"><h3 style="margin-bottom:.6rem">Insignias</h3><div class="badges">${BADGES.map(b=>`<div class="badge ${b[2](u)?'':'lk'}"><b>${b[0]}</b>${b[1]}</div>`).join('')}</div></div>
 <div class="card"><h3 style="margin-bottom:.6rem">📸 Mis fotos</h3>${u.gal.length?`<div class="pg">${u.gal.map(x=>`<img src="${x}" alt="Mi foto">`).join('')}</div>`:'<p class="mut">Guarda fotos de tu progreso.</p>'}<label class="btn s gh" for="pf" style="margin-top:.6rem">➕ Agregar foto</label></div>`}

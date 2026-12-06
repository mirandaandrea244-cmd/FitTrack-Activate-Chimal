/* FitTrack · acciones: lo que hace cada botón (data-act="nombre"). Cada función se llama A.nombre.
   Se quitaron las versiones repetidas de stxt, spub, story, svn, svw, vplay, tog, chat, back, cthm, cbg y cmc:
   en tu código original solo funcionaba la última de cada una. */
const A={
 tab(v){S.tab=v},
 am(v){S.am=v;S.err=''},
 reg(){const n=$('#n').value.trim(),em=$('#e').value.trim().toLowerCase(),p=$('#p').value;
  if(!n||!em.includes('@')||p.length<4){S.err='Escribe tu nombre, un correo válido y una contraseña de 4 o más caracteres.';return}
  if(db.users[em]){S.err='Ese correo ya tiene cuenta. Inicia sesión.';return}
  db.users[em]=newUser(n,p);db.users[em].age=$('#a')?$('#a').value:'';db.session=em;S.tab='home';S.err='';
  notify('¡Bienvenido a FitTrack, '+first(n)+'! Empieza con la rutina del día y toma agua 💧',em);save();toast('¡Bienvenido a FitTrack!')},
 log(){const em=$('#e').value.trim().toLowerCase(),x=db.users[em];if(!x||x.pass!==$('#p').value){S.err='Correo o contraseña incorrectos.';return}db.session=em;S.tab='home';S.err='';save()},
 demo(){const e='demo@fittrack.com';if(!db.users[e]){db.users[e]=newUser('Alex Demo','demo');db.users[e].xp=140}db.session=e;S.tab='home';save()},
 out(){db.session=null;stopP();save()},
 del(){if(confirm('¿Borrar tu cuenta y todos tus datos de este navegador?')){delete db.users[db.session];db.session=null;save()}},
 notes(){notesModal()},sup(){supModal()},close(){closeM()},
 exo(v){exModal(v)},
 go(v){const[i,m]=v.split(':');startPlayer([{id:i,sec:m*60}])},
 routine(){startPlayer(routine().map(id=>({id,sec:45})))},
 rand(){startPlayer(EX.map(e=>e[0]).sort(()=>Math.random()-.5).slice(0,4).map(id=>({id,sec:45})))},
 pp(){P.run=!P.run;showP()},nx(){nextEx()},fin(){finishP()},
 cat(v){S.cat=v},rcat(v){S.rf=v},
 wat(v){const u=me(),t=today(),i=+v;u.water[t]=(u.water[t]||0)===i?i-1:i;gain(2,'w'+t+i);if(u.water[t]===8)gain(10,'w8'+t);save()},
 hab(v,b){const u=me(),t=today(),h=u.habits[t]=u.habits[t]||[],i=+v;if(b.checked){if(!h.includes(i))h.push(i);gain(5,'h'+t+i);if(h.length===HAB.length+u.hab.length){gain(20,'ha'+t);confetti()}}else if(h.includes(i))h.splice(h.indexOf(i),1);save()},
 addh(){const t=$('#nh').value.trim();if(!t)return toast('Escribe el nombre del hábito');me().hab.push(t);save()},
 join(v){me().ch[v]={d:0,last:''};save();toast('Te uniste al reto')},
 checkin(v){const u=me(),c=u.ch[v],n=RETOS.find(r=>r.id===v).n;c.d++;c.last=today();gain(20);if(c.d>=n){gain(100,'cc'+v);confetti()}save()},
 fav(v){const u=me();u.favs.includes(v)?u.favs.splice(u.favs.indexOf(v),1):u.favs.push(v);save()},
 ccol(){const u=me();u.c1=$('#cl1').value;u.c2=$('#cl2').value;save()},ccolx(){const u=me();u.c1='';u.c2='';save()},
 ssend(){const el=$('#si'),t=el.value.trim();if(!t)return;supAdd({me:1,t});el.value='';setTimeout(()=>{const r=SUPR.find(([k])=>k.test(t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')));supAdd({me:0,t:r?r[1]:bad(t)?'Entiendo que estés molesto/a y estoy aquí para ayudarte. Cuéntame qué pasó. Si alguien te ofendió, puedes bloquearlo 🚫 y reportarlo 🚩 desde su chat.':'Gracias por escribirnos. Si no resolví tu duda, envía un ticket más abajo.'})},800)},
 sq(v){$('#si').value=v;A.ssend()},
 tk(){const s=$('#ts').value.trim(),m=$('#tm').value.trim(),ty=$('#tt').value;if(!s||!m)return toast('Escribe el asunto y el mensaje');const u=me(),id='T'+(1001+u.tk.length),em=db.session;u.tk.push({id,s:ty+': '+s,m,d:today()});save();
  supModal();supAdd({me:0,t:'Recibimos tu ticket #'+id+'. '+(/Acoso/.test(ty)?'Gracias por avisarnos. Mientras lo revisamos, bloquea 🚫 a la persona y no respondas.':'Te responderemos pronto.')});toast('Ticket enviado');setTimeout(()=>notify('Soporte: gracias por escribirnos, ya revisamos tu ticket #'+id,em),5000)},
 cg(){const u=me();u.cg=((u.cg||0)+1)%COVERS.length;u.cover='';save()},
 rph(){me().avatar='';save()},rcv(){me().cover='';save()},
 saveprof(){readProf();save();toast('Perfil guardado')},
 imc(){const u=me();u.w=+$('#pw').value||'';u.h=+$('#ph2').value||'';save()},
 theme(v){const u=me();u.theme=v;u.c1='';u.c2='';save()},
 yt(v){const e=exById(v),q=e[7]||(e[1]+' ejercicio tutorial');closeM();S.tab='train';gain(1,'yt'+v+today());if(!ytKey())window.open(ytq(q),'_blank','noopener');ytSearch(q)},
 ysearch(){ytSearch($('#yq')?$('#yq').value:S.yq)},ysq(v){ytSearch(v)},
 ykey(){const k=($('#ykey')||{}).value;if(!k||k.trim().length<20)return toast('Pega tu clave de API completa');try{localStorage.setItem('ft_ytkey',k.trim())}catch(e){return toast('Tu navegador no deja guardar la clave')}toast('Clave guardada ✅');if(S.yq)ytSearch(S.yq)},
 ykeyx(){try{localStorage.removeItem('ft_ytkey')}catch(e){}S.yr=null;S.yerr=''},
 mood(v){me().mood[today()]=v;gain(3,'m'+today());save()},
 int(v){readProf();const u=me(),i=u.ints.indexOf(v);i>-1?u.ints.splice(i,1):u.ints.push(v);save()},
 rate(v){const[id,n]=v.split(':');me().rate[id]=+n;gain(2,'rt'+id);save()},
 cart(v){const u=me(),r=REC.concat(u.myrec).find(x=>x.id===v);r.ing.split(',').map(x=>x.trim()).filter(Boolean).forEach(x=>{if(!u.shop.some(y=>y.t===x))u.shop.push({t:x,ok:0})});save();toast('Ingredientes agregados a tu lista 🛒')},
 shopt(v){const x=me().shop[+v];x.ok=!x.ok;save()},
 shopc(){me().shop=[];save()},
 cook(v){startCook(REC.concat(me().myrec).find(x=>x.id===v))},
 addrec(){const t=$('#rt').value.trim(),ing=$('#ri').value.trim(),pas=$('#rp').value.trim();if(!t||!ing||!pas)return toast('Completa nombre, ingredientes y preparación');me().myrec.push({id:'m'+Date.now(),t,tp:$('#rtp').value,min:+$('#rm').value||15,kc:0,ing,pas,mine:1});gain(15);save();toast('Receta creada 👩‍🍳')},
 delrec(v){const u=me();u.myrec=u.myrec.filter(x=>x.id!==v);save()},
 cpl(){modal(`<h2>Abrir en tu navegador</h2><p class="mut">Copia este enlace y pégalo en la barra de Chrome o Safari.</p><input id="lnk" value="${esc(location.href)}" readonly aria-label="Enlace de esta página"><div class="row wrap">${bt('cpl2','','Copiar')}${bt('close','','Cerrar','btn gh')}</div>`)},
 cpl2(){const el=$('#lnk');if(!el)return;try{el.select();navigator.clipboard.writeText(el.value).then(()=>toast('Enlace copiado 📋'),()=>{$d.execCommand('copy');toast('Enlace copiado 📋')})}catch(e){try{$d.execCommand('copy');toast('Enlace copiado 📋')}catch(x){toast('Selecciona el texto y cópialo')}}},
 nobn(){S.nobn=true},
 ylk(){const v=ytId($('#ylk')?$('#ylk').value:'');if(!v)return toast('Ese enlace no parece de YouTube');A.vplay(v)},
 vsave(v){const u=me(),t=((S.yr||[]).find(r=>r.id===v)||{}).t;if(!u.vids.some(x=>x.id===v))u.vids.push({id:v,t:dec(t||'Video guardado')});save();toast('Guardado en Mis videos ♥');A.vplay(v)},
 vdel(v){const u=me();u.vids=u.vids.filter(x=>x.id!==v);save();closeM();toast('Quitado de Mis videos')},
 vplay(v){if(!/^[\w-]{11}$/.test(v))return;const sv=me().vids.some(x=>x.id===v);modal(`<h2>▶ Video</h2><div style="position:relative;padding-top:56.25%;margin-bottom:.8rem"><iframe src="https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0&playsinline=1" title="Video de YouTube" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:14px" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="mut">${EDITOR||FILEP?'Si ves una pantalla negra o "Error 153", abre la app en Chrome desde un servidor local (Live Server) o usa el botón de abajo.':'Si el video no carga aquí, ábrelo directo en YouTube.'}</p><div class="row wrap"><a class="btn" href="https://www.youtube.com/watch?v=${v}" target="_blank" rel="noopener noreferrer">Abrir en YouTube</a>${sv?bt('vdel',v,'♥ Guardado (quitar)','btn gh'):bt('vsave',v,'♡ Guardar','btn gh')}${bt('close','','Cerrar','btn gh')}</div>`)},
 expd(){try{const d=Object.assign({},me());delete d.pass;const a=$d.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,1)],{type:'application/json'}));a.download='mis-datos-fittrack.json';$d.body.appendChild(a);a.click();a.remove();toast('Descarga lista ⬇️')}catch(e){toast('Tu navegador no permitió la descarga')}},};

A.rvid=v=>{const r=REC.concat(me().myrec).find(x=>x.id===v);if(!r)return;window.open(ytq('receta '+r.t),'_blank','noopener');gain(1,'rv'+v);toast('Elige el video que más te guste en YouTube 🎬')};

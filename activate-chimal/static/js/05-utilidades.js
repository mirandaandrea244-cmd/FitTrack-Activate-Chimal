/* FitTrack · comunidad: conexión, bloqueo, buscador de YouTube, vistas de historias */
const hs=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);








const BAD=/\b(idiota|imbecil|estupid[oa]|pendej[oa]|cabron(a)?|mierda|put[oa]|maricon|zorra|inutil|asqueros[oa]|te odio|muerete|matate|te voy a matar)\b/;
const bad=t=>BAD.test(String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''));
const dec=s=>{const t=$d.createElement('textarea');t.innerHTML=s;return t.value};








const THEMES=[['neon','Neón','linear-gradient(135deg,#7B2FF7,#FF2E93)'],['fuego','Fuego','linear-gradient(135deg,#FF8A00,#FF2E93)'],['oceano','Océano','linear-gradient(135deg,#00B4FF,#7B2FF7)'],['selva','Selva','linear-gradient(135deg,#00A86B,#00B4FF)'],['atardecer','Atardecer','linear-gradient(135deg,#FF512F,#DD2476)'],['chicle','Chicle','linear-gradient(135deg,#FF5FA2,#7DF9FF)'],['lava','Lava','linear-gradient(135deg,#FF1E1E,#FF8A00)'],['galaxia','Galaxia','linear-gradient(135deg,#4A00E0,#8E2DE2)'],['menta','Menta','linear-gradient(135deg,#00C9A7,#92FE9D)'],['dorado','Dorado','linear-gradient(135deg,#F7971E,#FFD200)'],['claro','Claro','linear-gradient(135deg,#F4F1FF,#7B2FF7)'],['gris','Grafito','linear-gradient(135deg,#1C2027,#00E5FF)']];

const ytKey=()=>{try{return localStorage.getItem('ft_ytkey')||''}catch(e){return''}};
async function ytSearch(q){q=String(q||'').trim();if(!q)return toast('Escribe qué quieres ver');S.yq=q;S.yerr='';S.yr=null;const key=ytKey();if(!key){render();return}
 S.yload=1;render();const sc=()=>{const e=$('#ytres');if(e&&e.scrollIntoView)e.scrollIntoView({behavior:'smooth',block:'start'})};sc();
 try{const r=await fetch('https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=12&videoEmbeddable=true&safeSearch=strict&q='+encodeURIComponent(q)+'&key='+encodeURIComponent(key)),j=await r.json();if(j.error)throw new Error(j.error.message||'Error de YouTube');S.yr=(j.items||[]).map(i=>({id:i.id.videoId,t:i.snippet.title,ch:i.snippet.channelTitle,im:(i.snippet.thumbnails.medium||i.snippet.thumbnails.default).url}))}catch(e){S.yr=[];S.yerr=String(e.message||e)}
 S.yload=0;render();sc()}
function ytCard(){const u=me(),key=ytKey(),q=S.yq||'',lnk=`<a href="${ytq(q||'rutina de ejercicio en casa')}" target="_blank" rel="noopener noreferrer" style="color:var(--a)">Abrir "${esc(q||'rutina de ejercicio en casa')}" en YouTube</a>`;
 let h=`<div class="card" id="ytres"><h3>🔎 Buscar videos</h3><p class="mut">Escribe lo que quieres ver (por ejemplo sentadillas) y elige el video que más te guste. Para K-pop prueba el canal Bomfit (bomfit o 봄핏).</p><div class="row"><input id="yq" placeholder="sentadillas, yoga, K-pop Bomfit…" value="${esc(q)}" aria-label="Buscar videos" style="margin:0">${bt('ysearch','','Buscar')}</div><div class="row wrap" style="margin-top:.6rem">${YT.map(c=>bt('ysq',c[1],c[0],'btn s gh')).join('')}</div>
 <div class="row" style="margin-top:.8rem"><input id="ylk" placeholder="O pega aquí un enlace de YouTube" aria-label="Enlace de YouTube" style="margin:0">${bt('ylk','','▶ Ver','btn s')}</div>`;
 if(!key)h+=`<details style="margin-top:.8rem"><summary>⚙️ Activa la búsqueda dentro de la app</summary><p class="mut">Necesitas una clave gratis de YouTube Data API v3: entra a console.cloud.google.com, crea un proyecto, activa "YouTube Data API v3" y crea una clave de API en Credenciales. Pégala aquí; se guarda solo en tu navegador.</p><input id="ykey" placeholder="Tu clave de API" autocomplete="off">${bt('ykey','','Guardar clave','btn s')}</details><p class="mut" style="margin-bottom:0">Sin clave: busca en YouTube y pega el enlace arriba. ${lnk}</p>`;
 else{if(S.yload)h+='<p>Buscando videos…</p>';if(S.yerr)h+=`<p class="err">No se pudo buscar: ${esc(S.yerr)}</p>`;
  if(S.yr&&S.yr.length)h+=`<div class="vgrid">${S.yr.map(r=>`<div class="vc" data-act="vplay" data-v="${r.id}" role="button" tabindex="0"><img src="${r.im}" alt=""><div><b>${esc(dec(r.t))}</b><div class="mut">${esc(dec(r.ch))}</div></div></div>`).join('')}</div>`;else if(S.yr&&!S.yerr)h+='<p class="mut">No encontré videos. Prueba otra búsqueda.</p>';
  h+=`<p class="mut" style="margin:.8rem 0 0">${lnk} · ${bt('ykeyx','','Cambiar clave','btn s gh')}</p>`}
 if(u.vids.length)h+=`<h3 style="margin:1rem 0 .2rem">♥ Mis videos</h3><div class="vgrid">${u.vids.map(v=>`<div class="vc" data-act="vplay" data-v="${v.id}" role="button" tabindex="0"><img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt=""><div><b>${esc(v.t)}</b></div></div>`).join('')}</div>`;
 return h+'</div>'}






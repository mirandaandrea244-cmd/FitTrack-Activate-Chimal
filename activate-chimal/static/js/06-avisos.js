/* FitTrack · historias, notas, destacadas, grupos, personalizar chat, audios, bandeja de emojis */
let EDITOR=false,FILEP=false;try{EDITOR=/Electron|Code\/|Cursor|Windsurf/i.test(navigator.userAgent||'')||window.self!==window.top;FILEP=location.protocol==='file:'}catch(e){EDITOR=true}
















const ytId=t=>{const m=String(t).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);return m?m[1]:''};




function banner(){if(S.nobn)return'';let h='';
 if(EDITOR)h='<b>⚠️ Estás viendo FitTrack dentro de un editor o una vista previa.</b> Ahí YouTube, el selector de fotos y videos y la cámara suelen fallar. Ábrela en Chrome o Safari.';
 else if(FILEP)h='<b>ℹ️ Abriste FitTrack como archivo.</b> YouTube a veces bloquea su reproductor así. Para verlo dentro de la app usa la extensión Live Server o <code>python3 -m http.server</code> y abre <code>http://localhost:8000</code>. Si no carga, usa "Abrir en YouTube".';
 else return'';
 return`<div class="banner">${h}<div class="row wrap" style="margin-top:.6rem">${bt('cpl','','📋 Copiar enlace de esta página','btn s')}${bt('nobn','','Entendido','btn s gh')}</div></div>`}















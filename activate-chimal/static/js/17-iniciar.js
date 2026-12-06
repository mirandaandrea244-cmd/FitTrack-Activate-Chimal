/* FitTrack · arranque. Si algo falla, avisa el motivo en vez de dejar la pantalla en blanco. */
Object.keys(A).forEach(k=>{const f=A[k];A[k]=function(){try{return f.apply(this,arguments)}catch(e){console.error(k,e);toast('⚠️ '+k+': '+((e&&e.message)||e))}}});
const _r0=render;
render=function(){try{_r0()}catch(e){console.error(e);const a=$('#app');if(a)a.innerHTML=`<main><div class="card"><h3>⚠️ Esta sección no pudo cargar</h3><p class="mut">${esc((e&&e.message)||e)}</p>${bt('tab','home','Volver al inicio')}</div></main>`}};
render();bootAuth();loadAvisos();setInterval(loadAvisos,300000);

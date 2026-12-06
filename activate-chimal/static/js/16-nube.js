/* FitTrack · respaldo en el servidor (PostgreSQL / Neon): progreso, fotos y sesión. Sin internet sigue guardando en este dispositivo. */
const clean=u=>{const d=JSON.parse(JSON.stringify(u)),big=x=>typeof x==='string'&&x.startsWith('data:')&&x.length>120000;
 ['pass','w','h','mood','sleep','sup','admin','verified','uid'].forEach(k=>delete d[k]);
 if(big(d.avatar))d.avatar='';if(big(d.cover))d.cover='';d.gal=(d.gal||[]).filter(x=>!big(x));return d};
const sendNow=()=>{const em=db.session;if(!em||em===DEMO||!db.users[em])return Promise.resolve();return api('/sync',{method:'PUT',body:JSON.stringify({data:clean(db.users[em])})}).catch(()=>{})};
let _tm;const pushSoon=()=>{clearTimeout(_tm);_tm=setTimeout(sendNow,2000)};
const _si=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){_si.call(this,k,v);if(k==='fittrack2')pushSoon()};
async function upImg(d){try{if(!d.startsWith('data:'))return d;const b=await(await fetch(d)).blob(),fd=new FormData();fd.append('file',b,'foto.jpg');const r=await fetch('/api/upload',{method:'POST',body:fd,credentials:'same-origin'});if(!r.ok)throw 0;return(await r.json()).url}catch(e){return d}}
const out0=A.out;A.out=function(){const p=sendNow();out0.apply(this,arguments);p.finally(()=>post('/logout').catch(()=>{}))};
const del0=A.del;A.del=function(){del0.apply(this,arguments);if(!db.session)api('/me',{method:'DELETE'}).catch(()=>{})};
async function bootAuth(){const em=db.session;if(!em||em===DEMO||!db.users[em])return;
 try{const r=await api('/me'),u=db.users[em];u.admin=!!r.admin;u.verified=!!r.verified;u.name=r.name||u.name;save();render()}
 catch(e){if(e.status===401){db.session=null;save();render()}}}

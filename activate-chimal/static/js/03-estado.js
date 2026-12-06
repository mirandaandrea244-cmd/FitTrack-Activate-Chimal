/* FitTrack · estado de la app (localStorage en este dispositivo; la nube lo respalda en 14-nube.js) */
let db;try{db=JSON.parse(localStorage.getItem('fittrack2')||'null')}catch(e){}
db=db||{users:{},session:null,notes:{}};db.notes=db.notes||{};
const save=()=>{try{localStorage.setItem('fittrack2',JSON.stringify(db))}catch(e){toast('No hay espacio para guardar. Usa una imagen más pequeña.')}};
const me=()=>db.users[db.session];
const S={tab:'home',cat:'Todos',q:'',rf:'Todas',am:'login',err:'',yq:'',yr:null,yerr:'',yload:0,nobn:false};
let P=null;
const newUser=(n,p)=>({name:n,pass:p,age:'',bio:'',goal:'Tener más energía',avatar:'',cover:'',cg:0,theme:'neon',ch:{},habits:{},hab:[],water:{},sleep:{},favs:[],log:[],xp:0,got:{},act:{},sup:[],tk:[],w:'',h:'',gender:'',city:'',sport:'',ints:[],myrec:[],rate:{},shop:[],mood:{},c1:'',c2:'',vids:[],av:{s:0,h:0,t:0,z:0},gal:[],tep:[],tdocs:{},tplan:{},tdays:[]});
Object.values(db.users).forEach(u=>Object.entries(newUser('','')).forEach(([k,v])=>{if(u[k]===undefined)u[k]=v}));
const person=id=>db.users[id];
const lvl=u=>({n:Math.floor(u.xp/100)+1,p:u.xp%100,next:100-u.xp%100});
const first=n=>n.split(' ')[0];
function streak(u){let n=0,o=u.act[today()]?0:1;while(u.act[dk(o)]){n++;o++}return n}
const minsToday=u=>Math.round(u.log.filter(l=>l.d===today()).reduce((s,l)=>s+l.s,0)/60);
function gain(n,key){const u=me();if(key){if(u.got[key])return;u.got[key]=1}const a=lvl(u).n;u.xp+=n;u.act[today()]=1;const b=lvl(u).n;if(b>a)confetti();toast(b>a?'🎉 ¡Subiste al nivel '+b+'!':'+'+n+' XP')}
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.display='none',2200)}
function notify(m,em){(db.notes[em]=db.notes[em]||[]).unshift({m,ts:Date.now(),r:0});db.notes[em]=db.notes[em].slice(0,30);save()}
const unread=()=>(db.notes[db.session]||[]).filter(n=>!n.r).length;
const ago=t=>{const m=Math.floor((Date.now()-t)/60000);return m<1?'ahora':m<60?m+' min':m<1440?Math.floor(m/60)+' h':Math.floor(m/1440)+' d'};
const coverCss=p=>p.cover?`url('${p.cover}') center/cover`:COVERS[p.cg||0];
function av(id,xl){const p=person(id);if(!p)return'';const k='av'+(xl?' xl':'');
 if(p.avatar)return`<img class="${k}" src="${p.avatar}" alt="Foto de ${esc(p.name)}">`;
 return`<div class="${k}" style="background:#2F2085;overflow:hidden">${avatarSvg(p.av,true)}</div>`}
function routine(){const d=new Date().getDate()+new Date().getMonth()*31;return[0,1,2,3].map(i=>EX[(d*3+i*4)%EX.length][0])}

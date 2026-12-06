/* FitTrack · utilidades básicas (se cargan primero) */
const $=s=>$d.querySelector(s),$d=document;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dk=o=>{const d=new Date();d.setDate(d.getDate()-(o||0));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const today=()=>dk(0);
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const bt=(a,v,t,c)=>`<button data-act="${a}" data-v="${v}" class="${c||'btn'}">${t}</button>`;
const rnd=a=>a[Math.floor(Math.random()*a.length)];

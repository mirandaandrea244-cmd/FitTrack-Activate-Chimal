/* FitTrack · clics, teclado y archivos */
const rr=()=>{render();if(S.ed){if(db.session&&me())editSheet();else{S.ed=null;$('#modal').innerHTML=''}}};
$d.addEventListener('click',e=>{if(e.target.closest('a,input:not([type=checkbox]),textarea,select'))return;const b=e.target.closest('[data-act]');if(!b||(b.tagName==='INPUT'&&b.type!=='checkbox'))return;
 const a=b.dataset.act;if(a==='ovc'&&e.target!==b)return;if(a==='ovc')return closeM();
 if(A[a])A[a](b.dataset.v,b);rr()});
$d.addEventListener('keydown',e=>{const t=e.target;
 if(e.key==='Enter'&&t.getAttribute('role')==='button'){t.click();return}
 if(e.key!=='Enter'||t.tagName!=='INPUT')return;
 if(t.id==='yq')A.ysearch();else if(t.id==='ylk')A.ylk();else if(t.id==='si')A.ssend();else if(t.id==='nh'){A.addh();render()}
 else if(t.id==='aq')A.uq();else if(t.id==='vc')A.vconf();
 else if(t.id.length===1&&'epnac'.includes(t.id)&&!db.session){const k={login:'log',register:'reg',forgot:'forgot',reset:'reset'}[S.am];if(k)A[k]()}});
$d.addEventListener('input',e=>{const t=e.target;
 if(t.id==='q'){S.q=t.value;$('#exl').innerHTML=exList()}
 else if(t.id==='sl'){me().sleep[today()]=+t.value;$('#slv').textContent=t.value+' h';save()}});
$d.addEventListener('change',e=>{const t=e.target,f=t.files&&t.files[0];
 if(t.id==='sl'){gain(5,'sl'+today());render();return}
 if(!f)return;
 if(t.id==='ph'||t.id==='cv'){const a=t.id==='ph';readImg(f,a?256:900,a?256:300,a?.82:.75,async d=>{d=await upImg(d);me()[a?'avatar':'cover']=d;save();rr();toast(a?'Foto actualizada':'Portada actualizada')})}
 else if(t.id==='pf')readFit(f,640,.7,async d=>{d=await upImg(d);const u=me();u.gal=[d].concat(u.gal||[]).slice(0,12);save();rr();toast('Foto guardada 📸')});
 t.value=''});

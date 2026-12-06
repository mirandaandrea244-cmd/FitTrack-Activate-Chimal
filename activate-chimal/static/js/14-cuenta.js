/* FitTrack · cuenta en el servidor: registro, inicio de sesión, verificación de correo y recuperación de contraseña */
const DEMO='demo@fittrack.com';
const api=(p,o={})=>fetch('/api'+p,{credentials:'same-origin',headers:{'Content-Type':'application/json'},...o}).then(async r=>{const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(j.error||'Error');e.status=r.status;throw e}return j});
const post=(p,b)=>api(p,{method:'POST',body:JSON.stringify(b||{})});
const val=id=>((document.querySelector('#'+id)||{}).value||'').trim();
const errMsg=e=>/fetch|network|load failed/i.test(e.message)?'No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.':e.message;
function applyMe(r){const em=r.email,d=r.data||{},loc=db.users[em];
 if(!loc||(d.xp||0)>=(loc.xp||0))db.users[em]=Object.assign(newUser(r.name,''),d);
 const u=db.users[em];u.name=r.name;u.age=r.age||u.age;u.admin=!!r.admin;u.verified=!!r.verified;
 db.session=em;S.tab='home';S.err='';S.dev=r.dev_code||'';save()}
function authView(){const m=S.am,pw=`<label for="p">Contraseña</label><input id="p" type="password" autocomplete="${m==='register'?'new-password':'current-password'}">`,er=`<div class="err">${esc(S.err)}</div>`,
 dev=S.dev?`<p class="mut">Modo prueba (sin correo configurado): tu código es <b>${esc(S.dev)}</b></p>`:'';
 const F={
 login:`<label for="e">Correo</label><input id="e" type="email" autocomplete="email">${pw}${er}<div class="row wrap">${bt('log','','Entrar')}${bt('demo','','Probar con cuenta demo','btn gh')}</div><p style="margin:.8rem 0 0">${bt('am','forgot','¿Olvidaste tu contraseña?','btn s gh')}</p>`,
 register:`<label for="n">Nombre</label><input id="n" autocomplete="name"><label for="a">Edad</label><input id="a" type="number" min="5" max="100"><label for="e">Correo</label><input id="e" type="email" autocomplete="email">${pw}<p class="mut">Mínimo 6 caracteres. Te enviaremos un código para verificar tu correo.</p>${er}${bt('reg','','Crear cuenta')}`,
 forgot:`<h3 style="margin-bottom:.4rem">Recuperar contraseña</h3><p class="mut">Te enviaremos un código de 6 dígitos. Caduca en 15 minutos.</p><label for="e">Correo</label><input id="e" type="email">${er}<div class="row wrap">${bt('forgot','','Enviar código')}${bt('am','login','Volver','btn gh')}</div>`,
 reset:`<h3 style="margin-bottom:.4rem">Nueva contraseña</h3><label for="e">Correo</label><input id="e" type="email" value="${esc(S.re||'')}"><label for="c">Código de 6 dígitos</label><input id="c" inputmode="numeric" maxlength="6" autocomplete="one-time-code">${dev}<label for="p">Nueva contraseña</label><input id="p" type="password" autocomplete="new-password">${er}<div class="row wrap">${bt('reset','','Cambiar contraseña')}${bt('am','login','Volver','btn gh')}</div>`};
 const seg=(m==='login'||m==='register')?`<div class="seg">${bt('am','login','Iniciar sesión',m==='register'?'btn s gh':'btn s')}${bt('am','register','Crear cuenta',m==='register'?'btn s':'btn s gh')}</div>`:'';
 return`<div class="auth">${banner()}<div class="hero"><div class="big" style="font-size:2.6rem">⚡ FitTrack</div><p>Entrena, crea hábitos, gana retos y conoce el Deportivo El Tepalcate.</p></div><div class="card">${seg}${F[m]||F.login}</div>${ntFooter()}</div>`}
function verifyView(){return`<div class="auth"><div class="hero"><div class="big" style="font-size:2rem">📧 Verifica tu correo</div><p>Enviamos un código de 6 dígitos a <b>${esc(db.session)}</b>. Caduca en 15 minutos.</p></div><div class="card"><label for="vc">Código</label><input id="vc" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="123456">${S.dev?`<p class="mut">Modo prueba (sin correo configurado): tu código es <b>${esc(S.dev)}</b></p>`:''}<div class="err">${esc(S.err)}</div><div class="row wrap">${bt('vconf','','Verificar')}${bt('vsend','','Reenviar código','btn gh')}${bt('out','','Salir','btn gh')}</div><p class="mut">Revisa también tu carpeta de spam.</p></div>${ntFooter()}</div>`}
A.reg=async function(){const n=val('n'),em=val('e').toLowerCase(),p=(document.querySelector('#p')||{}).value||'',age=+val('a');
 if(!n||!em.includes('@')||p.length<6||!(age>=5&&age<=100)){S.err='Escribe tu nombre, un correo válido, tu edad (5 a 100) y una contraseña de 6 o más caracteres.';return render()}
 try{applyMe(await post('/register',{name:n,email:em,age,password:p}));notify('¡Bienvenido a FitTrack, '+first(n)+'! Empieza con la rutina del día y toma agua 💧',em);toast('¡Cuenta creada! Revisa tu correo 📧')}catch(e){S.err=errMsg(e)}
 render()};
A.log=async function(){const em=val('e').toLowerCase(),p=(document.querySelector('#p')||{}).value||'';
 if(!em||!p){S.err='Escribe tu correo y tu contraseña.';return render()}
 try{applyMe(await post('/login',{email:em,password:p}))}catch(e){S.err=errMsg(e)}
 render()};
A.forgot=async function(){const em=val('e').toLowerCase();if(!em.includes('@')){S.err='Escribe tu correo.';return render()}
 try{const r=await post('/forgot',{email:em});S.re=em;S.dev=r.dev_code||'';S.am='reset';S.err='';toast('Si el correo existe, te enviamos un código 📧')}catch(e){S.err=errMsg(e)}
 render()};
A.reset=async function(){try{await post('/reset',{email:val('e').toLowerCase(),code:val('c'),password:(document.querySelector('#p')||{}).value||''});S.am='login';S.err='';S.dev='';toast('Contraseña actualizada ✅ Ya puedes entrar')}catch(e){S.err=errMsg(e)}
 render()};
A.vconf=async function(){try{await post('/verify/confirm',{code:val('vc')});me().verified=true;S.err='';S.dev='';save();toast('¡Correo verificado! 🎉');confetti()}catch(e){S.err=errMsg(e)}
 render()};
A.vsend=async function(){try{const r=await post('/verify/send');S.dev=r.dev_code||'';S.err='';toast('Código enviado 📧')}catch(e){S.err=errMsg(e)}
 render()};

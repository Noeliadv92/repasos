// Comprueba que en un iPhone 11 (414 × 715 px visibles en Safari) la acción principal de cada pantalla
// se ve sin hacer scroll (DISENO.md §4 «Sin scroll»). Saca una foto de cada pantalla.
// Uso: node tools/pantallas.js [temaId]        → fotos en /tmp/pantallas (no hace falta servidor)
// IDIOMA=es o IDIOMA=en: hace como si los temas fueran de ese idioma, para ver la interfaz traducida (el contenido sigue igual)
// Necesita Playwright con Chromium. Sale con error si alguna acción principal queda por debajo.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),OUT=process.env.OUT||'/tmp/pantallas',W=+process.env.W||414,H=+process.env.H||715;/* otro tamaño: W=375 H=548 node tools/pantallas.js */
const tema=process.argv[2]||'mates-tema3',IDIOMA=process.env.IDIOMA;
const TYPES={html:'text/html',js:'text/javascript',json:'application/json',png:'image/png',svg:'image/svg+xml',webmanifest:'application/json'};
let errores=0,avisos=0;const res=[];
(async()=>{fs.mkdirSync(OUT,{recursive:true});const b=await chromium.launch();
  const page=async fb=>{const c=await b.newContext({viewport:{width:W,height:H},hasTouch:W<1000,isMobile:W<1000});const p=await c.newPage();
    p.on('pageerror',e=>{errores++;console.log('  ✗ error en la página:',e.message)});
    await p.route('**/*',async r=>{const u=new URL(r.request().url());if(u.host!=='local')return r.abort();
      let f=path.join(root,decodeURIComponent(u.pathname));if(!f.startsWith(root)||!fs.existsSync(f))return r.fulfill({status:404,body:''});
      let body=fs.readFileSync(f);
      if(f.endsWith('index.html')){let t=body.toString();if(!fb)t=t.replace('FB_CONFIG={apiKey:','FB_CONFIG={_apiKey:');/* sin Firebase: progreso en el aparato */
        t=t.replace('boot();\n}\n</script>','boot();\nwindow.__T={get S(){return S},get P(){return P},render,TD,tx};\n}\n</script>');body=t}
      if(IDIOMA&&f.endsWith('.json'))body=body.toString().replace(/"lang":"va"/g,`"lang":"${IDIOMA}"`);
      r.fulfill({body,contentType:TYPES[f.split('.').pop()]||'text/plain'})});return p};
  // Mira si el elemento principal se ve entero sin bajar; foto de lo que se ve
  const check=async(p,name,sel,{aviso=false,keep=false}={})=>{if(!keep)await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(250);
    const r=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return Math.round(b.bottom)},sel);
    await p.screenshot({path:`${OUT}/${name}.png`});
    const ow=await p.evaluate(()=>document.documentElement.scrollWidth);if(ow>W+1){errores++;console.log(`  ✗ ${name}: la página es más ancha que la pantalla (${ow} px)`)}
    const ok=r!=null&&r<=H;res.push([name,r]);
    if(!ok){if(aviso)avisos++;else errores++;console.log(`  ${aviso?'·':'✗'} ${name}: ${r==null?'no encuentro '+sel:`la acción principal acaba a ${r} px (se ven ${H})`}`)}};
  // Tras contestar, la corrección (bien o mal y la explicación) se ve sin bajar, entre arriba y el botón pegado abajo.
  // Si la explicación es más alta que la pantalla (cuentas largas), basta con que se vea su principio (aviso).
  const fbCheck=async(p,name)=>{await p.waitForTimeout(700);
    const r=await p.evaluate(()=>{const f=document.querySelector('.sheet .fb:not(.tip)');if(!f)return null;const b=f.getBoundingClientRect(),st=document.querySelector('.acts.stick');
      const bot=Math.min(innerHeight,st?st.getBoundingClientRect().top:innerHeight);return {top:Math.round(b.top),bottom:Math.round(b.bottom),bot:Math.round(bot)}});
    await p.screenshot({path:`${OUT}/${name}.png`});
    if(!r){errores++;console.log(`  ✗ ${name}: no sale la corrección`);return}
    if(r.top<0||r.top+40>r.bot){errores++;console.log(`  ✗ ${name}: la corrección no se ve (empieza a ${r.top} px; se ve hasta ${r.bot})`)}
    else if(r.bottom>r.bot+1){if(r.bottom-r.top<=r.bot-12){errores++;console.log(`  ✗ ${name}: la corrección queda cortada (acaba a ${r.bottom} px; se ve hasta ${r.bot})`)}else{avisos++;console.log(`  · ${name}: corrección más alta que la pantalla, se ve su principio`)}}};
  // Contesta todas las preguntas de una tanda o examen (siempre la primera opción, para que salgan fallos y explicaciones)
  const ronda=async(p,pre,max=60)=>{let n=0;for(let k=0;k<max;k++){const st=await p.evaluate(()=>{const R=__T.S.run;if(!R||R.i>=R.qs.length)return 'fi';
      if(R.qs[R.i].L){const lo=document.querySelector('[data-a=lpick]:not([disabled]),[data-a=lvf]:not([disabled])');if(lo){lo.click();return 'lresp'}
        const li=document.querySelector('.numf input');if(li){li.value='1';document.querySelector('.numf button').click();return 'lresp'}return document.querySelector('#lnext')?'les':'fi'}if(!document.querySelector('.opts button:not([disabled]),.vf button:not([disabled]),.numf input,#next'))return 'fi';
      if(R.res[R.i]==null){const lst=[...document.querySelectorAll('.opts li:last-child button,.vf button:last-child,.numf')].pop();window.__ans=lst?Math.round(lst.getBoundingClientRect().bottom):null;window.__tip=!!document.querySelector('.fb.tip');
        const o=document.querySelector('.opts button,.vf button');if(o){o.click();return 'resp'}const i=document.querySelector('.numf input');if(i){i.value='1';(document.querySelector('.numf button')||{click(){}}).click();return 'resp'}return 'fi'}
      return 'next'});
    if(st==='fi')break;if(st==='les'){await p.click('#lnext');await p.waitForTimeout(150);continue}
    if(st==='lresp'){await fbCheck(p,pre+'-leccio-'+String(n++).padStart(2,'0'));continue}
    if(st==='resp'){const nm=pre+'-'+String(n++).padStart(2,'0'),ab=await p.evaluate(()=>window.__ans);
      if(ab!=null&&ab>H){/* con «Recorda» largo en un móvil pequeño no cabe todo: aviso */const tip=await p.evaluate(()=>window.__tip);if(tip)avisos++;else errores++;
        console.log(`  ${tip?'·':'✗'} ${nm}: antes de contestar, las respuestas acaban a ${ab} px (se ven ${H})${tip?' (con «Recorda»)':''}`)}await check(p,nm,'#next',{keep:true});await fbCheck(p,nm)}
    if(st==='next'){await p.click('#next');await p.waitForTimeout(150)}}};
  // Línea del usuario en la cabecera, como cuando se ha entrado (sin tocar Firebase)
  const user=p=>p.evaluate(()=>{const w=document.querySelector('#who');if(w){w.hidden=false;w.innerHTML=`<details class="umenu"><summary>👤 <b>zorro-27</b> <span>▾</span></summary><div><button>🚪 ${__T.tx('Tancar la sessió')}</button></div></details>`}});
  // 1. Entrar
  let p=await page(true);await p.goto('http://local/index.html');await p.waitForTimeout(2500);
  if(await p.$('[data-login]'))await check(p,'01-entrar','[data-login] button.pri:last-of-type, [data-login] [type=submit]');
  // 2. Inicio y asignatura
  p=await page(false);await p.goto('http://local/index.html#inicio');await p.waitForTimeout(800);await user(p);
  await check(p,'02-inici','.tema');
  const asig=await p.$eval('a.asig',a=>a.getAttribute('href')).catch(()=>null);
  if(asig){await p.goto('http://local/index.html'+asig);await user(p);await check(p,'03-assignatura','.tema')}
  // 3. Tema sin empezar → examen inicial (todo mal, para que salga lo más largo)
  await p.goto('http://local/index.html#t-'+tema);await p.waitForTimeout(500);await user(p);await check(p,'04-tema','button.go');
  await p.click('[data-a=ini]');await check(p,'05-pregunta','.opts li:last-child button, .vf button:last-child, .numf',{keep:true});
  await ronda(p,'06-correccio');
  await check(p,'07-resultat-inicial','.sheet .pri');
  // 4. Tema después del examen inicial y lección
  await p.evaluate(()=>{__T.S.run=null;__T.render()});await check(p,'08-tema-despres','button.go');
  await p.click('button.go');await p.waitForTimeout(300);
  // Todas las pantallas de la lección de cada parte que hay que practicar
  for(let n=1;n<=40;n++){if(!await p.$('#lnext')){const o=await p.$('[data-a=lpick],[data-a=lvf]');if(!o)break;await o.click();await p.waitForTimeout(150);if(!await p.$('#lnext'))break}
    await check(p,`09-leccio-${String(n).padStart(2,'0')}`,'#lnext',{aviso:true});await p.click('#lnext');await p.waitForTimeout(150)}
  // 5. Práctica: preguntas y su corrección (se ven dentro de la tanda tras la lección)
  await ronda(p,'11-practica',40);
  // 6. «Recorda» (pregunta fallada 3 veces): las respuestas siguen viéndose sin bajar
  await p.evaluate(()=>{__T.S.run=null;const P=__T.P;for(const q of __T.TD[__T.S.tema].preguntes)P[q.id]={...(P[q.id]||{}),ko:3,ok:0,st:0};__T.render()});
  await p.click('button.go');await p.waitForTimeout(300);
  for(let n=0;n<40&&await p.evaluate(()=>!!__T.S.run?.qs[__T.S.run.i]?.L);n++){if(!await p.$('#lnext')){const o=await p.$('[data-a=lpick],[data-a=lvf]');if(o)await o.click();else await p.evaluate(()=>{const i=document.querySelector('.numf input');if(i){i.value='1';document.querySelector('.numf button').click()}});await p.waitForTimeout(120);continue}const o=await p.$('[data-a=lpick]:not([disabled]),[data-a=lvf]:not([disabled])');if(o)await o.click();await p.click('#lnext');await p.waitForTimeout(120)}
  if(await p.$('.fb.tip'))(await p.waitForTimeout(600),await check(p,'12-recorda','.opts li:last-child button, .vf button:last-child, .numf',{aviso:true,keep:true}));else console.log('  · no ha salido «Recorda» en la práctica');
  await ronda(p,'12-recorda-correccio',6);
  // 7. Examen final
  await p.evaluate(()=>{__T.S.run=null;__T.render()});await p.evaluate(()=>scrollTo(0,0));
  if(await p.$('[data-a=exam]:not([disabled])')){await p.click('[data-a=exam]');await p.waitForTimeout(300);await check(p,'13-final','.opts li:last-child button, .vf button:last-child, .numf',{keep:true});await ronda(p,'13-final-correccio',20)}
  else console.log('  · el examen final no está disponible');
  // 8. El meu progrés
  await p.goto('http://local/index.html#progreso');await user(p);await p.waitForTimeout(300);await p.screenshot({path:`${OUT}/10-progres.png`});
  await b.close();
  console.log(errores?`✗ ${errores} pantallas con la acción principal fuera de la vista (${W}×${H})`:`✓ En ${W}×${H} se ve la acción principal de todas las pantallas${avisos?` (${avisos} avisos: pantallas largas, se ve su principio)`:''}. Fotos en ${OUT}`);
  process.exit(errores?1:0)})();

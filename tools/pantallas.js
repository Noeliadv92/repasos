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
        t=t.replace('boot();\n}\n</script>','boot();\nwindow.__T={get S(){return S},render,TD,tx};\n}\n</script>');body=t}
      if(IDIOMA&&f.endsWith('.json'))body=body.toString().replace(/"lang":"va"/g,`"lang":"${IDIOMA}"`);
      r.fulfill({body,contentType:TYPES[f.split('.').pop()]||'text/plain'})});return p};
  // Mira si el elemento principal se ve entero sin bajar; foto de lo que se ve
  const check=async(p,name,sel,{aviso=false}={})=>{await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(250);
    const r=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return Math.round(b.bottom)},sel);
    await p.screenshot({path:`${OUT}/${name}.png`});
    await dupl(p,name);
    const ow=await p.evaluate(()=>document.documentElement.scrollWidth);if(ow>W+1){errores++;console.log(`  ✗ ${name}: la página es más ancha que la pantalla (${ow} px)`)}
    const ok=r!=null&&r<=H;res.push([name,r]);
    if(!ok){if(aviso)avisos++;else errores++;console.log(`  ${aviso?'·':'✗'} ${name}: ${r==null?'no encuentro '+sel:`la acción principal acaba a ${r} px (se ven ${H})`}`)}};
  // Coherencia (REGLAS §4, 9/12/2026): en una misma pantalla no puede haber dos botones, enlaces o títulos con el mismo texto
  const dupl=async(p,name)=>{const d=await p.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&!e.closest('[hidden]')};
      const L=[...document.querySelectorAll('#main button, #main a.btn, #main h2, #main h3, #main .lk')].filter(e=>vis(e)&&!e.closest('.tabs')).map(e=>(e.querySelector(':scope>b, .gt>b')||e).textContent.replace(/\s+/g,' ').trim().toLowerCase()).filter(t=>t.length>2);
      const c={};for(const t of L)c[t]=(c[t]||0)+1;return Object.keys(c).filter(k=>c[k]>1)});
    for(const t of d){errores++;console.log(`  ✗ ${name}: «${t}» sale dos veces en la misma pantalla (REGLAS §4 «Coherencia»)`)}};
  // Línea del usuario en la cabecera, como cuando se ha entrado (sin tocar Firebase)
  const user=p=>p.evaluate(()=>{const w=document.querySelector('#who');if(w){w.hidden=false;w.innerHTML=`<details class="umenu"><summary>👤 <b>zorro-27</b> <span>▾</span></summary><div><button>🚪 ${__T.tx('Tancar la sessió')}</button></div></details>`}});
  // 1. Entrar
  let p=await page(true);await p.goto('http://local/index.html');await p.waitForTimeout(2500);
  if(await p.$('[data-login]'))await check(p,'01-entrar','[data-login] button.pri:last-of-type, [data-login] [type=submit]');
  // 2. Inicio y asignatura
  p=await page(false);await p.goto('http://local/index.html#inicio');await p.waitForTimeout(800);await user(p);
  await check(p,'02-inici','.tema');
  const asig=await p.$eval('a.asig',a=>a.getAttribute('href')).catch(()=>null);
  if(asig){await p.goto('http://local/index.html'+asig);await user(p);await check(p,'03-assignatura','.goal')}
  // 3. Tema sin empezar → examen inicial (todo mal, para que salga lo más largo)
  await p.goto('http://local/index.html#t-'+tema);await p.waitForTimeout(500);await user(p);await check(p,'04-tema','button.go');
  await p.click('[data-a=ini]');await check(p,'05-pregunta','.opts li:last-child button, .vf button:last-child, .numf');
  for(let k=0;k<60;k++){const st=await p.evaluate(()=>{const R=__T.S.run;if(!R||R.i>=R.qs.length||!document.querySelector('.opts button:not([disabled]),.vf button:not([disabled]),.numf input,#next'))return 'fi';
      if(R.res[R.i]==null){const o=document.querySelector('.opts button,.vf button');if(o){o.click();return 'resp'}const i=document.querySelector('.numf input');if(i){i.value='1';(document.querySelector('.numf button')||{click(){}}).click();return 'resp'}return 'fi'}
      return 'next'});
    if(st==='fi')break;if(st==='resp')await check(p,'06-correccio-'+String(k).padStart(2,'0'),'#next');
    if(st==='next')await p.click('#next')}
  await check(p,'07-resultat-inicial','.sheet .pri');
  // 4. Tema después del examen inicial y lección
  await p.evaluate(()=>{__T.S.run=null;__T.render()});await check(p,'08-tema-despres','button.go');
  await p.click('button.go');await p.waitForTimeout(300);
  // Todas las pantallas de la lección de cada parte que hay que practicar
  for(let n=1;n<=40;n++){if(!await p.$('#lnext')){const o=await p.$('[data-a=lpick],[data-a=lvf]');if(!o)break;await o.click();await p.waitForTimeout(150);if(!await p.$('#lnext'))break}
    await check(p,`09-leccio-${String(n).padStart(2,'0')}`,'#lnext',{aviso:true});await p.click('#lnext');await p.waitForTimeout(150)}
  // 5. El meu progrés
  await p.goto('http://local/index.html#progreso');await user(p);await p.waitForTimeout(300);await p.screenshot({path:`${OUT}/10-progres.png`});await dupl(p,'10-progres');
  await b.close();
  console.log(errores?`✗ ${errores} problemas en las pantallas (${W}×${H}): acción principal fuera de la vista o textos repetidos`:`✓ En ${W}×${H} se ve la acción principal de todas las pantallas${avisos?` (${avisos} pantallas de lección largas: botón tras un poco de scroll)`:''}. Fotos en ${OUT}`);
  process.exit(errores?1:0)})();

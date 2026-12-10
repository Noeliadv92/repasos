// Simula el repaso de 1 hora de cada tema desde cero (REGLAS.md §7.3), como lo haría un niño:
// examen inicial → tandas de Practicar hasta acabar las partes falladas → examen final (y lo repite si no saca un 8, hasta 3 veces). Con un 8 sin partes flojas pero fallos sin corregir, hace rondas de 🎯 hasta corregirlos (10/12/2026).
// Comprueba: que no se atasca, una tanda por parte, que cabe en 1 hora y cuántas preguntas se repiten ese día
// (entre el inicial, la práctica y el final), cuántas jubiladas (3 aciertos) vuelven a salir
// y cuántas veces acaba «sabut» con una parte floja que nunca ha practicado (se le escapa).
// Solo pueden repetirse las falladas que vuelven a propósito en la práctica.
// Uso: node tools/simular.js [temaId ...]   (VECES=20 por defecto; no hace falta servidor)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),VECES=+process.env.VECES||20;
const TYPES={html:'text/html',js:'text/javascript',json:'application/json',png:'image/png',svg:'image/svg+xml',webmanifest:'application/json'};
(async()=>{const idx=JSON.parse(fs.readFileSync(path.join(root,'temes/index.json'),'utf8'));
  const temas=process.argv.slice(2).length?process.argv.slice(2):idx.map(t=>t.id);
  const b=await chromium.launch();let errores=0;
  for(const tema of temas){const tot={escapa:0,jub:0,min1:0,max1:0,min:0,max:0,rep:0,repFinal:0,atasco:0,tandas:0,partesFlojas:0,sabut:0,finals:0};
    for(let v=0;v<VECES;v++){const c=await b.newContext({serviceWorkers:'block'});const p=await c.newPage();p.on('pageerror',e=>{errores++;console.log('  ✗ error en la página:',e.message)});
      await p.route('**/*',async r=>{const u=new URL(r.request().url());if(u.host!=='local')return r.abort();
        const f=path.join(root,decodeURIComponent(u.pathname));if(!f.startsWith(root)||!fs.existsSync(f))return r.fulfill({status:404,body:''});
        let body=fs.readFileSync(f);
        if(f.endsWith('index.html'))body=body.toString().replace('FB_CONFIG={apiKey:','FB_CONFIG={_apiKey:').replace('boot();\n}\n</script>','boot();\nwindow.__ev=s=>eval(s);\n}\n</script>');
        r.fulfill({body,contentType:TYPES[f.split('.').pop()]||'text/plain'})});
      await p.goto(`http://local/index.html#t-${tema}`);await p.waitForFunction(()=>window.__ev&&__ev('!!TD[S.tema]'));
      const r=await p.evaluate(()=>__ev(`(()=>{
        const d=TD[S.tema],skill={};for(const x of d.parts)skill[x.id]=Math.random()<.5?.95:.55+Math.random()*.25;
        const seen=new Map(),log=[];let seg=0,seg1=0,tandas=0,atasco=0;
        const play=(mode,qs)=>{if(mode==='test')start('test',[]);else start(mode,qs);const R=S.run;if(!R)return null;
          while(R.i<R.qs.length){const q=R.qs[R.i];if(q.L){lesDone();seg+=180;continue}
            const ok=Math.random()<skill[q.part],r=q.t==='num'?(ok?String(q.a):'0'):q.t==='vf'?(ok?q.c:!q.c):(ok?q.c:(q.c+1)%q.o.length);
            const prev=seen.get(q.id);log.push({id:q.id,mode,prev:prev&&prev.mode,prevKo:prev&&!prev.ok,jub:retired(q.id)});
            answer(r);seen.set(q.id,{mode,ok:R.okv[R.i]});seg+=40;R.i++}
          render();S.run=null;render();return R};
        play('inicial',iniQs());const ini=lastIni(),flojas=ini.fail.length;let finals=0,sab=false,fr=0,stuck=0;
        for(let k=0;k<3&&!sab;k++){
          for(let n=0;plan().left;n++){if(n>12){atasco=1;break}play('test');tandas++}
          play('exam',examQs());finals++;if(finals===1)seg1=seg;sab=!!sabut();if(!sab&&examOk()){for(let j=0;j<8&&pendN();j++){play('fails',pendQs(d.preguntes.filter(q=>!q.r)).slice(0,15).reverse());fr++}sab=!!sabut();if(!sab&&examOk())stuck++}}
        /* repetida = ya salió hoy. Se permite: una fallada que vuelve en la práctica, o en un segundo examen final si ya no quedan sin ver */
        const prac=new Set((SES[S.tema]||[]).flatMap(s=>s.fail||[])),escapa=sab&&d.parts.some(x=>skill[x.id]<.9&&!prac.has(x.id));
        const rep=log.filter(x=>x.prev&&!(x.mode==='test'&&x.prevKo));
        return{fr,stuck,escapa,seg,seg1,tandas,flojas,atasco,finals,sab,rep:rep.length,repFinal:rep.filter(x=>x.mode==='exam').length,
          jub:log.filter(x=>x.jub).length,repFirst:log.filter(x=>x.mode==='exam').slice(0,15).filter(x=>x.prev).length,n:log.length}})()`));
      tot.jub+=r.jub;tot.escapa+=r.escapa?1:0;tot.min1+=r.seg1/60;tot.max1=Math.max(tot.max1,r.seg1/60);tot.min+=r.seg/60;tot.max=Math.max(tot.max,r.seg/60);tot.rep+=r.rep;tot.repFinal+=r.repFirst;tot.atasco+=r.atasco;tot.tandas+=r.tandas;tot.partesFlojas+=r.flojas;tot.sabut+=r.sab?1:0;tot.finals+=r.finals;tot.fr=(tot.fr||0)+r.fr;tot.stuck=(tot.stuck||0)+r.stuck;
      if(r.atasco){errores++;console.log('  ✗',tema,'se atasca en Practicar')}
      if(r.tandas<r.flojas){errores++;console.log('  ✗',tema,'menos tandas que partes flojas')}
      await c.close()}
    const m=x=>(x/VECES).toFixed(1);
    console.log(`${tema}: ${VECES} repasos · hasta el primer examen final ${m(tot.min1)} min (máx ${tot.max1.toFixed(0)}) · con repeticiones del final ${m(tot.min)} min (máx ${tot.max.toFixed(0)}) · ${m(tot.partesFlojas)} partes flojas, ${m(tot.tandas)} tandas · ${m(tot.finals)} exámenes finales · sabut ${tot.sabut}/${VECES} · rondas 🎯 ${m(tot.fr)} · sin acabar 🎯 ${tot.stuck} (con una parte floja sin practicar: ${tot.escapa})`);
    console.log(`   repetidas el mismo día (sin contar falladas que vuelven en la práctica): ${m(tot.rep)} por repaso · en el primer examen final: ${m(tot.repFinal)} de 15 · jubiladas (3 aciertos) que vuelven: ${m(tot.jub)}`);
    if(tot.max1>90){errores++;console.log('   ✗ algún repaso pasa de 90 minutos hasta el primer examen final')}else if(tot.max1>60)console.log('   ⚠ algún repaso pasa de 60 minutos hasta el primer examen final (permitido desde el 10/12/2026)')}
  await b.close();console.log(errores?errores+' errores':'OK, sin errores');process.exit(errores?1:0)})();

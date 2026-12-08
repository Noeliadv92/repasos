// Fotos de todas las pantallas de un tema para revisarlas a ojo antes de publicar:
// el resumen de cada parte y cada pantalla de la lección (y la corrección de una pregunta fallada con ejemplo resuelto).
// Uso: python3 -m http.server 8765   (en la raíz del repo, en otra terminal)
//      node tools/captures.js [temaId ...]      → fotos en /tmp/captures/
// Necesita Playwright con Chromium. Las fotos son de un móvil (430 px de ancho).
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const BASE=process.env.BASE||'http://localhost:8765',OUT=process.env.OUT||'/tmp/captures';
(async()=>{fs.mkdirSync(OUT,{recursive:true});
  const idx=JSON.parse(fs.readFileSync(path.join(__dirname,'..','temes','index.json'),'utf8'));
  const temas=process.argv.slice(2).length?process.argv.slice(2):idx.map(t=>t.id);
  const b=await chromium.launch(),pg=await b.newPage({viewport:{width:430,height:900}}),errs=[];
  // Expone el estado de la app solo en esta copia local (index.html no cambia)
  await pg.route('**/index.html',async r=>{const res=await r.fetch();const t=(await res.text()).replace('boot();\n}\n</script>','boot();\nwindow.__T={get S(){return S},render,TD};\n}\n</script>');r.fulfill({response:res,body:t})});
  pg.on('pageerror',e=>errs.push(e.message));
  for(const tema of temas){await pg.goto(`${BASE}/index.html#t-${tema}`);await pg.waitForTimeout(1000);
    const parts=await pg.evaluate(()=>__T.TD[__T.S.tema].parts.map(p=>[p.id,(p.leccio||[]).length]));
    for(const [pid,n] of parts){
      await pg.evaluate(p=>{const S=__T.S;S.parts=new Set([p]);S.view='resum';S.run=null;__T.render()},pid);
      await pg.screenshot({path:`${OUT}/${tema}-${pid}-resum.png`,fullPage:true});
      for(let j=0;j<n;j++){
        const ok=await pg.evaluate(([p,j])=>{const S=__T.S,x=__T.TD[S.tema].parts.find(q=>q.id===p).leccio[j];if(x.t)return false;
          S.view='tema';S.parts=new Set([p]);S.run={mode:'test',qs:[{L:p}],i:0,res:[],okv:[],open:false,ord:[null]};__T.render();S.run.les.j=S.run.les.steps.indexOf(x);__T.render();return true},[pid,j]);
        if(ok)await pg.screenshot({path:`${OUT}/${tema}-${pid}-leccio${j+1}.png`,fullPage:true})}}
    const q=await pg.evaluate(()=>{const S=__T.S,q=__T.TD[S.tema].preguntes.find(q=>q.w&&!q.r);if(!q)return null;
      S.view='tema';S.run={mode:'test',qs:[q],i:0,res:['0'],okv:[false],open:false,ord:[null]};__T.render();return q.id});
    if(q)await pg.screenshot({path:`${OUT}/${tema}-fallada-${q}.png`,fullPage:true})}
  await b.close();console.log(errs.length?'Errores en la página:\n'+errs.join('\n'):'Sin errores en la página.','Fotos en',OUT);process.exit(errs.length?1:0)})();

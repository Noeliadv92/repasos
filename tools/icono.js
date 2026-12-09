// Genera los iconos PNG de la app a partir de icon.svg (DISENO.md §7). No se editan los PNG a mano.
// Uso: node tools/icono.js     (necesita Playwright con Chromium)
// icon-180/192/512: el zorro ocupa casi todo el icono (iPhone y escritorio recortan con esquinas redondeadas).
// icon-maskable-512: el mismo un poco más pequeño, para que quepa en el círculo de Android (80 % central).
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),svg=fs.readFileSync(path.join(root,'icon.svg'),'utf8');
const maskable=svg.replace(/<g transform="([^"]*)">/,(m,t)=>`<g transform="translate(256 256) scale(.76) translate(-256 -256) ${t}">`);
(async()=>{const b=await chromium.launch(),p=await b.newPage();
  for(const [n,s,f] of [[180,svg,'icon-180.png'],[192,svg,'icon-192.png'],[512,svg,'icon-512.png'],[512,maskable,'icon-maskable-512.png']]){
    await p.setViewportSize({width:n,height:n});
    await p.setContent(`<style>*{margin:0}svg{display:block;width:${n}px;height:${n}px}</style>${s}`);
    await p.screenshot({path:path.join(root,f),omitBackground:false})}
  await b.close();console.log('iconos ok')})();

// Solo para pruebas locales: simula window.claude (db, user, sample, assets).
// La "cuenta" se guarda en sessionStorage para simular otro dispositivo (borrando localStorage).
// window.__dbfail=true simula que no hay conexión.
(()=>{const store=JSON.parse(sessionStorage.getItem('mockcloud')||'{}');let n=0;
const persist=()=>sessionStorage.setItem('mockcloud',JSON.stringify(store));
const col=p=>({get:async()=>({docs:Object.entries(store).filter(([k])=>k.startsWith(p+'/')&&!k.slice(p.length+1).includes('/')).map(([k,v])=>({id:k.split('/').pop(),data:()=>v}))}),
  doc:id=>({get:async()=>({exists:!!store[p+'/'+id],data:()=>store[p+'/'+id]}),
    set:async v=>{await new Promise(r=>setTimeout(r,50));if(window.__dbfail)throw{code:'unavailable'};store[p+'/'+id]=JSON.parse(JSON.stringify(v));persist()},
    delete:async()=>{delete store[p+'/'+id];persist()}})});
const db={collection:col};window.__store=store;
const sample=async()=>{await new Promise(r=>setTimeout(r,600+Math.random()*600));if(window.__fail&&Math.random()<.3)throw{code:'error'};return{text:'Texto leído de prueba '+(++n)}};
sample.limits=async()=>({images:true});
const assets={upload:async()=>{await new Promise(r=>setTimeout(r,200));return{id:'asset'+Math.random().toString(36).slice(2,8)}}};
window.claude={use:async name=>({db,user:{id:async()=>'u_test'},sample,assets})[name]||null};})();

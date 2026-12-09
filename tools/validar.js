// Uso: node tools/validar.js            -> valida todos los temas de temes/index.json
// Comprueba estructura, ids, partes, figuras y respuestas de cada pregunta.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const idx=JSON.parse(fs.readFileSync(path.join(root,'temes/index.json'),'utf8'));
const {ev}=require('./exemples.js');
/* Cada «A = B = C» con solo números y operaciones tiene que cuadrar */
function cuentas(id,t){for(const m of String(t).matchAll(/[\d.()×+−\s]+(?:=[\d.()×+−\s]+)+/g)){const core=m[0].replace(/[\s.]+$/,''),rest=String(t).slice(m.index+core.length),pre=String(t).slice(0,m.index);if(/^\s*\p{L}/u.test(rest)||/\p{L}$/u.test(pre))continue;const ps=core.split('=').map(x=>x.trim());if(ps.some(x=>!/^[\d(].*[\d)]$|^\d$/.test(x)))continue;let v;try{v=ps.map(ev)}catch(e){continue}if(v.some(x=>x!==v[0]))err(id,'cuenta que no cuadra: '+m[0].trim())}}
/* Ejemplo resuelto: operación, pasos y resultado (si no es una estimación, con fi) */
function wOk(id,w){if(!w.op||!Array.isArray(w.pasos)||!w.pasos.length)return err(id,'ejemplo sin operación o sin pasos');if(!w.fi&&ev(w.op)!==ev(w.res))err(id,'ejemplo mal calculado: '+w.op+' ≠ '+w.res);[w.op,w.fi,...w.pasos].forEach(t=>cuentas(id,t))}
/* Formato de los ejemplos (REGLAS §2 «Ejemplos resueltos»): un cálculo de varios pasos no va en una sola línea con flechas;
   va como ejemplo resuelto «w» (operación, pasos numerados y resultado). Así no vuelve a pasar lo de «4 × 4 = 16, + 1 = 17 → 1.748». */
function formato(id,t){t=String(t);const n=(t.match(/=/g)||[]).length,fl=(t.match(/→/g)||[]).length,cal=/\d\s*[×+−]\s*\d/.test(t);
  if(/=\s*[\d.]+\s*,\s*[+−×]/.test(t)||(cal&&(n>=3||(fl>=1&&n>=1)))||(/\d/.test(t)&&fl>=2)||(fl>=1&&/\d\s*[<>=]\s*\d/.test(t)))
    err(id,'cálculo de varios pasos en una línea: pásalo a ejemplo resuelto (w) → «'+t.slice(0,60)+'»')}
let errores=0;const err=(t,m)=>{errores++;console.log('  ✗',t,m)};
const ids=new Set();
for(const t of idx){
  let d;try{d=JSON.parse(fs.readFileSync(path.join(root,t.fitxer),'utf8'))}catch(e){err(t.id,'JSON inválido: '+e.message);continue}
  if(d.id!==t.id)err(t.id,'id distinto en index.json');
  const parts=new Set(d.parts.map(p=>p.id));
  for(const p of d.parts){for(const b of p.resum||[]){if(b.w)wOk(p.id+' resumen',b.w);[b.p,...(b.li||[])].forEach(t=>t&&(cuentas(p.id+' resumen',t),formato(p.id+' resumen',t)))}
    for(const x of p.leccio||[]){[].concat(x.w||[]).forEach(w=>wOk(p.id+' lección',w));[x.p,...(x.ex||[])].forEach(t=>t&&(cuentas(p.id+' lección',t),formato(p.id+' lección',t)))}}
  for(const p of d.parts){if(!p.titol)err(p.id,'parte sin título');if(!Array.isArray(p.resum)||!p.resum.length)err(p.id,'parte sin resumen')}
  const porParte={};
  for(const q of d.preguntes){
    if(ids.has(q.id))err(q.id,'id repetido');ids.add(q.id);
    if(!parts.has(q.part))err(q.id,'parte inexistente '+q.part);
    porParte[q.part]=(porParte[q.part]||0)+1;
    if(!q.q)err(q.id,'sin enunciado');
    if(q.e)cuentas(q.id,q.e);
    if(q.w){wOk(q.id,q.w);if(q.t==='num'&&!q.w.fi&&ev(q.w.res)!==ev(q.a))err(q.id,'el ejemplo resuelto no da la respuesta')}
    if(q.fig&&!(d.figures||{})[q.fig])err(q.id,'figura inexistente '+q.fig);
    if(q.t==='test'){
      if(!Array.isArray(q.o)||q.o.length<3)err(q.id,'pocas opciones');
      else if(new Set(q.o.map(x=>x.trim().toLowerCase())).size!==q.o.length)err(q.id,'opciones repetidas');
      if(!Number.isInteger(q.c)||q.c<0||q.c>=(q.o||[]).length)err(q.id,'respuesta correcta fuera de rango');
    }else if(q.t==='vf'){if(typeof q.c!=='boolean')err(q.id,'vf sin true/false')}
    else if(q.t==='fitxa')err(q.id,'no usar fitxa («¿la sabías?»): convertir en test, vf o num');
    else if(q.t==='num'){if(q.a==null||q.a==='')err(q.id,'numérica sin respuesta');else if(typeof q.a==='string'&&q.a.includes('.')&&!/^\d{1,3}(\.\d{3})+$/.test(q.a))err(q.id,'usa coma para decimales')}
    else err(q.id,'tipo desconocido '+q.t);
  }
  for(const [k,s] of Object.entries(d.figures||{})){if(!s.startsWith('<svg')||!s.includes("xmlns"))err(k,'figura SVG mal formada');if(/<script|on\w+=/i.test(s))err(k,'figura con código')}
  for(const p of d.parts)for(const [i,x] of (p.leccio||[]).entries()){const id=p.id+' lección paso '+(i+1);
    if(x.fig&&!(d.figures||{})[x.fig])err(id,'figura inexistente '+x.fig);
    if(!x.t){if(!x.h)err(id,'info sin título');continue}
    if(!x.q)err(id,'sin enunciado');
    if(x.t==='vf'){if(typeof x.c!=='boolean')err(id,'vf sin true/false')}
    else if(x.t==='test'){if(!Array.isArray(x.o)||x.o.length<3||!Number.isInteger(x.c)||x.c<0||x.c>=x.o.length)err(id,'test mal formado')}
    else if(x.t==='num'){if(!x.a)err(id,'sin respuesta')}else err(id,'tipo desconocido '+x.t)}
  for(const p of parts)if(!porParte[p])err(p,'parte sin preguntas');
  /* Banco para no repetir el mismo día (REGLAS.md §3, 9/12/2026): como mucho 5 partes; unas 16 preguntas en uso por parte
     (al menos 10, como mucho 20; mates se queda con unas 8 por decisión de la madre, al menos 4) y como mucho 90 por tema. Exámenes: 3 por parte en el inicial y 15 en el final, al menos 3 de cada parte (9/12/2026). */
  const enUso=d.preguntes.filter(q=>!q.r),uso={};for(const q of enUso)uso[q.part]=(uso[q.part]||0)+1;
  if(d.parts.length>5)err(t.id,'más de 5 partes: no cabe en 1 hora (y el examen final no llega a 3 preguntas por parte)');
  if(enUso.length>90)err(t.id,enUso.length+' preguntas en uso: como mucho 90 (pasa el resto a reserva)');
  for(const [k,v] of Object.entries(uso))if(v>20)err(k,v+' preguntas en uso: como mucho 20 por parte');
  const txt=new Map();for(const q of enUso){const k=(q.q+'|'+(q.fig||'')).toLowerCase().replace(/\s+/g,' ').trim();if(txt.has(k))err(q.id,'pregunta repetida (igual que '+txt.get(k)+')');else txt.set(k,q.id)}
  for(const p of d.parts){const n=uso[p.id]||0;if(n>=4&&n<6)console.log('  · aviso',p.id+':',n,'preguntas en uso: el examen inicial (3) y el final (3) repetirán alguna el mismo día');
    if(n<4)err(p.id,n+' preguntas en uso: hacen falta al menos 4');
    else if(n<10&&!/^mates-/.test(t.id))err(p.id,n+' preguntas en uso: hacen falta al menos 10 para no repetir el mismo día (unas 16)');
    if(!(p.leccio||[]).some(x=>!x.t&&(x.ex?.length||x.w)))err(p.id,'la lección no tiene ninguna pantalla con ejemplos (ex o w), que usa «Recorda»');
    if(!(p.resum||[]).some(x=>x.h))err(p.id,'el resumen no tiene títulos (h)')}
  const usadas=new Set(d.preguntes.map(q=>q.fig).filter(Boolean));
  for(const k of Object.keys(d.figures||{}))if(!usadas.has(k))console.log('  · figura sin usar:',k);
  console.log(`${t.id}: ${d.parts.length} partes, ${d.preguntes.length} preguntas (${Object.entries(porParte).map(([k,v])=>k+':'+v).join(' ')}), ${usadas.size} figuras · en uso ${enUso.length}`);
}
console.log(errores?`${errores} errores`:'OK, sin errores');process.exit(errores?1:0);

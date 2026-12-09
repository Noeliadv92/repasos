// Revisor automático: comprueba un cambio contra DISENO.md y REGLAS.md antes de publicar.
// Uso: node tools/revisar.js [rama-base]      (por defecto origin/main)
// Lo que no se puede comprobar con código (textos, cómo se ve) lo revisa el agente .claude/agents/revisor.md.
const fs=require('fs'),path=require('path'),{execSync,spawnSync}=require('child_process');
const root=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(root,f),'utf8');
const base=process.argv[2]||'origin/main';
let errores=0,avisos=0;
const err=(a,m)=>{errores++;console.log('  ✗',a+':',m)},aviso=(a,m)=>{avisos++;console.log('  ·',a+':',m)};
const git=c=>{try{return execSync('git '+c,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']})}catch(e){return null}};

// 1. REGLAS: los temas pasan el validador
console.log('1. Temas (tools/validar.js)');
const v=spawnSync(process.execPath,[path.join(__dirname,'validar.js')],{encoding:'utf8'});
if(v.status!==0)err('validar.js',(v.stdout.match(/^ +✗.*$/gm)||[]).slice(0,10).join('\n    ')||'falla');

// 2. DISEÑO: solo colores de la paleta
console.log('2. Colores (DISENO.md §2)');
const disMd=rd('DISENO.md'),pal=new Set();
for(const l of (disMd.match(/```paleta\n([\s\S]*?)```/)||[,''])[1].split('\n'))if(!/^#\s/.test(l)&&!/^#[a-z ]/i.test(l)||/^#[0-9a-f]{3,6}\b/i.test(l))for(const c of l.split(/\s+/))if(/^#[0-9a-f]{3,6}$/i.test(c))pal.add(norm(c));
function norm(c){c=c.toLowerCase();return c.length===4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c}
if(!pal.size)err('DISENO.md','no encuentro la lista ```paleta');
for(const f of['index.html','tools/icono.js','manifest.webmanifest']){if(!fs.existsSync(path.join(root,f)))continue;
  const fuera=[...new Set((rd(f).match(/#[0-9a-fA-F]{3,6}\b/g)||[]).map(norm))].filter(c=>!pal.has(c));
  if(fuera.length)err(f,'colores que no están en la paleta: '+fuera.join(' ')+' (añádelos a DISENO.md con su uso o usa uno de la lista)')}

// 3. DISEÑO: siempre claro, letras y tamaños
console.log('3. Modo claro, letra y tamaños (DISENO.md §1, §3, §4)');
const html=rd('index.html'),css=(html.match(/<style>([\s\S]*?)<\/style>/)||[,''])[1];
if(!/:root\[data-theme=light\],:root\[data-theme=dark\]\{color-scheme:light\}/.test(css)||!/:root\{color-scheme:light/.test(css))err('index.html','tiene que forzar el modo claro (color-scheme:light)');
if(/prefers-color-scheme:\s*dark/.test(html))err('index.html','no se hace modo oscuro');
const okFont=/^(Lexend|Caveat|system-ui|sans-serif|cursive|ui-monospace|Menlo|Consolas|monospace|inherit)$/;
for(const m of css.matchAll(/font(?:-family)?:([^;}]+)/g)){const fams=m[1].replace(/^.*?\d+px(?:\/[\d.]+)?\s+/,'').split(',').map(s=>s.trim().replace(/['"]/g,''));
  if(/^\d|^(inherit|600|700|800)$/.test(m[1].trim())&&!/,/.test(m[1])&&!/[a-z]{4,}/i.test(m[1].replace(/\d+px.*$/,'')))continue;
  for(const f of fams)if(f&&!/^\d/.test(f)&&!okFont.test(f))err('index.html','letra fuera de la plantilla: '+f)}
for(const m of css.matchAll(/font-size:(\d+(?:\.\d+)?)px/g))if(+m[1]<10)err('index.html','letra de '+m[1]+' px: mínimo 12 px (10-11 solo en ejes de gráficos)');
const rad=new Set([4,5,6,8,9,10,12,14,16,18,20,999]);
for(const m of css.matchAll(/border-radius:(\d+)px/g))if(!rad.has(+m[1]))aviso('index.html','esquina de '+m[1]+' px: la plantilla usa 12, 16 o 18-20');

// 4. DISEÑO: icono y manifest
console.log('4. Icono y manifest (DISENO.md §7)');
const man=JSON.parse(rd('manifest.webmanifest')),blue=norm((css.match(/--blue:light-dark\((#[0-9a-f]+)/i)||[,''])[1]);
if(norm(man.theme_color||'')!==blue)err('manifest','theme_color tiene que ser --blue '+blue);
const meta=(html.match(/name="theme-color" content="(#[0-9a-f]+)"/i)||[,''])[1];if(norm(meta)!==blue)err('index.html','meta theme-color tiene que ser --blue '+blue);
for(const n of[180,192,512]){const f=path.join(root,`icon-${n}.png`);if(!fs.existsSync(f)){err('icono',`falta icon-${n}.png (node tools/icono.js)`);continue}
  const b=fs.readFileSync(f);if(b.readUInt32BE(16)!==n||b.readUInt32BE(20)!==n)err('icono',`icon-${n}.png no mide ${n}×${n}`)}
if(!(man.icons||[]).some(i=>i.purpose==='maskable'))err('manifest','falta el icono maskable');

// 5. REGLAS §6: no se pierde progreso (ids de temas y preguntas)
console.log('5. Progreso: ids de temas y preguntas (REGLAS §6)');
if(git('rev-parse --verify '+base)==null)aviso('git','no encuentro '+base+': no puedo comparar ids (haz git fetch origin main)');
else{const idsDe=get=>{const out=new Map();let idx;try{idx=JSON.parse(get('temes/index.json'))}catch(e){return out}
    for(const t of idx){let d;try{d=JSON.parse(get(t.fitxer))}catch(e){continue}out.set(t.id,new Map(d.preguntes.map(q=>[q.id,q])))}return out};
  const antes=idsDe(f=>git(`show ${base}:${f}`)),ahora=idsDe(rd);
  for(const [t,qs] of antes){const n=ahora.get(t);if(!n){err(t,'el tema ha desaparecido o ha cambiado de id');continue}
    const perdidas=[...qs.keys()].filter(id=>!n.has(id));if(perdidas.length)err(t,'preguntas borradas o con otro id: '+perdidas.slice(0,8).join(', ')+(perdidas.length>8?'…':'')+' (usa r:1 para retirarlas)');
    const cambiadas=[...qs].filter(([id,q])=>n.has(id)&&(n.get(id).part!==q.part||n.get(id).t!==q.t)).map(([id])=>id);
    if(cambiadas.length)aviso(t,'preguntas que cambian de parte o de tipo (revisa que el progreso siga teniendo sentido): '+cambiadas.slice(0,8).join(', '))}}

// 6. REGLAS §6: nada de datos personales en el repo público; temas sin estilos propios
console.log('6. Datos personales y estilos en temas (REGLAS §6, DISENO.md §8)');
const files=(git('ls-files')||'').split('\n').filter(f=>/\.(md|html|js|json|webmanifest|sql)$/.test(f));
for(const f of files){const t=rd(f);
  const mails=(t.match(/[\w.+-]+@[\w-]+\.[\w.]+/g)||[]).filter(m=>!/noreply@|example\.|@anthropic\.com$/.test(m));if(mails.length)err(f,'correo en el repo público: '+mails[0]);
  if(/^temes\/.*\.json$/.test(f)&&/style=|<style|class=/i.test(t))err(f,'un tema no lleva estilos ni clases propias: el aspecto se decide en index.html (los dibujos SVG sí pueden tener sus colores)')}

console.log(errores?`\n✗ ${errores} errores, ${avisos} avisos: no publicar todavía`:`\n✓ Sin errores${avisos?` (${avisos} avisos)`:''}. Falta la revisión a ojo del agente revisor.`);
process.exit(errores?1:0);

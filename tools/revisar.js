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
// 1b. REGLAS §0 y §2 (9/12/2026): los números del repaso son los mismos para todas las asignaturas y coinciden con REGLAS.md
{const h=rd('index.html'),R=rd('REGLAS.md'),num=k=>{const m=h.match(new RegExp('\\b'+k+'=(\\d+)'));return m?+m[1]:null};
  const want={INI_N:3,EXAM_N:15,EXAM_MIN:3,SABUT:8,FLOJA_KO:2,FLOJA_PC:70};
  for(const [k,x] of Object.entries(want))if(num(k)!==x)err('index.html',`${k}=${num(k)}, pero REGLAS.md dice ${x} (si cambia la regla, cambia las dos y esta comprobación)`);
  for(const t of ['3 preguntas por parte','al menos 3 de cada parte','ninguna parte floja','2 o más fallos y menos del 70 %'])if(!R.includes(t))err('REGLAS.md','falta «'+t+'»');
  if(/\b(INI_N|EXAM_N|EXAM_MIN|SABUT|FLOJA_KO|FLOJA_PC)\s*=\s*[^=;,]*(asig|lang|tema)/.test(h))err('index.html','las reglas del repaso no pueden depender de la asignatura o el tema')}

// 2. DISEÑO: solo colores de la paleta
console.log('2. Colores (DISENO.md §2)');
const disMd=rd('DISENO.md'),pal=new Set();
for(const l of (disMd.match(/```paleta\n([\s\S]*?)```/)||[,''])[1].split('\n'))if(!/^#\s/.test(l)&&!/^#[a-z ]/i.test(l)||/^#[0-9a-f]{3,6}\b/i.test(l))for(const c of l.split(/\s+/))if(/^#[0-9a-f]{3,6}$/i.test(c))pal.add(norm(c));
function norm(c){c=c.toLowerCase();return c.length===4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c}
if(!pal.size)err('DISENO.md','no encuentro la lista ```paleta');
for(const f of['index.html','icon.svg','manifest.webmanifest']){if(!fs.existsSync(path.join(root,f)))continue;
  const fuera=[...new Set((rd(f).match(/#[0-9a-fA-F]{3,6}\b/g)||[]).map(norm))].filter(c=>!pal.has(c));
  if(fuera.length)err(f,'colores que no están en la paleta: '+fuera.join(' ')+' (añádelos a DISENO.md con su uso o usa uno de la lista)')}

// 2b. Color fijo de cada asignatura (DISENO §2, 10/12/2026): ASIG_COL de index.html = tabla de DISENO.md
{const ac=(rd('index.html').match(/const ASIG_COL=\{([^}]*)\}/)||[,''])[1],m={};for(const x of ac.matchAll(/'([a-z0-9-]+)':'(#[0-9a-f]{6})'/gi))m[x[1]]=norm(x[2]);
  const tb={};for(const x of disMd.matchAll(/^\| [^|]*\(`([a-z0-9-]+)`\) \| `(#[0-9a-f]{6})` \|/gim))tb[x[1]]=norm(x[2]);
  if(!Object.keys(m).length)err('index.html','falta ASIG_COL (color fijo de cada asignatura)');
  for(const k of new Set([...Object.keys(m),...Object.keys(tb)]))if(m[k]!==tb[k])err('index.html','el color de la asignatura «'+k+'» no coincide con DISENO.md §2 ('+(m[k]||'falta')+' / '+(tb[k]||'falta')+')');
  if(new Set(Object.values(m)).size!==Object.values(m).length)err('index.html','dos asignaturas con el mismo color');
  const idx=JSON.parse(rd('temes/index.json')),sl=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  for(const a of new Set(idx.map(t=>sl(t.asig))))if(!m[a])err('temes/index.json','la asignatura «'+a+'» no tiene color en ASIG_COL ni en DISENO.md §2')}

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

// 3b. DISEÑO §3 y §4 (9/12/2026): solo los tamaños de letra y las esquinas de la escala
{const FS=new Set(['12px','14px','15px','16px','17px','22px','24px','28px','36px','52px','clamp(20px,3vw,25px)','clamp(26px,6vw,36px)','clamp(32px,6vw,46px)','clamp(56px,12vw,88px)','inherit']);
  const RD=new Set(['8px','12px','16px','20px','50%','999px','0','8px 8px 0 0','0 0 16px 16px']);
  for(const m of css.matchAll(/font-size:([^;}!]+)/g))if(!FS.has(m[1].trim()))err('index.html',`tamaño de letra fuera de la escala de DISENO §3: ${m[1]}`);
  for(const m of css.matchAll(/border-radius:([^;}!]+)/g))if(!RD.has(m[1].trim()))err('index.html',`esquina fuera de la escala de DISENO §4: ${m[1]}`)}
// 4. DISEÑO: icono y manifest
console.log('4. Icono y manifest (DISENO.md §7)');
const man=JSON.parse(rd('manifest.webmanifest')),blue=norm((css.match(/--blue:light-dark\((#[0-9a-f]+)/i)||[,''])[1]);
if(norm(man.theme_color||'')!==blue)err('manifest','theme_color tiene que ser --blue '+blue);
const meta=(html.match(/name="theme-color" content="(#[0-9a-f]+)"/i)||[,''])[1];if(norm(meta)!==blue)err('index.html','meta theme-color tiene que ser --blue '+blue);
for(const [n,nom] of[[180,'icon-180'],[192,'icon-192'],[512,'icon-512'],[512,'icon-maskable-512']]){const f=path.join(root,nom+'.png');if(!fs.existsSync(f)){err('icono',`falta ${nom}.png (node tools/icono.js)`);continue}
  const b=fs.readFileSync(f);if(b.readUInt32BE(16)!==n||b.readUInt32BE(20)!==n)err('icono',`${nom}.png no mide ${n}×${n}`)}
if(/<text\b/.test(rd('icon.svg')))err('icon.svg','el icono no lleva letras');
if(!(man.icons||[]).some(i=>i.purpose==='maskable'))err('manifest','falta el icono maskable');
// El maskable tiene que caber entero en el círculo central del 80 % (Android lo recorta en redondo)
{const f=path.join(root,'icon-maskable-512.png');if(fs.existsSync(f)){const r=spawnSync('python3',['-c',`
import sys,zlib,struct
d=open(sys.argv[1],'rb').read();i=8;w=h=0;ct=0;idat=b''
while i<len(d):
  l=struct.unpack('>I',d[i:i+4])[0];t=d[i+4:i+8];c=d[i+8:i+8+l];i+=12+l
  if t==b'IHDR':w,h,bd,ct=struct.unpack('>IIBB',c[:10])
  elif t==b'IDAT':idat+=c
raw=zlib.decompress(idat);bpp={2:3,6:4}[ct];st=w*bpp;prev=bytearray(st);px=[];p=0
for y in range(h):
  ft=raw[p];p+=1;line=bytearray(raw[p:p+st]);p+=st
  for x in range(st):
    a=line[x-bpp] if x>=bpp else 0;b=prev[x];c=prev[x-bpp] if x>=bpp else 0
    if ft==1:line[x]=(line[x]+a)&255
    elif ft==2:line[x]=(line[x]+b)&255
    elif ft==3:line[x]=(line[x]+(a+b)//2)&255
    elif ft==4:
      pa,pb,pc=abs(b-c),abs(a-c),abs(a+b-2*c);pr=a if pa<=pb and pa<=pc else (b if pb<=pc else c);line[x]=(line[x]+pr)&255
  px.append(bytes(line));prev=line
bg=px[0][:3];R=0.4*w;n=0
for y in range(h):
  for x in range(w):
    if (x-w/2+.5)**2+(y-h/2+.5)**2>R*R and sum(abs(px[y][x*bpp+k]-bg[k]) for k in range(3))>30:n+=1
print(n)`,f],{encoding:'utf8'});const n=+r.stdout.trim();if(r.status!==0)aviso('icono','no he podido mirar el maskable');else if(n>20)err('icono',`el maskable se sale del círculo del 80 % (${n} píxeles): reduce la escala en tools/icono.js`)}}

// 5. REGLAS §6: no se pierde progreso (ids de temas y preguntas)
console.log('5. Progreso: ids de temas y preguntas (REGLAS §6)');
if(git('rev-parse --verify '+base)==null)aviso('git','no encuentro '+base+': no puedo comparar ids (haz git fetch origin main)');
else{const idsDe=get=>{const out=new Map();let idx;try{idx=JSON.parse(get('temes/index.json'))}catch(e){return out}
    for(const t of idx){let d;try{d=JSON.parse(get(t.fitxer))}catch(e){continue}out.set(t.id,new Map(d.preguntes.map(q=>[q.id,q])))}return out};
  const antes=idsDe(f=>git(`show ${base}:${f}`)),ahora=idsDe(rd);
  for(const [t,qs] of antes){const n=ahora.get(t);if(!n){err(t,'el tema ha desaparecido o ha cambiado de id');continue}
    const perdidas=[...qs.keys()].filter(id=>!n.has(id));if(perdidas.length)err(t,'preguntas borradas o con otro id: '+perdidas.slice(0,8).join(', ')+(perdidas.length>8?'…':'')+' (usa r:1 para retirarlas)');
    const pa=git(`show ${base}:${JSON.parse(git(`show ${base}:temes/index.json`)).find(x=>x.id===t).fitxer}`),pn=JSON.parse(rd(JSON.parse(rd('temes/index.json')).find(x=>x.id===t).fitxer));
    const partsFuera=JSON.parse(pa).parts.map(p=>p.id).filter(id=>!pn.parts.some(p=>p.id===id));if(partsFuera.length)err(t,'partes borradas o con otro id (se pierde el progreso de la lección): '+partsFuera.join(', '));
    const cambiadas=[...qs].filter(([id,q])=>n.has(id)&&(n.get(id).part!==q.part||n.get(id).t!==q.t)).map(([id])=>id);
    if(cambiadas.length)aviso(t,'preguntas que cambian de parte o de tipo (revisa que el progreso siga teniendo sentido): '+cambiadas.slice(0,8).join(', '))}}

// 6. REGLAS §6: nada de datos personales en el repo público; temas sin estilos propios
console.log('6. Datos personales y estilos en temas (REGLAS §6, DISENO.md §8)');
const files=(git('ls-files -co --exclude-standard')||'').split('\n').filter(f=>/\.(md|html|js|json|webmanifest|sql)$/.test(f));
for(const f of files){const t=rd(f);
  const mails=(t.match(/[\w.+-]+@[\w-]+\.[\w.]+/g)||[]).filter(m=>!/noreply@|example\.|@anthropic\.com$/.test(m));if(mails.length)err(f,'correo en el repo público: '+mails[0]);
  if(/^temes\/.*\.json$/.test(f)&&/style=|<style|class=/i.test(t))err(f,'un tema no lleva estilos ni clases propias: el aspecto se decide en index.html (los dibujos SVG sí pueden tener sus colores)')}

// 7. REGLAS §4: un solo nombre («Mi Repaso») y la interfaz traducida al idioma de cada tema
console.log('7. Nombre e idiomas (REGLAS §4 «Nombre e idioma»)');
{const NOM='Mi Repaso';
  if(!html.includes(`<title>${NOM}</title>`))err('index.html',`el <title> tiene que ser «${NOM}»`);
  if(!html.includes(`<h1>${NOM}</h1>`))err('index.html',`la cabecera (h1) tiene que ser «${NOM}»`);
  if(!html.includes(`name="apple-mobile-web-app-title" content="${NOM}"`))err('index.html',`apple-mobile-web-app-title tiene que ser «${NOM}»`);
  if(man.name!==NOM||man.short_name!==NOM)err('manifest',`name y short_name tienen que ser «${NOM}»`);
  function keys(s){const out=new Set();let i=0;
    const RX=/\btxG?\(/g;let mm;while((mm=RX.exec(s))){i=mm.index+mm[0].length-3;if(s.slice(mm.index-9,mm.index)==='function '||/[\w$.]/.test(s[mm.index-1]||''))continue;
      let j=i+3,d=0,q=null,arg='';for(;j<s.length;j++){const c=s[j];if(q){arg+=c;if(c==='\\'){arg+=s[++j];continue}if(c===q)q=null;continue}
        if(c==="'"||c==='"'||c==='`'){q=c;arg+=c;continue}if(c==='('||c==='{'||c==='[')d++;else if(c===')'||c==='}'||c===']'){if(!d)break;d--}else if(c===','&&!d)break;arg+=c}
      for(const m of arg.matchAll(/(===\s*)?'((?:[^'\\]|\\.)*)'/g))if(!m[1]&&m[2])out.add(m[2]);i=j}
    for(const o of s.matchAll(/\/\*tx\*\/\{([^}]*)\}/g))for(const m of o[1].matchAll(/:'([^']*)'/g))out.add(m[1]); /* objetos marcados con /*tx*\/: sus valores son claves */
    return[...out]}
  
  const ks=keys(html),m=/const I18N=\{\s*es:(\{.*\}),\s*en:(\{.*\})\};/.exec(html);
  if(!m)err('index.html','no encuentro el diccionario I18N (es y en)');
  else{const I={es:JSON.parse(m[1]),en:JSON.parse(m[2])},ph=t=>(t.match(/\{\w+\}/g)||[]).sort().join();
    for(const l of['es','en'])for(const k of ks){if(I[l][k]==null)err('traducción',`falta en ${l}: «${k}»`);else if(ph(I[l][k])!==ph(k))err('traducción',`en ${l} no tiene los mismos huecos {…}: «${k}»`)}
    for(const l of['es','en'])for(const k in I[l])if(!ks.includes(k))aviso('traducción',`sobra en ${l} (nadie la usa): «${k}»`)}
  for(const t of JSON.parse(rd('temes/index.json')))if(!['va','es','en'].includes(t.lang))err('temes/index.json',`${t.id}: lang tiene que ser va, es o en`)}

// 8. DISEÑO §4 «Sin scroll»: en un iPhone 11 la acción principal se ve sin bajar (necesita Playwright)
console.log('8. Pantallas en el iPhone 11 (DISENO.md §4 «Sin scroll»)');
{let pw=true;try{require.resolve('playwright')}catch(e){pw=false}
  if(!pw)aviso('pantallas','sin Playwright no puedo mirar las pantallas: ejecuta node tools/pantallas.js donde lo haya');
  else{const r=spawnSync(process.execPath,[path.join(__dirname,'pantallas.js')],{encoding:'utf8',timeout:240000});
    if(r.status!==0)err('pantallas',((r.stdout||'')+(r.stderr||'')).split('\n').filter(l=>/✗/.test(l)).slice(0,8).join('\n    ')||'falla tools/pantallas.js')}}

console.log(errores?`\n✗ ${errores} errores, ${avisos} avisos: no publicar todavía`:`\n✓ Sin errores${avisos?` (${avisos} avisos)`:''}. Falta la revisión a ojo del agente revisor.`);
process.exit(errores?1:0);

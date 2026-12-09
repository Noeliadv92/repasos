// Genera temes/matematiques/tema1.json, tema2.json, tema3.json
// Totes les respostes es calculen aquí (no es copien a mà). Uso: node tools/gen-mates.js
const fs=require('fs'),path=require('path');
const X=require('./exemples.js');
const OUT=path.join(__dirname,'..','temes','matematiques');fs.mkdirSync(OUT,{recursive:true});
const fmt=n=>{const s=String(Math.abs(n));const r=s.length>3?s.replace(/\B(?=(\d{3})+(?!\d))/g,'.'):s;return (n<0?'-':'')+r};
const ev=e=>Function('return ('+e.replace(/×/g,'*').replace(/−/g,'-').replace(/\./g,'')+')')();
const R=(n,o)=>Math.round(n/o)*o; // a 5 s'arrodoneix cap amunt, com al llibre
const ROM=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
const rom=n=>{let s='';for(const[v,l]of ROM)while(n>=v){s+=l;n-=v}return s};
const deRom=s=>{const V={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};let t=0;for(let i=0;i<s.length;i++){const a=V[s[i]],b=V[s[i+1]]||0;t+=a<b?-a:a}return t};
for(const s of['CXLVI','MCMXXIV','MDCCXXIII','MDCCCLXXV','CCXCIX','CCL','CLXIV','MCDVIII','DXLIV','MMDCLXXIX'])if(rom(deRom(s))!==s)throw s;

// ---------- SVG ----------
const F="font-family='Arial,sans-serif'";
const svg=(w,h,body)=>`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' ${F}><rect width='${w}' height='${h}' fill='#fff'/>${body}</svg>`;
const T=(x,y,t,o='')=>`<text x='${x}' y='${y}' text-anchor='middle' ${o.includes('font-size')?'':"font-size='15'"} fill='#1a2140' ${o}>${t}</text>`;
function recta(a,b,step,lab,punt,color){ // 11 marques
  let s=`<line x1='30' y1='60' x2='370' y2='60' stroke='#1a2140' stroke-width='3'/>`;
  for(let i=0;i<=10;i++){const x=30+i*34,big=i%5===0;s+=`<line x1='${x}' y1='${big?46:52}' x2='${x}' y2='${big?74:68}' stroke='#1a2140' stroke-width='${big?3:2}'/>`;if(big)s+=T(x,96,fmt(a+i*step),"font-weight='bold'")}
  const px=30+((punt-a)/step)*34;s+=`<circle cx='${px}' cy='60' r='9' fill='${color}' stroke='#1a2140' stroke-width='2'/>`+T(px,34,'?',"font-size='20' font-weight='bold'");
  return svg(400,110,s)}
function taulaPos(num){const d=String(num).padStart(5,' ').split('');const H=['DM','UM','C','D','U'],C=['#f7c6d9','#bcd7f5','#fbe7a1','#f9c89b','#cdeffa'];
  let s='';H.forEach((h,i)=>{const x=40+i*64;s+=`<rect x='${x}' y='20' width='64' height='40' fill='${C[i]}' stroke='#1a2140'/>`+T(x+32,46,h,"font-weight='bold'")+`<rect x='${x}' y='60' width='64' height='50' fill='#fff' stroke='#1a2140'/>`+T(x+32,93,d[i].trim(),"font-size='26'")});return svg(400,130,s)}
function barres(cats,series,max,step,titolY,colors,etiq){ // series: [[nom,[valors]]]
  const W=450,H=260,x0=68,y0=210,gw=(W-x0-20)/cats.length,bh=v=>v/max*170;let s='';
  for(let v=0;v<=max;v+=step){const y=y0-bh(v);s+=`<line x1='${x0}' y1='${y}' x2='${W-14}' y2='${y}' stroke='#d5d9e8'/>`+`<text x='${x0-8}' y='${y+5}' text-anchor='end' font-size='13' fill='#1a2140'>${fmt(v)}</text>`}
  const n=series.length,bw=Math.min(46,(gw-16)/n);
  cats.forEach((c,i)=>{const gx=x0+i*gw+(gw-bw*n)/2;series.forEach(([nm,vals],j)=>{const v=vals[i],x=gx+j*bw;s+=`<rect x='${x}' y='${y0-bh(v)}' width='${bw-3}' height='${bh(v)}' fill='${colors[j]}' stroke='#1a2140'/>`;if(etiq)s+=T(x+bw/2-1,y0-bh(v)-6,fmt(v),"font-size='13'")});s+=T(x0+i*gw+gw/2,y0+20,c,"font-size='13'")});
  s+=`<line x1='${x0}' y1='${y0}' x2='${W-14}' y2='${y0}' stroke='#1a2140' stroke-width='2'/><line x1='${x0}' y1='${y0}' x2='${x0}' y2='28' stroke='#1a2140' stroke-width='2'/>`;
  s+=`<text x='12' y='120' font-size='13' fill='#1a2140' transform='rotate(-90 12 120)' text-anchor='middle'>${titolY}</text>`;
  if(n>1)series.forEach(([nm],j)=>{const x=x0+j*120;s+=`<rect x='${x}' y='238' width='14' height='14' fill='${colors[j]}' stroke='#1a2140'/><text x='${x+20}' y='250' font-size='13' fill='#1a2140'>${nm}</text>`});
  return svg(W,H+(n>1?0:-10),s)}
function histo(cats,vals,max,step,titolY,titolX,color){const W=440,x0=56,y0=200,bw=(W-x0-20)/cats.length,bh=v=>v/max*160;let s='';
  for(let v=0;v<=max;v+=step){const y=y0-bh(v);s+=`<line x1='${x0}' y1='${y}' x2='${W-14}' y2='${y}' stroke='#d5d9e8'/><text x='${x0-8}' y='${y+5}' text-anchor='end' font-size='13' fill='#1a2140'>${v}</text>`}
  cats.forEach((c,i)=>{const x=x0+i*bw;s+=`<rect x='${x}' y='${y0-bh(vals[i])}' width='${bw}' height='${bh(vals[i])}' fill='${color}' stroke='#1a2140'/>`;c.split('|').forEach((l,k)=>s+=T(x+bw/2,y0+18+k*15,l,"font-size='12'"))});
  s+=`<line x1='${x0}' y1='${y0}' x2='${W-14}' y2='${y0}' stroke='#1a2140' stroke-width='2'/><line x1='${x0}' y1='${y0}' x2='${x0}' y2='20' stroke='#1a2140' stroke-width='2'/>`;
  s+=`<text x='14' y='110' font-size='13' fill='#1a2140' transform='rotate(-90 14 110)' text-anchor='middle'>${titolY}</text>`+T(W/2,252,titolX,"font-size='13'");return svg(W,262,s)}
function linies(xs,series,max,step,titolY,titolX,colors){const W=440,x0=56,y0=200,gx=(W-x0-30)/(xs.length-1),Y=v=>y0-v/max*170;let s='';
  for(let v=0;v<=max;v+=step){s+=`<line x1='${x0}' y1='${Y(v)}' x2='${W-14}' y2='${Y(v)}' stroke='#d5d9e8'/><text x='${x0-8}' y='${Y(v)+5}' text-anchor='end' font-size='13' fill='#1a2140'>${v}</text>`}
  xs.forEach((x,i)=>s+=T(x0+i*gx,y0+20,x,"font-size='13'"));
  series.forEach(([nm,vals],j)=>{s+=`<polyline points='${vals.map((v,i)=>`${x0+i*gx},${Y(v)}`).join(' ')}' fill='none' stroke='${colors[j]}' stroke-width='3'/>`;vals.forEach((v,i)=>s+=`<circle cx='${x0+i*gx}' cy='${Y(v)}' r='5' fill='${colors[j]}' stroke='#1a2140'/>`);s+=`<rect x='${x0+j*150}' y='238' width='22' height='5' fill='${colors[j]}'/><text x='${x0+j*150+28}' y='245' font-size='13' fill='#1a2140'>${nm}</text>`});
  s+=`<line x1='${x0}' y1='${y0}' x2='${W-14}' y2='${y0}' stroke='#1a2140' stroke-width='2'/><line x1='${x0}' y1='${y0}' x2='${x0}' y2='20' stroke='#1a2140' stroke-width='2'/>`;
  s+=`<text x='14' y='110' font-size='13' fill='#1a2140' transform='rotate(-90 14 110)' text-anchor='middle'>${titolY}</text>`+T(W-24,y0-8,titolX,"font-size='13'");return svg(W,256,s)}
function graella(f,c){let s='';const sz=28,x0=(400-c*sz)/2;for(let i=0;i<f;i++)for(let j=0;j<c;j++)s+=`<rect x='${x0+j*sz}' y='${14+i*sz}' width='${sz}' height='${sz}' fill='${(i+j)%2?'#9fd8a5':'#f4a3a3'}' stroke='#1a2140'/>`;return svg(400,f*sz+28,s)}
function columna(a,b){ // multiplicació en vertical amb el resultat amagat
  const rows=[fmt(a).replace(/\./g,''),'× '+b];let s='';const r=380;rows.forEach((t,i)=>s+=`<text x='${r}' y='${44+i*40}' text-anchor='end' font-size='34' font-family='monospace' fill='#1a2140' letter-spacing='6'>${t}</text>`);
  s+=`<line x1='${r-210}' y1='100' x2='${r}' y2='100' stroke='#1a2140' stroke-width='3'/>`+`<text x='${r}' y='142' text-anchor='end' font-size='34' fill='#2a5bd7' font-weight='bold'>?</text>`;return svg(400,160,s)}
function contenidors(){const D=[['Plàstic','375 kg','#f7d84a'],['Cartó','240 kg','#5b8ee6'],['Vidre','450 kg','#5cbf73']];let s='';
  D.forEach(([n,k,c],i)=>{const x=20+i*130;s+=`<rect x='${x}' y='40' width='110' height='90' rx='8' fill='${c}' stroke='#1a2140' stroke-width='2'/><rect x='${x-4}' y='28' width='118' height='16' rx='4' fill='${c}' stroke='#1a2140' stroke-width='2'/>`+T(x+55,80,n,"font-weight='bold'")+T(x+55,108,k,"font-size='17' font-weight='bold'")});
  return svg(410,150,s+T(205,18,'Quilos en cada contenidor',"font-size='14'"))}
function cartell(lines,titol){let s=`<rect x='10' y='10' width='380' height='${40+lines.length*30}' rx='10' fill='#fdf3dc' stroke='#1a2140' stroke-width='2'/>`+T(200,36,titol,"font-weight='bold'");lines.forEach((l,i)=>s+=T(200,68+i*30,l,"font-size='17'"));return svg(400,60+lines.length*30,s)}

// ---------- helpers de preguntes ----------
function Tema(id,titol){const t={id,asig:'Matemàtiques',titol,lang:'va',revisat:'2026-12-08',parts:[],figures:{},preguntes:[]};let cur,n={};
  t.part=(pid,tt,resum)=>{cur=pid;n[pid]=0;t.parts.push({id:pid,titol:tt,resum})};
  const add=q=>{n[cur]++;t.preguntes.push({id:`${cur}-${String(n[cur]).padStart(2,'0')}`,part:cur,...q});};
  t.num=(q,a,e,x={})=>add({t:'num',q,a:typeof a==='number'?fmt(a):a,...(e?{e}:{}),...x});
  t.test=(q,o,e,x={})=>{if(new Set(o).size!==o.length)throw new Error('opcions repetides: '+q+' '+o);add({t:'test',q,o,c:0,...(e?{e}:{}),...x})};
  t.vf=(q,c,e,x={})=>add({t:'vf',q,c,...(e?{e}:{}),...x});
  t.fitxa=(q,a)=>add({t:'fitxa',q,a});
  t.calc=(expr,x={})=>{const m=/^([\d.]+) × ([\d.]+)$/.exec(expr),w=m&&X.mul(ev(m[1]),ev(m[2]));t.num(`Calcula: ${expr}`,ev(expr),x.e,{...(x.fig?{fig:x.fig}:{}),...(w?{w}:{})})};
  return t}
const dist=(v,arr)=>{const o=[v,...arr.filter(x=>x!==v)];return [...new Set(o)].slice(0,4)};

// =====================================================================
// TEMA 1 · ELS NÚMEROS
// =====================================================================
{const t=Tema('mates-tema1','Tema 1 · Els números');
t.figures.posicio=taulaPos(47205);
t.figures.recta_d=recta(20,1,1,'',28,'#4fbf6a');
t.figures.recta_c=recta(400,10,10,'',420,'#f2c230');
t.figures.recta_m=recta(5000,100,100,'',5600,'#e5533d');
const hab=[3678,5055,5934,5807,6362];
t.figures.habitants=barres(['2000','2005','2010','2015','2020'],[['Habitants',hab]],7000,1000,"Nombre d'habitants",['#f4a3b8'],true);
const cam={Groga:[5,6,12],Verda:[7,6,9],Morada:[4,10,8]};
t.figures.camisetes=barres(['Dijous','Divendres','Dissabte'],Object.entries(cam),12,2,'Camisetes venudes',['#f7d84a','#5cbf73','#a879d6'],false);

t.part('n1','Números de quatre i cinc xifres',[
 {h:'Les unitats'},{li:['1 UM (unitat de miler) = 10 C = 1.000 U','1 DM (desena de miler) = 10 UM = 10.000 U','10.000 es llig «deu mil».']},
 {h:'Descompondre un número'},{p:'15.368 = 1 DM + 5 UM + 3 C + 6 D + 8 U = 10.000 + 5.000 + 300 + 60 + 8'},{p:'15.368 es llig «quinze mil tres-cents seixanta-huit».'},
 {h:'Comparar números'},{p:'Si tenen el mateix nombre de xifres, comparem xifra a xifra començant per l\'esquerra (DM, UM, C...). La primera que és diferent decideix.'},{w:{op:'34.920 o 34.532?',pasos:['Desenes de miler: 3 i 3. Són iguals, seguim.','Unitats de miler: 4 i 4. Són iguals, seguim.','Centenes: 9 i 5. 9 és major: ja ho sabem!'],res:'',fi:'34.920 > 34.532'}},{p:'Un número amb més xifres sempre és major: 26.780 > 5.690.'}]);
t.num('Quin número hi ha en aquesta taula de valor posicional?',47205,'4 DM + 7 UM + 2 C + 0 D + 5 U = 47.205',{fig:'posicio'});
t.test('Quina xifra hi ha en el lloc de les centenes (C) a la taula?',['2','7','0','5'],'A la columna C hi ha un 2.',{fig:'posicio'});
for(const[d,v]of[['5 UM + 5 C + 7 D + 2 U',5572],['6 DM + 7 UM + 5 C + 4 D + 6 U',67546],['8 DM + 1 UM + 5 D + 1 U',81051],['9 DM + 3 UM + 6 U',93006],['4 UM + 3 C + 2 D + 5 U',4325],['7 DM + 1 C',70100]])t.num(`Escriu el número: ${d}`,v,`${d} = ${fmt(v)}`);
t.num('Quantes unitats són 4 desenes de miler?',40000,'1 DM = 10.000 U → 4 DM = 40.000 U');
t.num('Quantes unitats són 3 unitats de miler?',3000,'1 UM = 1.000 U → 3 UM = 3.000 U');
t.test('Com es llig 25.390?',['vint-i-cinc mil tres-cents noranta','dos mil cinc-cents trenta-nou','vint-i-cinc mil tres-cents nou','vint-i-cinc mil trenta-nou'],'25.390 = 25 mil + 390.');
t.test('Com es llig 88.004?',['huitanta-huit mil quatre','huitanta-huit mil quaranta','huit mil huitanta-quatre','huitanta-huit mil quatre-cents'],'88.004 = 88 mil + 4.');
t.test('Com s\'escriu «setanta mil tres-cents cinc»?',['70.305','7.305','70.350','73.005'],'70 mil → 70.000; tres-cents cinc → 305.');
for(const[a,b]of[[48652,48662],[70495,70095],[5690,26780],[99584,99594],[86660,86066]]){const c=a>b?'>':'<';t.test(`Quin signe va entre ${fmt(a)} ☐ ${fmt(b)}?`,[c,c==='>'?'<':'>','='],`${fmt(a)} ${c} ${fmt(b)}`)}
t.num('Quin és el número anterior a 35.990?',35989,'Anterior = un menys: 35.990 − 1 = 35.989');
t.num('Quin és el número posterior a 28.999?',29000,'Posterior = un més: 28.999 + 1 = 29.000');
t.num('Quin és el major número de cinc xifres?',99999,'99.999. Si li sumes 1, ja tens 100.000, que té sis xifres.');
t.test('Quin és el número menor?',['5.230','5.320','50.230','51.230'],'Els de 4 xifres són menors; entre 5.230 i 5.320, el 2 de les centenes és menor que el 3.');
t.vf('89.909 és major que 89.099.',true,'89.9.. té 9 centenes i 89.0.. en té 0.');
t.num('Quin número té aquests valors de posició: 20.000, 30 i 4?',20034,'20.000 + 30 + 4 = 20.034');

t.part('n2','Les aproximacions',[
 {h:'Com s\'aproxima'},{li:['A les desenes: mirem la xifra de les unitats.','A les centenes: mirem la xifra de les desenes.','Als milers: mirem la xifra de les centenes.']},
 {p:'Si la xifra que mirem és menor que 5 (0, 1, 2, 3, 4), ens quedem amb la desena, centena o miler de baix. Si és 5 o més (5, 6, 7, 8, 9), pugem al de dalt.'},
 {h:'Exemples'},{w:{op:'379 a les centenes',pasos:['379 està entre 300 i 400.','Mira la xifra de les desenes: 7.','7 és 5 o més: pugem.'],res:'',fi:'379 → 400'}},{w:{op:'5.628 a les centenes',pasos:['5.628 està entre 5.600 i 5.700.','Mira la xifra de les desenes: 2.','2 és menor que 5: baixem.'],res:'',fi:'5.628 → 5.600'}},{li:['74 a les desenes → 70 (4 és menor que 5)','2.578 als milers → 3.000 (5: pugem)']}]);
t.num('Quin número marca el punt verd?',28,'De 20 a 30 hi ha 10 marques d\'1 en 1. El punt està a 28.',{fig:'recta_d'});
t.num('A quina desena està més a prop el punt verd (28)?',30,'28 està entre 20 i 30. 8 > 5 → 30.',{fig:'recta_d'});
t.num('Quin número marca el punt groc?',420,'De 400 a 500 les marques van de 10 en 10. El punt està a 420.',{fig:'recta_c'});
t.num('A quina centena està més a prop el punt groc (420)?',400,'420: les desenes són 2 < 5 → 400.',{fig:'recta_c'});
t.num('Quin número marca el punt roig?',5600,'De 5.000 a 6.000 les marques van de 100 en 100. El punt està a 5.600.',{fig:'recta_m'});
t.num('A quin miler està més a prop el punt roig (5.600)?',6000,'5.600: les centenes són 6 > 5 → 6.000.',{fig:'recta_m'});
for(const v of[54,76,85,91,47,25])t.num(`Aproxima ${v} a les desenes.`,R(v,10),`Mirem les unitats: ${v%10} ${v%10>=5?'≥ 5 → pugem':'< 5 → baixem'}. ${v} → ${R(v,10)}`);
for(const v of[509,845,923,658,1235,4395])t.num(`Aproxima ${fmt(v)} a les centenes.`,R(v,100),`Mirem les desenes: ${Math.floor(v/10)%10} ${Math.floor(v/10)%10>=5?'≥ 5 → pugem':'< 5 → baixem'}. ${fmt(v)} → ${fmt(R(v,100))}`);
for(const v of[3987,4502,8862,7504,28974,2441])t.num(`Aproxima ${fmt(v)} als milers.`,R(v,1000),`Mirem les centenes: ${Math.floor(v/100)%10} ${Math.floor(v/100)%10>=5?'≥ 5 → pugem':'< 5 → baixem'}. ${fmt(v)} → ${fmt(R(v,1000))}`);
t.num('Aproxima 5.382 a les desenes.',5380,'Les unitats són 2 < 5 → 5.380');
t.num('Segons el gràfic, quants habitants hi havia l\'any 2005, aproximat als milers?',R(5055,1000),'2005 → 5.055. Centenes: 0 < 5 → 5.000',{fig:'habitants'});
t.num('Quants habitants hi havia l\'any 2015, aproximat als milers?',R(5807,1000),'2015 → 5.807. Centenes: 8 > 5 → 6.000',{fig:'habitants'});
t.test('En quins dos anys hi havia aproximadament els mateixos habitants (aproximant als milers)?',['2010 i 2015','2000 i 2005','2005 i 2020','2000 i 2020'],'5.934 → 6.000 i 5.807 → 6.000',{fig:'habitants'});
t.num('Quants habitants més hi havia en 2020 que en 2000?',6362-3678,'6.362 − 3.678 = 2.684',{fig:'habitants'});

t.part('n3','Ordinals i números romans',[
 {h:'Números ordinals'},{p:'Indiquen l\'ordre o la posició: primer, segon, tercer...'},{li:['11é onzé · 12é dotzé · 13é tretzé','20é vinté · 24é vint-i-quatré','32é trenta-dosé · 47é quaranta-seté','En femení: onzena, vint-i-unena, quaranta-novena...']},
 {h:'Números romans'},{p:'Es fan amb 7 lletres: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1.000'},
 {li:['Regla de la suma: una lletra a la dreta d\'una altra d\'igual o major valor, suma. VI = 6, LXI = 61','Regla de la repetició: I, X, C i M es poden repetir fins a tres vegades. V, L i D no es repeteixen. XXX = 30','Regla de la resta: I, X i C a l\'esquerra d\'una de les dues lletres de més valor que les segueixen, resten. IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900','Exemple: CXLVI = 100 + 40 + 5 + 1 = 146']}]);
t.test('Com s\'escriu 15é amb lletres?',['quinzé','cinquanté','quinté','cinqué'],'15é = quinzé');
t.test('Com s\'escriu 26é amb lletres?',['vint-i-sisé','vint-i-seté','seixanta-dosé','dos-sisé'],'26é = vint-i-sisé');
t.num('Escriu amb xifres l\'ordinal «trenta-tresé» (només el número).','33','Trenta-tresé = 33é');
t.num('Escriu amb xifres l\'ordinal «quaranta-nové» (només el número).','49','Quaranta-nové = 49é');
t.num('En una fila, la persona que té 3 persones davant d\'ella, quina posició ocupa?','4','Davant té 3 persones, per tant és la 4a (quarta).');
t.num('Juan Ayuso va quedar 3r. Mikel Landa va quedar 12 posicions per darrere. En quina posició va quedar Landa?','15','3 + 12 = 15 → quinzé');
t.num('Van Baarle va quedar en la posició 49. Carlos Verona va quedar 14 llocs per davant. En quina posició va quedar Verona?','35','Per davant vol dir un número menor: 49 − 14 = 35 → trenta-cinqué');
t.num('L\'última etapa de la Vuelta va ser la 21a. Quina va ser la penúltima?','20','La penúltima és l\'anterior a l\'última: 21 − 1 = 20 → vintena');
t.vf('Un gratacel té la cafeteria a l\'11a planta i el mirador 31 plantes més amunt. El mirador està a la planta 42a.',true,'11 + 31 = 42');
for(const s of['VII','XXV','XXXVI','LI','IX','XL','XC','CD','CM','XIV','XCI','CXIX','CMII','MMCCCXL','CLXIV','DXLIV'])t.num(`Quin número és ${s}?`,deRom(s),`${s} = ${fmt(deRom(s))}`);
t.num('Quin número és el següent a CCXCIX?',deRom('CCXCIX')+1,'CCXCIX = 299 → el següent és 300 (CCC).');
t.num('Quin número és l\'anterior a CCL?',deRom('CCL')-1,'CCL = 250 → l\'anterior és 249 (CCXLIX).');
t.test('Com s\'escriu 9 en números romans?',['IX','VIIII','XI','VIV'],'10 − 1 → IX');
t.test('Com s\'escriu 40 en números romans?',['XL','XXXX','LX','IL'],'50 − 10 → XL. No es pot repetir X quatre vegades.');
t.test('Com s\'escriu 146 en números romans?',['CXLVI','CXXXXVI','CLXVI','CVLI'],'100 + 40 + 5 + 1 = C + XL + V + I');
t.test('Quina lletra NO es pot repetir?',['V','I','X','C'],'V, L i D no es poden repetir.');
t.test('Ordena de menor a major els anys de naixement de tres matemàtiques: MCMXXIV, MDCCXXIII, MDCCCLXXV.',['MDCCXXIII, MDCCCLXXV, MCMXXIV','MCMXXIV, MDCCCLXXV, MDCCXXIII','MDCCCLXXV, MDCCXXIII, MCMXXIV','MDCCXXIII, MCMXXIV, MDCCCLXXV'],'1723 < 1875 < 1924');

t.part('n4','Gràfics de barres i problemes',[
 {h:'Gràfics de barres'},{p:'Cada barra mostra una quantitat. Com més alta és la barra, més gran és el número. Mira sempre el número de l\'eix on arriba la barra.'},{p:'Si hi ha diverses barres de colors, la llegenda diu què vol dir cada color.'},
 {h:'Situacions problemàtiques'},{li:['Problema que es pot resoldre: tenim totes les dades i una pregunta.','Problema que no es pot resoldre: falta alguna dada.','Enunciat que no és un problema: no té pregunta.']}]);
t.num('Quantes camisetes grogues es van vendre dissabte?',cam.Groga[2],'La barra groga de dissabte arriba a 12.',{fig:'camisetes'});
t.num('Quantes camisetes es van vendre en total dijous?',cam.Groga[0]+cam.Verda[0]+cam.Morada[0],'5 + 7 + 4 = 16',{fig:'camisetes'});
t.num('Quantes camisetes morades es van vendre en total els tres dies?',cam.Morada.reduce((a,b)=>a+b),'4 + 10 + 8 = 22',{fig:'camisetes'});
t.test('Quin dia es van vendre més camisetes verdes?',['Dissabte','Dijous','Divendres'],'Verdes: dijous 7, divendres 6, dissabte 9.',{fig:'camisetes'});
t.test('Quin dia es van vendre menys camisetes en total?',['Dijous','Divendres','Dissabte'],'Dijous 16, divendres 22, dissabte 29.',{fig:'camisetes'});
t.num('En una òptica han entrat 164 persones. 39 eren xiquets i xiquetes. Quantes persones adultes han entrat?',164-39,'164 − 39 = 125');
t.num('A l\'òptica han venut 28 ulleres infantils i 125 d\'adult (una per persona). Si han entrat 164 persones, quantes no han comprat ulleres?',164-(28+125),'28 + 125 = 153; 164 − 153 = 11');
t.num('En total van obtindre 6.245 €: 5.022 € d\'ulleres graduades i 985 € d\'ulleres de sol. Quants euros d\'altres productes?',6245-(5022+985),'5.022 + 985 = 6.007; 6.245 − 6.007 = 238 €',{u:'€'});
t.test('«Hui és dimecres, quants dies queden per al següent dilluns?» Quin tipus d\'enunciat és?',['Problema que es pot resoldre','Problema que no es pot resoldre','No és un problema'],'Tenim totes les dades: dijous, divendres, dissabte, diumenge → 4 dies.');
t.test('«En un hotel hi havia 46 habitacions dobles i 18 individuals... Va arribar un autobús amb 62 turistes.» (sense pregunta) Quin tipus d\'enunciat és?',['No és un problema','Problema que es pot resoldre','Problema que no es pot resoldre'],'No hi ha cap pregunta: no és un problema.');
t.num('Quina distància hi ha entre Madrid i Berlín? (Taula: Madrid–Berlín 2.298 km)','2.298','Es llig a la taula: 2.298 km.',{u:'km'});
t.num('Aproxima a les centenes la distància Berlín–Viena (682 km).',R(682,100),'682: desenes 8 > 5 → 700 km',{u:'km'});
fs.writeFileSync(path.join(OUT,'tema1.json'),JSON.stringify(t,null,0));}

// =====================================================================
// TEMA 2 · SUMES I RESTES
// =====================================================================
{const t=Tema('mates-tema2','Tema 2 · Sumes i restes');
t.figures.plantes=linies(['0','5','10','15','20','25'],[['Alvocater',[0,2,8,17,32,40]],['Tomaquera',[0,4,11,17,26,31]]],40,5,'Alçària en cm','Dia',['#c2a400','#8a7fc4']);
t.figures.granja=cartell(['Merines: 89 ovelles','Xurres: 65 ovelles'],'Ovelles de la granja escola');
t.figures.carreteres=cartell(['Madrid – Burgos: 248 km','Burgos – Santander: 178 km','Burgos – Sòria: 141 km','Santander – Sòria: 328 km'],'Distàncies per carretera');
t.part('s1','Propietats de la suma',[
 {h:'Propietat commutativa'},{p:'Si canvies l\'ordre dels sumands, el resultat no canvia.'},{p:'5 + 3 = 3 + 5 = 8'},
 {h:'Propietat associativa'},{p:'Si canvies la manera d\'agrupar els sumands, el resultat no canvia.'},{p:'(2 + 4) + 1 = 2 + (4 + 1) = 7'},
 {h:'Per a què serveixen?'},{p:'Per a calcular més ràpid, busca números que facen una desena.'},{w:X.pas('6 + 5 + 4',['Canvia l\'ordre: 6 + 4 + 5.','6 + 4 = 10.','10 + 5 = 15.'],'15')},
 {h:'I la resta?'},{p:'La resta NO compleix aquestes propietats:'},{li:['Canviar l\'ordre: 24 − 15 = 9, però 15 − 24 no es pot fer.','Agrupar diferent: (9 − 5) − 1 = 3, però 9 − (5 − 1) = 5.']}]);
t.test('Quina propietat diu que 5 + 3 = 3 + 5?',['Commutativa','Associativa','Distributiva'],'Canviar l\'ordre dels sumands → commutativa.');
t.test('Quina propietat diu que (2 + 4) + 1 = 2 + (4 + 1)?',['Associativa','Commutativa','Distributiva'],'Canviar com s\'agrupen → associativa.');
t.num('Completa: 22 + 6 = 6 + ☐',22,'Propietat commutativa: 22 + 6 = 6 + 22');
t.num('Completa: (14 + 9) + 21 = 14 + (9 + ☐)',21,'Propietat associativa: (14 + 9) + 21 = 14 + (9 + 21)');
for(const e of['84 + 73','49 + 7','(2 + 3) + 9','5 + (6 + 12)','30 + (18 + 11)','(28 + 56) + 9','145 + 48'])t.calc(e);
t.num('Agrupa per a fer desenes i calcula: 3 + 8 + 7',18,'3 + 7 = 10; 10 + 8 = 18');
t.num('Agrupa per a fer desenes i calcula: 2 + 9 + 6 + 8',25,'2 + 8 = 10; 9 + 6 = 15; 10 + 15 = 25');
t.num('Agrupa per a fer desenes i calcula: 24 + 12 + 6',42,'24 + 6 = 30; 30 + 12 = 42');
t.vf('La resta compleix la propietat commutativa: 24 − 15 = 15 − 24.',false,'No: 24 − 15 = 9, però 15 − 24 no es pot fer amb números naturals.');
t.vf('(9 − 5) − 1 dona el mateix que 9 − (5 − 1).',false,'(9 − 5) − 1 = 3 i 9 − (5 − 1) = 5. La resta no és associativa.');
t.num('Quantes ovelles hi ha en total a la granja escola?',89+65,'89 + 65 = 154',{fig:'granja'});
t.num('Quantes ovelles merines més que xurres hi ha?',89-65,'89 − 65 = 24',{fig:'granja'});
t.num('Quantes ovelles merines hi hauria si n\'hi haguera 5 més?',89+5,'89 + 5 = 94',{fig:'granja'});
t.num('Quants quilòmetres recorres de Madrid a Santander passant per Burgos?',248+178,'248 + 178 = 426 km. I al revés (Santander → Burgos → Madrid) és igual: propietat commutativa.',{fig:'carreteres',u:'km'});
t.num('Eixint de Santander: Santander → Burgos → Sòria → Santander. Quants quilòmetres en total?',178+141+328,'178 + 141 + 328 = 647 km (i en l\'ordre contrari, el mateix).',{fig:'carreteres',u:'km'});
t.part('s2','Operacions combinades',[
 {h:'Passos'},{li:['1r Calcula les operacions dins dels parèntesis.','2n Fes les sumes i les restes d\'esquerra a dreta.']},
 {h:'Exemples'},{w:X.pas('9 − 1 + 6',['No hi ha parèntesis: d\'esquerra a dreta.','9 − 1 = 8.','8 + 6 = 14.'],'14')},{w:X.pas('9 − (1 + 6)',['Primer el parèntesi: 1 + 6 = 7.','Després: 9 − 7 = 2.'],'2')},{p:'Compte! Els parèntesis canvien el resultat.'}]);
for(const e of['7 + 3 − 5','9 − 4 − 2','12 + 15 − 21','34 − 10 + 13','11 + (9 − 6)','(7 + 10) − 15','45 − (25 + 8)','(36 − 29) + 14','8 + 3 − 2 − 7','14 + 3 − 12','32 − 14 − 11','11 − (8 − 2)','(4 + 7) − 3','(8 − 4) − 3 + 5','8 − (4 − 3) + 5','(22 + 6) − (20 + 5)'])t.calc(e);
t.test('Tens 5 bolígrafs, en compres 1 i en regales 3. Quina operació ho representa?',['5 + 1 − 3','5 − (3 + 1)','(5 + 3) − 1','5 − 3 − 1'],'Tens 5, sumes 1 i restes 3: 5 + 1 − 3 = 3.');
t.test('Cèlia tenia 54 €, li donen 36 € i es gasta 25 €. Quina operació NO ho resol?',['54 − (36 − 25)','54 + 36 − 25','54 + (36 − 25)','36 − 25 + 54'],'54 − (36 − 25) = 43, però la resposta és 54 + 36 − 25 = 65.');
t.num('Cèlia tenia 54 € a la vidriola, li donen 36 € i es gasta 25 €. Quants diners li queden?',54+36-25,'54 + 36 − 25 = 90 − 25 = 65 €',{u:'€'});
t.num('Pau diu que 10 − (2 + 3) = 11. Quin és el resultat correcte?',ev('10 - (2 + 3)'),'Primer el parèntesi: 2 + 3 = 5. Després 10 − 5 = 5. (No és 11!)');
t.num('Calcula bé, primer el parèntesi: 20 + (11 − 2) − 8',ev('20 + (11 - 2) - 8'),'11 − 2 = 9; 20 + 9 = 29; 29 − 8 = 21.');
t.num('Una bicicleta costava 364 €. La rebaixen 59 € i després 15 € més. Quant costa ara?',364-59-15,'364 − 59 − 15 = 305 − 15 = 290 €',{u:'€'});
t.num('Un autobús porta 58 passatgers. Pugen 15 i baixen 32. Després pugen 21 i baixen 29. Quants passatgers porta ara?',58+15-32+21-29,'58 + 15 − 32 + 21 − 29 = 33',{e:'58 + 15 = 73; 73 − 32 = 41; 41 + 21 = 62; 62 − 29 = 33. Porta menys que al principi.'});
t.num('Línies d\'autobús: C1 fa 18 km, C2 fa 26 km i C3 fa 43 km. Quants quilòmetres fan les tres juntes?',18+26+43,'18 + 26 + 43 = 87 km',{u:'km'});
t.num('Quants quilòmetres més fan la C2 i la C3 juntes que la C1?',(26+43)-18,'(26 + 43) − 18 = 69 − 18 = 51 km',{u:'km'});
t.part('s3','Estimacions de sumes i restes',[
 {h:'Estimar'},{p:'Estimar és calcular un resultat aproximat. Aproximem cada terme i després sumem o restem les aproximacions.'},
 {w:X.pas('128 + 302',['Aproxima a les centenes: 128 → 100 i 302 → 300.','Suma: 100 + 300 = 400.'],'400','Resultat aproximat: 400')},{w:X.pas('2.740 − 1.265',['Aproxima als milers: 2.740 → 3.000 i 1.265 → 1.000.','Resta: 3.000 − 1.000 = 2.000.'],'2.000','Resultat aproximat: 2.000')},
 {h:'Termes amb diferent nombre de xifres'},{p:'Mira el número més curt i aproxima tots dos a la seua xifra més gran.'},{w:X.pas('3.214 + 785',['El més curt és 785: la seua xifra més gran són les centenes.','Aproxima tots dos a les centenes: 3.214 → 3.200 i 785 → 800.','Suma: 3.200 + 800 = 4.000.'],'4.000','Resultat aproximat: 4.000')}]);
for(const[e,o,ex]of[['21 + 34',10],['65 − 23',10],['42 + 58',10],['89 − 47',10],['305 + 142',100],['278 + 494',100],['855 − 196',100],['730 − 361',100],['1.325 + 2.560',1000],['8.409 − 5.158',1000],['7.706 − 2.515',1000]]){
 const [a,op,b]=e.split(' ');const A=ev(a),B=ev(b),ra=R(A,o),rb=R(B,o),r=op==='+'?ra+rb:ra-rb;
 t.num(`Estima aproximant ${o===10?'a les desenes':o===100?'a les centenes':'als milers'}: ${e}`,r,`${a} → ${fmt(ra)}; ${b} → ${fmt(rb)}; ${fmt(ra)} ${op} ${fmt(rb)} = ${fmt(r)}`)}
t.num('Estima a les centenes: 3.214 + 785',3200+800,'3.214 → 3.200; 785 → 800; 3.200 + 800 = 4.000');
t.num('Estima a les centenes: 2.336 − 894',2300-900,'2.336 → 2.300; 894 → 900; 2.300 − 900 = 1.400');
t.num('El saxòfon costa 478 € i el violí 389 €. Estimant a les centenes, quant costen junts?',500+400,'478 → 500; 389 → 400; 500 + 400 = 900 €',{u:'€'});
t.vf('El saxòfon (478 €) i el violí (389 €) junts costen menys de 1.000 €.',true,'478 + 389 = 867 €, menys de 1.000 €.');
t.num('En un restaurant van servir 89 cafés un dia i 177 l\'endemà. Estima el total aproximant a les desenes.',90+180,'89 → 90; 177 → 180; 90 + 180 = 270');
t.num('Exacte: s\'han venut 408 entrades de pista, 395 de grades i 89 VIP. Quantes en total?',408+395+89,'408 + 395 + 89 = 892');
t.num('A la sala caben 1.490 persones i s\'han venut 892 entrades. Quantes queden?',1490-892,'1.490 − 892 = 598');
t.part('s4','Gràfics lineals i problemes',[
 {h:'Gràfics lineals'},{p:'Un gràfic lineal uneix punts amb una línia. Serveix per a veure com canvia una cosa amb el temps (per exemple, com creix una planta).'},
 {li:['Busca el dia a l\'eix de baix.','Puja fins al punt de la línia.','Mira a l\'esquerra quin número marca.','Si la línia puja molt, ha crescut ràpid.']},
 {h:'Dades que falten'},{p:'Alguns problemes no es poden resoldre perquè falta una dada. Primer pensa quina dada necessites.'}]);
t.num('Quina alçària tenia l\'alvocater al cap de 20 dies?',32,'La línia groga al dia 20 marca 32 cm.',{fig:'plantes',u:'cm'});
t.num('Quina alçària tenia la tomaquera al cap de 5 dies?',4,'La línia lila al dia 5 marca 4 cm.',{fig:'plantes',u:'cm'});
t.test('Quina planta era més alta al cap de 25 dies?',['L\'alvocater','La tomaquera','Eren iguals'],'Alvocater 40 cm, tomaquera 31 cm.',{fig:'plantes'});
t.num('Quants centímetres més feia l\'alvocater que la tomaquera al dia 25?',40-31,'40 − 31 = 9 cm',{fig:'plantes',u:'cm'});
t.num('Quant va créixer l\'alvocater entre el dia 15 i el dia 25?',40-17,'40 − 17 = 23 cm',{fig:'plantes',u:'cm'});
t.num('Quant va créixer la tomaquera entre el dia 10 i el dia 20?',26-11,'26 − 11 = 15 cm',{fig:'plantes',u:'cm'});
t.num('Quin dia feien les dues plantes la mateixa alçària (a part del dia 0)?',15,'Al dia 15 les dues línies es creuen a 17 cm.',{fig:'plantes'});
t.test('Quina planta va créixer més ràpid els primers 10 dies?',['La tomaquera','L\'alvocater','Les dues igual'],'Al dia 10 la tomaquera feia 11 cm i l\'alvocater 8 cm.',{fig:'plantes'});
t.test('«He pujat 26 escalons fins al primer pis d\'un edifici de dos pisos. Quants em falten per al segon?» Quina dada falta?',['El nombre total d\'escalons','El nombre de pisos','L\'alçària de l\'edifici'],'Sabent el total d\'escalons, restaríem 26.');
t.test('«Adriana i Armand van nàixer el 9 de juny. Quina diferència d\'edat tenen?» Quina dada falta?',['L\'any en què va nàixer cada un','L\'hora en què van nàixer','Si són germans'],'Necessitem l\'any de naixement.');
t.num('A la 1a planta d\'un teatre hi ha 83 butaques i 69 ocupades. Quantes buides hi ha en aquesta planta?',83-69,'83 − 69 = 14');
t.num('Rebeca compra 350 g de cigrons, 245 g de llentilles i 434 g de macarrons. Quants grams de llegums més que de macarrons?',350+245-434,'350 + 245 = 595; 595 − 434 = 161 g',{u:'g'});
t.num('Ivan té 458 g de flocs d\'avena. Hui en gasta 142 g i demà 250 g. Quants grams li quedaran?',458-142-250,'458 − 142 − 250 = 316 − 250 = 66 g',{u:'g'});
t.num('Ahir la botiga va recaptar 1.450 € + 1.085 € i hui 984 € + 1.356 €. Quants euros més es van recaptar ahir?',(1450+1085)-(984+1356),'Ahir 2.535 €, hui 2.340 €. 2.535 − 2.340 = 195 €',{u:'€'});
fs.writeFileSync(path.join(OUT,'tema2.json'),JSON.stringify(t,null,0));}

// =====================================================================
// TEMA 3 · LA MULTIPLICACIÓ
// =====================================================================
{const t=Tema('mates-tema3','Tema 3 · La multiplicació');
t.figures.col1=columna(437,4);t.figures.col2=columna(384,56);
t.figures.graella=graella(4,6);
const bq=[7,6,8,7,5],es=[7,15,10,6,2];
t.figures.basquet=histo(['De 4|a 6','De 6|a 8','De 8|a 10','De 10|a 12','De 12|a 14'],bq,9,1,"Nre. d'estudiants",'Edat (en anys)','#f5a24b');
t.figures.estatura=histo(['Menys|de 160','De 160|a 170','De 170|a 180','De 180|a 190','Més|de 190'],es,16,2,'Nre. de persones','Estatura (en cm)','#c9d36a');
t.figures.contenidors=contenidors();
t.figures.preus=cartell(['Casc: 49 €','Plataforma elèctrica: 393 €'],'Preus de la botiga');
t.part('x1','Multiplicar per una i dues xifres',[
 {h:'Els termes'},{p:'En 437 × 4 = 1.748, els números 437 i 4 són els factors i 1.748 és el producte.'},
 {h:'Per una xifra'},{p:'Multiplica les unitats, després les desenes, les centenes... i no oblides les que portes.'},{w:X.mul(437,4)},
 {h:'Per dues xifres'},{p:'Fes dues multiplicacions per una xifra (unitats i desenes) i suma-les.'},{w:X.mul(384,56)},
 {h:'Amb zeros al final'},{p:'Multiplica sense els zeros i afig-los al final.'},{w:X.mul(418,50)},{w:X.mul(800,30)}]);
t.num('Calcula aquesta multiplicació.',437*4,'4 × 7 = 28; 4 × 3 + 2 = 14; 4 × 4 + 1 = 17 → 1.748',{fig:'col1',w:X.mul(437,4)});
t.num('Calcula aquesta multiplicació.',384*56,'384 × 6 = 2.304; 384 × 50 = 19.200; 2.304 + 19.200 = 21.504',{fig:'col2',w:X.mul(384,56)});
t.test('En 437 × 4 = 1.748, com s\'anomena el 1.748?',['Producte','Factor','Suma','Resta'],'Els números que es multipliquen són els factors; el resultat és el producte.');
for(const e of['315 × 7','562 × 8','1.267 × 5','4.885 × 3','9.134 × 4','22.306 × 3','948 × 8','12.057 × 5','243 × 2','408 × 6'])t.calc(e);
for(const e of['514 × 52','670 × 34','1.250 × 65','5.304 × 18','2.284 × 39','1.486 × 59','1.987 × 46','2.399 × 34','3.469 × 76'])t.calc(e);
for(const e of['418 × 50','800 × 30','1.200 × 80','1.900 × 40'])t.calc(e,{e:''});
t.num('Una plataforma elèctrica costa 393 €. Quant costen 2?',393*2,'393 × 2 = 786 €',{fig:'preus',u:'€',w:X.mul(393,2)});
t.part('x2','Estimació de productes',[
 {h:'Estimar un producte'},{p:'Aproxima el factor gran i multiplica l\'aproximació per l\'altre factor.'},
 {w:X.pas('2.841 × 3',['Aproxima el factor gran: 2.841 → 3.000.','Multiplica: 3.000 × 3 = 9.000.'],'9.000','Resultat aproximat: 9.000')},{p:'Truc per als zeros:'},{w:X.mul(7000,8)},
 {h:'Compte amb els zeros!'},{p:'5.000 × 3 = 15.000 (no 25.000) i 7.000 × 8 = 56.000 (no 5.600). Conta bé els zeros.'}]);
for(const[e,o]of[['436 × 7',100],['983 × 5',1000],['607 × 9',100],['4.675 × 4',1000],['7.121 × 8',1000],['5.308 × 3',1000],['8.789 × 2',1000],['3.586 × 9',1000],['9.065 × 6',1000],['2.841 × 3',1000],['6.790 × 7',1000],['4.371 × 8',1000]]){
 const[a,,b]=e.split(' ');const A=ev(a),B=+b,ra=R(A,o);t.num(`Estima: ${e}`,ra*B,`${a} → ${fmt(ra)}; ${fmt(ra)} × ${B} = ${fmt(ra*B)}`)}
t.vf('7.000 × 8 = 5.600',false,'7 × 8 = 56 i afegim tres zeros: 56.000.');
t.vf('5.000 × 3 = 15.000',true,'5 × 3 = 15 i afegim tres zeros: 15.000.');
t.num('Un casc costa 49 €. Estimant (49 → 50), quant costen aproximadament 3 cascos?',50*3,'50 × 3 = 150 €',{fig:'preus',u:'€'});
t.vf('Amb 100 € pots pagar 3 cascos de 49 €.',false,'3 × 49 = 147 €, que és més de 100 €.',{fig:'preus'});
t.vf('Tres mobles de 105 cm caben en una paret de 3 m (300 cm).',false,'105 × 3 = 315 cm, més de 300 cm.');
t.vf('Tres mobles de 98 cm caben en una paret de 3 m (300 cm).',true,'98 × 3 = 294 cm, menys de 300 cm.');
t.part('x3','Propietats de la multiplicació',[
 {h:'Commutativa'},{p:'Si canvies l\'ordre dels factors, el resultat no canvia: 5 × 4 = 4 × 5 = 20'},
 {h:'Associativa'},{p:'Si canvies com agrupes tres factors, el resultat no canvia: 2 × (3 × 6) = (2 × 3) × 6 = 36'},
 {h:'Distributiva'},{p:'Multiplicar un número per una suma (o resta) és igual que multiplicar-lo per cada terme i després sumar (o restar).'},
 {w:X.pas('8 × (5 + 2)',['Multiplica el 8 per cada número: 8 × 5 = 40 i 8 × 2 = 16.','Suma: 40 + 16 = 56.'],'56')},{w:X.pas('8 × (5 − 2)',['Multiplica el 8 per cada número: 8 × 5 = 40 i 8 × 2 = 16.','Resta: 40 − 16 = 24.'],'24')},{p:'Si només has de calcular, fes primer el parèntesi:'},{w:X.pas('8 × (15 − 6)',['Primer el parèntesi: 15 − 6 = 9.','Després: 8 × 9 = 72.'],'72')}]);
t.num('Quantes caselles hi ha en total?',24,'4 files de 6: 4 × 6 = 24. També 6 × 4 = 24 (commutativa).',{fig:'graella'});
t.test('Quina propietat diu que 4 × 6 = 6 × 4?',['Commutativa','Associativa','Distributiva'],'Canviar l\'ordre dels factors → commutativa.',{fig:'graella'});
t.test('Quina propietat diu que 2 × (3 × 6) = (2 × 3) × 6?',['Associativa','Commutativa','Distributiva'],'Canviar com s\'agrupen → associativa.');
t.test('Quina propietat diu que 8 × (5 + 2) = 8 × 5 + 8 × 2?',['Distributiva','Commutativa','Associativa'],'Multiplicar per cada terme de la suma → distributiva.');
t.test('Quina expressió és igual que 3 × (4 + 7)?',['3 × 4 + 3 × 7','3 × 4 + 7','3 + 4 × 7','3 × 4 × 7'],'Propietat distributiva: 3 × 4 + 3 × 7 = 12 + 21 = 33');
for(const e of['3 × (5 + 8)','4 × (6 + 9)','2 × (12 − 7)','8 × (15 − 6)','(2 + 8) × 9','(5 + 6) × 11','(20 − 12) × 7','(9 − 6) × 15','4 × (18 + 26)','(45 − 39) × 11','(12 × 5) × 6','8 × (5 × 14)','28 × (12 × 5)'])t.calc(e);
t.num('Com calcularies ràpid 5 × 14 × 2? Calcula-ho.',140,'Canvia l\'ordre: 5 × 2 × 14 = 10 × 14 = 140');
t.num('En un armari hi ha 3 caixes. Cada caixa té 4 bosses amb 5 cintes. Quantes cintes hi ha?',3*4*5,'3 × (4 × 5) = 3 × 20 = 60');
t.num('Júlia fa 5 gerros. En cada gerro fica 9 roses i 6 margarides. Quantes flors hi ha en total?',(9+6)*5,'(9 + 6) × 5 = 15 × 5 = 75');
t.num('Hi ha 6 cistelles. Cada una té 8 pomes roges i 5 verdes. Quantes pomes roges més que verdes hi ha?',6*(8-5),'6 × (8 − 5) = 6 × 3 = 18. Compte: és 8 − 5, no 5 − 8.');
t.num('Un edifici té 7 plantes amb 8 habitatges per planta. Quants habitatges té?',7*8,'7 × 8 = 56');
t.vf('Si cada un dels 56 veïns paga 84 €, tenen prou per a una reforma de 5.000 €.',false,'56 × 84 = 4.704 €, no arriba a 5.000 €.');
t.part('x4','Operacions combinades',[
 {h:'L\'ordre'},{li:['1r Les operacions dins dels parèntesis.','2n Les multiplicacions, d\'esquerra a dreta.','3r Les sumes i les restes, d\'esquerra a dreta.']},
 {h:'Exemples'},{w:X.pas('9 × 3 − 4 × 6',['Primer les multiplicacions: 9 × 3 = 27 i 4 × 6 = 24. Queda 27 − 24.','Després la resta: 27 − 24 = 3.'],'3')},{w:X.pas('3 × 2 + (8 − 4) − 1',['Parèntesi: 8 − 4 = 4. Queda 3 × 2 + 4 − 1.','Multiplicació: 3 × 2 = 6. Queda 6 + 4 − 1.','Sumes i restes d\'esquerra a dreta: 6 + 4 = 10 i 10 − 1 = 9.'],'9')},
 {p:'Compte: els parèntesis canvien el resultat! 8 + 5 − 3 × 4 dona 1, però 8 + (5 − 3) × 4 dona 16.'}]);
for(const e of['5 × 3 − 6 × 2','9 + 6 × 5 − 26','15 − (8 + 4) + 2 × 6','12 − 4 × (5 − 3)','(8 + 3) × 2 − 3 × (6 − 3) + 1','2 × (4 + 7) + 3','4 × 8 − 5 × 3','90 − 9 × (2 + 7)','12 × (23 − 7)','4 × 6 − 3 × 5','19 + 2 × (3 + 2)','18 − 3 × (9 − 6)','(5 + 3) × 2 + 4 − 2 × (10 − 2)','3 + 7 × (6 − 4) − 6 + 7','8 + 5 − 3 × 4','8 + (5 − 3) × 4'])t.calc(e);
t.vf('9 × 5 × 4 − 10 = 19',false,'9 × 5 × 4 = 180 (no 9 + 20). 180 − 10 = 170.');
t.vf('12 − 4 + 5 × 3 = 23',true,'5 × 3 = 15; 12 − 4 = 8; 8 + 15 = 23. Està ben resolta.');
t.vf('8 − 3 × 2 + 6 × 4 = 34',false,'Primer les multiplicacions: 8 − 6 + 24 = 26 (no es pot fer 8 − 3 primer).');
t.num('Troba el número que falta: 5 × ☐ − 8 = 17',5,'5 × ☐ ha de ser 25 → ☐ = 5');
t.num('Troba el número que falta: (4 + 3) × ☐ − 4 = 10',2,'7 × ☐ = 14 → ☐ = 2');
t.num('Troba el número que falta: (15 − ☐) × 2 = 18',6,'15 − ☐ = 9 → ☐ = 6');
t.num('Troba el número que falta: (9 − ☐) × 8 = 56',2,'9 − ☐ = 7 → ☐ = 2');
t.test('Xavier omple 3 caixes de 7 kg de tomaques i un sac de 24 kg. Quina operació calcula els quilos?',['3 × 7 + 24','24 − 7 − 3','24 − 3 × 7'],'3 caixes de 7 kg = 3 × 7; més el sac: + 24 = 45 kg');
t.num('Samuel tenia 24 €. Es gasta 7 € i 3 €. Quants diners li queden?',24-7-3,'24 − 7 − 3 = 14 €',{u:'€'});
t.num('Tens 8 € a la vidriola. Treus 3 monedes de 2 € i després hi tornes a ficar 1 €. Quants euros hi ha ara?',8-3*2+1,'8 − 3 × 2 + 1 = 8 − 6 + 1 = 3 €',{u:'€'});
t.num('En una parcel·la hi ha 7 fileres de 15 pins, 8 fileres de 21 xops i 3 fileres de 8 castanyers. Quants arbres hi ha?',7*15+8*21+3*8,'7 × 15 + 8 × 21 + 3 × 8 = 105 + 168 + 24 = 297');
t.part('x5','Histogrames i problemes',[
 {h:'Histogrames'},{p:'Un histograma és un gràfic de barres juntes. Cada barra és un grup (per exemple, edats de 6 a 8 anys) i la seua altura diu quantes persones hi ha en el grup.'},
 {p:'En el gràfic del bàsquet, una xiqueta de 12 anys està en el grup «de 12 a 14». Així, el grup «de 6 a 8» té els de 6 i 7 anys, i qui té 8 anys va al grup «de 8 a 10».'},
 {h:'Problemes amb multiplicacions'},{li:['Llig bé i busca les dades.','Pensa quina operació necessites.','Escriu l\'operació, calcula i contesta amb una frase.']}]);
t.num('Quants estudiants hi ha en el grup de 6 a 8 anys?',bq[1],'La barra de «De 6 a 8» arriba a 6.',{fig:'basquet'});
t.num('Un estudiant té 9 anys. Quants estudiants hi ha a la seua classe?',bq[2],'9 anys → grup «de 8 a 10», que té 8 estudiants.',{fig:'basquet'});
t.num('Quants estudiants tenen menys de 8 anys?',bq[0]+bq[1],'Grups de 4 a 6 i de 6 a 8: 7 + 6 = 13',{fig:'basquet'});
t.vf('Amb el gràfic podem saber quants estudiants tenen exactament 7 anys.',false,'No: el gràfic només diu que n\'hi ha 6 de 6 i 7 anys junts.',{fig:'basquet'});
t.num('Quants estudiants hi ha en total a les classes de bàsquet?',bq.reduce((a,b)=>a+b),'7 + 6 + 8 + 7 + 5 = 33',{fig:'basquet'});
t.test('En quin grup d\'estatura hi ha més persones?',['De 160 a 170 cm','Menys de 160 cm','De 170 a 180 cm','Més de 190 cm'],'La barra més alta és la de 160 a 170 cm (15 persones).',{fig:'estatura'});
t.test('En quin grup d\'estatura hi ha menys persones?',['Més de 190 cm','Menys de 160 cm','De 180 a 190 cm','De 170 a 180 cm'],'La barra més baixa és la de més de 190 cm (2 persones).',{fig:'estatura'});
t.num('Quantes persones mesuren més de 160 cm?',es[1]+es[2]+es[3]+es[4],'15 + 10 + 6 + 2 = 33',{fig:'estatura'});
t.num('Quantes persones hi ha en total?',es.reduce((a,b)=>a+b),'7 + 15 + 10 + 6 + 2 = 40',{fig:'estatura'});
t.num('Hi ha 28 contenidors de plàstic. Quants quilos de plàstic s\'han reciclat en total?',375*28,'375 × 28 = 10.500 kg',{fig:'contenidors',u:'kg',w:X.mul(375,28)});
t.num('Hi ha 32 contenidors de cartó. Quants quilos de cartó en total?',240*32,'240 × 32 = 7.680 kg',{fig:'contenidors',u:'kg',w:X.mul(240,32)});
t.num('Hi ha 19 contenidors de vidre. Quants quilos de vidre en total?',450*19,'450 × 19 = 8.550 kg',{fig:'contenidors',u:'kg',w:X.mul(450,19)});
t.num('Un camió porta 156 caixes de 35 kg de taronges. Quants quilos són?',156*35,'156 × 35 = 5.460 kg',{u:'kg',w:X.mul(156,35)});
t.num('I 105 caixes de 12 kg de maduixes, quants quilos són?',105*12,'105 × 12 = 1.260 kg',{u:'kg',w:X.mul(105,12)});
t.vf('El camió (límit 15.000 kg) pot portar les 156 caixes de 35 kg i les 105 caixes de 12 kg.',true,'5.460 + 1.260 = 6.720 kg, menys de 15.000 kg. Sí que pot.');
t.num('A una prestatgeria hi ha 117 contes i 62 còmics menys que contes. Quants llibres hi ha?',117+(117-62),'Còmics: 117 − 62 = 55. Total: 117 + 55 = 172',{});
t.num('Un forn ha cuit 275 fogasses: 128 multicereals i 89 de sègol. Quantes són d\'altres tipus?',275-128-89,'275 − 128 − 89 = 58');
t.num('Elionor fa un jersei amb 7 cabdells blaus, 5 grocs i 3 verds. Cada cabdell pesa 50 g. Quants grams pesa el jersei?',(7+5+3)*50,'(7 + 5 + 3) × 50 = 15 × 50 = 750 g',{u:'g'});
fs.writeFileSync(path.join(OUT,'tema3.json'),JSON.stringify(t,null,0));}
console.log('fet');
process.env.LECCIONS_PATCH='1';require('./leccions.js');
process.env.LECCIONS_PATCH='1';require('./reserva.js');

// Ejemplos resueltos paso a paso («w») para el resumen, las lecciones, «Recorda» y la corrección de las preguntas.
// Forma: {op:'437 × 4', col:[437,4] (cuenta en columna, opcional), pasos:['...'], res:'1.748', fi:'texto final' (opcional)}
// La app los dibuja igual en todos los temas: operación arriba, cuenta en columna, pasos numerados y resultado destacado.
// Las multiplicaciones se generan aquí con los resultados calculados (no se escriben a mano).
const fmt=n=>{const s=String(Math.abs(n));const r=s.length>3?s.replace(/\B(?=(\d{3})+(?!\d))/g,'.'):s;return (n<0?'-':'')+r};
const ev=e=>Function('return ('+e.replace(/×/g,'*').replace(/−/g,'-').replace(/\./g,'')+')')();
const POS=['Unitats','Desenes','Centenes','Unitats de miler','Desenes de miler','Centenes de miler'];

// Multiplicación por una cifra, con las llevadas explicadas
function mul1(a,b){const d=String(a).split('').reverse().map(Number);let c=0;const pasos=[];
  d.forEach((x,k)=>{const p=b*x,t=p+c,last=k===d.length-1;
    let s=`${POS[k]}: ${b} × ${x} = ${p}`;if(c)s+=`, més ${c} que portava: ${p} + ${c} = ${t}`;
    s+=last?`. Escric ${t}.`:t>=10?`. Escric ${t%10} i me'n porte ${Math.floor(t/10)}.`:`. Escric ${t}.`;
    pasos.push(s);c=last?0:Math.floor(t/10)});
  return {op:`${fmt(a)} × ${b}`,col:[a,b],pasos,res:fmt(a*b)}}

// Multiplicación por dos cifras: unidades, decenas (corrida un lugar) y suma
function mul2(a,b){const u=b%10,dd=Math.floor(b/10),p1=a*u,p2=a*dd;
  return {op:`${fmt(a)} × ${b}`,col:[a,b],pasos:[
    `Multiplica per les unitats (${u}): ${fmt(a)} × ${u} = ${fmt(p1)}.`,
    `Multiplica per les desenes (${dd}): ${fmt(a)} × ${dd} = ${fmt(p2)}. Escriu-ho davall, un lloc a l'esquerra (deixa un buit a la dreta).`,
    `Suma les dues files: ${fmt(p1)} + ${fmt(p2*10)} = ${fmt(a*b)}.`],res:fmt(a*b)}}

// Zeros al final: se tapan, se multiplica y se añaden
function zeros(a,b){const za=(String(a).match(/0+$/)||[''])[0].length,zb=(String(b).match(/0+$/)||[''])[0].length,n=za+zb;
  const A=a/10**za,B=b/10**zb,z=n===1?'el zero':`els ${n} zeros`;
  return {op:`${fmt(a)} × ${fmt(b)}`,pasos:[`Tapa ${z}: ${fmt(A)} × ${fmt(B)} = ${fmt(A*B)}.`,`Afig ${z} al final: ${fmt(a*b)}.`],res:fmt(a*b)}}

// La forma adecuada para una multiplicación a × b
function mul(a,b){if(a<b)[a,b]=[b,a];if(b%10===0||(a%10===0&&b<10&&a>=100))return zeros(a,b);return b<10?mul1(a,b):b<100?mul2(a,b):null}

// Ejemplo escrito a mano: se comprueba que el resultado es el de la operación (salvo estimaciones, con fi)
function pas(op,pasos,res,fi){if(!fi&&ev(op)!==ev(res))throw new Error(`exemple mal calculat: ${op} ≠ ${res}`);return {op,pasos,res,...(fi?{fi}:{})}}

module.exports={mul,mul1,mul2,zeros,pas,fmt,ev};

// Preguntas que se quedan en «Practicar», examen y progreso: unas 16 por parte en medi y unas 8 en mates , cubriendo todos los conceptos.
// Las demás se marcan r:1 (reserva): siguen en el JSON (su progreso se conserva) pero no salen.
// Primera selección el 8/12/2026 (unas 8 por parte). 9/12/2026: en Coneixement del medi, banco de unas 16 por parte para no repetir
// preguntas el mismo día (exámenes iguales: 3 por parte y 15; la práctica lleva todas las no vistas hoy), solo con preguntas ya escritas de los apuntes y sin casi-duplicadas.
// Mates se queda con unas 8 por parte (decidido por la madre). Un tema sin entrada aquí usa todas sus preguntas.
// Uso: node tools/reserva.js   (gen-mates.js lo ejecuta al final). Si añades preguntas a un tema de esta lista, añade sus ids aquí.
const fs=require('fs'),path=require('path');
const K={
 'romans':{r1:'01,02,03,04,05,06,07,08,09,10,11,13,14,15,16,17',r2:'01,02,03,04,05,06,07,08,09,10,11,12,13,14,15',r3:'01,02,03,04,05,06,08,09,10,11,12,13,14,15,16,17',r4:'02,03,04,05,06,08,09,11,12,13,17,18,22,23,24,25',r5:'01,02,03,04,05,06,07,08,09,10,13,14,15,18,20,21'},
 'mates-tema1':{n1:'01,02,04,11,13,14,21,23',n2:'01,06,09,12,14,20,26,28',n3:'01,05,14,15,23,28,30,31',n4:'02,03,04,05,06,09,10'},
 'mates-tema2':{s1:'01,02,03,12,15,17,18,20',s2:'07,08,16,17,18,20,22,24',s3:'05,09,12,14,15',s4:'01,03,05,07,08,09,10,12'},
 'valencia-sa2':{e2:'01,02,03,04,05,06,07,08,09,10,12,13,14,15,17',e3:'01,02,03,04,05,06,07,08,09,10,11,12,13,14,17',e4:'01,02,03,04,05,06,07,08,09,10,11,12,13,14,15,16',e5:'01,02,03,04,05,06,07,08,09,10,11,12,14,15,16,17'},
 'castellano-sa1':{c1:'01,02,03,04,05,06,07,08,09,10,11,12,13,14,15,17',c2:'01,02,03,04,05,06,07,09,10,11,12,13,14,15,16,17,18,19,20,22',c3:'01,02,03,04,05,06,07,08,09,10,11,13,14,15,16,17,18',c4:'01,02,03,04,05,06,07,08,09,10,11,12,13,14,15,16,17,18,19,20',c5:'01,02,03,04,05,06,07,08,09,10,11,12,13,14,15,16,17'},
 'castellano-sa2':{d1:'01,02,03,04,05,06,07,08,09,10,11,12,13,14,15,16',d2:'01,02,03,04,05,06,07,08,09,10,11,12,13,14,15,17,18',d3:'01,02,03,04,05,06,07,08,09,10,11,12,13,14,15,17,18,19',d4:'01,02,03,04,05,06,07,08,09,10,11,12,13,14,15,16,17,18,19,20',d5:'01,02,03,04,05,06,07,08,09,10,11,13,14,15,16,17,18,19,20'},
 'mates-tema3':{x1:'01,02,03,23,27',x2:'02,03,08,14,16,18',x3:'01,02,03,04,05,06,19,21',x4:'04,15,16,18,20,24',x5:'01,02,04,07,08,18'}};
const keep={};for(const t in K){keep[t]=new Set();for(const p in K[t])for(const n of K[t][p].split(','))keep[t].add(p+'-'+n)}
module.exports=keep;
if(require.main===module||process.env.LECCIONS_PATCH){
  const root=path.join(__dirname,'..');const idx=JSON.parse(fs.readFileSync(path.join(root,'temes/index.json'),'utf8'));
  for(const t of idx){if(!keep[t.id])continue;const f=path.join(root,t.fitxer);const d=JSON.parse(fs.readFileSync(f,'utf8'));
    const ids=new Set(d.preguntes.map(q=>q.id));for(const k of keep[t.id])if(!ids.has(k))throw new Error('id inexistente '+k);
    for(const q of d.preguntes){if(keep[t.id].has(q.id))delete q.r;else q.r=1}
    fs.writeFileSync(f,JSON.stringify(d,null,f.includes('matematiques')?0:1));
    const n=d.preguntes.filter(q=>!q.r).length;console.log('reserva →',t.id,n,'de',d.preguntes.length,'en uso')}}

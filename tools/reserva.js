// Preguntas que se quedan en «Practicar», examen y progreso (la mitad aprox. de cada tema, cubriendo todos los conceptos).
// Las demás se marcan r:1 (reserva): siguen en el JSON (su progreso se conserva) pero no salen.
// Se eligieron el 8/12/2026 priorizando las que ya había contestado. Un tema sin entrada aquí usa todas sus preguntas.
// Uso: node tools/reserva.js   (gen-mates.js lo ejecuta al final). Si añades preguntas a un tema de esta lista, añade sus ids aquí.
const fs=require('fs'),path=require('path');
const K={
 'romans':{r1:'01,05,06,08,10,12,13,15,16,17,18',r2:'01,02,03,04,06,08,09,11,12,13,14,16',r3:'01,02,03,06,07,09,10,11,12,13,14,15,16',
  r4:'03,04,07,08,09,11,12,15,16,17,19,20,21,22,23,24',r5:'01,02,03,04,05,06,07,08,10,12,15,16,18,20'},
 'mates-tema1':{n1:'01,02,04,05,08,09,11,13,14,16,19,20,21,23',n2:'01,04,06,09,10,12,14,15,16,17,20,21,25,26,28,29',
  n3:'01,02,03,05,06,08,12,13,14,15,18,21,23,26,28,30,31,32',n4:'02,03,04,05,06,08,09,10,12'},
 'mates-tema2':{s1:'01,02,03,04,09,12,14,15,17,18,20',s2:'01,05,06,07,08,10,12,15,16,17,18,20,22,24',s3:'01,05,07,09,10,12,13,14,15,17',s4:'01,03,05,07,08,09,10,12,13,14'},
 'mates-tema3':{x1:'01,02,03,04,14,15,17,22,23,26,27',x2:'02,03,04,06,08,09,11,12,13,14,16,18',x3:'01,02,03,04,05,06,08,09,10,12,18,19,21,23,24',
  x4:'02,03,04,14,15,16,17,18,20,21,24,25,27',x5:'01,02,04,07,08,10,13,14,15,16,18'}};
const keep={};for(const t in K){keep[t]=new Set();for(const p in K[t])for(const n of K[t][p].split(','))keep[t].add(p+'-'+n)}
module.exports=keep;
if(require.main===module||process.env.LECCIONS_PATCH){
  const root=path.join(__dirname,'..');const idx=JSON.parse(fs.readFileSync(path.join(root,'temes/index.json'),'utf8'));
  for(const t of idx){if(!keep[t.id])continue;const f=path.join(root,t.fitxer);const d=JSON.parse(fs.readFileSync(f,'utf8'));
    const ids=new Set(d.preguntes.map(q=>q.id));for(const k of keep[t.id])if(!ids.has(k))throw new Error('id inexistente '+k);
    for(const q of d.preguntes){if(keep[t.id].has(q.id))delete q.r;else q.r=1}
    fs.writeFileSync(f,JSON.stringify(d,null,f.includes('matematiques')?0:1));
    const n=d.preguntes.filter(q=>!q.r).length;console.log('reserva →',t.id,n,'de',d.preguntes.length,'en uso')}}

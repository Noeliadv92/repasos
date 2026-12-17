// Comprueba las reglas de Firebase (tools/firestore.rules) con el emulador, sin tocar los datos de verdad.
// Uso (necesita Java y red para npm), desde una carpeta vacía fuera del repo:
//   npm i firebase-tools@14 @firebase/rules-unit-testing firebase
//   cp <repo>/tools/firestore.rules <repo>/tools/probar-reglas.mjs .
//   echo '{"firestore":{"rules":"firestore.rules"},"emulators":{"firestore":{"port":8080},"ui":{"enabled":false}}}' > firebase.json
//   npx firebase emulators:exec --only firestore --project demo-seg "node probar-reglas.mjs"
import {initializeTestEnvironment,assertFails,assertSucceeds} from '@firebase/rules-unit-testing';
import {doc,setDoc,getDoc,getDocs,collection,addDoc,deleteDoc} from 'firebase/firestore';
import fs from 'fs';
const ADM='M6RROiSxi6bpecliEqyr8XBoYAa2',D='@noeliadv92.github.io',MAMA='mama-test';/* nombre inventado: las reglas solo miran el uid de la madre */
const env=await initializeTestEnvironment({projectId:'demo-seg',firestore:{rules:fs.readFileSync('firestore.rules','utf8'),host:'127.0.0.1',port:8080}});
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();
  await setDoc(doc(d,'usuaris/otro'),{u:'otro',t:1});await setDoc(doc(d,'usuaris/otro/temes/t1'),{tema:'t1',p:{},ses:{},t:1});
  await setDoc(doc(d,'usuaris/'+ADM),{u:MAMA,t:1})});
const nino=env.authenticatedContext('nino1',{email:'zorro-27'+D}).firestore();
const anon=env.unauthenticatedContext().firestore();
const adm=env.authenticatedContext(ADM,{email:MAMA+D}).firestore();
const T={tema:'x',p:{},ses:[],t:1},now=Date.now();
const casos=[
  // Contenido: nadie puede crear temas, asignaturas ni preguntas en la base de datos
  ['Niño crea un tema',()=>setDoc(doc(nino,'temes/x'),T),false],
  ['Niño crea una pregunta',()=>setDoc(doc(nino,'preguntes/x'),{a:1}),false],
  ['Niño crea una asignatura',()=>setDoc(doc(nino,'assignatures/x'),{a:1}),false],
  ['Niño guarda otra cosa dentro de su progreso',()=>setDoc(doc(nino,'usuaris/nino1/temes/x'),{tema:'x',preguntes:[]}),false],
  ['Sin usuario, crea un tema',()=>setDoc(doc(anon,'temes/y'),T),false],
  ['La madre tampoco crea temas en la base (van por el repositorio)',()=>setDoc(doc(adm,'temes/x'),T),false],
  // Datos de otros
  ['Niño escribe el progreso de otro niño',()=>setDoc(doc(nino,'usuaris/otro/temes/x'),T),false],
  ['Niño escribe el progreso de la madre',()=>setDoc(doc(nino,`usuaris/${ADM}/temes/x`),T),false],
  ['Niño cambia el nombre de la madre',()=>setDoc(doc(nino,`usuaris/${ADM}`),{u:'hack',t:1}),false],
  ['Niño lee el progreso de otro niño',()=>getDoc(doc(nino,'usuaris/otro/temes/t1')),false],
  ['Niño ve la lista de usuarios',()=>getDocs(collection(nino,'usuaris')),false],
  ['Niño lee el registro',()=>getDocs(collection(nino,'registre')),false],
  ['Niño borra el progreso de otro',()=>deleteDoc(doc(nino,'usuaris/otro/temes/t1')),false],
  ['Niño apunta una entrada a nombre de otro',()=>addDoc(collection(nino,'registre'),{uid:'otro',u:'otro',ev:'entrada',t:now}),false],
  ['Niño se pone un campo «admin»',()=>setDoc(doc(nino,'usuaris/nino1'),{u:'zorro-27',admin:true}),false],
  ['Sin usuario, lee progreso',()=>getDoc(doc(anon,'usuaris/otro/temes/t1')),false],
  // Nombres: cada uno sale con su propio usuario
  ['Niño se pone el nombre de la madre',()=>setDoc(doc(nino,'usuaris/nino1'),{u:MAMA,t:1}),false],
  ['Niño se pone el nombre de otro niño',()=>setDoc(doc(nino,'usuaris/nino1'),{u:'otro',t:1}),false],
  ['Niño apunta una entrada con el nombre de la madre',()=>addDoc(collection(nino,'registre'),{uid:'nino1',u:MAMA,ev:'entrada',t:now}),false],
  // Basura y tamaños (17/12/2026)
  ['Niño se pone un nombre con símbolos',()=>setDoc(doc(env.authenticatedContext('nino2',{email:'<b>x'+D}).firestore(),'usuaris/nino2'),{u:'<b>x',t:1}),false],
  ['Niño guarda un tema con nombre raro',()=>setDoc(doc(nino,'usuaris/nino1/temes/<img>'),{tema:'<img>',p:{},ses:[],t:1}),false],
  ['Niño guarda texto en vez de progreso',()=>setDoc(doc(nino,'usuaris/nino1/temes/x'),{tema:'x',p:'basura',ses:[],t:1}),false],
  ['Niño guarda 1001 respuestas en un tema',()=>setDoc(doc(nino,'usuaris/nino1/temes/x'),{tema:'x',p:Object.fromEntries(Array.from({length:1001},(_,i)=>['q'+i,{ok:1}])),ses:[],t:1}),false],
  ['Niño guarda 401 sesiones',()=>setDoc(doc(nino,'usuaris/nino1/temes/x'),{tema:'x',p:{},ses:Array.from({length:401},(_,i)=>({t:i})),t:1}),false],
  ['Niño guarda la fecha como texto',()=>setDoc(doc(nino,'usuaris/nino1/temes/x'),{tema:'x',p:{},ses:[],t:'ayer'}),false],
  // Lo que sí tiene que funcionar
  ['Niño guarda un tema lleno (130 respuestas y 400 sesiones)',()=>setDoc(doc(nino,'usuaris/nino1/temes/mates-tema3'),{tema:'mates-tema3',p:Object.fromEntries(Array.from({length:130},(_,i)=>['q'+i,{ok:1,ko:0,t:now}])),ses:Array.from({length:400},(_,i)=>({t:now-i,m:'test',ok:1,n:1})),t:now}),true],
  ['Niño con punto y guion bajo en el nombre',()=>setDoc(doc(env.authenticatedContext('nino3',{email:'zorro.27_b'+D}).firestore(),'usuaris/nino3'),{u:'zorro.27_b',t:now}),true],
  ['Niño guarda su progreso',()=>setDoc(doc(nino,'usuaris/nino1/temes/x'),T),true],
  ['Niño guarda su nombre',()=>setDoc(doc(nino,'usuaris/nino1'),{u:'zorro-27',t:1}),true],
  ['Niño apunta su entrada',()=>addDoc(collection(nino,'registre'),{uid:'nino1',u:'zorro-27',ev:'entrada',t:now}),true],
  ['Niño borra su progreso',()=>deleteDoc(doc(nino,'usuaris/nino1/temes/x')),true],
  ['La madre lee el progreso de un niño',()=>getDoc(doc(adm,'usuaris/otro/temes/t1')),true],
  ['La madre ve la lista de usuarios',()=>getDocs(collection(adm,'usuaris')),true],
  ['La madre pasa progreso a otro usuario',()=>setDoc(doc(adm,'usuaris/otro/temes/t2'),{tema:'t2',p:{},ses:[],t:1}),true],
  ['La madre guarda su nombre',()=>setDoc(doc(adm,`usuaris/${ADM}`),{u:MAMA,t:1}),true],
];
let mal=0;
for(const[n,f,ok]of casos){try{await(ok?assertSucceeds:assertFails)(f());console.log('✓',n,ok?'→ permitido':'→ bloqueado')}
  catch(e){mal++;console.log('✗',n,'(esperado:',ok?'permitido)':'bloqueado)')}}
await env.cleanup();console.log(mal?`${mal} casos mal`:`Todo correcto (${casos.length} casos)`);process.exit(mal?1:0);

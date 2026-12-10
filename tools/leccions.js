// Lecciones cortas tipo Duolingo: se muestran en «Practicar» al empezar cada parte.
// Pasos: info {i:emoji, h:título, p:texto, ex:[líneas de ejemplo], fig:clave de figura del tema}
//        pregunta {t:'vf', q, c:true|false, e} · {t:'test', q, o:[...], c:índice, e} · {t:'num', q, a:'1.234', e}
// Uso: node tools/leccions.js   (gen-mates.js también lo ejecuta al final). Escribe part.leccio en cada tema.
const fs=require('fs'),path=require('path');
const X=require('./exemples.js');
const L={
'romans':{
 r1:[
  {i:'🏛️',h:"L'antiga Roma",p:"La història de l'antiga Roma comença l'any 753 aC, quan es funda la ciutat, i acaba l'any 476 dC, amb la fi de l'Imperi Romà.",ex:['aC = abans de Crist','dC = després de Crist']},
  {t:'test',q:'Què vol dir dC?',o:['Després de Crist','Abans de Crist','Dia de Crist'],c:0,e:'aC és «abans de Crist» i dC és «després de Crist».'},
  {i:'🌊',h:'Un imperi molt gran',p:"L'Imperi Romà estava al voltant del mar Mediterrani, que els romans anomenaven Mare Nostrum, «el nostre mar». Abans que arribaren els romans, a la nostra terra hi vivien els ibers."},
  {t:'vf',q:'Abans que arribaren els romans, a la nostra terra hi vivien els ibers.',c:true,e:'Sí: els ibers vivien ací abans dels romans.'},
  {i:'🐺',h:'Ròmul i Rem',p:'Segons la llegenda, dos germans bessons van ser abandonats en una cistella al riu. Una lloba els va cuidar i després un pastor els va criar. De grans, Ròmul va fundar Roma i en va ser el primer rei.'},
  {t:'test',q:'Qui va cuidar Ròmul i Rem quan eren menuts?',o:['Una lloba','Un rei','Una àguila'],c:0,e:'Una lloba els donava calor i menjar.'},
  {i:'🌋',h:'Pompeia',p:"L'any 79 dC, el volcà Vesuvi va entrar en erupció i la ciutat de Pompeia va quedar colgada de cendra en un sol dia. La gent no va morir per la lava, sinó pels gasos calents, el fum i la cendra."},
  {i:'🎁',h:'Què ens van deixar?',ex:["El llatí, d'on ve el valencià",'Els números romans','Ciutats unides per calçades (camins de pedra)','Molts costums']}],
 r2:[
  {i:'🛡️',h:'Els legionaris',p:"Els soldats romans s'anomenaven legionaris. S'agrupaven en legions de uns 6.000 homes i s'entrenaven durament."},
  {t:'num',q:'Quants homes tenia, més o menys, una legió?',a:'6.000',e:'Cada legió tenia uns 6.000 homes.'},
  {i:'⚔️',h:"L'equip del legionari",p:'Casc, armadura, escut, espasa, daga, javelina (una llança per a llançar), gambera (protegia la cama), sandàlies, motxilla i pic (una eina per a cavar).'},
  {t:'test',q:'Què és la javelina?',o:['Una llança per a llançar','Una protecció per a la cama','Una eina per a cavar'],c:0,e:'La gambera protegia la cama i el pic servia per a cavar.'},
  {i:'⛺',h:'El campament',p:"Sempre el construïen igual: dos carrers principals que s'encreuaven al mig.",ex:['Fossat → una rasa al voltant','Palissada → una tanca de troncs','Torres de vigilància','Tendes dels legionaris i dels oficials']},
  {t:'vf',q:'La palissada és una tanca de troncs de fusta.',c:true,e:'El fossat és la rasa; la palissada, la tanca de troncs.'},
  {i:'🪨',h:'Les màquines de guerra',ex:['Ariet → enderrocar portes i murs','Catapulta → llançar pedres',"Torre d'assalt → assaltar les muralles",'Ballesta → llançar fletxes molt ràpid']}],
 r3:[
  {i:'🎭',h:'El teatre',p:'Es representaven tragèdies i comèdies. Els actors portaven màscares i un calçat amb plataforma per a paréixer més alts.',ex:['Escena → on actuaven els actors','Orquestra → el cor i els músics','Grades → on seia el públic']},
  {t:'test',q:'On seia el públic al teatre?',o:['A les grades',"A l'escena","A l'orquestra"],c:0,e:"A l'escena actuaven els actors i a l'orquestra hi havia el cor i els músics."},
  {i:'🐎',h:'El circ',p:"Al circ romà es feien curses de carros, molt ràpides i perilloses, simulacres de batalles i acrobàcies amb cavalls. No s'assembla al circ d'ara."},
  {t:'vf',q:"Al circ romà hi havia malabaristes i mags, com al circ d'ara.",c:false,e:'Al circ romà es feien curses de carros, simulacres de batalles i acrobàcies amb cavalls.'},
  {i:'🏟️',h:"L'amfiteatre",p:"Tenia forma ovalada o circular. Al centre hi havia l'arena i al voltant, les grades. Davall de l'arena hi havia galeries amb animals i decorats. S'hi feien combats de gladiadors."},
  {t:'test',q:"Què es feia a l'amfiteatre?",o:['Combats de gladiadors','Curses de carros','Comèdies i tragèdies'],c:0,e:'Les curses eren al circ i les comèdies, al teatre.'},
  {i:'🏠',h:'Les cases',ex:['Domus → casa gran amb pati dels rics','Insulae → edificis on vivien moltes famílies humils'],p:'Les insulae eren barates i perilloses. Els més pobres vivien als pisos més alts.'}],
 r4:[
  {i:'👥',h:'La societat romana',ex:['Patricis → lliures i rics','Plebeus → lliures: artesans, comerciants i llauradors',"Esclaus → eren propietat d'un amo"]},
  {t:'test',q:'Qui eren els plebeus?',o:['Persones lliures: artesans, comerciants i llauradors','Persones lliures i riques',"Persones que eren propietat d'un amo"],c:0,e:'Els patricis eren els rics i els esclaus eren propietat d\'un amo.'},
  {i:'👩',h:'Les dones',p:'Les dones romanes no podien votar ni ocupar càrrecs públics. Depenien del pare i, quan es casaven, del marit. Les vestals cuidaven el foc sagrat de la deessa Vesta.'},
  {i:'👘',h:'La roba',ex:['Túnica','Toga → dels homes','Stola → vestit llarg de les dones','Palla → mantell de les dones','Sandàlies']},
  {t:'test',q:'Què era la stola?',o:['El vestit llarg de les dones','El mantell dels homes','Un calçat'],c:0,e:'La stola era el vestit llarg de les dones; la palla, el seu mantell.'},
  {i:'🗣️',h:'El llatí',p:'Els romans parlaven llatí, i el valencià ve del llatí. Cinc dies de la setmana tenen nom romà:',ex:['Dilluns → la Lluna','Dimarts → Mart','Dimecres → Mercuri','Dijous → Júpiter','Divendres → Venus']},
  {i:'🪙',h:'Els diners',ex:['1 auri = 25 denaris','1 denari = 4 sestercis','1 auri = 100 sestercis']},
  {t:'num',q:'Quants denaris són 2 auris?',a:'50',e:'25 + 25 = 50 denaris.'}],
 r5:[
  {i:'⚡',h:'Molts déus',p:'Els romans eren politeistes: creien en molts déus. Molts eren déus grecs amb un altre nom.',ex:['Júpiter → cel i tro, rei dels déus','Juno → matrimoni','Minerva → saviesa','Diana → caça i boscos','Neptú → mar','Ceres → agricultura','Mart → guerra']},
  {t:'test',q:'Qui era el déu del mar?',o:['Neptú','Mart','Júpiter'],c:0,e:'Neptú, amb el seu trident.'},
  {i:'🦉',h:'Com els reconeixem',ex:['Júpiter → raig i ceptre','Juno → paó i magrana','Minerva → mussol, casc i escut','Diana → cérvol, arc i fletxes','Neptú → trident','Ceres → espigues i torxa','Mart → casc, escut i llança']},
  {i:'🏛️',h:'Els temples',p:'Allí feien ofrenes als déus.',ex:['Podi → la base alta','Escalinata → les escales','Columnes','Frontó → la part triangular de dalt']},
  {t:'test',q:'Com es diu la part triangular de dalt del temple?',o:['Frontó','Podi','Escalinata'],c:0,e:'El podi és la base i l\'escalinata, les escales.'},
  {i:'🐦',h:'Els àugurs',p:"Els romans eren supersticiosos. Abans d'una decisió important consultaven els àugurs, sacerdots que observaven el vol de les aus i altres senyals del cel."},
  {t:'vf',q:'Els àugurs feien prediccions mirant el vol de les aus.',c:true,e:'Sí, i altres senyals del cel.'}]},
'mates-tema1':{
 n1:[
  {i:'🔢',h:'Milers i desenes de miler',ex:['1 UM = 10 C = 1.000 U','1 DM = 10 UM = 10.000 U'],p:'10.000 es llig «deu mil».'},
  {t:'num',q:'Quantes unitats són 1 DM?',a:'10.000',e:'1 DM = 10.000 U.'},
  {i:'🧩',h:'Descompondre',ex:['15.368 = 1 DM + 5 UM + 3 C + 6 D + 8 U','= 10.000 + 5.000 + 300 + 60 + 8']},
  {t:'test',q:'En 15.368, quina és la xifra de les UM?',o:['5','1','3'],c:0,e:'1 DM, 5 UM, 3 C, 6 D, 8 U.'},
  {i:'⚖️',h:'Comparar números',p:"Si tenen les mateixes xifres, compara d'esquerra a dreta: la primera xifra diferent decideix. Si un número té més xifres, és major.",ex:['Si té més xifres, és major: 26.780 > 5.690'],w:{op:'34.920 o 34.532?',pasos:['Desenes de miler: 3 i 3. Són iguals, seguim.','Unitats de miler: 4 i 4. Són iguals, seguim.','Centenes: 9 i 5. 9 és major: ja ho sabem!'],res:'',fi:'34.920 > 34.532'}},
  {t:'vf',q:'8.999 és major que 10.000.',c:false,e:'10.000 té cinc xifres i 8.999 en té quatre: 10.000 és major.'}],
 n2:[
  {i:'🎯',h:'Aproximar',p:'Mira la xifra que hi ha just a la dreta de la posició on aproximes.',ex:['A les desenes → mira les unitats','A les centenes → mira les desenes','Als milers → mira les centenes']},
  {t:'test',q:'Per a aproximar a les centenes, quina xifra mirem?',o:['La de les desenes','La de les unitats','La de les centenes'],c:0,e:'A les centenes mirem la xifra de les desenes.'},
  {i:'⬆️',h:'Baixar o pujar',ex:['0, 1, 2, 3, 4 → baixem','5, 6, 7, 8, 9 → pugem'],w:{op:'379 a les centenes',pasos:['379 està entre 300 i 400.','Mira la xifra de les desenes: 7.','7 és 5 o més: pugem.'],res:'',fi:'379 → 400'}},
  {t:'num',q:'Aproxima 46 a les desenes.',a:'50',e:'6 és 5 o més: pugem a 50.'},
  {t:'num',q:'Aproxima 5.628 a les centenes.',a:'5.600',e:'Mirem les desenes: 2 < 5, baixem a 5.600.'}],
 n3:[
  {i:'🥇',h:'Números ordinals',p:'Diuen la posició: primer, segon, tercer...',ex:['11é onzé · 12é dotzé','20é vinté · 24é vint-i-quatré','En femení: onzena, vint-i-unena']},
  {t:'test',q:'Com es diu el que arriba en la posició 12?',o:['Dotzé','Dotze','Dosé'],c:0,e:'12é: dotzé.'},
  {i:'🏛️',h:'Números romans',ex:['I = 1 · V = 5 · X = 10','L = 50 · C = 100','D = 500 · M = 1.000']},
  {t:'num',q:'Quant val L?',a:'50',e:'L = 50.'},
  {i:'➕',h:'Les regles',ex:['Suma: VI = 6, LXI = 61','Repetició: I, X, C i M fins a tres vegades: XXX = 30','Resta: IV = 4, IX = 9, XL = 40, XC = 90']},
  {t:'test',q:"Com s'escriu 40?",o:['XL','XXXX','LX'],c:0,e:'50 − 10: XL. La X no es pot repetir quatre vegades.'},
  {t:'num',q:'Quin número és XIV?',a:'14',e:'X + IV = 10 + 4 = 14.'}],
 n4:[
  {i:'📊',h:'Gràfics de barres',fig:'camisetes',p:"Cada barra és una quantitat. Mira el número de l'eix on arriba la barra. La llegenda diu què vol dir cada color."},
  {t:'vf',q:'Com més alta és la barra, més gran és el número.',c:true,e:'Sí: la barra més alta és la quantitat més gran.'},
  {i:'❓',h:'És un problema?',ex:['Totes les dades i una pregunta → es pot resoldre','Falta una dada → no es pot resoldre','No té pregunta → no és un problema']},
  {t:'test',q:'«Anna té 5 cromos i Pau en té 3.» Què és?',o:['No és un problema: no té pregunta','Un problema que es pot resoldre','Un problema al qual falta una dada'],c:0,e:'No pregunta res, per tant no és un problema.'}]},
'mates-tema2':{
 s1:[
  {i:'🔄',h:'Propietat commutativa',p:"Si canvies l'ordre dels sumands, el resultat no canvia.",ex:['5 + 3 = 3 + 5 = 8']},
  {t:'vf',q:'12 + 7 = 7 + 12',c:true,e:'Les dues sumes donen 19.'},
  {i:'🧺',h:'Propietat associativa',p:"Si agrupes els sumands d'una altra manera, el resultat no canvia.",ex:['(2 + 4) + 1 = 2 + (4 + 1) = 7']},
  {i:'⚡',h:'Per a què serveixen?',p:'Per a calcular més ràpid: busca números que facen desenes.',w:X.pas('6 + 5 + 4',['Canvia l\'ordre: 6 + 4 + 5.','6 + 4 = 10.','10 + 5 = 15.'],'15')},
  {t:'num',q:'Calcula de pressa: 7 + 9 + 3',a:'19',e:'7 + 3 = 10; 10 + 9 = 19.'},
  {i:'⚠️',h:'I la resta?',p:'La resta NO compleix aquestes propietats.',ex:['24 − 15 no és igual que 15 − 24']},
  {t:'vf',q:'En la resta també podem canviar l\'ordre: 9 − 5 = 5 − 9',c:false,e:'9 − 5 = 4, però 5 − 9 no es pot fer amb aquests números.'}],
 s2:[
  {i:'🪜',h:'Els passos',ex:['1r Les operacions dins dels parèntesis',"2n Sumes i restes d'esquerra a dreta"]},
  {t:'test',q:'Què calculem primer en 9 − (1 + 6)?',o:['1 + 6','9 − 1',"Res especial: d'esquerra a dreta"],c:0,e:'Primer el parèntesi: 1 + 6 = 7; després 9 − 7 = 2.'},
  {i:'👀',h:'Compte amb els parèntesis!',w:[X.pas('9 − 1 + 6',['No hi ha parèntesis: d\'esquerra a dreta.','9 − 1 = 8.','8 + 6 = 14.'],'14'),X.pas('9 − (1 + 6)',['Primer el parèntesi: 1 + 6 = 7.','Després: 9 − 7 = 2.'],'2')]},
  {t:'num',q:'Calcula: 10 − (3 + 2)',a:'5',e:'10 − 5 = 5.'},
  {t:'num',q:'Calcula: 10 − 3 + 2',a:'9',e:"D'esquerra a dreta: 10 − 3 = 7; 7 + 2 = 9."}],
 s3:[
  {i:'🤏',h:'Estimar',p:'Estimar és calcular un resultat aproximat: aproximem cada número i després sumem o restem.',w:X.pas('128 + 302',['Aproxima a les centenes: 128 → 100 i 302 → 300.','Suma: 100 + 300 = 400.'],'400','Resultat aproximat: 400')},
  {t:'num',q:'Estima a les centenes: 412 + 289',a:'700',e:'412 → 400; 289 → 300; 400 + 300 = 700.'},
  {i:'📏',h:'Números amb diferents xifres',p:'Mira el número més curt i aproxima tots dos a la seua xifra més gran.',w:X.pas('3.214 + 785',['El més curt és 785: la seua xifra més gran són les centenes.','Aproxima tots dos a les centenes: 3.214 → 3.200 i 785 → 800.','Suma: 3.200 + 800 = 4.000.'],'4.000','Resultat aproximat: 4.000')},
  {t:'test',q:'Per a estimar 5.430 + 260, a quina posició aproximem?',o:['A les centenes','Als milers','A les desenes'],c:0,e:'260 té tres xifres: aproximem a les centenes. 5.400 + 300 = 5.700.'}],
 s4:[
  {i:'📈',h:'Gràfics lineals',fig:'plantes',p:'Uneixen punts amb una línia per a veure com canvia una cosa amb el temps.',ex:['1. Busca el dia a baix','2. Puja fins al punt',"3. Mira a l'esquerra quin número marca"]},
  {t:'vf',q:'Si la línia puja molt, és que ha crescut ràpid.',c:true,e:'Com més puja la línia, més ha crescut.'},
  {i:'🔍',h:'Dades que falten',p:'Alguns problemes no es poden resoldre perquè falta una dada. Pensa primer quina dada necessites.'},
  {t:'test',q:'«Un llapis costa 2 €. Quant costa una goma?» Què passa?',o:['Falta una dada: el preu de la goma','Es pot resoldre: 2 €','No té pregunta'],c:0,e:'No sabem el preu de la goma.'}]},
'mates-tema3':{
 x1:[
  {i:'✖️',h:'Els termes',ex:['437 × 4 = 1.748','Factors: 437 i 4','Producte: 1.748']},
  {t:'test',q:'En 6 × 8 = 48, què és el 48?',o:['El producte','Un factor','La suma'],c:0,e:'6 i 8 són els factors; 48 és el producte.'},
  {i:'🧮',h:'Per una xifra',p:'Comença per les unitats i ves cap a l\'esquerra. Si et dona 10 o més, escriu les unitats i porta les desenes a la xifra següent.',w:X.mul(437,4)},
  {t:'num',q:'Calcula: 213 × 3',a:'639',e:'3 × 3 = 9; 3 × 1 = 3; 3 × 2 = 6 → 639.'},
  {i:'✌️',h:'Per dues xifres',p:'Fes dues multiplicacions per una xifra i suma-les.',w:X.mul(384,56)},
  {t:'vf',q:"Quan multipliquem per la xifra de les desenes, escrivim el resultat corregut un lloc a l'esquerra.",c:true,e:'Deixem un buit a la dreta, perquè són desenes.'},
  {i:'0️⃣',h:'Zeros al final',p:'Multiplica sense els zeros i afig-los al final.',w:X.mul(418,50)},
  {t:'num',q:'Calcula: 12 × 30',a:'360',e:'12 × 3 = 36 → 360.'}],
 x2:[
  {i:'🤏',h:'Estimar un producte',p:'Aproxima el factor gran i multiplica.',w:X.pas('2.841 × 3',['Aproxima el factor gran: 2.841 → 3.000.','Multiplica: 3.000 × 3 = 9.000.'],'9.000','Resultat aproximat: 9.000')},
  {t:'num',q:'Estima: 4.120 × 2',a:'8.000',e:'4.120 → 4.000; 4.000 × 2 = 8.000.'},
  {i:'0️⃣',h:'Compte amb els zeros!',ex:['5.000 × 3 = 15.000 (no 25.000)'],w:X.mul(7000,8)},
  {t:'test',q:'Quant és 6.000 × 4?',o:['24.000','2.400','240.000'],c:0,e:'6 × 4 = 24 i afegim els tres zeros: 24.000.'},
  {t:'num',q:'Quant és 9.000 × 3?',a:'27.000',e:'9 × 3 = 27 → 27.000.'}],
 x3:[
  {i:'🔄',h:'Commutativa',p:"L'ordre dels factors no canvia el producte.",ex:['5 × 4 = 4 × 5 = 20']},
  {t:'vf',q:'7 × 3 = 3 × 7',c:true,e:'Les dues donen 21.'},
  {i:'🧺',h:'Associativa',p:"Si agrupes tres factors d'una altra manera, el resultat no canvia.",ex:['2 × (3 × 6) = (2 × 3) × 6 = 36']},
  {i:'🎁',h:'Distributiva',p:'Multiplicar per una suma és multiplicar per cada sumand i després sumar.',w:X.pas('8 × (5 + 2)',['Multiplica el 8 per cada número: 8 × 5 = 40 i 8 × 2 = 16.','Suma: 40 + 16 = 56.'],'56')},
  {t:'test',q:'Quina és igual a 3 × (4 + 2)?',o:['3 × 4 + 3 × 2','3 × 4 + 2','3 + 4 × 2'],c:0,e:'Multipliquem el 3 per cada sumand: 12 + 6 = 18.'},
  {i:'⚠️',h:'Primer el parèntesi',w:X.pas('8 × (15 − 6)',['Primer el parèntesi: 15 − 6 = 9.','Després: 8 × 9 = 72.'],'72')},
  {t:'num',q:'Calcula: 5 × (10 − 4)',a:'30',e:'10 − 4 = 6; 5 × 6 = 30.'}],
 x4:[
  {i:'🪜',h:"L'ordre",ex:['1r Els parèntesis','2n Les multiplicacions',"3r Les sumes i les restes, d'esquerra a dreta"]},
  {t:'test',q:'En 2 + 3 × 4, què calculem primer?',o:['3 × 4','2 + 3','4 + 2'],c:0,e:'Les multiplicacions van abans que les sumes.'},
  {i:'📝',h:'Compte amb els parèntesis!',w:[X.pas('8 + 5 − 3 × 4',['Primer la multiplicació: 3 × 4 = 12. Queda 8 + 5 − 12.','Sumes i restes d\'esquerra a dreta: 8 + 5 = 13 i 13 − 12 = 1.'],'1'),X.pas('8 + (5 − 3) × 4',['Primer el parèntesi: 5 − 3 = 2. Queda 8 + 2 × 4.','Després la multiplicació: 2 × 4 = 8. Queda 8 + 8.','Al final la suma: 8 + 8 = 16.'],'16')]},
  {t:'num',q:'Calcula: 2 + 3 × 4',a:'14',e:'3 × 4 = 12; 2 + 12 = 14.'},
  {t:'num',q:'Calcula: (2 + 3) × 4',a:'20',e:'2 + 3 = 5; 5 × 4 = 20.'}],
 x5:[
  {i:'📊',h:'Histogrames',fig:'basquet',p:'Són gràfics de barres juntes. Cada barra és un grup i la seua altura diu quantes persones hi ha en el grup.'},
  {i:'🎂',h:'En quin grup va?',p:'El grup «de 6 a 8» té els de 6 i 7 anys. Qui té 8 anys ja va al grup «de 8 a 10».'},
  {t:'test',q:'Una xiqueta té 10 anys. En quin grup va?',o:['De 10 a 12','De 8 a 10','En tots dos'],c:0,e:'El número de la dreta d\'un grup ja és del grup següent.'},
  {i:'🧠',h:'Resoldre problemes',ex:['1. Llig bé i busca les dades',"2. Pensa quina operació necessites",'3. Calcula i contesta amb una frase']},
  {t:'num',q:'Hi ha 6 caixes amb 25 llapis cada una. Quants llapis hi ha?',a:'150',e:'6 × 25 = 150 llapis.'}]},
'valencia-sa1':{
 v2:[
  {i:'📖',h:'El diccionari',p:"Recull les paraules d'una llengua, ordenades alfabèticament, amb informació sobre aquestes.",ex:['General → significats','Bilingüe → traducció','De sinònims i antònims → el mateix o el contrari','Visual → imatges']},
  {t:'test',q:'Quin diccionari tradueix a una altra llengua?',o:['Bilingüe','General','Visual'],c:0,e:'El bilingüe dona la traducció.'},
  {i:'🔎',h:'Com busquem?',ex:['Substantius en singular: pilotes → pilota','Adjectius en masculí singular: roja → roig','Verbs en infinitiu: tallant → tallar']},
  {t:'test',q:'Com busques «tallant»?',o:['tallar','tallant','tallat'],c:0,e:'Els verbs, en infinitiu.'}],
 v3:[
  {i:'👏',h:'La síl·laba',p:'És el so o grup de sons que diem en un sol colp de veu. Cada síl·laba té almenys una vocal.',ex:['Monosíl·laba: sol','Bisíl·laba: ni-na','Trisíl·laba: cis-te-lla','Polisíl·laba: pa-pa-llo-na']},
  {t:'test',q:'Com és «rinoceront»?',o:['Polisíl·laba','Trisíl·laba','Bisíl·laba'],c:0,e:'ri-no-ce-ront: quatre síl·labes.'},
  {i:'🔗',h:'El diftong',p:'Dues vocals juntes en la mateixa síl·laba.',ex:['peu, nou, pa-lau, he-roi, ca-laix','No és diftong: co-et, pe-at-ge']},
  {t:'vf',q:'«Coet» té un diftong.',c:false,e:'co-et: la o i la e van en síl·labes diferents.'}],
 v4:[
  {i:'🅱️',h:'S\'escriu b',ex:['Davant de r i l: braç, poble, llibres','Darrere de m: embut, tamboret, embenat']},
  {t:'test',q:'Quina està ben escrita?',o:['embut','envut','enbut'],c:0,e:'Darrere de m, b.'},
  {i:'✌️',h:"S'escriu v",ex:['Darrere de n: convidar, inventar, envasar','Imperfet dels verbs en -ar: caminava, estudiava']},
  {t:'test',q:'Com es diu «toca» en imperfet?',o:['tocava','tocaba','tocarà'],c:0,e:'Imperfet dels verbs en -ar: amb v.'}]},
'valencia-sa2':{
 e2:[
  {i:'👯',h:'Paraules homònimes',p:'Sonen igual o s\'escriuen igual, però signifiquen coses diferents.',ex:['cec (no hi veu) · sec (sense aigua)','mà (part del cos) · ma (meua)','sella (del cavall) · cella (de l\'ull)']},
  {t:'test',q:'Dona la ___ al teu germà.',o:['mà','ma','mar'],c:0,e:'Mà, amb accent, és la part del cos.'},
  {i:'📚',h:'Més parelles',ex:['compte · comte','massa · maça','cent · sent','més · mes','món · mon','card · kart']},
  {t:'test',q:'La ___ de la pizza és cruixent.',o:['massa','maça','masa'],c:0,e:'La maça és la del jutge.'}],
 e3:[
  {i:'🏷️',h:'Els substantius',p:'Anomenen persones, animals, llocs, objectes, sentiments i idees.',ex:['Comuns: ciutat, gos · Propis: Júlia, Xeraco (majúscula)']},
  {t:'test',q:'Com és «Xúquer»?',o:['Propi','Comú','Abstracte'],c:0,e:'Anomena un riu concret i porta majúscula.'},
  {i:'💭',h:'Concrets i abstractes',ex:['Concrets (es veuen, es toquen): flor, taula, plat','Abstractes (sentiments, idees): amor, alegria, respecte']},
  {i:'🐑',h:'Individuals i col·lectius',ex:['arbre → bosc','abella → eixam','ovella → ramat','ocell → estol','illa → arxipèlag']},
  {t:'test',q:'Quin és el col·lectiu d\'«ovella»?',o:['ramat','eixam','estol'],c:0,e:'Moltes ovelles formen un ramat.'}],
 e4:[
  {i:'🔊',h:'Síl·laba tònica',p:'És la que sona més forta. Les altres són àtones. A vegades porta accent gràfic: agut (´) o greu (`).'},
  {i:'✍️',h:'Quin accent?',ex:['à → sempre greu: sofà','í, ú → sempre agut: molí, barnús','è, ò → oberta: cèntim, arròs','é, ó → tancada: café, balcó']},
  {t:'test',q:'Quin accent porta sempre la a?',o:['Greu (`)','Agut (´)','Cap accent'],c:0,e:'Sofà, màquina.'},
  {t:'test',q:'Com s\'escriu «balco»?',o:['balcó','balcò','bàlco'],c:0,e:'La o sona tancada: accent agut.'}],
 e5:[
  {i:'📍',h:'On està la tònica?',ex:['Aguda → última: ca-mi-ó','Plana → penúltima: di-fí-cil','Esdrúixola → antepenúltima: mà-qui-na']},
  {i:'✅',h:'Quan porten accent?',ex:['Agudes: en vocal, vocal + s, -en, -in (ningú, canyís, comprén)','Planes: en consonant, menys -as -es -is -os -us -en -in (semàfor), o en diftong (volíeu)','Esdrúixoles: sempre (música)']},
  {t:'test',q:'Per què porta accent «ningú»?',o:['Aguda acabada en vocal','Plana acabada en consonant','Esdrúixola'],c:0,e:'Les agudes acabades en vocal porten accent.'},
  {t:'vf',q:'Totes les esdrúixoles porten accent.',c:true,e:'Sempre: última, música, pel·lícula.'}]},
'castellano-sa1':{
 c1:[
  {i:'✉️',h:'La carta',p:'Es una forma de comunicación escrita. Tiene cinco partes.',ex:['Lugar y fecha → Villamartín, 2 de octubre','Saludo → Estimado Defensor del Pueblo:','Cuerpo → el motivo por el que se escribe','Despedida → Un saludo,','Firma → el nombre de quien escribe']},
  {t:'test',q:'¿Qué parte de la carta es «Un saludo,»?',o:['La despedida','El saludo','La firma'],c:0,e:'Va antes de la firma.'},
  {i:'📮',h:'El sobre',ex:['Destinatario → quien recibe la carta','Remitente → quien escribe y manda la carta']},
  {t:'test',q:'¿Quién recibe la carta?',o:['El destinatario','El remitente','El cartero'],c:0,e:'El remitente es quien la manda.'},
  {i:'📧',h:'El correo electrónico',p:'También es escrito, pero va por internet.',ex:['DE → remitente','PARA → destinatario','ASUNTO → de qué trata','Texto → saludo, cuerpo, despedida y firma']}],
 c2:[
  {i:'🗺️',h:'Las lenguas de España',p:'El castellano o español es oficial en toda España. Algunas comunidades tienen otra lengua oficial.',ex:['Catalán → Cataluña, Comunidad Valenciana (valenciano) e Illes Balears','Gallego → Galicia','Euskera o vasco → País Vasco y Navarra','También la lengua de signos']},
  {t:'test',q:'¿Dónde se habla gallego?',o:['En Galicia','En Navarra','En Baleares'],c:0,e:'El euskera, en el País Vasco y Navarra.'},
  {i:'🌎',h:'La riqueza del español',p:'Lo hablan unos 500 millones de personas: México, Colombia, Perú… Tiene variedades según la zona.',ex:['patatas - papas','pajita (España) - popote (México) - bombilla (Chile)']},
  {i:'🏷️',h:'Los gentilicios',p:'Dicen de dónde es una persona, un animal o una cosa.',ex:['-ense: gandiense, melillense','-és: leonés · -ano: valenciano','-eño: brasileño · -ino: alicantino','Xàtiva → setabense · Elx → ilicitano']},
  {t:'test',q:'¿Cuál es el gentilicio de Gandia?',o:['gandiense','gandiano','gandiés'],c:0,e:'Gandia → gandiense.'}],
 c3:[
  {i:'🔊',h:'La sílaba tónica',p:'Es la que suena más fuerte.',ex:['e-le-FAN-te','bas-TÓN','MÚ-si-ca']},
  {i:'📍',h:'Según dónde está',ex:['Aguda → la última: pa-RED, ca-FÉ','Llana → la penúltima: bo-TE-lla, LÁ-piz','Esdrújula → la antepenúltima: RÁ-pi-do, PÁ-ja-ro']},
  {t:'test',q:'«Ratón» es una palabra…',o:['aguda','llana','esdrújula'],c:0,e:'ra-TÓN: la tónica es la última.'},
  {t:'test',q:'«Pájaro» es una palabra…',o:['esdrújula','llana','aguda'],c:0,e:'PÁ-ja-ro: la antepenúltima.'}],
 c4:[
  {i:'🅱️',h:'Siempre con b',ex:['bu-, bur-, bus- → bufón, burdeos, busca','-bir, -buir → percibir, retribuir (menos hervir, servir y vivir)','haber, caber, beber, deber, saber → había, caben, bebes, debimos, sabrán','-bilidad → habilidad (menos movilidad)']},
  {t:'test',q:'¿Cuál es la excepción de -bilidad?',o:['movilidad','habilidad','sensibilidad'],c:0,e:'Movilidad va con v.'},
  {i:'✌️',h:'Con v',p:'Los adjetivos llanos en -avo, -ava, -ave, -eve, -evo, -eva, -ivo, -iva.',ex:['bravo, leve, vivo, decisivo']},
  {t:'test',q:'Marcó un gol ___.',o:['decisivo','decisibo','dezisivo'],c:0,e:'Adjetivo en -ivo: con v.'}],
 c5:[
  {i:'📚',h:'Cuento y novela',p:'Los dos cuentan una historia con la misma estructura. La novela es más extensa.',ex:['Inicio → personajes, lugar y tiempo','Nudo → pasa algo y se complica','Desenlace → se resuelve y termina']},
  {t:'test',q:'¿En qué parte se resuelve el conflicto?',o:['En el desenlace','En el nudo','En el inicio'],c:0,e:'Inicio → nudo → desenlace.'},
  {i:'🎭',h:'Los personajes',ex:['Protagonistas → los buenos (Blancanieves) y los malos (la madrastra)','Secundarios → ayudan a los buenos (los enanitos) o a los malos (el cuervo)']},
  {i:'⚖️',h:'Diferencias',ex:['Cuento → menos personajes, planos (buenos o malos)','Novela → más personajes, complejos (virtudes y defectos), en varios lugares']},
  {t:'vf',q:'En los cuentos los personajes son planos: buenos o malos.',c:true,e:'En la novela son más complejos.'}]},
'castellano-sa2':{
 d1:[
  {i:'📔',h:'El diario',p:'Se escriben las experiencias y los sentimientos de cada día, en primera persona (yo) y en pasado.',ex:['Fecha → Día 1','Encabezamiento → Querido diario:','Cuerpo → dónde estoy, qué me pasa, cómo me siento']},
  {t:'test',q:'«Querido diario:» es…',o:['el encabezamiento','la fecha','el cuerpo'],c:0,e:'Va después de la fecha.'},
  {i:'💗',h:'Las emociones',ex:['alegría, miedo, asombro, alivio','tensión, nostalgia, decepción, serenidad']},
  {t:'vf',q:'En un diario se cuentan historias inventadas.',c:false,e:'Se cuenta lo que vivimos y sentimos.'}],
 d2:[
  {i:'✂️',h:'Las abreviaturas',p:'Letras que se escriben en lugar de una palabra entera. Llevan punto o barra (/).',ex:['pág. → página · sig. → siguiente · etc. → etcétera','adj. → adjetivo · v. → verbo · n. → nombre','Sr. → señor · Sra. → señora · Dir. → director']},
  {i:'🏠',h:'En las direcciones',ex:['C/ → calle · Avda. → avenida · Pl. → plaza','núm. → número · C. P. → código postal','dcha. → derecha · izq. → izquierda']},
  {t:'test',q:'¿Qué significa «sig.»?',o:['siguiente','signo','siglo'],c:0,e:'sig. → siguiente.'},
  {t:'test',q:'¿Cuál es la abreviatura de «avenida»?',o:['Avda.','Av','Avn.'],c:0,e:'avenida → Avda.'}],
 d3:[
  {i:'💬',h:'Enunciados',p:'Palabras ordenadas con sentido.',ex:['No oracional → sin verbo: ¡Hola! ¡Qué frío!','Oración → con verbo: ¡Está nevando!']},
  {t:'test',q:'«¡Enhorabuena!» es un enunciado…',o:['no oracional','oracional','sin sentido'],c:0,e:'No tiene verbo.'},
  {i:'🔎',h:'Sujeto y predicado',ex:['1.º Busca el verbo: La arquitecta HIZO los planos','2.º Busca el sujeto (concuerda con el verbo): LA ARQUITECTA','3.º El resto es el predicado: hizo los planos']},
  {t:'test',q:'¿Cuál es el sujeto en «El electricista instala los cables»?',o:['El electricista','instala los cables','los cables'],c:0,e:'Es quien realiza la acción.'}],
 d4:[
  {i:'✍️',h:'¿Cuándo llevan tilde?',ex:['Agudas → en vocal, -n o -s: puré, ratón, compás','Llanas → en consonante que no sea -n ni -s: azúcar, móvil','Esdrújulas → siempre: fábula, plátanos']},
  {t:'test',q:'¿Por qué lleva tilde «móvil»?',o:['Es llana y termina en -l','Es aguda y termina en -l','Es esdrújula'],c:0,e:'Llana acabada en consonante que no es -n ni -s.'},
  {i:'⚠️',h:'Palabras con errores frecuentes',ex:['difícil · empecé · último · también','después · espectáculo · vehículo · había']},
  {t:'test',q:'¿Cuál NO lleva tilde?',o:['tuvimos','está','fantástico'],c:0,e:'tu-VI-mos: llana en -s.'}],
 d5:[
  {i:'🔤',h:'Las conjugaciones',ex:['1.ª (-ar) → amar','2.ª (-er) → temer','3.ª (-ir) → partir','Irregulares → ser, estar, haber']},
  {i:'⏳',h:'Los tiempos',ex:['Presente → amo, temes, parte','Pret. imperfecto → amaba, temías, partía','Pret. perfecto simple → amé, temiste, partió','Futuro → amaré, temerás, partirá','Pret. perfecto compuesto → he amado (haber + participio)']},
  {t:'test',q:'«Nosotros amábamos» es…',o:['pretérito imperfecto','futuro','presente'],c:0,e:'amaba, amabas, amaba, amábamos…'},
  {t:'test',q:'¿Qué verbo forma los tiempos compuestos?',o:['haber','ser','estar'],c:0,e:'he amado, has temido, ha partido.'}]}
};
module.exports=L;
if(require.main===module||process.env.LECCIONS_PATCH){
  const root=path.join(__dirname,'..');const idx=JSON.parse(fs.readFileSync(path.join(root,'temes/index.json'),'utf8'));
  for(const t of idx){if(!L[t.id])continue;const f=path.join(root,t.fitxer);const d=JSON.parse(fs.readFileSync(f,'utf8'));
    for(const p of d.parts){if(L[t.id][p.id])p.leccio=L[t.id][p.id];else delete p.leccio}
    fs.writeFileSync(f,JSON.stringify(d,null,f.includes('matematiques')?0:1));console.log('lecciones →',t.id)}}

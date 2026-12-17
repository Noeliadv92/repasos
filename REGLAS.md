# Reglas de la web de repaso

Decisiones tomadas con la familia. **Son obligatorias para cualquier cambio y para cada tema nuevo.**
Si una regla cambia, se actualiza aquí en el mismo cambio. Este es el único documento de reglas del proyecto.

**Índice:** 0. Lo esencial · 1. Objetivo · 2. Cómo funciona el repaso · 3. Contenido y preguntas · 4. Diseño · 5. Crear un tema nuevo · 6. Progreso y datos · 7. Publicar · 8. Estructura del proyecto · 9. Lo aprendido

---

## 0. Lo esencial (si solo lees esto)

1. Cada tema se repasa **el día antes del examen del cole, en más o menos 1 hora** (10/12/2026, la madre: «si pasa de 1 h no pasa nada; que entre todo el temario de las fotos»; lo importante es no repetir preguntas y no pasar de 2 h).
2. **Examen inicial** (4 preguntas por parte; 3 en las partes de menos de 14, como mates) → **se practican solo las partes que falla** (lección + tanda) → **examen final** de 15 (al menos 3 de cada parte), siempre abierto.
3. **Tema sabido = 8 o más en el examen final, ninguna parte floja en él** (parte floja = 2 o más fallos y menos del 70 % de sus preguntas) **y ninguna pregunta fallada sin corregir** (la última vez la falló). Si no, practica esas partes y repite el final. Las mismas reglas valen para cualquier asignatura y tema nuevo.
4. **Unas 16 preguntas en uso por parte**, como máximo 5 partes. Los exámenes no cambian (4 por parte en el inicial, 3 en las partes de menos de 14; 15 en el final); la práctica de una parte floja lleva todas las que no ha visto hoy. **El mismo día no se repite ninguna pregunta** y una acertada sale como mucho dos veces más, entre examen inicial, práctica y examen final (solo vuelven a propósito hasta 2 falladas en la práctica). Mates se queda con unas 8 por parte (decidido por la madre).
5. **«💡 Recorda»** con los ejemplos de la lección cuando una pregunta se ha fallado 3 veces.
6. **Todo cálculo de ejemplo va paso a paso** (ejemplo resuelto `w`): operación arriba, cuenta en columna, pasos numerados, resultado en verde. Nunca una línea con flechas.
7. La app se llama **«Mi Repaso»** en todas partes. Dentro de un tema, **la interfaz va en el idioma del tema** (valenciano AVL, castellano o inglés); fuera de los temas, en castellano. Colores claros, frases cortas, nivel de 9 años. Los datos, revisados y calculados.
8. **El progreso no se pierde nunca:** no se cambian ids de preguntas ni la forma del progreso.
9. Antes de publicar: `node tools/revisar.js` sin errores (incluye el validador), revisar las pantallas (`node tools/captures.js`) y pasar el **agente revisor** (`.claude/agents/revisor.md`).
10. **Nada se publica sin que la madre lo pruebe:** primero vista previa y PR; al fusionarlo, se publica en la web del móvil y en la app de Claude (sección 7).
11. **La web es pública y la usan otros niños:** solo se comparte el enlace de GitHub Pages. Sin datos personales, sin analítica y sin subida de fotos fuera de la app privada de Claude.

---

## 1. Objetivo

- **Cada tema se repasa en una sola sesión de 1 hora como máximo, el día antes del examen del cole.** No es un repaso de varios días.
  - Examen inicial: unos 10-14 minutos (4 preguntas por parte; 3 en las de menos de 14). Los minutos de más se restan de la práctica.
  - Lecciones y práctica, solo de las partes que falla: unos 40 minutos en total como máximo (con pocas partes flojas, más preguntas por parte).
  - Examen final: unos 10 minutos.
  - Repetir los errores del examen: unos 5 minutos.
- **Tiempos de referencia:** unos 40 segundos por pregunta y unos 3 minutos por lección.
- **Tiene que estar todo lo necesario para el examen**, sin preguntas de más ni repetidas.
- **Los datos tienen que ser correctos.** Todo el contenido se revisa y cada resultado de mates se calcula.
- **El progreso no se pierde nunca** (sección 6).

## 2. Cómo funciona el repaso

Todo esto es automático en la app y vale igual para todos los temas.

### Examen inicial

- **Cada tema empieza con un examen inicial:** 4 preguntas de cada parte que tenga 14 o más en uso, y 3 de las partes más pequeñas como las de mates (10/12/2026, pedido por la madre: «una pregunta más de cada sección sin que luego se repitan»; con 8 por parte no llegarían para practicar sin repetir). Unos 10-13 minutos, corregidas al momento. Elige primero las que no ha visto hoy.
- **Por qué 3 y no 2** (9/12/2026, pedido por la madre para saber bien qué no sabe): con 2, una parte que no sabe pasaba como sabida 1 de cada 6 veces acertando de suerte; con 3, 1 de cada 15. Repreguntar solo cuando falla 1 de 2 se descartó: ahorra minutos pero deja escapar más partes flojas.
- **Parte con todas bien → «repàs curt» de 5 preguntas** (sin lección) antes del examen final (10/12/2026, pedido por la madre: con un 8 en el inicial parecía que ya no había que estudiar). Solo las que no ha visto hoy y sin gastar las que guarda para el final; si no quedan, la parte cuenta como repasada. Sus minutos (unos 3 por parte) se descuentan de los 40 de práctica. Los exámenes iniciales hechos antes del 10/12/2026 siguen como estaban (la parte ya contaba como sabida).
- **Parte con algún fallo → se practica:** su lección (se puede saltar si ya la había hecho) y una tanda con sus preguntas.
- **Al acabar no sale nota grande:** sale «7 de 12 bé. És el punt de partida: encara no està aprés.» y siempre «▶ Practicar». Debajo, «Què practicaràs»: primero «Vas bé: un repàs curt 👍» (lo acertado) y luego «Ho practicarem 🔎» (lo fallado), con el tiempo que le llevará.
- En el tema, debajo del objetivo, los **3 pasos**: Examen inicial · Practicar · Examen final (✓ en los hechos).
- Para repetir el diagnóstico más adelante, se hace otro examen inicial (cuenta el último).

### Practicar

- **Un solo botón grande**, arriba del todo del tema: «▶ Examen inicial» si aún no lo ha hecho y «▶ Practicar» después. Debajo, tres tarjetas de colores con icono (📖 resum, 📝 examen, 🎯 el que més falle) y luego «🗺️ El teu camí». El camino normal no pide elegir partes, pero cada parte de «El teu camí» se puede tocar (toda la fila es un botón, con ▶ a la derecha) para practicar solo esa parte (su lección y hasta 14 de sus preguntas, primero las que no ha visto hoy y guardando las suyas del examen final; cuenta como practicada). Solo salen las que no ha visto hoy y las falladas que aún no ha acertado; si no queda ninguna, sale «Ja te les saps totes! 🎉» y no se repite nada (10/12/2026: «salen siempre las mismas»). Pedido por la madre el 10/12/2026 («que practiquen una sección específica, por ejemplo la b/v»).
- **Solo las partes que falló en el último examen** (inicial o final), por orden (`plan()` en index.html):
  - La tanda empieza por la **lección** de esa parte.
  - Luego **las preguntas de esa parte que no ha visto hoy** (así no repite las del examen inicial), en su orden, menos las que esa parte pondrá en el examen final (unas 3), que se guardan para que el final también sea nuevo. Para que quepa en 1 hora, la práctica total es de unos 40 minutos repartidos entre las partes flojas: con 1-3 partes flojas, hasta 14 por parte (en Els romans, unas 11); con 4, unas 8; con 5, 6. Nunca menos de 6 (si no llega, completa con las que vio hace más rato). En mates, 6 por parte. Pedido por la madre el 9/12/2026: «que salgan muchas más en practicar».
  - La parte queda practicada cuando ha hecho su lección y 8 de sus preguntas después del examen (o las de su tanda, si son menos).
  - Entre ellas, **hasta 2 de las que ha fallado antes**, de cualquier parte.
- **Las falladas vuelven en la tanda siguiente, el mismo día**, hasta que las acierta: **una fallada que ya ha acertado hoy no vuelve a salir hoy** (10/12/2026, pedido por la madre), ni en Practicar ni en «El que més falle». No hay repaso de días siguientes.
- **Nunca preguntas repetidas el mismo día** en Practicar, salvo esas falladas que vuelven a propósito.
- **Pregunta acertada, como mucho dos veces más** (pedido por la madre el 9/12/2026): con 3 aciertos y la última bien, queda «jubilada» y ya no sale en Practicar ni en los exámenes mientras haya otras. Si la falla, vuelve como cualquier fallada.
- Cuando ha practicado todas las partes que fallaba, Practicar sigue disponible como repaso libre: primero lo que falla, luego lo que aún no ha visto; lo visto hoy, al final.
- **«🗺️ El teu camí»** enseña cada parte: hecha ✅, «Ara et toca» 👉 o lección pendiente, con cuántas preguntas lleva.
- Al acabar una tanda, **«▶ Continuar practicant»** prepara la siguiente.
- **«💡 Recorda»:** si una pregunta ya la ha fallado 3 veces o más, antes de contestarla ve los ejemplos de la lección de su parte (sin la respuesta). En los exámenes no sale.
- **Las preguntas de la lección cuentan medio punto:** en la nota de la tanda y en el % de aciertos de la parte. Solo cuenta el primer intento.

### Examen final

- **Siempre abierto**: se puede hacer en cualquier momento. Lo normal es hacerlo después de practicar lo que falló en el examen inicial.
- **15 preguntas: al menos 3 de cada parte** (con 5 partes, 3 de cada una) y el resto según el tamaño de cada parte (`examK()`). Solo preguntas en uso, nunca las de reserva.
- **Solo preguntas que no ha visto hoy** (ni en el examen inicial ni en la práctica). Si en una parte ya no quedan, usa las que vio hace más rato.
- **Corrección en cada pregunta**, en el momento. Si falla una multiplicación, ve la cuenta resuelta paso a paso.
- **Tema sabido = 8 o más, ninguna parte floja y ninguna pregunta fallada sin corregir.** Sale «🎉 Tema sabut!» y queda así en el tema, en la barra 🏆 y en las estadísticas de la madre.
- **Parte floja en el examen final** = falla 2 o más de sus preguntas y acierta menos del 70 % (con 3 preguntas: 2 o 3 fallos; con 4: 2 o más; con 7: 3 o más). Así un 8 no esconde una parte que no sabe (antes, con un 8, una parte con 2-3 fallos quedaba como sabida).
- **Con un 8 o más pero alguna parte floja**, sale «Encara no està sabut» con esas partes: «Has tret un 8,7, però aquestes parts encara et costen». Se practican solo esas y se repite el final.
- **Con un 8 o más, sin partes flojas, pero con preguntas falladas sin corregir** (10/12/2026): sale «Encara no està sabut» con «Has tret 10, molt bé! Però et queden N preguntes que vas fallar abans» y el botón «🎯 El que més falle». En el tema y en «Mi progreso»: «Bona nota! Et falten N preguntes per corregir». Cuando las acierta, el tema queda sabido.
- **Con un 8 o más sin partes flojas, aunque el tema quede sabido**, debajo sale «Encara et costa 🔎» con las partes por debajo del 70 % de aciertos (contando todo lo que ha contestado), cada una con su botón para practicarla.
- **Con menos de un 8**, sale «Encara no està sabut» con las partes en las que ha fallado alguna pregunta: se practican (lección + tanda) y se repite el examen final.
- Un tema que ya estaba sabido con la regla anterior sigue sabido (no se quita una etapa hecha), salvo si tiene preguntas falladas sin corregir: entonces vuelve a «Bona nota! Et falten N…» hasta corregirlas (decidido por la madre el 10/12/2026).
- Al final: la nota, **«Les teues estadístiques»** (aciertos por parte en este examen: lo que mejor se le da primero, en verde, y lo que más le cuesta, en naranja; qué conceptos repasar; comparación con su mejor nota anterior), la corrección completa y el botón para repetir los fallos.
- La barra 🏆 dice cuántas partes le faltan por practicar, nunca cuántas preguntas.

### «El que més falle»

- **Siempre disponible** en cuanto haya algún fallo. Si no hay nada que repasar, sale ✅ «Res pendent». No entran las falladas que ya ha acertado hoy (vuelven otro día si aún no las ha acertado dos veces seguidas).
- Hasta 15 preguntas, de la que más le cuesta a la que menos.
- Una pregunta cuenta como fallada si la falló alguna vez y todavía no la ha acertado dos veces seguidas.

### Mini-examen por parte

- **Quitado del camino** el 8/12/2026 para que el repaso quepa en 1 hora. El código sigue en index.html pero no se enseña. Las notas de mini-exámenes ya hechos se conservan.

### Preguntas de reserva

- `tools/reserva.js` dice qué preguntas están en uso en cada tema.
- Las demás llevan `r:1`: no salen en ningún modo, pero **no se borran**. Si ya la había contestado, sigue contando en su progreso.

## 3. Contenido y preguntas

- **Nivel 9 años:** frases cortas, opciones claras y sin trampas.
- **Solo lo que dicen los apuntes, ya corregido.** No se pregunta nada en lo que los expertos no se ponen de acuerdo.
- **Errores en los apuntes:** se corrigen y se avisa a la familia.
- **Tipos de pregunta permitidos:**
  - `test`: 3-4 opciones, que salen desordenadas.
  - `vf`: verdadero o falso.
  - `num`: para cálculos. La unidad va en `u` («kg», «€»). Si escribe el número con texto o unidades detrás («150llapis», «150 kg»), vale si es el único número de la respuesta.
- **Nunca preguntas de autoevaluación** («¿la sabías?»): tiene que demostrar que lo sabe. El validador rechaza el tipo `fitxa`.
- **Cantidad:**
  - **Unas 16 preguntas en uso por parte** (al menos 10, como mucho 20) y como mucho 5 partes. Los exámenes usan 4 por parte (3 si la parte tiene menos de 14) + 15 (al menos 3 de cada parte); la práctica, las que no ha visto hoy. Cuantas más haya, menos se repiten. Las que se escriben de más van a reserva.
  - **Mates:** unas 8 por parte (al menos 4), decidido por la madre el 9/12/2026. Con menos de 6, el examen inicial (3) y el final (3) tienen que repetir alguna pregunta el mismo día: el validador lo avisa (no es error).
  - **Sin preguntas casi iguales** (la misma pregunta con otras palabras) ni preguntas que dependen de otra («I 105 caixes…»). El validador rechaza dos enunciados iguales.
  - Las preguntas salen **solo de los apuntes**: no se inventa contenido.
  - Ningún ejercicio repetido del mismo tipo más de 2-3 veces. Los cálculos largos (multiplicaciones de dos cifras, etc.) cansan mucho: 2-3 por tema como máximo.
- **Cada concepto del resumen tiene al menos una pregunta** y aparece en la lección.
- **Multiplicaciones en las preguntas:** `t.calc('437 × 4')` añade sola la cuenta resuelta (`w`) que sale en la corrección. En los problemas, se añade a mano con `w:X.mul(a,b)`.

## 4. Diseño

**Colores, letra, medidas, componentes, textos e icono: en [DISENO.md](DISENO.md)** (plantilla de diseño, obligatoria). Aquí quedan las reglas de cómo se presenta el contenido.

### General

- **Siempre colores claros**, nunca modo oscuro: el tema claro está forzado.
- **Visual antes que texto.** Emojis o dibujos, tarjetas, barras y recuadros para los ejemplos.
- **Nada de párrafos largos.**
- **Idiomas:** ver «Nombre e idioma» justo debajo.
- **Todo lo visual es común a todas las asignaturas.** Se genera a partir de los datos, no a mano tema por tema.

### Nombre e idioma (9/12/2026)

- **La app se llama siempre «Mi Repaso»**: cabecera, título de la pestaña, nombre del icono del móvil y manifest. No se traduce. Lo comprueba `tools/revisar.js`.
- **El contenido** de cada tema va en el idioma de la asignatura: valenciano normativo (AVL), castellano o inglés. Se indica con `lang` (`va`, `es` o `en`) en `temes/index.json` y en el tema.
- **La interfaz sigue al tema:** dentro de un tema (pantalla del tema, resumen, lecciones, preguntas, resultados y estadísticas del examen), todos los botones y mensajes salen en el idioma del tema. Nunca mezclar idiomas en la misma pantalla.
- **La cabecera** (estado de guardado y menú 👤 con «Mi progreso» y «Cerrar sesión») es de toda la app: **siempre en castellano**, también dentro de un tema (`txG()`). Así no cambia de idioma al entrar en un tema (9/12/2026, la madre vio textos mezclados).
- **Fuera de los temas** (entrar, inicio, asignaturas, «Mi progreso», estadísticas de la madre, subir fotos) la interfaz va **en castellano**, por ser más universal (decidido por la madre). Las claves de `tx()` siguen en valenciano; el castellano sale del diccionario.
- **Cómo se hace:** todo texto de pantalla se escribe en valenciano dentro de `tx('…')`, y su traducción va en el diccionario `I18N` de index.html (`es` y `en`). Los números van con `{n}`: `tx('{n} preguntes',{n:5})`. `tools/revisar.js` falla si a un `tx()` le falta la traducción o los huecos `{…}` no coinciden.
- **Para probarlo:** `IDIOMA=es node tools/pantallas.js` (o `en`) hace como si los temas fueran de ese idioma.

### Mates

- Los gráficos, rectas, tablas y figuras de los apuntes se redibujan como SVG.
- Los dibujos no llevan palabras que den la respuesta.

### Ejemplos resueltos (cálculos)

Aprendido el 8/12/2026: «437 × 4: 4 × 7 = 28…» y «4 × 4 = 16, + 1 = 17 → 1.748» en una línea no se entendía.

- **Todo cálculo de ejemplo va como ejemplo resuelto (`w`)**, en el resumen, en la lección y en «Recorda»:
  - la operación arriba, grande;
  - la cuenta en columna si es una multiplicación;
  - los pasos numerados (1, 2, 3), con frases cortas («Unitats: 4 × 7 = 28. Escric 8 i me'n porte 2.»);
  - el resultado final en verde («437 × 4 = **1.748**»). En estimaciones y comparaciones, `fi` («Resultat aproximat: 400», «34.920 > 34.532»).
- **Multiplicaciones en columna:** cada paso tiene un color, y las cifras que salen de ese paso y las que «me'n porte» van del mismo color, para que se vea de dónde sale cada cifra. Por dos cifras: las dos filas, el buit a la dreta y la suma.
- **Las multiplicaciones se generan con `X.mul(a,b)`** (`tools/exemples.js`), con los resultados calculados. Los demás ejemplos se escriben con `X.pas(operación, pasos, resultado)`, que comprueba el resultado.
- **Nunca cadenas de flechas o cálculos de varios pasos en una sola línea.** `validar.js` da error si los encuentra en el resumen o la lección, y comprueba que cada «A = B» de los textos cuadra.
- Las líneas cortas sin cálculo («Patricis → lliures i rics», «1 auri = 25 denaris») siguen siendo líneas `ex` o `li`.

### Resumen («Llegir el resum»)

- **Arriba, los «Conceptes clau»:** etiquetas numeradas, una por cada título (`h`) de la parte.
- **Cada concepto** lleva un título con un número en un círculo amarillo.
- **Una idea por tarjeta.** Las líneas «Concepto: explicación» o «Concepto → explicación» salen con el concepto destacado (solo si el concepto es una palabra, nunca un cálculo).
- **Los ejemplos con números cortos** (=, →, ×, +) van en un recuadro amarillo; los de varios pasos, como ejemplo resuelto.

### Lección del principio de cada parte (tipo Duolingo)

- **Pantalla inicial** 🎯 «En aquesta lliçó aprendràs», con la lista de conceptos y cuántas preguntas tendrá.
- **Pantallas cortas:** un emoji, un título, 1-2 frases y un ejemplo (`ex` o `w`). Arriba pone «💡 Concepte N de M». Si ayuda, incluyen el dibujo del tema.
- **3-5 pantallas y, entre ellas, 2-3 preguntas fáciles** de «Comprova si ho has entés».
- **Si falla una,** ve la respuesta y se le vuelve a preguntar al final de la lección.
- **Lo acertado no se repite (10/12/2026).** Una pregunta que no ha fallado nunca no se le vuelve a hacer ni se le dice que se repetirá. Si una pregunta de la lección tiene el mismo enunciado que una del tema, son la misma: cuando la acierta en la lección (a la primera o al repetirla al final), cuenta como acertada hoy y sale de la tanda; si ya la acertó hoy, la lección se la salta. Esa respuesta se apunta en la pregunta del tema (punto entero) y no como medio punto de lección, para no contarla dos veces. «Te la volveré a preguntar» solo sale después de fallarla.
- **La primera vez es obligatoria.** Después se puede saltar.

### Estadísticas

- **Siempre lo positivo junto a lo negativo**, pero **primero lo que cuesta** (10/12/2026, decidido por la madre, para que practique eso): «El que més et costa 🔎» (rojo, con cada parte tocable para practicarla) va encima de «El que millor se te dona 💪» (verde) en el tema y en cada asignatura de «Mi progreso».
- **En «Mi progreso»** (sin repetir nada; elegida por la madre el 11/12/2026, prototipo L; se abre desde el menú 👤, o desde el botón del inicio cuando no hay usuario):
  - Arriba, 4 cifras: temas sabidos, días estudiados (desde el principio), respuestas y % de aciertos.
  - Debajo, **las asignaturas en lista** (una tarjeta igual por asignatura, nunca cuadros), primero la que tiene la parte más floja. En cada una: «N de M temas sabidos», su barra verde (aciertos) y roja (fallos) con «N % aciertos · M % fallos», **«🔎 Lo que más te cuesta»** (sus 2 partes más flojas por debajo del 70 %, 11/12/2026 pedido por la madre, en rojo, con su barrita; se toca y empieza a practicar esa parte) y **«💪 Lo que mejor se te da»** (sus 2 mejores partes, en verde, con su barrita; solo texto, no se toca). Si no hay parte floja o buena, esa línea no sale.
  - Los temas van **plegados** en «Ver sus N temas ▾»: al abrir, una línea por tema: debajo del nombre, qué le toca hacer si no está sabido (examen inicial, partes por practicar, examen final o preguntas por corregir), y a la derecha la nota del examen final («🎉 8,7» si está sabido, «📝 6,7» si no). Sin examen final no sale ninguna nota.
  - Sin gráfico de días.
- **En las Estadísticas de la madre** (10/12/2026, elegido por la madre: «compacto, sin información duplicada, que no se repitan los niños y todo de un vistazo sin scroll»): arriba solo «N niños» y «N hoy» (las otras cifras no le sirven); en «👧 Niños», **cada niño una sola vez y en una línea** (hora o día, nombre, barra de aciertos y fallos, temas sabidos, ⚠️); el detalle y las acciones, al tocarlo. Gráficos, registro y finales van en «📜 Registro»; lo que cuesta y «Por tema», en «🧩 Qué cuesta». Ningún dato sale dos veces.
- **En las Estadísticas de la madre**, «ha estudiado» = ha contestado al menos una pregunta ese día, aunque no acabe la tanda (ver §9, 10/12/2026).
- **No hay racha de días seguidos.**
- **Solo aciertos y fallos** (10/12/2026): la barra de cada asignatura y tema dice «N % aciertos · M % fallos» de todas sus respuestas (verde y naranja; en «Mi progreso», verde y rojo, pedido por la madre el 11/12/2026). No se enseña «dominada» (por dentro la práctica sigue usando «acertada dos veces seguidas» para elegir qué repasar).
- **Una parte entra en las estadísticas** cuando tiene al menos 4 respuestas. **70 % o más → «El que millor se te dona»; menos del 70 % → «El que més et costa».**

## 5. Crear un tema nuevo (a partir de fotos de apuntes)

El tema sale ya preparado para más o menos 1 hora, sin que haya que pedirlo, y con todo el temario de las fotos (aunque pase algo de la hora). Pasos:

1. **Leer los apuntes** y corregir lo que esté mal (avisando a la familia).
2. **Partes:** como máximo 5. Si los apuntes dan para más, se juntan partes.
3. **Resumen de cada parte** con títulos (`h`): son los «Conceptes clau» y lo que sale en «Què has de repassar» al acabar el examen final.
4. **Preguntas:** unas 16 en uso por parte (al menos 10, como mucho 20), sacadas de los apuntes y sin casi iguales. Las demás que se escriban van a reserva (`tools/reserva.js`).
5. **Lección de cada parte** (`tools/leccions.js`): 3-4 pantallas, 2-3 preguntas de comprobación y al menos una pantalla con ejemplos (`ex` o `w`), que es lo que sale en «Recorda».
6. **Cálculos:** siempre como ejemplo resuelto (`w`), sección 4.
7. **Mates:** se escribe en `tools/gen-mates.js` y se genera con `node tools/gen-mates.js` (los JSON no se editan a mano). Otras asignaturas: `temes/<asignatura>/<tema>.json` y una línea en `temes/index.json`.
8. **Comprobar:** `node tools/validar.js` sin errores y `node tools/captures.js <tema>` para ver todas las pantallas.
9. **Publicar** (sección 7).

## 6. Progreso y datos

### Dónde se guarda

- **En la base de datos del artefacto:** `data/users/<uid>/lists/progreso/<temaId>` = `{tema, p:{idPregunta:{ok,ko,st,last,t,pt}}, ses:[{t,m,ok,n,lo,ln}]}`.
- **La lección de cada parte:** `p["L:<tema>:<parte>"] = {done,ok,ko,t}`.
- **También en el aparato:** en localStorage, `temas-progreso-v2`. Se mezcla con la nube pregunta a pregunta y gana la más reciente (`t`).
- **Cada respuesta se guarda al momento**, en el aparato y en la nube.
- **La tanda en curso** se guarda en `repas-tanda`. Si la página se recarga, por ejemplo al publicar una versión nueva, sigue donde estaba.
- **App del móvil (GitHub Pages):** cada niño entra con un **usuario y contraseña inventados** (nunca su nombre real ni un correo). Su progreso se guarda en Firebase (`usuaris/<uid>/temes/<tema>`, misma forma que arriba) y en el aparato (`temas-progreso-v2:<uid>`), así que le sigue a cualquier aparato y dos niños pueden usar la misma tablet (menú 👤 → «Cerrar sesión»). El progreso que había antes sin usuario se ofrece al primero que entra («És teu?»). Reglas de la base de datos en `tools/firestore.rules`: cada usuario solo lee y escribe lo suyo, salvo la madre (ADMIN_UID), que lee el progreso y los nombres de todos para Estadísticas y puede pasar el progreso de un usuario a otro. Al entrar se guarda también `usuaris/<uid>` = `{u, t}`: solo el usuario inventado (tiene que ser el suyo propio: las reglas lo comprueban) y la fecha, para que la madre sepa quién es quién si alguien olvida la contraseña. Proyecto Firebase «repasos-53406» de la madre (Authentication con correo/contraseña, Firestore en europe-west1, sin Analytics ni Gemini). La configuración de `FB_CONFIG` en index.html es pública, no es un secreto. Si se vacía, todo se guarda solo en el aparato. **Registro de entradas** (`registre/{id}` = `{uid, u, ev, t}`): al abrir la app con sesión se apunta «entrada» (una cada 30 minutos como mucho por aparato) y al crear usuario, «alta». Solo el usuario inventado, el tipo y la hora: nunca IP, aparato ni ubicación. La madre lo lee todo; el niño solo crea y lee lo suyo, para borrarlo al borrar su usuario. En la lista se enseña el nombre del perfil (`usuaris/<uid>`). Lo de más de 13 meses se borra solo al abrir Estadísticas (así se puede ver el año por meses).

### Lo que no se puede hacer nunca

- **Cambiar o reutilizar el id de una pregunta**, porque el progreso va por id. Al corregir una pregunta se mantiene su id; para quitarla se pone en reserva.
- **Las preguntas nuevas van al final de su parte**, porque en mates los ids dependen del orden.
- **Cambiar la forma del progreso.** Solo se pueden añadir campos nuevos; nunca quitar ni renombrar los que hay.
- **Borrar o reescribir documentos de progreso** sin una migración comprobada.
- **Datos personales en el repo público:** ni nombres, ni correos, ni códigos de acceso, ni nada sobre cómo estudia o qué le cuesta a un niño concreto. Esas notas van en la memoria privada del proyecto, no aquí.

## 7. Publicar

1. `node tools/revisar.js`, sin errores (pasa también `validar.js`), y el **agente revisor** (`.claude/agents/revisor.md`) sin bloqueos: revisa el cambio contra DISENO.md y estas reglas.
2. Probar en el servidor local con el navegador y revisar las pantallas con `node tools/captures.js` y, en tamaño iPhone 11, con `node tools/pantallas.js`. Los dibujos, con `tools/figuras.html`.
3. Si el cambio toca Practicar o los exámenes: `node tools/simular.js` simula el recorrido completo de cada tema desde cero (examen inicial, tandas y examen final) y comprueba que no hay atascos, que hay una tanda por parte, cuánto dura y cuántas preguntas se repiten el mismo día.
   - **No estropear a quien está estudiando:** una tanda o un examen a medias se guarda con sus preguntas y sigue igual tras publicar; lo nuevo se aplica en la siguiente tanda o examen. Nunca se borra un id ni se quita una etapa ya hecha (una parte practicada sigue practicada).
4. **Primero, vista previa (nunca directo):**
   - abrir un PR a `main`, asignado a la madre (los PR salen a su nombre, así que GitHub no puede pedirle revisión: el aviso es el mensaje del hilo);
   - vista previa de la web de los niños (con usuarios): `https://raw.githack.com/Noeliadv92/repasos/<rama>/index.html`, que sirve la rama del PR tal cual;
   - si el cambio toca la app de Claude, publicarlo también en el artefacto privado de pruebas «Temes d'estudi · prova» (no en el de verdad);
   - avisarla en el hilo con el enlace de la vista previa y qué probar.
5. **Solo cuando la madre lo ha probado y fusiona el PR** se publica de verdad:
   - GitHub Pages (la web que usan los niños) se actualiza sola al fusionar;
   - el artefacto «Temes d'estudi» (con `vendor/fonts/`, que lleva las letras): comprobar antes el progreso (db_list), no publicar si se está a mitad de un examen (mirar la hora del último progreso) y comprobarlo después (tiene que seguir entero).
6. **Nunca** se sube nada directo a `main`: la rama está protegida y solo se cambia con un PR que fusiona la madre.
7. **Si el cambio toca `tools/firestore.rules`:** pasar `tools/probar-reglas.mjs` con el emulador (instrucciones dentro del archivo) sin ningún caso mal. Las reglas se publican en Firebase (consola → Firestore → Reglas) solo después de fusionar y con el permiso de la madre.

### Quién puede subir o cambiar temas (10/12/2026)

Solo la madre (su usuario de la web, el de `ADMIN_UID`, y su cuenta de GitHub). Lo garantizan cuatro cosas, y hay que mantenerlas:
- **Los temas son archivos del repositorio** (`temes/`). La web solo los lee; no tiene ninguna pantalla para crear ni cambiar temas o preguntas. Subir fotos de apuntes solo existe en la app privada de Claude de la madre, nunca en GitHub Pages.
- **Firebase no guarda contenido:** solo progreso, nombres y registro. Sus reglas no dejan a nadie (tampoco a la madre) crear temas, asignaturas ni preguntas, y cada niño solo escribe lo suyo, con su propio nombre de usuario.
- **GitHub:** el repositorio es de la madre y no tiene colaboradores, claves de despliegue ni webhooks. `main` está protegida («Proteger main», sin excepciones) y GitHub Pages publica solo desde `main`. Cualquiera puede ver el código o proponer un cambio, pero solo ella puede fusionarlo.
- **Firebase y la app de Claude:** solo la madre es miembro del proyecto Firebase, y los artefactos «Temes d'estudi» y «· prova» son privados.

## 8. Estructura del proyecto

```
index.html             La app entera (HTML, estilos y código). Funciona igual en Claude y en el móvil.
sw.js                  Modo sin conexión del móvil (primero la red, si no hay, la copia guardada).
manifest.webmanifest   App instalable en el móvil. icon.svg: el icono (la guineu); icon-*.png salen de él con tools/icono.js.
.nojekyll              Para que GitHub Pages sirva los archivos tal cual.
REGLAS.md              Este documento.
DISENO.md              Plantilla de diseño: colores, letra, componentes, textos e icono.
CLAUDE.md              Lo primero que lee Claude: leer reglas y diseño, revisar antes de publicar.
.claude/agents/revisor.md  Agente que revisa cada cambio contra DISENO.md y REGLAS.md.
temes/
  index.json           Lista de temas: id, asignatura, título, idioma y archivo.
  <asignatura>/*.json  Cada tema: parts (resum, leccio), figures (SVG) y preguntes.
tools/
  gen-mates.js         Genera los temas de mates: resúmenes, preguntas calculadas y dibujos.
  exemples.js          Ejemplos resueltos (multiplicaciones en columna, pasos y comprobación).
  leccions.js          Lecciones de todos los temas (se aplican al generar).
  reserva.js           Qué preguntas están en uso en cada tema (las demás, r:1).
  validar.js           Comprueba todos los temas: estructura, ids, tamaño del banco, enunciados repetidos, cuentas y formato.
  simular.js           Simula repasos completos: atascos, tiempo y preguntas repetidas el mismo día.
  captures.js          Fotos de todas las pantallas de un tema para revisarlas.
  figuras.html         Ver todos los dibujos de un tema en el navegador.
  mock.js              Simula la base de datos de Claude para pruebas locales.
  icono.js             Genera los PNG del icono a partir de icon.svg.
  revisar.js           Revisor automático: validador, paleta, modo claro, letra, icono, ids y datos personales.
  pantallas.js         Fotos a tamaño iPhone 11 y comprueba que la acción principal se ve sin scroll.
  disseny.html         La plantilla de diseño en pantalla (colores y componentes reales).
  firestore.rules      Reglas de Firebase: cada niño solo ve su progreso; la madre ve los nombres y puede pasar progreso (se pegan en la consola).
  probar-reglas.mjs    Prueba las reglas de Firebase con el emulador: nadie crea temas ni toca datos de otros.
vendor/firebase/       Librería de Firebase copiada aquí (no se carga nada de otros dominios).
vendor/fonts/          Letras Lexend y Caveat copiadas aquí (antes venían de Google Fonts).
```

**Comandos:**
- `node tools/gen-mates.js` → regenera los temas de mates (y aplica lecciones y reserva).
- `node tools/leccions.js` → aplica solo las lecciones (temas que no son de mates).
- `node tools/validar.js` → comprueba los temas.
- `node tools/revisar.js` → comprueba todo el cambio contra DISENO.md y REGLAS.md antes de publicar.
- `python3 -m http.server 8765` y abrir `http://localhost:8765` → probar la app; `node tools/captures.js` → fotos de las pantallas.

**Dónde va cada cosa:** el texto y las preguntas de mates en `gen-mates.js`; las lecciones en `leccions.js`; lo que está en uso en `reserva.js`; cómo se dibuja todo en `index.html`. Nada visual se hace a mano tema por tema.

## 9. Lo aprendido (decisiones con fecha)

- **8/12/2026 · Repaso de 1 hora.** Se usa el día antes del examen, no varios días. Se quitaron los mini-exámenes y los repasos de días siguientes; quedan examen inicial → práctica de lo flojo → examen final.
- **8/12/2026 · Las multiplicaciones repetidas cansan.** Como mucho 2-3 cálculos largos por tema y ninguna pregunta repetida el mismo día.
- **8/12/2026 · Tema sabido con 8 o más** en el examen final; si no, se practican solo las partes falladas.
- **8/12/2026 · Mates T1, parte n4** (gráficos de barras) se queda con 9 preguntas: decidido por la familia, no completarla.
- **8/12/2026 · Puntos difíciles del nivel:** el orden de las operaciones (× antes que + y −) y las multiplicaciones largas con llevadas. Por eso tienen ejemplos resueltos con colores y la corrección paso a paso.
- **8/12/2026 · Explicaciones confusas.** Los cálculos en una línea con flechas no se entendían, y la app resaltaba trozos de cálculo como si fueran conceptos. Ahora van como ejemplo resuelto y el validador lo exige.
- **9/12/2026 · Plantilla de diseño y revisor.** Pedido por la madre: DISENO.md con colores, letra y componentes; `tools/revisar.js` y el agente revisor comprueban cada cambio antes de publicar. Icono nuevo: la guineu (la madre descartó libreta, lápiz, búho y animales infantiles; tiene que servir también para adultos).
- **9/12/2026 · La web se comparte con amigos del cole.** Cada niño entra con un usuario inventado y su progreso se guarda en Firebase. Sin Google Analytics (son menores); estadísticas propias anónimas solo para la madre. Solo la madre publica: `main` protegida, todo por PR y vista previa antes. Se quitaron de este documento los datos sobre la niña.
- **9/12/2026 · Mucho scroll en el iPhone 11.** Pantallas más compactas en el móvil, botón «Següent/Continuar» pegado abajo y «▶ Practicar» junto a la nota del examen inicial. Regla en DISENO §4 «Sin scroll»; lo comprueba `tools/pantallas.js`.
- **9/12/2026 · Nombre e idioma.** (Los artefactos de Claude conservan su nombre interno «Temes d'estudi» y «Temes d'estudi · prova» para no perder el progreso guardado; lo que ve la niña dice «Mi Repaso».)
   La madre eligió el nombre **«Mi Repaso»** para todo (antes: «Temes d’estudi» en la cabecera y «Repasos» en el icono) y que no se traduzca. La interfaz de cada tema sale en su idioma (castellano, valenciano o inglés); fuera de los temas, en castellano, por ser más universal. Regla en §4 «Nombre e idioma».
- **9/12/2026 · Faltaban preguntas y se repetían.** Con 8 por parte, el examen inicial, la práctica y el final repetían las mismas (unas 7 de las 15 del final ya las había visto ese día). Ahora el inicial, la práctica y el final cogen primero las no vistas hoy (los exámenes siguen igual: 2 por parte y 15), la práctica de una parte lleva todas las que no ha visto hoy, y en Coneixement del medi el banco pasa a unas 16 por parte con preguntas ya escritas de los apuntes (sin inventar ni casi-duplicadas). Mates se queda como estaba. Simulado: 0 repetidas en el primer examen final de Els romans (antes 7).
- **9/12/2026 · Interfaz más limpia** (pedido por la madre). «Cambiar de usuario» pasa a llamarse **«Cerrar sesión»** y va en un menú 👤 de la cabecera, que ahora ocupa una sola línea. (Se probó un botón «Seguir donde lo dejaste» en el inicio y la madre lo descartó.) En la pantalla de entrar, las pestañas son un interruptor gris, para que no haya dos botones azules «Entrar». Los números de «Mi progreso» van en 2 × 2 (quitados ese mismo día con el rediseño de «Mi progreso»).
- **9/12/2026 · La web se actualiza sola.** Quien no recargaba seguía con la versión vieja. Ahora la web mira cada 5 minutos (y al volver a ella) si hay una versión nueva publicada, y se recarga sola **solo en un momento tranquilo**: sin tanda, lección ni examen a medias, con el progreso ya guardado y sin nada escrito en la pantalla de entrar. Nunca recarga a mitad de algo. Solo en la web del móvil (en la app de Claude se publica a mano, como dice §7).
- **9/12/2026 · Diseño unificado** (la madre: «unificar y dar coherencia»). Hoja de diseño visual «Mi Repaso · Hoja de diseño» (artefacto de Claude). La app pasó de 27 tamaños de letra a 9 (más los adaptables), de 14 esquinas a 4 más redondo, de 22 amarillos a 4, y cada emoji significa una sola cosa (🎯 ya no es «aciertos»: es 👍; ⭐ ya no es «dominadas»: es 🏅; la lección es 🎓). Reglas en DISENO §2, §3, §4 y §6.
- **9/12/2026 · «Mi progreso» en un solo sitio** (pedido por la madre: estaba en dos sitios y no le gustaba). Elegido entre 3 prototipos: semana arriba y, por asignatura, los temas como objetivos y lo mejor y lo peor de esa asignatura. Se quitan las 4 cifras, el detalle de partes y exámenes y el botón del inicio (si hay usuario, está en el menú 👤).
- **9/12/2026 · Asignaturas plegables en «Mi progreso»** (pedido por la madre, para cuando haya muchas): sale abierta la última estudiada; cerrada dice «N de M temas sabidos».
- **9/12/2026 · La madre ve el progreso de cada niño.** En Estadísticas, al tocar un niño sale «📈 Ver su progreso»: la misma pantalla «Mi progreso» que ve el niño, solo para leer (sin borrar cuenta), en `#nen-<uid>`. Solo el usuario de la madre.
- **Respuestas numéricas:** se acepta texto o unidades detrás del número, porque es normal escribir «150 llapis».
- **9/12/2026 · Estadísticas con nombres y contraseña olvidada.** La madre quiere ver el usuario de cada niño por si olvida la contraseña. Al entrar, la app guarda `usuaris/{uid}` = `{u, t}` (solo el usuario inventado). No hay correo, así que la contraseña no se recupera: el niño se crea un usuario nuevo y la madre, desde Estadísticas, le pasa el progreso del antiguo (se suma, no se pierde nada; si los dos contestaron la misma pregunta, gana la respuesta más reciente, como al mezclar aparatos). Antes de escribir un tema, cada aparato lee y mezcla lo que hay en la nube, para no pisar lo que no conoce. Las reglas nuevas de `tools/firestore.rules` (perfil y escritura de la madre) se publican en Firebase solo al fusionar el PR, con su permiso.
- **9/12/2026 · Estadísticas en 3 pestañas.** La madre eligió las tres propuestas en pestañas: **Hoy** (actividad de hoy, respuestas por día de 2 semanas, quién lleva 3 días o más sin estudiar, exámenes finales de la semana), **Niños** (ficha por niño con sus 14 días y notas del examen final; filtro «Necesitan ayuda» = 3 días sin estudiar o un examen final sin «sabut»; desde el 9/12/2026, en verde solo los finales con el tema sabido) y **Qué cuesta** (% de fallos por asignatura, por parte y por pregunta, con la respuesta). Todo sale de los datos que ya se guardan; no hace falta guardar nada nuevo.
- **9/12/2026 · Volver atrás.** A la madre no le gustaban los enlaces «Inicio · …» de arriba. Ahora cada pantalla tiene un botón «‹ Pantalla anterior» arriba a la izquierda (Inicio, la asignatura, Estadísticas…), igual en toda la app. El botón atrás del navegador sigue funcionando.
- **9/12/2026 · Un aviso no parece un botón.** El aviso amarillo «Et falten N parts per practicar» parecía un botón. Ahora un aviso que no se toca va como texto, sin recuadro; el recuadro de color queda solo para lo que se puede tocar. Lo comprueba el revisor (DISENO §8).
- **9/12/2026 · Examen inicial más largo y examen final más fiable** (la madre: «saber bien qué es lo que no se saben»; reglas para cualquier asignatura). El inicial pasa a 3 preguntas por parte (unos 3 minutos más). El final pone al menos 3 de cada parte y una parte con 2 o más fallos y menos del 70 % no deja dar el tema por sabido aunque la nota sea 8. Simulado (`tools/simular.js`, 60 repasos por tema): acabar «sabut» con una parte floja sin practicar baja de 1 de cada 2 repasos a 1 de cada 3; el primer examen final llega unos 6-10 minutos más tarde (máx. 59 en Els romans) y se repite el final algo más a menudo.
- **9/12/2026 · Salir igual que volver.** El botón «Eixir» de preguntas, exámenes y lecciones es ahora igual que los de volver: «‹ Eixir» arriba a la izquierda. Todos los botones de salir o volver tienen el mismo aspecto (lo comprueba el revisor).
- **10/12/2026 · Registro de entradas y más plegables.** La madre quería ver, como en Kibana, las últimas conexiones y las cuentas nuevas. Estadísticas tiene una 4.ª pestaña **Registro**: cifras de hoy y de la semana, entradas por día, la lista por días (lo último arriba, filtro Todo / Entradas / Nuevas) y «Última vez que entraron». Todas las secciones de Estadísticas son plegables. Sin rastreo: solo usuario y hora, se borra a los 13 meses (ver §6). Necesita las reglas nuevas de `tools/firestore.rules` publicadas en Firebase; sin ellas la pestaña lo avisa en gris y la app funciona igual.
- **10/12/2026 · Registro: un gráfico y totales.** La madre: «el informe valioso es el total». Arriba, cifras totales (niños, entradas, cuentas nuevas, cuántos han entrado esta semana); un solo gráfico con entradas y cuentas nuevas apiladas, por día (2 semanas) o por mes (desde que empezó el registro). Los totales y los meses se cuentan en el servidor (`getCount`), sin descargar las entradas. El registro se guarda 13 meses para poder ver el año.
- **10/12/2026 · Estadísticas coherentes.** La madre veía «1 ha estudiado hoy» sin saber quién. Una sola regla para todo: **ha estudiado** = ha contestado al menos una pregunta ese día (aunque no acabe la tanda; una lección sola no cuenta); **respuestas de un día** = lo mayor entre las tandas acabadas y las preguntas cuya última respuesta fue ese día; **aciertos en 7 días** = de las preguntas contestadas en 7 días, las que acertó la última vez. En «Hoy», la lista «Hoy han estudiado». Tocar un nombre en cualquier pestaña abre su ficha. Niños es una lista compacta (un niño por fila, sus temas a la derecha; el motivo de «necesita ayuda» debajo; los 14 días y el resto, al abrirla). El Registro ya no filtra por niño: sus entradas salen en la ficha. «Qué cuesta» es desde el principio (el progreso guarda el total por pregunta, no por fechas).
- **10/12/2026 · Solo la madre sube temas.** Antes de subir dos asignaturas nuevas, la madre pidió asegurarse de que solo ella puede añadir o cambiar material. Revisado todo (web, Firebase, GitHub, app de Claude): ya era así. Se cerró un hueco pequeño: un niño podía guardar en su perfil el nombre de otro (o el de la madre) y salir así en Estadísticas; ahora el nombre tiene que ser su propio usuario. `tools/probar-reglas.mjs` lo comprueba. Detalle en §7 «Quién puede subir o cambiar temas».
- **10/12/2026 · Valencià por unidades.** La madre subió las fotos de Valencià de una vez y pidió separarlo «por unidades, como mates»: un tema por cada Situació d'aprenentatge (SA1 «La fira», SA2 «L'entrevista més personal»), con las partes de sus «Sabers bàsics». Lo que no es de Valencià (una auca de Jaume I, que es de Medi) no entra. Tampoco las lecturas («El clot», «Les flors més grans del món»): sin el texto delante no se pueden contestar y en el examen del cole ya les dan el texto (decidido por la madre). SA2 deja unas 16 en uso por parte (el resto en reserva).
- **10/12/2026 · Subir fotos mejor.** En la subida de Valencià, 4 fotos se subieron dos veces y 16 se quedaron sin leer (cuando el lector se satura, se perdían las que esperaban). Ahora: la misma foto no se sube dos veces (huella SHA-256 del archivo, aviso «Esta foto ya estaba»), las que no se leen se reintentan solas, sale «Leídas X de Y» y un botón «Leer las que faltan», y hay un campo «¿Qué entra en el examen?» (se guarda en la subida como `examen`).
- **10/12/2026 · Practicar una parte suelta.** La madre pidió que puedan practicar una sección concreta (por ejemplo, b/v). Cada parte de «El teu camí» se puede tocar entera (modo `part`) con su lección y sus preguntas; el camino normal de 1 hora sigue igual.
- **10/12/2026 · El 8 del examen inicial engañaba.** La niña sacó un 8,8 en el inicial de Valencià, corrigió los fallos y parecía que ya no tenía nada que repasar. Ahora el inicial no da nota grande («es el punto de partida»), el tema enseña los 3 pasos y las partes acertadas llevan un repaso corto de 5 preguntas. Además, una fallada acertada hoy no vuelve hoy. Coste medido con simular.js (20 repasos): hasta el primer final, Els romans 44 → 53 min de media (máx. 60), Valencià S1 28 → 35, S2 35 → 44, mates 29-36 → 33-35. Cabe en 1 hora, pero justo.
- **10/12/2026 · Examen inicial más largo.** La madre pidió una pregunta más por parte sin que se repitan después. Va con 4 en las partes de 14 o más preguntas (Medi, Valencià) y sigue con 3 en mates, que tiene pocas; la madre aceptó que pase algo de 1 hora; esos minutos de más se restan de la práctica para no pasar de 1 hora. Medido (30 repasos): hasta el primer final, Els romans 53 min de media (máx. 65), Valencià S1 39 (máx. 48), S2 46 (máx. 57), mates 30-36 (máx. 60).
- **10/12/2026 · La hora no es un límite fijo.** La madre: «si pasa de 1 h no pasa nada; que entre todo el temario de las fotos». Al crear un tema, entra todo lo de los apuntes (sin preguntas de lecturas del libro). Después añadió: «lo importante es no repetir preguntas; que vayan bien preparados pero no estén más de 2 h estudiando». simular.js avisa a partir de 60 min hasta el primer final y da error por encima de 90 (así, con un final repetido, queda en unas 2 h).
- **10/12/2026 · Un color por asignatura.** La madre pidió Valencià y Castellano en rojo/naranja, Mates en azul y Medi en verde. Antes el color salía al azar del nombre. Ahora es fijo (Valencià rojo, Castellano naranja, Mates azul, Medi verde; tabla en DISENO §2) y se ve igual en Inicio, la asignatura y sus temas, «Mi progreso» y Estadísticas. Solo como barra de 6 px, para no mezclarlo con verde = bien ni rojo = fallo.
- **10/12/2026 · La de «¡Enhorabuena!» salía dos veces.** En Castellano la niña acertó en la lección «¿«¡Enhorabuena!» es un enunciado…?» y la misma pregunta le salió otra vez en la tanda, sin haberla fallado (19 preguntas de lección eran iguales a una del tema, en todas las asignaturas). Regla de la madre: una pregunta que no se ha fallado nunca no se repite. Ahora la de la lección y la del tema cuentan como la misma (§4 «Lección»).
- **10/12/2026 · Estadísticas en 2 pestañas.** La madre pidió juntar Hoy, Niños y Registro en una sola. Quedan **Niños** (cifras de hoy y de 7 días, «Hoy han estudiado», la lista de cada niño con el filtro «Necesitan ayuda / Todos», el gráfico de entradas y cuentas nuevas con sus totales, y plegados: respuestas por día, finales de la semana, registro y por tema) y **Qué cuesta**. Se quitaron «Llevan días sin estudiar» y «Última vez que entraron» porque repetían lo que ya dice la lista de niños (el motivo y el último día van debajo de cada nombre). Los totales (entradas y cuentas nuevas) pasan a la línea gris de «Entradas y cuentas nuevas».
- **10/12/2026 · La corrección no se veía en el ordenador.** Al pulsar una respuesta, «bien/mal» y la explicación quedaban por debajo de la pantalla (la cabecera del ordenador es alta) y solo se veían con zoom al 80 %. Ahora la página baja sola hasta la corrección, y con «Recorda» hasta las respuestas. `tools/pantallas.js` comprueba la corrección de cada pregunta (inicial, práctica, «Recorda» y final) y se ha probado en ordenador, portátil, tableta y móviles (DISENO §4 «Sin scroll»).
- **10/12/2026 · Fuera «dominadas».** La madre: «las dominadas no están claras, sale 0 %; dejar solo aciertos y fallos». La barra del inicio, de cada asignatura y de cada tema pasa a «aciertos · fallos» de las respuestas, y se quita la frase de «dominada» de cada tema.
- **10/12/2026 · Ordenador más compacto.** En el portátil todo salía grande y apretado en una columna y las tarjetas quedaban cortadas. Dos columnas no le gustaron a la madre; ahora, desde 900 px de ancho, la cabecera va en una fila y el tema sigue en una columna más ancha y compacta (DISENO §4 «Ordenador»). En «El que més et costa» cada parte floja se toca para practicarla sola, aunque ya haya corregido los fallos.
- **10/12/2026 · Lo que cuesta, primero y en rojo.** La madre pidió «El que més et costa» en rojo y encima de lo que mejor se le da, para que practique eso. Se usa el rojo de corrección (no el de Valencià) y cambia la regla anterior (verde antes, naranja).
- **10/12/2026 · El navegador preguntaba por la contraseña.** Si se abría «Borrar mi usuario» y se salía sin cerrarlo, el campo de contraseña seguía ahí cada vez que se abría «Mi progreso»; el navegador lo rellenaba solo y luego preguntaba si guardarla. Ahora se cierra y se vacía al salir de la pantalla.
- **10/12/2026 · Sin «Tema sabut» con fallos pendientes** (la madre: con un 10 en el final y 17 fallos en 🎯 parecía que ya no había que practicar). Tema sabido exige además no tener preguntas cuya última respuesta fue un fallo. Mientras tanto se dice la nota y cuántas quedan, con el botón 🎯. Y lo que cuesta (partes por debajo del 70 %) se puede seguir practicando aunque el tema esté aprobado. En Estadísticas, igual (`pendD`).
- **10/12/2026 · Estadísticas y «Mi progreso» compactos** (la madre eligió entre 7 prototipos). Estadísticas: arriba «niños» y «hoy», pestañas de icono 👧 🧩 📜 y un niño por línea, todo sin bajar en el iPhone 11. «Mi progreso»: 4 cifras y una tarjeta igual por asignatura, con sus temas en líneas y la nota del final; fuera el gráfico de días, los plegables y las cajitas vacías. «Temas sabidos» se cuenta siempre sobre todos los temas (igual en la lista de niños y en «Mi progreso»).
- **11/12/2026 · «Mi progreso» por asignaturas en lista** (la madre eligió el prototipo L tras ver H, I, J y K: «lo que más cuesta y lo que mejor se te da debería ir en cada asignatura, con la barrita verde y roja, y las asignaturas por lista y no en cuadrados»). Cada asignatura lleva su barra, su parte más floja (tocable, practica esa parte) y su mejor parte; los temas, plegados. Los cuadros 2×2 se descartaron.
- **11/12/2026 · Textos más claros en «Mi progreso» y Estadísticas** (la madre: «sin final» no se entendía). Cada tema dice qué le toca hacer y la nota lleva 📝 (examen final) o 🎉 (sabido); «días (de 14)» pasa a «días estudiados»; en Estadísticas, «todavía sin examen final», los puntos de días y la leyenda de la lista explicados en frase entera. Con un 8 o más y una parte floja: «¡Buena nota! Pero una parte te cuesta…» (no «hace falta un 8»). Mismas palabras para lo mismo: «nota del final» con 📝, «Partes que más cuestan» con 🔎, «Todavía…» (no «Aún»), % de 🧩 con «fallos»; el plegable «📜 Registro» pasa a «🔑 Lista de entradas» (la pestaña ya se llama Registro).
- **11/12/2026 · Dos de cada.** La madre pidió que en cada asignatura de «Mi progreso» salgan 2 partes en «Lo que más te cuesta» y 2 en «Lo que mejor se te da» (si las hay). El título sale una vez, encima de la primera.
- **11/12/2026 · Otra vez «¿Guardar contraseña?».** A la madre le seguía saliendo al navegar después de entrar. Al entrar y al cambiar de pantalla se vacían los campos de contraseña antes de quitarlos, para que el móvil no crea que se acaba de enviar una contraseña.
- **12/12/2026 · Estadísticas se quedaban en «Cargando…».** En el iPhone (abierta desde WhatsApp) la carga se colgó y no salía nada: si una petición a Firebase no contesta (móvil en segundo plano o sin cobertura), se esperaba para siempre y las siguientes cargas no arrancaban. Ahora cada carga tiene 25 s; si no llega, sale «No se han podido cargar» con el botón «🔄 Volver a intentar». Los niños se pintan en cuanto llegan y los totales del registro, después.
- **17/12/2026 · Revisión de seguridad.** La madre pidió revisar vulnerabilidades y ciberataques. Se comprobó que un niño no puede leer ni cambiar datos de otro, ni entrar en Estadísticas, ni colar código en los nombres (todo se escapa). Se cerraron tres huecos pequeños: (1) las letras venían de Google Fonts, así que cada aparato de los niños se conectaba a Google al abrir la web; ahora están en `vendor/fonts/` y la web solo habla con GitHub y Firebase; (2) las reglas de Firebase ponen tope de tamaño y de tipo al progreso (como mucho 1000 respuestas y 400 sesiones por tema, nombre de tema solo con letras, números y guiones), para que nadie pueda llenar la base ni las Estadísticas de basura; (3) el nombre de usuario solo puede tener los caracteres que deja la pantalla de entrar, también si alguien crea la cuenta por fuera de la web. `tools/probar-reglas.mjs` lo comprueba (35 casos).

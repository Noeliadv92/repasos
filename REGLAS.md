# Reglas de la web de repaso

Decisiones tomadas con la familia. Son obligatorias para cualquier cambio y para cada tema nuevo.
Si una regla cambia, se actualiza aquí en el mismo cambio.

## 1. Objetivo

- **Cada tema se repasa en una sola sesión de 1 hora como máximo, el día antes del examen del cole.** No es un repaso de varios días.
  - Examen inicial: unos 7 minutos (2 preguntas por parte).
  - Lecciones y práctica, solo de las partes que falla: unos 8 minutos por parte (máximo unos 40).
  - Examen final: unos 10 minutos.
  - Repetir los errores del examen: unos 5 minutos.
- **Medidas reales (diciembre 2026):** unos 40 segundos por pregunta y unos 3 minutos por lección.
- **Tiene que estar todo lo necesario para el examen**, sin preguntas de más ni repetidas.
- **Los datos tienen que ser correctos.** Todo el contenido se revisa y cada resultado de mates se calcula.
- **El progreso no se pierde nunca** (ver sección 5).

### Al crear un tema nuevo (fotos de apuntes)

El tema sale ya preparado para 1 hora, sin que haya que pedirlo:
- **Como máximo 5 partes.** Si los apuntes dan para más, se juntan partes.
- **Unas 8 preguntas en uso por parte y 30-40 por tema** (nunca más de 45). Las demás que se escriban van a reserva.
- **Lección de 3-4 pantallas y 2-3 preguntas de comprobación** por parte.
- **Cada parte con al menos 4 preguntas en uso**: 2 salen en el examen inicial y el resto se practica.
- **Cada lección con al menos una pantalla con ejemplos (`ex`)**: es lo que sale en «💡 Recorda» cuando una pregunta se falla 3 veces.
- **Cada parte con títulos (`h`) en el resumen**: son los conceptos que salen en «Què has de repassar» al acabar el examen final.
- **Preguntas `num` con unidades**: la unidad va en `u` («kg», «€»); la respuesta vale aunque la niña escriba texto o unidades detrás.
- **Lo demás es automático en la app y vale para todos los temas** (sección 4): examen inicial de 2 preguntas por parte, práctica solo de las partes falladas, examen final de 15 siempre abierto con estadísticas, tema sabido con 8 o más, «Recorda» tras 3 fallos.
- `node tools/validar.js` comprueba todo esto y avisa si un tema o una parte se pasa o se queda corto.
- **Al publicar un tema nuevo**: en el artefacto de Claude y en `main` de GitHub (app del móvil), comprobando el progreso antes y después.

## 2. Diseño

### General

- **Siempre colores claros**, nunca modo oscuro: el tema claro está forzado.
- **Visual antes que texto.** Emojis o dibujos, tarjetas, barras y recuadros para los ejemplos.
- **Nada de párrafos largos.**
- **Idiomas:**
  - **Todo en el mismo idioma: la interfaz está en valenciano (AVL)**, como los temas. Nunca mezclar castellano y valenciano en pantalla.
  - El contenido va en el idioma de la asignatura: valenciano normativo (AVL), castellano o inglés.
- **Todo lo visual es común a todas las asignaturas.** Se genera a partir de los datos, no a mano tema por tema.

### Mates

- Los gráficos, rectas, tablas y figuras de los apuntes se redibujan como SVG.
- Los dibujos no llevan palabras que den la respuesta.

### Ejemplos resueltos (cálculos)

- **Todo cálculo de ejemplo va como ejemplo resuelto (`w`)**, en el resumen, en la lección y en «Recorda»: la operación arriba, la cuenta en columna si es una multiplicación, los pasos numerados (1, 2, 3) con frases cortas y el resultado final en verde («437 × 4 = **1.748**»).
- **Multiplicaciones en columna:** cada paso tiene un color, y las cifras que salen de ese paso y las que «me'n porte» van del mismo color, para que se vea de dónde sale cada cifra. Por dos cifras: las dos filas y el buit a la dreta.
- **Las multiplicaciones se generan con `tools/exemples.js`** (resultados calculados). Los demás ejemplos se escriben con `X.pas()`, que comprueba el resultado.
- **Si falla una multiplicación**, la corrección enseña el ejemplo resuelto de esa misma cuenta.
- **Nunca cadenas de flechas o cálculos en una sola línea** («4 × 4 = 16, + 1 = 17 → 1.748»): se parten en pasos.
- `validar.js` comprueba que cada «A = B» de los textos cuadra.

### Resumen («Leer el resumen»)

- **Arriba, los «Conceptos clave»:** etiquetas numeradas, una por cada título (`h`) de la parte.
- **Cada concepto** lleva un título con un número en un círculo amarillo.
- **Una idea por tarjeta.** Las líneas «Concepto: explicación» o «Concepto → explicación» salen con el concepto destacado.
- **Los ejemplos con números** (=, →, ×, +) van en un recuadro amarillo.

### Lección del principio de cada parte (tipo Duolingo)

- **Pantalla inicial** 🎯 «En esta lección vas a aprender», con la lista de conceptos y cuántas preguntas tendrá.
- **Pantallas cortas:** un emoji, un título, 1-2 frases y un recuadro con el ejemplo. Arriba pone «💡 Concepto N de M». Si ayuda, incluyen el dibujo del tema.
- **Entre pantallas** hay 2-3 preguntas fáciles de «Comprueba si lo has entendido».
- **Si falla una,** ve la respuesta y se le vuelve a preguntar al final de la lección.
- **La primera vez es obligatoria.** Después se puede saltar.

### Estadísticas

- **Siempre lo positivo junto a lo negativo:** «Lo que mejor se te da 💪» (verde) va antes que «Lo que más te cuesta 🔎» (naranja).
- **En «Mi progreso»:**
  - Indicadores con icono: días estudiando, respuestas, % de aciertos y dominadas.
  - Barras de preguntas por día de los últimos 14 días.
  - Barras de % de aciertos por parte.
  - Gráfico de notas de examen con ⭐ en la mejor.
- **No hay racha de días seguidos.**
- **«Acertada»** = acertada al menos una vez. **«Dominada»** = acertada dos veces seguidas.
- **Una parte entra en las estadísticas** cuando tiene al menos 4 respuestas. **70 % o más de aciertos → «El que millor se te dona»; menos del 70 % → «El que més et costa».**

## 3. Contenido y preguntas

- **Nivel 9 años:** frases cortas, opciones claras y sin trampas.
- **Solo lo que dicen los apuntes, ya corregido.** No se pregunta nada en lo que los expertos no se ponen de acuerdo.
- **Errores en los apuntes o en las respuestas de la niña:** se corrigen y se avisa a la familia.
- **Tipos de pregunta permitidos:**
  - `test`: 3-4 opciones, que salen desordenadas.
  - `vf`: verdadero o falso.
  - `num`: para cálculos. Si escribe el número con texto o unidades detrás («150llapis», «150 kg»), vale si es el único número de la respuesta.
- **Nunca preguntas de autoevaluación** («¿la sabías?»): tiene que demostrar que lo sabe. El validador rechaza el tipo `fitxa`.
- **Cantidad:**
  - Unas 8 preguntas en uso por parte (como mucho 10).
  - 30-40 en uso por tema (como mucho 45), para que quepa en 1 hora.
  - Ningún ejercicio repetido del mismo tipo más de 2-3 veces. Los cálculos largos (multiplicaciones de dos cifras, etc.) cansan mucho: 2-3 por tema como máximo.
- **Cada concepto del resumen tiene al menos una pregunta** y aparece en la lección.
- **Cada parte tiene su lección:** 3-5 pantallas y 2-3 preguntas de comprobación.

## 4. Cómo funcionan los modos

### Examen inicial

- **Cada tema empieza con un examen inicial:** 2 preguntas de cada parte (unos 7 minutos), corregidas al momento.
- **Parte con las 2 bien → «Ja la saps» ✅:** no hace falta practicarla.
- **Parte con algún fallo → se practica:** su lección (se puede saltar si ya la había hecho) y una tanda con sus preguntas.
- Al acabar sale «Què practicaràs»: lo que ya sabe (verde) y lo que va a practicar (naranja), con el tiempo que le llevará.
- Para repetir el diagnóstico más adelante, se hace otro examen inicial (cuenta el último).

### Practicar

- **Es automático:** solo hay un botón grande, arriba del todo del tema: «▶ Examen inicial» si aún no lo ha hecho y «▶ Practicar» después. Debajo, tres tarjetas de colores con icono (📖 resum, 📝 examen, 🎯 el que més falle) y luego «El teu camí». No se eligen partes.
- **Solo las partes que falló en el examen inicial**, por orden (`plan()` en index.html):
  - La tanda empieza por la **lección** de esa parte.
  - Luego **todas sus preguntas** (hasta 8), en su orden.
  - Entre ellas, **hasta 2 de las que ha fallado antes**, de cualquier parte.
- **Las falladas vuelven en la tanda siguiente, el mismo día.** No hay repaso de días siguientes.
- Cuando ha practicado todas las partes que fallaba, Practicar sigue disponible como repaso libre.
- **Pruebas:** antes de publicar un cambio en Practicar, simular el recorrido completo de cada tema desde cero (examen inicial y tanda tras tanda hasta practicar todo lo que falló) y comprobar: sin atascos, sin preguntas repetidas en una tanda, una tanda por parte y cabe en 1 hora.
- Arriba del botón, **«🗺️ El teu camí»** enseña cada parte: hecha ✅, «Ara et toca» 👉 o lección pendiente, con cuántas preguntas lleva.
- Al acabar una tanda, **«▶ Continuar practicant»** prepara la siguiente.
- **La lección de cada parte** sale antes de sus preguntas.
- **Si una pregunta ya la ha fallado 3 veces o más**, antes de contestarla sale «💡 Recorda» con los ejemplos de la lección de su parte (sin la respuesta). En el examen final no sale.
- **Las preguntas de la lección cuentan medio punto:** en la nota de la tanda y en el % de aciertos de la parte. Solo cuenta el primer intento.

### Mini-examen por parte

- **Ya no está en el camino** (quitado el 8/12/2026 para que el repaso quepa en 1 hora). El código sigue en index.html pero no se enseña. Las notas de mini-exámenes ya hechos se conservan.

### «Lo que más fallo» (El que més falle)

- **Siempre disponible** en cuanto haya algún fallo: repasar errores nunca se bloquea. Si no hay nada que repasar, sale ✅ «Res pendent».

### Examen final

- **Siempre abierto**: se puede hacer en cualquier momento. Lo normal es hacerlo después de practicar lo que falló en el examen inicial.
- **Tema sabido = 8 o más en el examen final.** Sale «🎉 Tema sabut!» y queda así en el tema y en la barra 🏆.
- **Con menos de un 8**, sale «Encara no està sabut» con las partes en las que ha fallado alguna pregunta: se practican (lección + tanda) y se repite el examen final. El último examen (inicial o final) es el que decide qué partes faltan.
- La barra 🏆 dice cuántas partes le faltan por practicar, nunca cuántas preguntas.

### Examen

- 15 preguntas, repartidas entre las partes según su tamaño.
- Solo preguntas actuales: nunca las de reserva, aunque ya las haya contestado. Lo mismo en el repaso de Practicar y en «El que més falle».
- **Corrección en cada pregunta**, en el momento.
- Al final, la nota, **«Les teues estadístiques»** (aciertos por parte en este examen: lo que mejor se le da primero, en verde, y lo que más le cuesta, en naranja; qué conceptos repasar; comparación con su mejor nota anterior), la corrección completa y el botón para repetir los fallos.

### Lo que más fallo

- Hasta 15 preguntas, de la que más le cuesta a la que menos.
- Una pregunta cuenta como fallada si la falló alguna vez y todavía no la ha acertado dos veces seguidas.

### Preguntas de reserva

- `tools/reserva.js` dice qué preguntas están en uso en cada tema.
- Las demás llevan `r:1`: no salen, pero **no se borran**.
- Si ya la había contestado, sigue contando en su progreso.

## 5. Backend y datos

### Dónde se guarda el progreso

- **En la base de datos del artefacto:** `data/users/<uid>/lists/progreso/<temaId>` = `{tema, p:{idPregunta:{ok,ko,st,last,t,pt}}, ses:[{t,m,ok,n,lo,ln}]}`.
- **La lección de cada parte:** `p["L:<tema>:<parte>"] = {done,ok,ko,t}`.
- **También en el aparato:** en localStorage, `temas-progreso-v2`. Se mezcla con la nube pregunta a pregunta y gana la más reciente (`t`).
- **Cada respuesta se guarda al momento**, en el aparato y en la nube.
- **La tanda en curso** se guarda en `repas-tanda`. Si la página se recarga, por ejemplo al publicar una versión nueva, sigue donde estaba.

### Lo que no se puede hacer nunca

- **Cambiar o reutilizar el id de una pregunta**, porque el progreso va por id. Al corregir una pregunta se mantiene su id; para quitarla se pone en reserva.
- **Cambiar la forma del progreso.** Solo se pueden añadir campos nuevos; nunca quitar ni renombrar los que hay.
- **Borrar o reescribir documentos de progreso** sin una migración comprobada.

### Al publicar

- **Antes y después de publicar**, comprobar que el progreso sigue entero (db_list).
- **Mientras estudia, no publicar varias veces seguidas.** Se juntan los cambios y se publica una sola vez.

### Mates

- Los temas se generan con `node tools/gen-mates.js`, que calcula todos los resultados y dibuja los SVG. Los JSON no se editan a mano.
- **Las preguntas nuevas van al final de su parte**, porque los ids dependen del orden.
- Las lecciones (`tools/leccions.js`) y la reserva (`tools/reserva.js`) se aplican al final de la generación.

### Comprobaciones antes de publicar

1. `node tools/validar.js`, sin errores.
2. Probar en el servidor local con el navegador.
3. Revisar los dibujos con `tools/figuras.html`.

### Dónde se publica

Cada cambio se publica en los **dos sitios**:
- el artefacto de Claude (publish_files);
- el repo de GitHub, con commit y push, que es la app instalable en el móvil.

### App del móvil

- Usa el mismo `index.html` en modo app.
- La sincronización en la nube con Supabase usa **solo la clave anon**, nunca la service_role.
- **En el repo público no van datos personales:** ni nombres, ni correos, ni códigos de acceso.

# Reglas de la web de repaso

Decisiones tomadas con la familia. Son obligatorias para cualquier cambio y para cada tema nuevo.
Si una regla cambia, se actualiza aquí en el mismo cambio.

## 1. Objetivo

- **Cada tema se estudia y practica en menos de una hora:**
  - Lecciones: unos 10-15 minutos.
  - Practicar: unos 30 minutos.
  - Examen: unos 10 minutos.
- **Tiene que estar todo lo necesario para el examen**, sin preguntas de más ni repetidas.
- **Los datos tienen que ser correctos.** Todo el contenido se revisa y cada resultado de mates se calcula.
- **El progreso no se pierde nunca** (ver sección 5).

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
  - Unas 10-15 preguntas por parte.
  - 40-60 en uso por tema.
  - Ningún ejercicio repetido del mismo tipo más de 2-3 veces. Los cálculos largos (multiplicaciones de dos cifras, etc.) cansan mucho: 2-3 por tema como máximo.
- **Cada concepto del resumen tiene al menos una pregunta** y aparece en la lección.
- **Cada parte tiene su lección:** 3-5 pantallas y 2-3 preguntas de comprobación.

## 4. Cómo funcionan los modos

### Practicar

- **Es automático:** solo hay un botón «▶ Practicar», arriba del todo del tema (lo primero que se ve): verde, grande y con relieve, tipo Duolingo. Debajo, tres tarjetas de colores con icono (📖 resum, 📝 examen, 🎯 el que més falle; 🔒 si están bloqueadas) y luego «El teu camí». No se eligen partes; la app programa cada tanda según lo que lleva y lo que falta (`plan()` en index.html):
  - Si hay una parte con la lección sin hacer, empieza por **esa lección** (las partes van en orden).
  - Luego **hasta 4 preguntas nuevas**: primero las de la parte que se estrena y después las de las partes ya abiertas **por orden**, para que se vayan terminando una a una (y llegue su mini-examen cada pocas tandas, no todos al final).
  - **De una misma parte, como mucho la mitad de la tanda (3 de 6)**, contando nuevas y repaso: si no, no se pueden alternar.
  - El resto, hasta **6 preguntas** (tandas cortas: se acaban antes y se celebra más a menudo), es **repaso**: primero las que falla, luego las que aún no domina y las que hace más tiempo que no ve, repartidas entre todas las partes.
- Al mezclar, primero la parte a la que le quedan más preguntas: es lo que garantiza que nunca salgan dos seguidas.
- **Pruebas:** antes de publicar un cambio en Practicar, simular el recorrido completo de cada tema desde cero (tanda tras tanda hasta desbloquear el examen final, haciendo los mini-exámenes) y comprobar: sin atascos, sin preguntas repetidas en una tanda, nunca dos seguidas de la misma parte, mini-exámenes repartidos.
- Arriba del botón, **«🗺️ Tu camino»** enseña cada parte: hecha ✅, «Te toca ahora» 👉 o lección pendiente, con cuántas preguntas lleva.
- Al acabar una tanda, **«▶ Seguir practicando»** prepara la siguiente.
- **Una pregunta nunca sale dos veces el mismo día**, ni en la misma tanda ni en otra, ni en los mini-exámenes. Las falladas vuelven otro día (repaso) o si ella elige «El que més falle». Cuando ya ha visto todo lo del día, el botón dice «🌙 Per avui, fet!».
- **Nunca dos preguntas seguidas de la misma parte** (más ameno, tipo Duolingo): las partes se van alternando y se reparten por igual. Por ejemplo: multiplicar, estimar, propiedades, operaciones, gráficos...
- **La lección de cada parte** sale antes de su primera pregunta.
- **Las preguntas de la lección cuentan medio punto:** en la nota de la tanda y en el % de aciertos de la parte. Solo cuenta el primer intento.

### Mini-examen por parte

- A **mitad de cada parte** (lección hecha y al menos la mitad de sus preguntas contestadas) se desbloquea su **mini-examen**: 5 preguntas solo de esa parte, corregidas al momento, con nota y estrellas (⭐ 5, ⭐⭐ 7, ⭐⭐⭐ 9).
- El mini-examen pregunta **primero las que aún no ha visto**: así cuenta para lo que falta y el examen final se desbloquea antes.
- Sale como botón amarillo debajo de Practicar, en «El teu camí» y al acabar la tanda en la que se termina la parte («🎉 Has acabat…»). Se puede repetir; en el camino se ve la mejor nota.
- No hace falta para el examen final, pero **lo acorta**: el examen final reparte 20 preguntas entre las partes según su tamaño, y cada parte con el mini-examen aprobado (5 o más) pone la mitad. Con todos aprobados, unas 11 preguntas.

### «Lo que más fallo» (El que més falle)

- **Siempre disponible** en cuanto haya algún fallo: repasar errores nunca se bloquea. Si no hay nada que repasar, sale ✅ «Res pendent».

### Examen final

- El **examen final** se desbloquea cuando ha hecho **todas las lecciones** y cada parte está lista: con su **mini-examen hecho** o con **todas sus preguntas contestadas**. No hace falta contestar todo: lo que no haya visto sale después en el repaso.
- **Si ya ha hecho el examen final alguna vez**, queda desbloqueado para siempre.
- **Lo que falta se dice en pasos, nunca en preguntas** («et falten 1 lliçó i 2 mini-exàmens», no «faltan 21 preguntas»): desanima menos. Debajo de Practicar y al acabar cada tanda sale la barra 🏆 hacia el examen.

### Examen

- 20 preguntas.
- **Corrección en cada pregunta**, en el momento.
- Al final, la nota, la corrección completa y el botón para repetir los fallos.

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

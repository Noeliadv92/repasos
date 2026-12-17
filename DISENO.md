# Plantilla de diseño

Cómo se ve la app. **Obligatoria para cualquier cambio visual**, igual que [REGLAS.md](REGLAS.md) lo es para el contenido y el funcionamiento.
Si algo de aquí cambia, se cambia en el mismo PR que el código. El revisor (`node tools/revisar.js` y el agente `.claude/agents/revisor.md`) comprueba los cambios contra este documento.

**Ver la plantilla en pantalla:** `python3 -m http.server 8765` y abrir `http://localhost:8765/tools/disseny.html` (usa los estilos reales de `index.html`).

**Índice:** 1. La idea · 2. Colores · 3. Letra · 4. Medidas · 5. Componentes · 6. Textos · 7. Icono · 8. Qué no se hace

---

## 1. La idea

- **Un cuaderno de rayas con fichas de repaso ya corregidas por el profe.** Azul bolígrafo, amarillo subrayador, verde y rojo de corrección.
- **Para una niña de 9 años:** botones grandes y gruesos (tipo Duolingo), emojis, una cosa por pantalla, nada de párrafos largos.
- **Siempre claro.** Nunca modo oscuro, aunque el móvil lo tenga puesto.
- **Lo visual sale de los datos.** Ningún tema se dibuja a mano: todo lo pinta `index.html` igual para todas las asignaturas.

## 2. Colores

Solo se usan los colores de esta lista en la app (`index.html`, icono y manifest). Los dibujos de cada tema (`figures`, SVG) pueden llevar los colores de lo que dibujan, siempre suaves, con el texto en `--ink`. Para un color nuevo en la app, se añade aquí con su uso en el mismo PR (el revisor da error si encuentra uno que no está).

### Base (variables de `:root`)

| Variable | Color | Para qué |
|---|---|---|
| `--bg` | `#f4f6fc` | Fondo de la página |
| `--paper` | `#fff` | Tarjetas y hojas |
| `--ink` | `#1a2140` | Texto |
| `--soft` | `#5a6386` | Texto secundario (pistas, cuántas preguntas) |
| `--line` | `#dde3f2` | Bordes y fondo de las barras |
| `--rule` | `#e6ecf8` | Rayas del cuaderno |
| `--blue` | `#2643b5` | Azul bolígrafo: cabecera, títulos, botón principal |
| `--mark` | `#ffe45c` | Amarillo subrayador, foco del teclado |
| `--ok` / `--okbg` | `#1b7f50` / `#e2f5ea` | Bien, acertada, sabida |
| `--bad` / `--badbg` | `#c42f2f` / `#fde8e8` | Fallo |
| `--margin` | `#f0a0a0` | Margen rojo del cuaderno |

### Significado fijo

- **Verde = bien / adelante.** Botón grande «▶ Practicar», respuestas acertadas, «Repassada», resultado de un ejemplo resuelto.
- **Amarillo = ejemplo o pista.** Recuadros de ejemplo, «💡 Recorda», «Ara et toca», objetivo del tema.
- **Rojo de corrección (`--bad`) = lo que más cuesta** (10/12/2026, decidido por la madre: «en rojo y arriba de lo que mejor se te da, para que practiques eso»): tarjeta «El que més et costa 🔎» del tema (`.card.bad`) y la parte más floja de cada asignatura en «Mi progreso» (`.ppt.w`, con «💪 Lo que mejor se te da» debajo en verde). Es el rojo de «No és correcte», nunca el de Valencià. **Naranja** queda para los % de fallos de las Estadísticas de la madre y las barras de Inicio y temas; en «Mi progreso» los fallos van en rojo (`.meter.r`, 11/12/2026, pedido por la madre).
- **Rojo = solo una respuesta fallada**, en el momento de corregir.
- **Azul = la app** (cabecera, botón de examen, títulos).
- **Color de asignatura = solo una marca** (barra de 6 px en el borde): nunca fondo, texto ni botón, para no mezclarlo con los significados de arriba.

### Color de cada asignatura (10/12/2026, elegido por la madre)

Cada asignatura tiene siempre su color, igual en toda la web: tarjeta de la asignatura en Inicio, título y temas de la asignatura, asignaturas de «Mi progreso» y Estadísticas («Per tema», «Per assignatura», «Parts més difícils»). Se pinta con `hue(slug(asignatura))`, que lee `ASIG_COL` de `index.html`.

| Asignatura (`slug`) | Color | |
|---|---|---|
| Valencià (`valencia`) | `#d0342c` | rojo |
| Castellano (`castellano`) | `#e8730c` | naranja (se distingue del rojo de Valencià) |
| Matemàtiques (`matematiques`) | `#2a5bd7` | azul (más claro que el azul de la app) |
| Coneixement del medi (`coneixement-del-medi`) | `#1b9e55` | verde |
| Asignatura nueva | `#7a5cc4` `#1f8a9c` `#a8780f` | lila, turquesa u ocre (por su nombre) hasta que la madre le dé uno; entonces se añade a esta tabla y a `ASIG_COL` |

### Lista completa (la que lee el revisor)

```paleta
# base
#f4f6fc #fff #1a2140 #5a6386 #dde3f2 #e6ecf8 #2643b5 #ffe45c #1b7f50 #e2f5ea #c42f2f #fde8e8 #f0a0a0
# valores de modo oscuro de light-dark(): no se ven porque el claro está forzado
#0e1322 #161c30 #e7eaf6 #9ea7c8 #2a3252 #222a44 #8ea4ff #e9c93a #5fd39b #143628 #ff8f8f #3a1c22 #7a3a44
# botón verde grande (.go) y su relieve; desactivado en lila
#4fc46f #2f9e57 #227a42 #8f9bd6 #6f7cc2 #56619f
# amarillos (9/12/2026: solo estos 4, más --mark): fondo, borde, relieve del botón amarillo y texto sobre amarillo
#fff8dc #f0c14b #d9a21f #5c4200
# verdes y naranja de estadísticas y chips
#9ad7b3 #c7ebd5 #eaf6ef #14532d #e9a23b
# azules claros: tarjeta de examen, tarjetas de conceptos, etiquetas
#eef2ff #c9d4f7 #c3cff5 #f3f6ff #9db2f2 #dfe7ff #1d3a9e
# tarjeta rosa «el que més falle» y desactivadas
#ffeef4 #f4bcd1 #b8336a #f3f4f8 #dfe2ea #7b819a #b9bfd3
# colores de los pasos de una multiplicación en columna (WC), en este orden
#2a5bd7 #e8730c #1b9e55 #9b3fc4 #d1366b #0e8a9e
# color de cada asignatura (ASIG_COL: Valencià, Castellano, Mates, Medi) y de las nuevas (HUES)
#d0342c #e8730c #2a5bd7 #1b9e55 #7a5cc4 #1f8a9c #a8780f
# naranja del zorro del icono
#d0632a
```

## 3. Letra

- **Lexend** (400, 600, 800) para todo: está hecha para leer con facilidad. Las letras están copiadas en `vendor/fonts/` (Lexend es variable, de 400 a 800); nunca se cargan de Google Fonts ni de otro dominio.
- **Caveat** (700) solo para notas «escritas a mano» (`.hand`), nunca para texto que hay que leer con atención.
- Números de una cuenta en columna: monoespaciada (`ui-monospace`).
- **Tamaños (9/12/2026, unificados): solo estos 9** → 12 (etiqueta, lo más pequeño, también ejes de gráficos) · 14 (texto secundario) · 15 (botón) · 16 (texto) · 17 (subtítulo, texto de lección) · 22 (botón grande, título en el móvil) · 24 (título) · 28 (nota «a mano», número grande) · 36 (emoji grande).
  Además, los que se adaptan a la pantalla: nombre de la app (32-46), título de tarjeta (20-25), números de estadísticas (26-36) y nota del examen (56-88). El emoji de la lección, 52. Cualquier otro tamaño es un error.
- Sin cursiva para frases enteras y sin TODO MAYÚSCULAS (salvo la etiqueta pequeña de la operación de un ejemplo).

## 4. Medidas

- **Una columna de 860 px como máximo**, centrada. En el móvil, márgenes de 16 px.
- **Cualquier botón mide al menos 44 px de alto.** Los botones principales, 56 px o más.
- **Esquinas (9/12/2026, unificadas): solo 8 px** (chips, etiquetas, columnas de gráficos), **12 px** (botones, campos, recuadros), **16 px** (tarjetas), **20 px** (botón grande verde) y **redondo** (barras, pastillas, círculos). Ninguna otra.
- **Relieve de los botones gruesos:** sombra sólida de 4-6 px hacia abajo del color oscuro del botón; al pulsar, baja.
- Espacio entre bloques: 8-18 px. Nada pegado al borde.

### Sin scroll en el móvil (9/12/2026)

Pedido por la madre: en el iPhone 11 había que bajar bastante.
- **Móvil de referencia: iPhone 11 en Safari, 414 × 715 px visibles.** En todas las pantallas la **acción principal se ve sin bajar**: «Entrar», el botón verde del tema, las respuestas de la pregunta, «Següent», «Continuar», «Comencem!» y «▶ Practicar» al acabar el examen inicial (sin nota grande desde el 10/12/2026).
- En el móvil (≤ 480 px): cabecera corta (título y, debajo, el usuario; el estado de guardado solo sale si el progreso se queda en el aparato o hay un error), márgenes de 12 px, tarjetas y botones más bajos.
- **Ordenador (900 px de ancho o más, 10/12/2026, pedido por la madre: «todo seguido, más pequeño y que ocupe mejor el espacio horizontal»; las dos columnas las descartó):** la cabecera va en una fila (título a la izquierda, usuario a la derecha) y la pantalla del tema sigue en una sola columna, pero de hasta 1080 px y más compacta: botón verde más bajo, las 3 tarjetas en fila con el icono a la izquierda y «🗺️ El teu camí» como lista, una parte debajo de otra (la madre no quiere baldosas ni columnas). Preguntas, lecciones y resumen siguen en 860 px. En móvil y tableta vertical no cambia nada.
- **Ordenador o tableta con poca altura (800 px o menos visibles, como un portátil de 1366 × 768):** cabecera corta (título de 28 px, sin la frase de debajo) y dibujos de la pregunta más bajos (20 % de la altura).
- **Al contestar, la corrección se ve sin bajar** (10/12/2026, en el ordenador quedaba por debajo de la pantalla): la página baja sola lo justo para que «Molt bé!» / «No és correcte» y la explicación queden encima del botón pegado abajo, sin perder su principio. Con «💡 Recorda», igual con las respuestas (sin perder el enunciado). Lo hace `showFb()`.
- **«Següent», «Continuar» y «Comencem!» van pegados abajo** (`.acts.stick`) en las preguntas y lecciones, aunque la explicación sea larga. En todas las pantallas, también tableta y ordenador.
- **Probado (9/12/2026)** en iPhone SE (375 × 548), Android pequeño (360 × 560), iPhone 11, Pixel, iPad en vertical y en horizontal y ordenador (1280 × 720 y 1440 × 900): `W=375 H=548 node tools/pantallas.js`. Por debajo de 360 px de ancho (móviles muy antiguos) puede hacer falta bajar un poco.
- Lo que se lee con calma (resumen, «El meu progrés», correcciones del examen) puede bajar, pero lo que hay que pulsar va arriba.
- Se comprueba con `node tools/pantallas.js` (lo pasa también `revisar.js`): examen inicial, lección, práctica, «Recorda» y examen final, con la corrección de cada pregunta. En el ordenador: `W=1366 H=657 node tools/pantallas.js`.

## 5. Componentes

Todos están en `index.html` y se ven en `tools/disseny.html`. Para algo nuevo, primero se mira si ya hay uno que sirva.

| Componente | Clase | Cuándo |
|---|---|---|
| Cabecera azul con cuadrícula | `header` | Arriba de todas las pantallas |
| Tarjeta | `.card` | Cualquier bloque de contenido |
| Hoja de cuaderno | `.sheet` | La pregunta que se está contestando |
| Botón grande verde | `button.go` | La única acción principal del tema («▶ Examen inicial» / «▶ Practicar»). Uno por pantalla |
| Botón amarillo | `.minib` | Acción destacada secundaria (examen final, continuar) |
| Tres tarjetas de modo | `.modes` (`.m-res`, `.m-exam`, `.m-fail`) | 📖 resum, 📝 examen, 🎯 el que més falle |
| Botón normal / azul / sin borde | `button`, `.pri`, `.ghost` | Resto de acciones |
| Volver un paso atrás | `.backb` (botón blanco con «‹» y el nombre de la pantalla anterior, texto azul, 44 px, arriba a la izquierda; sustituye a las migas «Inicio · …») | Todas las pantallas salvo la de inicio: «‹ Inicio», «‹ asignatura», «‹ Estadísticas», «‹ Tornar al tema» en el resumen y «‹ Eixir» en preguntas, exámenes y lecciones (9/12/2026: todos los botones de salir o volver, iguales) |
| Pasos del tema | `.gsteps` (`.on` verde con ✓) | Debajo del objetivo: Examen inicial · Practicar · Examen final. Texto, sin recuadro |
| El teu camí | `.path .step` (`.cur`, `.ok`) | Partes del tema con su estado |
| Partes que cuestan | `.path .step` con 🔎 y ▶ en «El que més et costa» del tema | Cada parte con menos del 70 % de aciertos (4 respuestas o más) se toca para practicarla sola (10/12/2026, pedido por la madre); sigue saliendo aunque ya haya corregido los fallos, hasta que pase del 70 % |
| Barra de progreso | `.meter` (verde = aciertos, naranja `#e9a23b` = fallos, con «N % aciertos · M % fallos» debajo), `.mini`, `.hb` (`.w` naranja) | % de aciertos y fallos |
| Objetivo del tema | `.goal` (`.open` en verde): recuadro solo cuando es un enlace (`a.goal`, lleva al tema); como aviso (`div.goal`) va sin recuadro, como texto | Cuánto falta para «sabut» |
| Recuadro de ejemplo | `.exbox`, `.les .ex` | Ejemplo corto, borde amarillo discontinuo |
| Ejemplo resuelto | `.wex` (`.wop`, `.wcol`, `.wst`, `.wres`) | Todo cálculo de varios pasos (REGLAS §4) |
| Concepto | `.rh .num`, `.tk`, `.tcards`, `.chips` | Resumen y lecciones |
| Opciones | `.opts` (`.ok`, `.bad`), `.vf`, `.numf` | Test, verdadero/falso, número |
| Corrección | `.fb.bien`, `.fb.tip`, `.fb.mal` | Después de contestar |
| Indicadores | `.pstrip` (4 cifras en una línea: temas sabidos, días estudiados (desde el principio), respuestas, % aciertos; sin respuestas, «–» gris claro), `.brow` | «Mi progreso» (`.pstrip`) y el tema (`.brow`) |
| Mi progreso por asignaturas | Una `section.card.pasg` por asignatura, en lista y todas iguales (nunca cuadros), primero la de parte más floja (11/12/2026): `.pah` (título `h3.asigt` con la barra de su color, §2; debajo «N de M temas sabidos»), `.meter.r` (verde aciertos, rojo fallos) con «N % aciertos · M % fallos» o «todavía sin respuestas», hasta 2 `button.ppt.w` «🔎 Lo que más te cuesta» (el título solo en la primera) (fondo `--badbg`, parte, tema, barrita `.meter.r` y «N % aciertos», «›»; practica esa parte) y hasta 2 `div.ppt.g` «💪 Lo que mejor se te da» (sin fondo, solo texto en verde, no se toca). Temas plegados en `details.ptem` con `summary` de 44 px «Ver sus N temas ▾» y una fila `.trow` por tema: nombre (debajo, en gris, qué le toca hacer si no está sabido), nota del final en `.nchip` («🎉 8,7» verde si está sabido, «📝 6,7» amarillo si no; sin final no sale nada, nunca «sin final»), y «›» si lleva al tema. Arriba `.sttop` con «‹ Inicio» y el título, y `.pstrip` con 4 cifras. Las 4 cifras y la primera asignatura se ven sin bajar | «Mi progreso» y la ficha de cada niño (ahí nada se toca salvo plegar) |
| Entrar / crear usuario | `.login` (`.tabs`: interruptor gris, la pestaña `.on` en blanco; el único botón fuerte es el de abajo), `.lform`, `.lnote` | Web del móvil sin sesión: usuario y contraseña inventados |
| Menú del usuario | `.who .umenu` (botón «👤 usuario ▾» a la derecha del nombre; al tocarlo: 📊 Estadísticas solo para la madre, 📈 Mi progreso, 🚪 Cerrar sesión) | Cabecera de una sola línea, con sesión iniciada |
| Tarjeta «És teu?» | `.card.legacy` | Progreso del aparato de antes de los usuarios |
| Estadísticas de la madre | Arriba `.sttop`: «‹ Inicio», dos cifras `.stbx` («N niños», «N hoy»: número y texto, sin recuadro, para que no parezcan botones) y pestañas de icono `.sttabs.ic` (👧 Niños · 🧩 Qué cuesta · 📜 Registro; 44 px, la elegida en azul). **Niños**: `.card.klist`, **un niño por línea** (`.krow.kl`, 44 px): hora de hoy en verde con ● o el día · nombre · `.meter.kb` aciertos/fallos y su % · temas sabidos «k/n» (n = todos los temas, igual que en «Mi progreso») · ⚠️ si necesita ayuda; al tocar, se abre debajo `.kdet` (motivo de la ayuda, `.dots` de 14 días, `.tchips`, total de respuestas, últimas entradas) y `.kact` (🔒 contraseña olvidada). Debajo, una línea de leyenda. Cada niño sale una sola vez y la lista cabe sin bajar en el iPhone 11. **Qué cuesta**: `.brow` + `.hb.w` (% de fallos en naranja), `.qbtn` + `.pill` (al tocar, `.ans`) y plegable «📚 Por tema» (`.pcell`). **Registro**: «🔄 Actualizar (si no carga en 25 s o falla: aviso gris y «🔄 Volver a intentar»)», plegables «🔑 Entradas y cuentas nuevas» (`.bars.sbar`, por día / por mes), «✍️ Respuestas por día», «📝 Finales de la semana» y «📜 Registro» (`details.lday` + `.lrow`). Cada plegable es `details.card.asgd.stf`. Tocar un nombre en cualquier sitio abre su ficha (`data-a="gokid"`). Los datos se recargan solos si tienen más de 5 minutos | Página `#estadistiques`, solo ADMIN_UID |

## 6. Textos

- **Idioma de la interfaz:** dentro de un tema, el del tema (valenciano AVL, castellano o inglés); fuera, castellano (REGLAS §4 «Nombre e idioma»). Nunca dos idiomas en la misma pantalla. Todo texto de pantalla va con `tx('…')` y su traducción en `I18N`.
- **El nombre es siempre «Mi Repaso»**, sin traducir.
- **Tú, frases cortas, en positivo.** «Vas bé 👍», «Ara et toca 👉», «Continua practicant». Una idea por frase.
- **Un emoji al principio** de títulos y botones cuando ayuda a reconocerlos. **Cada emoji significa una sola cosa** (9/12/2026): ▶ empezar · 📖 resumen o parte que repasar · 🎓 lección · 📝 examen final · 🎯 lo que más fallo · 🗺️ tu camino · 💡 recuerda / concepto · 💪 lo que mejor se te da · 🔎 lo que más te cuesta · ⭐ mejor nota y estrellas · ✅ ya lo sabes · 👍 aciertos · 📅 días · ✍️ respuestas · 🏆 objetivo del tema · 👤 menú del usuario · 📈 mi progreso · 📊 estadísticas · 🚪 cerrar sesión · 📜 registro de entradas · 🔑 entró · ✨ cuenta nueva · ⚠️ necesita ayuda · 🧩 qué cuesta · 👧 niños.
- **Lo positivo antes que lo negativo** (REGLAS §4 Estadísticas). Sin rachas ni mensajes que culpen.

## 7. Icono

- **Icono elegido (9/12/2026): la guineu** geomètrica amb ulleres fines, que ocupa casi todo el icono. Sirve para niños y adultos.
- El dibujo está en `icon.svg`. `node tools/icono.js` genera `icon-180.png`, `icon-192.png`, `icon-512.png` e `icon-maskable-512.png`. No se editan los PNG a mano.
- Fondo azul `--blue`, colores solo de la paleta, **sin letras**, formas planas sin contornos gruesos (nada infantil).
- El icono «maskable» (Android, que lo recorta en círculo) es el mismo un poco más pequeño, para que quepa entero en el círculo central del 80 %.
- Tiene que reconocerse a 48 px en la pantalla del móvil.
- `theme_color` del manifest y `<meta name="theme-color">` = `--blue`.

## 8. Qué no se hace

- Modo oscuro, fondos oscuros o texto blanco sobre colores claros.
- Colores, tipografías o tamaños de esquina fuera de esta plantilla sin añadirlos aquí.
- Una asignatura con un color distinto en dos sitios, o su color usado como fondo, texto o botón (§2 «Color de cada asignatura»).
- Notas en rojo o mensajes de castigo. (El rojo de «El que més et costa» sí se usa, §2.)
- Más de un botón verde grande en la misma pantalla.
- Avisos o textos informativos que parezcan un botón (recuadro de color con borde, relieve o sombra). Si no se puede tocar, va como texto: sin recuadro ni borde (9/12/2026: la madre vio «Et falten 5 parts per practicar» en amarillo y parecía un botón).
- Párrafos de más de 2 frases, textos con flechas encadenadas o cálculos en una línea (REGLAS §4).
- Imágenes de internet o de los apuntes pegadas tal cual: se redibujan en SVG.
- Estilos sueltos dentro de un tema (`temes/*.json`): el aspecto solo se decide en `index.html`.

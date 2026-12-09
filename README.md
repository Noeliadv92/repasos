# Mi Repaso

Web de repaso para preparar los exámenes del cole (primaria, en valenciano). Cada tema se repasa en 1 hora el día antes del examen: examen inicial, práctica de lo que falla y examen final.

- App del móvil: https://noeliadv92.github.io/repasos/ (se actualiza al fusionar en `main`).
- **Reglas, estructura del proyecto y cómo crear un tema nuevo: [REGLAS.md](REGLAS.md).** Léelo antes de cambiar nada.
- **Diseño (colores, letra, componentes, icono): [DISENO.md](DISENO.md).**

```
node tools/gen-mates.js   # regenera los temas de mates
node tools/validar.js     # comprueba todos los temas
node tools/revisar.js     # revisa el cambio contra DISENO.md y REGLAS.md antes de publicar
node tools/captures.js    # fotos de todas las pantallas (con python3 -m http.server 8765)
```

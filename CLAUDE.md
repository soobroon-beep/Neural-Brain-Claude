# Neural Brain · reglas para Claude

Lee este archivo antes de tocar nada. Si lo que él pide choca con una regla, dilo en una línea y espera su confirmación; si confirma, actualiza la regla aquí.

Su segundo cerebro (PWA, JS puro). Lo alimentan Nova Hub, VORTEX e InkBot. Es la memoria de Mi IA.

## Cómo trabajar (ahorro de límite)
- Responde siempre en español, corto y claro. No repitas estas reglas ni expliques cada paso.
- Lee solo lo que toca el cambio: usa el mapa de abajo y busca con grep antes de abrir archivos. Los archivos grandes se leen por tramos, nunca completos.
- No abras `vendor/`, imágenes, modelos, `node_modules/` ni JSON de datos.
- Haz solo lo que se pidió. No muevas, rediseñes ni «mejores» otra cosa; si ves una falla aparte, avísala en una línea.
- Arregla la causa, prueba lo que cambiaste y di con franqueza lo que no pudiste probar. No digas que algo funciona sin comprobarlo.
- Un cambio que se ve se revisa en celular y en PC.

## Reglas para todos los proyectos
- Nunca se pierden datos del usuario: nada de borrar, renombrar o migrar claves, colecciones o historial sin respaldo y sin que él lo apruebe.
- Este repositorio es PÚBLICO: ni llaves, ni correos, ni datos de personas en el código, en los registros o en los commits.
- La IA por defecto es gratis, sin cuentas ni ventanas; la IA propia del usuario solo se usa si él la configura, y si falla se regresa a la gratis.
- No inventar datos, resultados ni cifras. Lo simulado se marca como simulado.
- Rediseñar = identidad visual nueva y completa, sin tocar funciones. Si no pide rediseño, se respeta el aspecto actual.

## Reglas del proyecto
- Los cambios van directo a `main`. Al cambiar archivos, sube `CACHE` en `sw.js` y el `?v=` en `index.html`.
- Aspecto actual (Neural Brain 5): espacio de trabajo profesional tipo Obsidian. No regresar a cristal, brillos ni el diseño de `legacy.html`.
- Las reglas maestras siempre se toman en cuenta. No borrar notas, recuerdos ni lo aprendido.
- Las ideas de la IA para los bots se dejan como propuesta: él aprueba.
- Nexus Pixel no usa este cerebro. No mandar aquí chequeos de salud de las apps.
- Datos en Firebase `neural-brain-148a4`, por cuenta. Los registros nunca imprimen datos de usuarios.
- El aprendizaje de cada noche corre desde el repo de VORTEX (`brain-learn.yml`) y usa `scripts/learn.js` de aquí.
- `ai-core-lib.js`, `brain-learn.js` y `graphs.js` también los carga Mi IA: no cambiar sus funciones sin revisar esa app.

- Su agente guía se llama Zelda (antes Neura) y es el mismo personaje 3D de Nova Hub, Mi IA y Nova Agents. No cambiar personaje ni nombre.

## Mapa
- `zelda/` (personaje 3D, igual en las cuatro apps: si se cambia aquí, copiarlo a las demás)
- `app.js`, `app.css` (interfaz) · `graph-view.js`, `graphs.js` (grafo) · `neura.js` (Zelda, agente guía) · `ingest.js` (archivos y PDF) · `brain-learn.js`, `ai-core-lib.js` (aprender) · `week-review.js` (repaso semanal, corre los lunes) · `scripts/` (servidor nocturno)
- Mis IAs (Claude, ChatGPT y Gemini): `mis-ias.js` (pantalla, subir descargas, dirección privada) · `ias-lib.js` (leer las descargas, tapar secretos, resumir) · `scripts/ias-digest.js` (resume de noche; `paciente` reintenta cuando las IAs gratis están llenas). Datos en `brains/ias`: `charlas` (resumen), `textos` (extracto), `privado/llave`. El conector es `worker/ias.mjs` de Nova-HUB: escribe la misma forma, y `tapar` debe ser idéntica en los dos (hay prueba). Lo que recibe Zelda sale de `iasBlock` (`brain-learn.js`). `cola` = falta resumirla.
- De noche va primero Mi IA y luego los cerebros: el cupo gratis no alcanza siempre para todo.
- `legacy.html` es la versión vieja: no leer ni tocar.
- Pruebas: `node --test tests/*.test.js`

# Ejemplo · Galería con estado y eventos (Clase 10)

Proyecto **Vite + React** para mostrar en vivo, paso a paso, lo de la Clase 10:
la galería que **reacciona** a la persona (filtro, buscador y una pieza con estado).

> Es el mismo código que sale en el deck (`Clase10_ProgramacionWeb.html`),
> con las **zonas A / B / C** rotuladas en `src/App.jsx`.

## Cómo correrlo

```bash
npm install     # una sola vez: baja React (no se sube al repo)
npm run dev     # abre http://localhost:5173
```

> ⚠️ **OneDrive:** esta carpeta vive dentro de OneDrive para tenerla junto al
> material del curso. Pero `node_modules` (miles de archivos) hace que OneDrive
> sincronice lentísimo. Si lo sentís pesado, **copiá la carpeta a `C:\dev\`**
> (fuera de OneDrive) y corré ahí `npm install`. En el repo nunca se sube
> `node_modules` (está en `.gitignore`).

## El recorrido para mostrar en clase

Mostrá los archivos en este orden; cada paso agrega una pieza:

1. **La galería de la Clase 9 (punto de partida).**
   `src/productos.js` (los datos) + `src/components/Tarjeta.jsx` (la pieza, sin estado) +
   en `App.jsx` un simple `productos.map(p => <Tarjeta ... />)`.
   → Se dibuja una vez y se queda quieta.

2. **Filtro por categoría (el ejemplo).** En `src/App.jsx`:
   - **ZONA A** → `const [categoria, setCategoria] = useState('todas')`
   - **ZONA B** → `visibles` se calcula con un `.filter` por `p.category`
   - **ZONA C** → los botones con `onClick={() => setCategoria(c)}` y la lista
     recorriendo `visibles`.
   → Clic en "Postre" y la galería se filtra al instante.

3. **Buscador (la Ronda 1).** Un segundo estado `busqueda`, un `<input>`
   **controlado** (`value` + `onChange`), y el `.filter` combina las dos
   condiciones. → Escribís y filtra en vivo.

4. **Pieza con estado propio (la Ronda 2).** `src/components/Contador.jsx`: el botón
   "❤️ Me gusta" con su propio `useState`. → Cada pieza tiene su memoria.

## La idea del día

**Cambiás el dato (el estado), no el DOM.** Nunca tocás la pantalla a mano:
cambiás el estado con el `set...` y React redibuja solo.

Las 4 trampas a cazar: cambiar la variable a mano en vez del `set...` ·
olvidar la flecha `() =>` en `onClick` · un `input` sin `value` (no controlado) ·
guardar en estado lo que se puede derivar.

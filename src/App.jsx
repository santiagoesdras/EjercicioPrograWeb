import { useState } from 'react'          // ← el hook de estado
import Tarjeta from './components/Tarjeta.jsx'   // la pieza de la Clase 9
import Contador from './components/Contador.jsx' // la pieza con estado (Ronda 2)
import { productos } from './productos.js'  // los datos de la galería

// ─────────────────────────────────────────────────────────────────────────
//  Todo el estado y los eventos de hoy viven en ESTE componente, en 3 zonas.
//  Mostralo de arriba hacia abajo: A (memoria) → B (cálculo) → C (lo que se ve).
// ─────────────────────────────────────────────────────────────────────────
function App() {
  // ══════════════════ ZONA A · ESTADO (la memoria) ══════════════════
  // Regla de oro: NUNCA cambiás estas variables a mano; siempre con su set...
  const [categoria, setCategoria] = useState('todas')  // qué categoría está activa
  const [busqueda, setBusqueda] = useState('')          // lo que la persona escribe

  // ══════════════════ ZONA B · EVENTOS + DERIVADO ══════════════════
  const categorias = ['todas', 'Bebida', 'Comida', 'Postre']

  // `visibles` NO es estado: se CALCULA en cada render a partir del estado.
  // Combina las dos condiciones: la categoría Y el texto del buscador.
  const visibles = productos.filter((p) =>
    (categoria === 'todas' || p.category === categoria) &&
    p.title.toLowerCase().includes(busqueda.toLowerCase())
  )

  

  // ══════════════════ ZONA C · LO QUE SE VE (JSX) ══════════════════
  return (
    <div className="app">
      <header className="cabecera">
        <div>
          <h1>Nuestra galería</h1>
          <p className="sub">Filtrá por categoría o buscá por nombre.</p>
        </div>
        {/* pieza con estado propio (Ronda 2) */}
        <Contador />
      </header>

      <div className="controles">
        {/* Botones de categoría: cada clic cambia el estado con setCategoria */}
        {categorias.map((c) => (
          <button
            key={c}
            className={c === categoria ? 'chip on' : 'chip'}
            onClick={() => setCategoria(c)}
          >
            {c}
          </button>
        ))}

        {/* Buscador: input CONTROLADO (value + onChange salen del estado) */}
        <input
          className="buscador"
          type="text"
          placeholder="buscar…"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {/* contador derivado: se lee directo de visibles, no se guarda */}
      <p className="contador">
        mostrando <b>{visibles.length}</b> de {productos.length}
      </p>

      {/* La lista recorre `visibles` (no `productos`) */}
      <div className="galeria">
        {visibles.length === 0 ? (
          <p className="vacio">Nada coincide. Probá otra búsqueda.</p>
        ) : (
          visibles.map((p) => <Tarjeta key={p.id} {...p} />)
        )}
      </div>
    </div>
  )
}

export default App

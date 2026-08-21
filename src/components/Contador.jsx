import { useState } from 'react'

// El "hola mundo" del estado (la pieza de la Ronda 2).
// Cada Contador tiene SU PROPIA memoria: si ponés dos, cada uno cuenta aparte.
function Contador() {
  // ZONA A · estado: n arranca en 0
  const [n, setN] = useState(0)

  // ZONA C · lo que se ve: un botón que, al hacer clic, sube n con setN.
  // OJO la flecha () => : sin ella, setN se dispararía al dibujar (error #1).
  return (
    <button className="megusta" onClick={() => setN(n + 1)}>
      💗 Me gusta · {n}
    </button>
  )
}

export default Contador
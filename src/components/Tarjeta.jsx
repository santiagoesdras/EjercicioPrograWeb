// Tarjeta = la MISMA pieza de la Clase 9. Recibe props y devuelve el JSX de
// una tarjeta. No tiene estado: solo dibuja lo que le pasan. Un molde, mil galletas.
import MeGustaTarjeta from './MeGustaTarjeta.jsx'

function Tarjeta({ title, price, category, image }) {
  return (
    <div className="card">
      <div className="ph">{image}</div>
      <span className="cat">{category}</span>
      <h3>{title}</h3>
      <p className="price">Q {price}</p>
      <MeGustaTarjeta />
      
    </div>
    
  )
}

export default Tarjeta

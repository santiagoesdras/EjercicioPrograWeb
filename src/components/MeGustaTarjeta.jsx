import { useState } from 'react'

function MeGustaTarjeta() {
  const [likes, setLikes] = useState(0)

  return (
    <button
      className="megusta"
      onClick={() => setLikes(likes + 1)}
    >
      💗 Me gusta · {likes}
    </button>
  )
}

export default MeGustaTarjeta
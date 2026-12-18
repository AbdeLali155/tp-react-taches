import { useState } from 'react'

function Compteur() {
  const [valeur, setValeur] = useState(0)

  return (
    <>
      <p className="valeur-compteur" aria-live="polite">{valeur}</p>
      <div className="ligne">
        <button disabled={valeur === 0} onClick={() => setValeur((n) => n - 1)}>
          −1
        </button>
        <button className="principal" onClick={() => setValeur((n) => n + 1)}>
          +1
        </button>
        <button onClick={() => setValeur(0)}>Remettre à zéro</button>
      </div>
    </>
  )
}

export default Compteur

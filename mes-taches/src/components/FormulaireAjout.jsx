import { useState } from 'react'

function FormulaireAjout({ onAjouter, desactive = false }) {
  const [titre, setTitre] = useState('')

  function gererSoumission(event) {
    event.preventDefault()
    const titreNettoye = titre.trim()
    if (desactive || !titreNettoye) return

    onAjouter(titreNettoye)
    setTitre('')
  }

  return (
    <form className="formulaire" onSubmit={gererSoumission}>
      <input
        type="text"
        aria-label="Titre de la tâche"
        placeholder="Ex. : Réviser les hooks"
        value={titre}
        onChange={(event) => setTitre(event.target.value)}
        disabled={desactive}
      />
      <button type="submit" className="principal" disabled={desactive || !titre.trim()}>
        Ajouter
      </button>
    </form>
  )
}

export default FormulaireAjout

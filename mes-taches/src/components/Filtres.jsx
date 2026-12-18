const OPTIONS = [
  { valeur: 'toutes', libelle: 'Toutes' },
  { valeur: 'actives', libelle: 'À faire' },
  { valeur: 'terminees', libelle: 'Terminées' },
]

function Filtres({ filtre, onChanger }) {
  return (
    <div className="filtres" role="group" aria-label="Filtrer les tâches">
      {OPTIONS.map(({ valeur, libelle }) => (
        <button
          key={valeur}
          className={filtre === valeur ? 'actif' : ''}
          aria-pressed={filtre === valeur}
          onClick={() => onChanger(valeur)}
        >
          {libelle}
        </button>
      ))}
    </div>
  )
}

export default Filtres

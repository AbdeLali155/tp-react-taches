function Statistiques({ taches }) {
  const total = taches.length
  const terminees = taches.filter((tache) => tache.terminee).length
  const restantes = total - terminees

  return (
    <div className="stats" aria-live="polite">
      <div><strong>{total}</strong> au total</div>
      <div className="terminees">
        <strong>{terminees}</strong> {terminees > 1 ? 'terminées' : 'terminée'}
      </div>
      <div><strong>{restantes}</strong> à faire</div>
    </div>
  )
}

export default Statistiques

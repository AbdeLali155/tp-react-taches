import { useEffect, useState } from 'react'
import Entete from './components/Entete.jsx'
import Carte from './components/Carte.jsx'
import Horloge from './components/Horloge.jsx'
import Compteur from './components/Compteur.jsx'
import FormulaireAjout from './components/FormulaireAjout.jsx'
import Filtres from './components/Filtres.jsx'
import ListeTaches from './components/ListeTaches.jsx'
import Statistiques from './components/Statistiques.jsx'
import Pied from './components/Pied.jsx'

function App() {
  const [taches, setTaches] = useState([])
  const [filtre, setFiltre] = useState('toutes')
  const [horlogeVisible, setHorlogeVisible] = useState(true)
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const controleur = new AbortController()
    const { signal } = controleur

    async function chargerTaches() {
      try {
        const reponse = await fetch('/taches.json', { signal })
        if (!reponse.ok) throw new Error('Erreur HTTP ' + reponse.status)
        const donnees = await reponse.json()
        if (!Array.isArray(donnees)) throw new Error('Liste de tâches invalide.')
        if (!signal.aborted) setTaches(donnees)
      } catch (err) {
        if (!signal.aborted) setErreur(err.message)
      } finally {
        if (!signal.aborted) setChargement(false)
      }
    }

    chargerTaches()
    return () => controleur.abort()
  }, [])

  const restantes = taches.filter((tache) => !tache.terminee).length

  useEffect(() => {
    document.title = '(' + restantes + ') Mes tâches'
  }, [restantes])

  const tachesVisibles = taches.filter((tache) => {
    if (filtre === 'actives') return !tache.terminee
    if (filtre === 'terminees') return tache.terminee
    return true
  })

  function ajouterTache(titre) {
    const nouvelle = { id: Date.now(), titre, terminee: false }
    setTaches((liste) => [...liste, nouvelle])
  }

  function basculerTache(id) {
    setTaches((liste) =>
      liste.map((tache) =>
        tache.id === id ? { ...tache, terminee: !tache.terminee } : tache,
      ),
    )
  }

  function supprimerTache(id) {
    setTaches((liste) => liste.filter((tache) => tache.id !== id))
  }

  function supprimerTerminees() {
    setTaches((liste) => liste.filter((tache) => !tache.terminee))
  }

  return (
    <div className="app">
      <Entete titre="Mes tâches" sousTitre="Mon premier projet React" />
      <Carte titre="Heure actuelle">
        <div className="ligne">
          {horlogeVisible && <Horloge />}
          <button onClick={() => setHorlogeVisible((visible) => !visible)}>
            {horlogeVisible ? 'Masquer l’horloge' : 'Afficher l’horloge'}
          </button>
        </div>
      </Carte>
      <Carte titre="Compteur">
        <Compteur />
      </Carte>
      <Carte titre="Nouvelle tâche">
        <FormulaireAjout onAjouter={ajouterTache} desactive={chargement || !!erreur} />
      </Carte>
      <Carte titre="Ma liste">
        {chargement && <p className="vide">Chargement des tâches…</p>}
        {erreur && <p className="erreur" role="alert">{erreur}</p>}
        {!chargement && !erreur && (
          <>
            <Filtres filtre={filtre} onChanger={setFiltre} />
            <ListeTaches
              taches={tachesVisibles}
              onBasculer={basculerTache}
              onSupprimer={supprimerTache}
            />
          </>
        )}
      </Carte>
      <Carte titre="Statistiques">
        <Statistiques taches={taches} />
        <button
          className="danger"
          disabled={restantes === taches.length}
          onClick={supprimerTerminees}
        >
          Supprimer les tâches terminées
        </button>
      </Carte>
      <Pied auteur="Abdelali TAHIRI" />
    </div>
  )
}

export default App

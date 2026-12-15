import { useEffect, useMemo, useState } from 'react'
import { definitions } from '../data/definitions'
import { getContrastColor } from '../utils/contrast'

// Couleur de chaque catégorie, dans l'ordre d'affichage des filtres
const couleursCategories = {
  'Formation': 'var(--palette-riviera)',
  'Développement Web': 'var(--palette-deep-red)',
  'Systèmes & Réseaux': 'var(--palette-mellow)',
  'Outils & Technologies': 'var(--palette-green-house)',
  'Gestion de Projet': 'var(--palette-taffy)',
  'Sécurité & Conformité': 'var(--palette-orange)'
}
const couleurParDefaut = 'var(--palette-kind-berry)'

const getCategoryColor = (category) => couleursCategories[category] || couleurParDefaut

// Catégories connues d'abord, puis celles qui n'auraient pas encore de couleur
const categories = [
  ...Object.keys(couleursCategories),
  ...new Set(definitions.map((def) => def.category).filter((cat) => !couleursCategories[cat]))
]

const correspond = (def, terme) =>
  def.acronym.toLowerCase().includes(terme) ||
  def.fullName.toLowerCase().includes(terme) ||
  def.description.toLowerCase().includes(terme)

export default function Annuaire() {
  const [searchTerm, setSearchTerm] = useState('')
  const [categorieActive, setCategorieActive] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const terme = searchTerm.trim().toLowerCase()

  // Résultats de la recherche, toutes catégories confondues (sert aux compteurs des filtres)
  const resultatsRecherche = useMemo(
    () => (terme ? definitions.filter((def) => correspond(def, terme)) : definitions),
    [terme]
  )

  const filteredDefinitions = categorieActive
    ? resultatsRecherche.filter((def) => def.category === categorieActive)
    : resultatsRecherche

  // Regroupement par catégorie, termes triés par ordre alphabétique
  const groupes = categories
    .map((categorie) => ({
      categorie,
      definitions: filteredDefinitions
        .filter((def) => def.category === categorie)
        .sort((a, b) => a.acronym.localeCompare(b.acronym, 'fr', { sensitivity: 'base' }))
    }))
    .filter((groupe) => groupe.definitions.length > 0)

  const compter = (categorie) => resultatsRecherche.filter((def) => def.category === categorie).length

  return (
  <>
    <section className="py-5 px-4 text-center border-bottom hero-section hero-section--small">
        <div className="container-max-900">
          <h1 className="responsive-title responsive-title--medium">
            Annuaire
          </h1>
          <p className="body-text body-text--muted">
            Découvrez toutes les définitions et acronymes utilisés sur mon portfolio.
          </p>
        </div>
      </section>

    <section className="py-5 px-4">
      <div className="container">
        <div className="row mb-4">
          <div className="col-lg-8 mx-auto">
            <div className="input-group input-group-lg">
              <span className="input-group-text bg-body border-0">
                <i className="fa-solid fa-search text-primary"></i>
              </span>
              <input
                type="text"
                className="form-control border-0 py-3 border-accent-bottom"
                placeholder={categorieActive ? `Rechercher dans « ${categorieActive} »...` : 'Rechercher un acronyme ou une définition...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  className="btn border-0 border-accent-bottom text-muted"
                  onClick={() => setSearchTerm('')}
                  aria-label="Effacer la recherche"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          <button
            className={`filtre-categorie${categorieActive === null ? ' is-active' : ''}`}
            style={{ '--couleur': 'var(--bs-primary)', '--couleur-texte': 'var(--bg-surface)' }}
            onClick={() => setCategorieActive(null)}
          >
            Toutes
            <span className="filtre-compte">{resultatsRecherche.length}</span>
          </button>
          {categories.map((categorie) => {
            const couleur = getCategoryColor(categorie)
            const nombre = compter(categorie)
            return (
              <button
                key={categorie}
                className={`filtre-categorie${categorieActive === categorie ? ' is-active' : ''}`}
                style={{ '--couleur': couleur, '--couleur-texte': getContrastColor(couleur) }}
                onClick={() => setCategorieActive(categorieActive === categorie ? null : categorie)}
                disabled={nombre === 0 && categorieActive !== categorie}
                aria-pressed={categorieActive === categorie}
              >
                <span className="filtre-pastille"></span>
                {categorie}
                <span className="filtre-compte">{nombre}</span>
              </button>
            )
          })}
        </div>

        {filteredDefinitions.length > 0 ? (
          groupes.map((groupe) => (
            <div key={groupe.categorie} className="mb-5">
              <h2 className="h5 fw-semibold d-flex align-items-center gap-2 mb-3">
                <span className="filtre-pastille" style={{ '--couleur': getCategoryColor(groupe.categorie) }}></span>
                {groupe.categorie}
                <span className="text-muted fw-normal small">{groupe.definitions.length}</span>
              </h2>
              <div className="row g-4">
                {groupe.definitions.map(def => (
                  <div key={def.id} className="col-lg-12">
                    <div className="card border-0 shadow-sm h-100">
                      <div className="card-body">
                        <div className="row align-items-start">
                          <div className="col-auto">
                            <div
                              className="icon-box"
                              style={{
                                background: getCategoryColor(def.category),
                                color: getContrastColor(getCategoryColor(def.category))
                              }}
                            >
                              {def.acronym.substring(0, 3)}
                            </div>
                          </div>
                          <div className="col">
                            <h5 className="card-title mb-2">
                              <strong>{def.acronym}</strong>
                            </h5>
                            <p className="text-muted mb-2 text-desc-sm">
                              <strong>{def.fullName}</strong>
                            </p>
                            <p className="card-text mb-0 line-height-1-6">
                              {def.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-5">
            <i className="fa-solid fa-search text-muted icon-lg" style={{ display: 'block', marginBottom: '1rem' }}></i>
            <p className="text-muted">
              Aucune définition trouvée pour "<strong>{searchTerm}</strong>"
              {categorieActive && <> dans « {categorieActive} »</>}
            </p>
            {categorieActive && (
              <button className="btn btn-outline-primary btn-sm" onClick={() => setCategorieActive(null)}>
                Chercher dans toutes les catégories
              </button>
            )}
          </div>
        )}


        <div className="row mt-5 pt-5 border-top">
          <div className="col-md-6 mx-auto text-center">
            <p className="text-muted mb-0">
              <i className="fa-solid fa-info-circle text-primary me-2"></i>
              <strong>{filteredDefinitions.length}</strong> définition{filteredDefinitions.length > 1 ? 's' : ''} trouvée{filteredDefinitions.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>
    </section>
  </>
  )
}

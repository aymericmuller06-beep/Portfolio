import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { realisations, allReferentiels, referentielCategories } from '../data/realisations'
import { getContrastColor } from '../utils/contrast'

export default function Realisations() {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleViewMore = (realization) => {
    navigate(`/pages/realisations/${realization.id}`)
  }

  return (
    <>
      <section className="py-5 px-4 text-center border-bottom hero-section hero-section--small">
        <div className="container-max-900">
          <h1 className="responsive-title responsive-title--medium">
            Mes Réalisations
          </h1>
          <p className="body-text body-text--muted">
            Découvrez mes projets et réalisations.
          </p>
        </div>
      </section>

      <section className="py-5 px-4">
        <div className="container">
          <div className="row g-4">
            {realisations.map((realization) => {
              const categorie = referentielCategories[realization.category]
              const couleur = categorie?.color || 'var(--palette-green-house)'
              return (
                <div key={realization.id} className="col-md-6 col-lg-4">
                  <div className="card card-realisation border-0 shadow-sm h-100 card-hover-light">
                    <div className="card-realisation-image" onClick={() => handleViewMore(realization)}>
                      {realization.image ? (
                        <img src={realization.image} alt={realization.title} loading="lazy" />
                      ) : (
                        <div className="card-realisation-placeholder" style={{ backgroundColor: couleur }}>
                          <i className={`fa-solid ${realization.icon}`} style={{ color: getContrastColor(couleur) }}></i>
                        </div>
                      )}
                      {realization.entreprise && (
                        <span className="badge card-realisation-entreprise">
                          <i className="fa-solid fa-building me-2"></i>En entreprise
                        </span>
                      )}
                    </div>

                    <div className="card-body p-4 d-flex flex-column">
                      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                        <span className="badge fw-normal" style={{ backgroundColor: couleur, color: getContrastColor(couleur) }}>
                          {realization.category}
                        </span>
                        {realization.secondCategory && realization.secondCategory !== realization.category && (
                          <span
                            className="badge fw-normal"
                            style={{
                              backgroundColor: referentielCategories[realization.secondCategory]?.color,
                              color: getContrastColor(referentielCategories[realization.secondCategory]?.color || 'var(--palette-green-house)')
                            }}
                          >
                            {realization.secondCategory}
                          </span>
                        )}
                      </div>

                      <h5 className="card-title fw-bold mb-1">
                        <button className="card-realisation-titre" onClick={() => handleViewMore(realization)}>
                          {realization.title}
                        </button>
                      </h5>
                      <small className="text-muted mb-3">
                        <i className="fa-regular fa-calendar me-2"></i>{realization.debut}{realization.fin && realization.fin !== realization.debut && <> à {realization.fin}</>}
                      </small>

                      <p className="card-text text-muted text-desc-sm mb-3">
                        {realization.shortDescription}
                      </p>

                      <div className="d-flex flex-wrap gap-2 mb-4">
                        {realization.referentiels.map((refId) => {
                          const referentiel = allReferentiels.find(ref => ref.id === refId)
                          const bgColor = referentielCategories[referentiel?.category]?.color || 'var(--palette-green-house)'
                          return (
                            <button
                              key={refId}
                              onClick={() => navigate('/pages/tableau_synthese')}
                              className="badge badge-competence"
                              style={{ backgroundColor: bgColor, color: getContrastColor(bgColor) }}
                              title={referentiel?.text}
                            >
                              ▸ {referentiel?.text}
                            </button>
                          )
                        })}
                      </div>

                      <button
                        onClick={() => handleViewMore(realization)}
                        className="btn btn-primary fw-semibold mt-auto align-self-start"
                      >
                        Voir plus<i className="fa-solid fa-arrow-right ms-2"></i>
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {realisations.length === 0 && (
            <div className="text-center py-5">
              <p className="text-muted">
                Aucune réalisation pour le moment.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { realisations, allReferentiels, referentielCategories } from '../../data/realisations'
import { getContrastColor } from '../../utils/contrast'
import Carrousel from '../../components/Carrousel'
import Gantt from '../../components/Gantt'
import Definition from '../../components/Definition'

// Image d'intro : à ajouter plus tard (null affiche un emplacement vide)
const imageIntro = null

const ap01Pdf = new URL('../../Img/AP01 Doc-1.pdf', import.meta.url).href
const ap01Preview = new URL('../../Img/AP01 Doc.webp', import.meta.url).href

export default function AP01() {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const realisation = realisations.find(r => r.id === 4)

  if (!realisation) {
    return (
      <section className="py-4 px-3 text-center border-bottom hero-section hero-section--small">
        <div className="container">
          <h1 className="responsive-title responsive-title--medium">Réalisation non trouvée</h1>
          <button
            onClick={() => navigate('/pages/realisations')}
            className="btn btn-primary mt-4"
          >
            Retour aux réalisations
          </button>
        </div>
      </section>
    )
  }

  const preuves = [
    {
      type: 'pdf',
      title: "Documentation AP01",
      description: "Contexte, besoins, solutions techniques, conception et preuves de mise en place du serveur.",
      image: ap01Preview,
      link: ap01Pdf
    }
  ]

  const etapes = [
    {
      titre: "Analyse de l'existant",
      texte: <>Réseau plat, clé Wi-Fi unique, aucun annuaire : état des lieux et besoins B1 à B6.</>,
      couleur: 'text-primary',
      preuve: 'documentation'
    },
    {
      titre: 'Solutions techniques',
      texte: <>Comparatif des solutions serveur, <Definition terme="DHCP" />, <Definition terme="DNS" />, annuaire et <Definition terme="RADIUS" />.</>,
      couleur: 'text-purple',
      preuve: 'documentation'
    },
    {
      titre: 'Conception',
      texte: <>Découpage du réseau en <Definition terme="VLAN" /> et règles de circulation entre eux.</>,
      couleur: 'text-info',
      preuve: 'documentation'
    },
    {
      titre: 'Mise en place',
      texte: <>Installation et configuration des services sur le serveur.</>,
      couleur: 'text-warning',
      preuve: 'documentation'
    }
  ]

  // Planning : à compléter (le Gantt s'affiche dès que des phases sont renseignées)
  const periodesGantt = []
  const colonnesGantt = []
  const gantt = []

  return (
    <>
      <section className="py-4 px-3 text-center border-bottom hero-section hero-section--small">
        <div className="container-max-80">
          <button
            onClick={() => navigate('/pages/realisations')}
            className="btn btn-link text-decoration-none mb-3"
          >
            <i className="fa-solid fa-arrow-left me-2"></i>Retour aux réalisations
          </button>
          <h1 className="responsive-title responsive-title--medium">
            {realisation.title}
          </h1>
          <p className="text-muted no-margin no-padding">Atelier professionnel, campus MediaSchool de Nice</p>
        </div>
      </section>

      <section className="py-4 px-3 border-bottom">
        <div className="container container-max-80">

          <div className="row g-5 d-flex justify-content-center align-items-center mb-4">
            <div className="col-lg-5">
              <div className="card border-0 shadow-sm overflow-hidden">
                <div className="card-body p-0">
                  {imageIntro ? (
                    <img src={imageIntro} alt="Infrastructure réseau du campus" className="img-cover h-320" />
                  ) : (
                    <div className="h-320 flex-center bg-body-secondary">
                      <i className="fa-solid fa-network-wired text-primary icon-lg"></i>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <p className="lead text-muted text-intro-sm">
                Le campus MediaSchool de Nice fonctionne sur un réseau plat, sans segmentation, avec une seule clé Wi-Fi pour tout le monde. Mon rôle : proposer et mettre en place un réseau découpé en <Definition terme="VLAN" />, avec une authentification propre à chaque utilisateur.
              </p>
            </div>
          </div>

          <div className="row g-3 mt-4 px-5">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm text-center p-3">
                <i className="fa-solid fa-users text-primary icon-sm mb-2"></i>
                <div className="fw-bold">230 hôtes</div>
                <small className="text-muted">180 postes, 6 salles, 3 serveurs</small>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm text-center p-3">
                <i className="fa-solid fa-euro-sign text-warning icon-sm mb-2"></i>
                <div className="fw-bold">0 € de matériel</div>
                <small className="text-muted">Matériel déjà en place</small>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm text-center p-3">
                <i className="fa-solid fa-user-gear text-danger icon-sm mb-2"></i>
                <div className="fw-bold">1 seul mainteneur</div>
                <small className="text-muted">Toute solution exigeant une équipe est refusée</small>
              </div>
            </div>
          </div>

          <div className="row g-4 mt-4 px-5">
            <h5 className="fw-semibold mb-3">Constat</h5>
            <p className="text-muted text-body-justified mb-3">
              Aucune segmentation, une clé d'accès commune à tout le campus, presque aucune traçabilité et pas d'annuaire. Le matériel réseau est déjà en place mais reste à configurer.
            </p>
            <p className="fw-semibold mb-0">
              Comment passer d'un réseau plat à une architecture cloisonnée, centralisée et qui authentifie chaque utilisateur ?
            </p>
          </div>
          <div className="row g-4 mt-4 px-5 mb-5">
            <div className="col-lg-6">
              <h5 className="fw-semibold mb-3">Parties prenantes</h5>
              <ul className="list-unstyled text-muted mb-0">
                <li className="mb-2"><strong>Campus MediaSchool</strong> : commanditaire</li>
                <li className="mb-2"><strong>Moi</strong> : prestataire, à l'initiative de la proposition technique</li>
                <li className="mb-2"><strong>Mainteneur</strong> : un seul technicien pour exploiter le réseau</li>
                <li><strong>Utilisateurs</strong> : administration, enseignants, vacataires, étudiants, invités</li>
              </ul>
            </div>
            <div className="col-lg-6">
              <h5 className="fw-semibold mb-3">Contraintes</h5>
              <ul className="list-unstyled text-muted mb-0">
                <li className="mb-2"><strong>Budget</strong> : 50 000 €, sans achat de matériel réseau</li>
                <li className="mb-2"><strong>Normes</strong> : <Definition terme="RFC" /> 1918 et 1178, recommandations <Definition terme="ANSSI" /></li>
                <li className="mb-2"><strong>Outils imposés</strong> : <Definition terme="OpenLDAP" /> et <Definition terme="FreeRADIUS" /></li>
                <li><strong>Interventions</strong> : hors heures de cours, configurations sauvegardées et versionnées</li>
              </ul>
            </div>
          </div>

          <div className="row g-4 mt-5 px-5 mb-5">
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-semibold text-warning mb-3">Cloisonner les populations</h5>
                  <p className="card-text text-muted text-desc-sm">
                    Séparer administration et étudiants, et isoler le bac à sable des étudiants réseau.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-semibold text-info mb-3">Protéger les serveurs</h5>
                  <p className="card-text text-muted text-desc-sm">
                    Isoler serveurs et équipements réseau, et limiter les vacataires à la plateforme pédagogique en <Definition terme="HTTPS" />.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-semibold text-purple mb-3">Authentifier chaque utilisateur</h5>
                  <p className="card-text text-muted text-desc-sm">
                    Un compte nominatif à l'entrée du réseau, via <Definition terme="FreeRADIUS" /> et l'annuaire <Definition terme="OpenLDAP" />.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-semibold text-primary mb-3">Révoquer un accès</h5>
                  <p className="card-text text-muted text-desc-sm">
                    Pouvoir désactiver un compte individuellement, sans toucher aux autres.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 mb-5">
            <h5 className="fw-semibold mb-3">Méthode</h5>
            <p className="text-muted text-body-justified mb-4">
              Besoins, puis solutions techniques, conception, réalisation et recette.
            </p>

            <h5 className="fw-semibold mb-3">Solutions techniques</h5>
            <div className="card border-0 shadow-sm overflow-hidden">
              <div className="table-responsive">
                <table className="table table-hover align-middle table-projet">
                  <thead>
                    <tr>
                      <th>Besoin</th>
                      <th>Retenu</th>
                      <th>Pourquoi</th>
                    </tr>
                  </thead>
                  <tbody className="text-desc-sm">
                    <tr>
                      <td className="fw-semibold">OS serveur</td>
                      <td className="text-nowrap"><Definition terme="Linux" /></td>
                      <td className="text-muted">Gratuit et open source, contrairement à <Definition terme="Windows Server" /></td>
                    </tr>
                    <tr>
                      <td className="fw-semibold"><Definition terme="DHCP" /> et <Definition terme="DNS" /></td>
                      <td className="text-nowrap"><Definition terme="dnsmasq" /></td>
                      <td className="text-muted">Deux services en un, léger, sur le serveur déjà en place (ISC <Definition terme="DHCP" /> est obsolète)</td>
                    </tr>
                    <tr>
                      <td className="fw-semibold">Annuaire</td>
                      <td className="text-nowrap"><Definition terme="OpenLDAP" /></td>
                      <td className="text-muted">Imposé, gratuit et multiplateforme, face à <Definition terme="Active Directory" /> et FreeIPA</td>
                    </tr>
                    <tr>
                      <td className="fw-semibold">Serveur <Definition terme="AAA" /></td>
                      <td className="text-nowrap"><Definition terme="FreeRADIUS" /></td>
                      <td className="text-muted">Imposé, gratuit, face à Aruba ClearPass, très coûteux</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <h5 className="fw-semibold mb-3 mt-5">Planning (<Definition terme="Gantt" />)</h5>
            {gantt.length > 0 ? (
              <Gantt periodes={periodesGantt} colonnes={colonnesGantt} phases={gantt} />
            ) : (
              <p className="text-muted mb-0">Planning à venir.</p>
            )}
          </div>
        </div>
      </section>

      <section className="py-4 px-3 border-bottom bg-body-secondary">
        <div className="container container-max-80">
          <h2 className="display-5 fw-bold text-center mb-3">Mon travail</h2>
          <p className="text-center text-muted mb-4">
            En tant que prestataire, j'ai mené l'analyse, le choix des solutions et la conception, avant la mise en place.
          </p>

          <div className="row g-4 mt-2 px-5 mb-5">
            {etapes.map((etape, idx) => (
              <div key={etape.titre} className="col-md-6 col-lg-3">
                <div className="card-dark border-0 h-100 shadow-sm p-4 d-flex flex-column">
                  <span className={`display-6 fw-bold ${etape.couleur} mb-2`}>{String(idx + 1).padStart(2, '0')}</span>
                  <h5 className="fw-semibold mb-2">{etape.titre}</h5>
                  <p className="text-muted text-desc-sm mb-3">{etape.texte}</p>
                  <div className="mt-auto d-flex flex-wrap gap-2">
                    {etape.preuve && <span className="badge bg-secondary-subtle text-secondary-emphasis fw-normal">Preuve : {etape.preuve}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-4 px-3 border-bottom">
        <div className="container container-max-80">
          <h2 className="display-5 fw-bold text-center mb-4">Réalisation et recette</h2>
          <p className="text-center text-muted">À venir.</p>
        </div>
      </section>

      <section className="py-4 px-3 border-bottom bg-body-secondary">
        <div className="container container-max-80">
          <h2 className="display-5 fw-bold text-center mb-4">Bilan</h2>
          <p className="text-center text-muted">À venir.</p>
        </div>
      </section>

      <section className="py-4 px-3 border-bottom">
        <div className="container">
          <h2 className="display-5 fw-bold text-center mb-5">Preuves & détails</h2>
          {preuves && preuves.length > 0 ? (
            <Carrousel items={preuves} />
          ) : (
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <p className="text-muted">Aucune preuve ajoutée pour cette section.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-4 px-3 border-bottom bg-body-secondary">
        <div className="container">
          <h2 className="display-5 fw-bold text-center mb-5">Compétences acquises</h2>
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="d-flex flex-wrap gap-2 justify-content-center">
                {realisation.referentiels.map((refId) => {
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
            </div>
          </div>
        </div>
      </section>

      <section className="py-4 px-3 text-center">
        <div className="container">
          <button
            onClick={() => navigate('/pages/realisations')}
            className="btn btn-primary fw-semibold"
          >
            <i className="fa-solid fa-arrow-left me-2"></i>Retour aux réalisations
          </button>
        </div>
      </section>
    </>
  )
}

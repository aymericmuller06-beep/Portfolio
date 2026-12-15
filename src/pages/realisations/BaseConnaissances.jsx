import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { realisations, allReferentiels, referentielCategories } from '../../data/realisations'
import { getDefinitionByAcronym } from '../../data/definitions'
import { getContrastColor } from '../../utils/contrast'
import Carrousel from '../../components/Carrousel'
import Gantt from '../../components/Gantt'
import Definition from '../../components/Definition'
import Modal from '../../components/Modal'
import { useModal } from '../../hooks/useModal'
import { Link } from 'react-router-dom'

const Sharepointimage = new URL('../../Img/sharepoint.webp', import.meta.url).href



const cadragepreuve = "https://drive.google.com/file/d/1q6YluYEUDYaUQWhMmWP4u07c-i2xFgXk/view?usp=sharing"
const cadragepreuveimg = new URL('../../Img/Cadragewiki.webp', import.meta.url).href

const procedurepreuve = "https://drive.google.com/file/d/13bbmP7Pfrs5tBZ9eD46xvcIHN_aDF37Q/view?usp=sharing"
const procedurepreuveimg = new URL('../../Img/plandactionwiki.webp', import.meta.url).href

const wikisuivi = "https://docs.google.com/spreadsheets/d/1cvwP20C04irCfPr0ek8RUM24zCa1ckqfvB-9j_fFfak/edit?usp=drive_link"
const wikisuiviimg = new URL('../../Img/suiviwiki.webp', import.meta.url).href

const synthese = "https://docs.google.com/document/d/1Hd5oQqlcYd3-LMCrMVBjls1me6XW_sReIxA2rtdl_mk/edit?usp=sharing"
const syntheseimg = new URL('../../Img/synthesepremierannee.webp', import.meta.url).href



export default function BaseConnaissances() {
  const navigate = useNavigate()
  
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Modales pour les outils et méthodes
  const hotlineModal = useModal()
  const sharepointModal = useModal()
  const crmModal = useModal()
  const vaultwardenModal = useModal()
  const cycleVModal = useModal()
  const kanbanModal = useModal()
  const moscowModal = useModal()

  const realisation = realisations.find(r => r.id === 2)
  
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
      title: "Document de cadrage du projet",
      description: "Présenté à mes superviseurs pour valider la faisabilité du projet.",
      image: cadragepreuveimg,
      link: cadragepreuve
    },
    {
      type: 'pdf',
      title: "Plan d'action du projet",
      description: "Procédure de migration commune à toute l'équipe.",
      image: procedurepreuveimg,
      link: procedurepreuve
    },
    {
      title: "Suivi excel de l'avancée du projet",
      description: "Avancement partagé pour que l'équipe avance ensemble.",
      image: wikisuiviimg,
      link: wikisuivi,
      linkText: "Voir le suivi"
    },
    {
      title: "Note de synthèse de la première année",
      description: "Résumé de ma première année, où ce projet est détaillé.",
      image: syntheseimg,
      link: synthese,
      linkText: "Voir la synthèse"
    }
  ]

  const etapes = [
    {
      titre: "Analyse de l'existant",
      texte: "Inventaire des sources, des formats et des données sensibles.",
      couleur: 'text-primary'
    },
    {
      titre: 'Cadrage',
      texte: "Périmètre, parties prenantes et planning, validés par mon tuteur et le responsable informatique.",
      couleur: 'text-purple',
      preuve: 'note de cadrage'
    },
    {
      titre: "Plan d'action et procédures",
      texte: "Procédures de migration et de maintenance pour harmoniser le travail de l'équipe.",
      couleur: 'text-info',
      preuve: "plan d'action"
    },
    {
      titre: 'Pilotage de la migration',
      texte: "Suivi partagé de l'avancement, client par client, pour faire avancer l'équipe ensemble.",
      couleur: 'text-warning',
      preuve: 'suivi Excel'
    }
  ]

  // Planning prévisionnel : 3 jours de cadrage (10 au 12/03/2026), puis découpage au mois
  const periodesGantt = ['10/03', '11/03', '12/03', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet']
  const colonnesGantt = [
    { periode: 0 }, { periode: 1 }, { periode: 2 },
    { jalon: 1, titre: "Valider l'organisation et les procédures de guidage" },
    { periode: 3 }, { periode: 4 }, { periode: 5 }, { periode: 6 },
    { jalon: 2, titre: 'Valider la bonne migration des données' },
    { periode: 7 }
  ]
  const gantt = [
    {
      nom: 'Phase 1 : Organisation',
      couleur: 'bg-primary',
      taches: [
        { id: '1.1', nom: 'Organiser le projet en définissant un cadre', owner: 'Chef de projet', duree: '3 jours', debut: 0, fin: 2 },
        { id: '1.2', nom: 'Écrire les procédures pour guider les équipes', owner: 'Chef de projet', duree: '2 jours', debut: 1, fin: 2 }
      ]
    },
    {
      nom: 'Phase 2 : Migration',
      couleur: 'bg-info',
      taches: [
        { id: '2.1', nom: 'Migrer les données', owner: 'Équipe de réalisation', duree: '4 mois', debut: 3, fin: 6 },
        { id: '2.2', nom: 'Filtrer les données', owner: 'Équipe de réalisation', duree: '4 mois', debut: 3, fin: 6 },
        { id: '2.3', nom: 'Alimenter le suivi à chaque client', owner: 'Équipe de réalisation', duree: '4 mois', debut: 3, fin: 6 }
      ]
    },
    {
      nom: 'Phase 3 : Mise en fonction',
      couleur: 'bg-warning',
      taches: [
        { id: '3.1', nom: 'Archiver les clients obsolètes', owner: 'Superviseur', duree: '1 jour', debut: 7, fin: 7 },
        { id: '3.2', nom: "Donner accès à toute l'entreprise", owner: 'Administrateur', duree: '1 jour', debut: 7, fin: 7 }
      ]
    }
  ]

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

          <span className="badge bg-warning fw-normal mb-3 me-3" style={{color: getContrastColor('var(--palette-mellow)')}}>
                Projet en rapport avec la synthèse de première année dans 
                {' '}<Link to="/pages/mon_entreprise" className="modal-trigger-btn">"Mon entreprise"</Link>
          </span>
        </div>
      </section>

      <section className="py-4 px-3 border-bottom">
        <div className="container container-max-80">

          <div className="row g-5 d-flex justify-content-center align-items-center mb-4">
            <div className="col-lg-3">
              <div className="card border-0 shadow-sm flex-center bg-light-subtle overflow-hidden">
                <div className="card-body text-center p-0">
                  <img 
                    src={Sharepointimage}
                    alt="Wiki SharePoint"
                    className="img-cover h-200"
                  />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <p className="lead text-muted text-intro-sm"> En tant que membre du service
                {' '}<button className="modal-trigger-btn" onClick={hotlineModal.open}>HotLine</button>, je maintiens notre base de connaissances
                {' '}<button className="modal-trigger-btn" onClick={sharepointModal.open}>SharePoint</button>, qui regroupe toutes les informations techniques de nos clients. Jamais restructurée depuis la création de l'entreprise, elle n'était plus adaptée aux nouveaux employés ni à l'<Definition terme="IA" /> : j'ai proposé de mener sa restructuration et sa migration.</p>
            </div>
          </div>

          <div className="row g-3 mt-4 px-5">
            <div className="col-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-3">
                <i className="fa-solid fa-calendar-days text-primary icon-sm mb-2"></i>
                <div className="fw-bold">Mars à juillet 2026</div>
                <small className="text-muted">Calendrier prévu</small>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-3">
                <i className="fa-solid fa-users text-info icon-sm mb-2"></i>
                <div className="fw-bold">3 alternants et 1 employé en CDI</div>
                <small className="text-muted">Présents ~21h/sem, sur leur temps disponible</small>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-3">
                <i className="fa-solid fa-euro-sign text-warning icon-sm mb-2"></i>
                <div className="fw-bold">0 € de surcoût</div>
                <small className="text-muted">Outils déjà en place (<Definition terme="SharePoint" />, <Definition terme="Vaultwarden" />)</small>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-3">
                <i className="fa-solid fa-bullseye text-danger icon-sm mb-2"></i>
                <div className="fw-bold">0 % d'oubli toléré</div>
                <small className="text-muted">Sur les données migrées</small>
              </div>
            </div>
          </div>

          <div className="row g-4 mt-4 px-5">
            <h5 className="fw-semibold mb-3">Constat</h5>
            <p className="text-muted text-body-justified mb-0">
              La base servait de « corbeille » : données déposées en vrac, sans règle de rangement. L'objectif : une base rangée et normée, utile à chaque technicien.
            </p>
          </div>
          <div className="row g-4 mt-4 px-5 mb-5">
            <div className="col-lg-6">
              <h5 className="fw-semibold mb-3">Parties prenantes</h5>
              <ul className="list-unstyled text-muted mb-0">
                <li className="mb-2"><strong>Direction</strong> : commanditaire</li>
                <li className="mb-2"><strong>Superviseur de service</strong> : valide les étapes et les données sensibles</li>
                <li className="mb-2"><strong>Moi</strong> : chef de projet</li>
                <li className="mb-2"><strong>Équipe de réalisation</strong> : applique les procédures de migration</li>
                <li><strong>Employés</strong> : utilisateurs finaux, conseillent sur leurs données</li>
              </ul>
            </div>
          </div>

          <div className="row g-4 mt-5 px-5 mb-5">
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-semibold text-warning mb-3">Centraliser les données</h5>
                  <p className="card-text text-muted text-desc-sm">
                    Réunir en une seule base les données de toutes les sources (
                    <button className="modal-trigger-btn" onClick={crmModal.open}>CRM</button>, ancien partage, documents internes) et de tous les formats.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-semibold text-info mb-3">Harmoniser les formats</h5>
                  <p className="card-text text-muted text-desc-sm">
                    Une nomenclature et une architecture normées pour une recherche simple et rapide.
                  </p>
                </div>
              </div>
            </div>
        
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-semibold text-purple mb-3">Garantir l'exactitude</h5>
                  <p className="card-text text-muted text-desc-sm">
                    Des informations correctes et à jour, sans jamais perdre une donnée importante.
                  </p>
                </div>
              </div>
            </div>
        
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-semibold text-danger mb-3">Sécuriser les données</h5>
                  <p className="card-text text-muted text-desc-sm">
                    Déplacer les mots de passe en clair dans
                    {' '}<button className="modal-trigger-btn" onClick={vaultwardenModal.open}>Vaultwarden</button> et archiver en lieu sûr les données non migrées.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 mb-5">
            <h5 className="fw-semibold mb-3">Méthode</h5>
            <p className="text-muted text-body-justified mb-4">
              Besoin stable, donc
              {' '}<button className="modal-trigger-btn" onClick={cycleVModal.open}>cycle en V</button> pour le projet, avec des tâches définies à l'avance. La migration, elle, est menée en
              {' '}<button className="modal-trigger-btn" onClick={kanbanModal.open}>Kanban</button>, client par client.
            </p>

            <h5 className="fw-semibold mb-3">
              Priorisation
              {' '}<button className="modal-trigger-btn" onClick={moscowModal.open}>MoSCoW</button>
            </h5>
            <div className="card border-0 shadow-sm overflow-hidden">
              <div className="table-responsive">
                <table className="table table-hover align-middle table-projet">
                  <thead>
                    <tr>
                      <th>Priorité</th>
                      <th>Tâches</th>
                    </tr>
                  </thead>
                  <tbody className="text-desc-sm">
                    <tr>
                      <td className="fw-bold text-danger text-nowrap">Must</td>
                      <td className="text-muted">Poser le cadre et les procédures, migrer les données, faire valider chaque étape par la personne compétente</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-warning text-nowrap">Should</td>
                      <td className="text-muted">Sécuriser les données sensibles dans un coffre-fort, documenter le suivi, filtrer les données clients</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-info text-nowrap">Could</td>
                      <td className="text-muted">Archiver les données obsolètes, reformuler les procédures, consolider la base avec un agent <Definition terme="IA" /></td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted text-nowrap">Won't</td>
                      <td className="text-muted">Créer des données clients, changer le fonctionnement de base du <Definition terme="SharePoint" /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <h5 className="fw-semibold mb-3 mt-5">Livrables</h5>
            <div className="card border-0 shadow-sm overflow-hidden">
              <div className="table-responsive">
                <table className="table table-hover align-middle table-projet">
                  <thead>
                    <tr>
                      <th>Livrable</th>
                      <th>Contenu</th>
                      <th>Dépend de</th>
                    </tr>
                  </thead>
                  <tbody className="text-desc-sm">
                    <tr>
                      <td className="fw-semibold"><span className="text-primary me-2">L1</span>Base documentaire fonctionnelle</td>
                      <td className="text-muted">Données migrées et filtrées, ouvertes à toute l'entreprise après validation</td>
                      <td className="text-nowrap">L3</td>
                    </tr>
                    <tr>
                      <td className="fw-semibold"><span className="text-primary me-2">L2</span>Suivi de l'avancement</td>
                      <td className="text-muted">Pour chaque client migré : quoi, quand et par qui</td>
                      <td className="text-muted"></td>
                    </tr>
                    <tr>
                      <td className="fw-semibold"><span className="text-primary me-2">L3</span>Procédures</td>
                      <td className="text-muted">Cadre du projet, procédures de migration et de maintenance</td>
                      <td className="text-muted"></td>
                    </tr>
                    <tr>
                      <td className="fw-semibold"><span className="text-primary me-2">L4</span>Archive des clients obsolètes</td>
                      <td className="text-muted">Données des anciens clients, conservées en sécurité hors du <Definition terme="SharePoint" /></td>
                      <td className="text-nowrap">L2</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <h5 className="fw-semibold mb-3 mt-5">Planning prévisionnel (<Definition terme="Gantt" />)</h5>
            <Gantt periodes={periodesGantt} colonnes={colonnesGantt} phases={gantt} />
          </div>
        </div>
      </section>

      <section className="py-4 px-3 border-bottom bg-body-secondary">
        <div className="container container-max-80">
          <h2 className="display-5 fw-bold text-center mb-3">Mon travail</h2>
          <p className="text-center text-muted mb-4">
            Projet à mon initiative : j'ai organisé chaque étape, validée par mon superviseur avant sa mise en place.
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
          <h2 className="display-5 fw-bold text-center mb-4">Bilan</h2>
          <p className="text-center text-muted">
            Projet presque terminé : le wiki est utilisé au quotidien par le service. Le prochain défi est de le maintenir à jour.
          </p>
        </div>
      </section>

      <section className="py-4 px-3 border-bottom bg-body-secondary">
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

      <section className="py-4 px-3 border-bottom">
        <div className="container">
          <h2 className="display-5 fw-bold text-center mb-5">Compétences acquises</h2>
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="d-flex flex-wrap gap-2 justify-content-center">
                {realisation.referentiels.map((refId, idx) => {
                  const referentiel = allReferentiels.find(ref => ref.id === refId)
                  const category = referentiel ? referentielCategories[referentiel.category] : null
                  const bgColor = category?.color || 'var(--palette-green-house)'
                  const textColor = getContrastColor(bgColor)
                  return (
                    <button 
                      key={idx} 
                      className="badge cursor-pointer whitespace-nowrap transition-smooth" 
                      style={{ 
                        backgroundColor: bgColor, 
                        color: textColor, 
                        borderRadius: '20px', 
                        paddingLeft: '0.75rem', 
                        paddingRight: '0.75rem', 
                        paddingTop: '0.5rem',
                        paddingBottom: '0.5rem',
                        fontSize: '0.85rem',
                        border: 'none'
                      }} 
                      title={referentiel?.text}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.filter = 'brightness(0.85)'
                        e.currentTarget.style.transform = 'scale(1.02)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.filter = 'brightness(1)'
                        e.currentTarget.style.transform = 'scale(1)'
                      }}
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

      <section className="py-4 px-3 text-center bg-body-secondary">
        <div className="container">
          <button 
            onClick={() => navigate('/pages/realisations')}
            className="btn btn-primary fw-semibold"
            style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}
          >
            <i className="fa-solid fa-arrow-left me-2"></i>Retour aux réalisations
          </button>
        </div>
      </section>

      <Modal 
        isOpen={hotlineModal.isOpen} 
        title={getDefinitionByAcronym('HOTLINE')?.acronym}
        onClose={hotlineModal.close}
      >
        <p>{getDefinitionByAcronym('HOTLINE')?.description}</p>
      </Modal>

      <Modal 
        isOpen={sharepointModal.isOpen} 
        title={getDefinitionByAcronym('SharePoint')?.acronym}
        onClose={sharepointModal.close}
      >
        <p>{getDefinitionByAcronym('SharePoint')?.description}</p>
      </Modal>

      <Modal 
        isOpen={crmModal.isOpen} 
        title={getDefinitionByAcronym('CRM')?.acronym}
        onClose={crmModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('CRM')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('CRM')?.fullName}"</strong>.
        </p>
        <p>{getDefinitionByAcronym('CRM')?.description}</p>
      </Modal>

      <Modal 
        isOpen={vaultwardenModal.isOpen} 
        title={getDefinitionByAcronym('Vaultwarden')?.acronym}
        onClose={vaultwardenModal.close}
      >
        <p>{getDefinitionByAcronym('Vaultwarden')?.description}</p>
      </Modal>

      <Modal 
        isOpen={cycleVModal.isOpen} 
        title={getDefinitionByAcronym('Cycle en V')?.acronym}
        onClose={cycleVModal.close}
      >
        <p>{getDefinitionByAcronym('Cycle en V')?.description}</p>
      </Modal>

      <Modal 
        isOpen={kanbanModal.isOpen} 
        title={getDefinitionByAcronym('Kanban')?.acronym}
        onClose={kanbanModal.close}
      >
        <p>{getDefinitionByAcronym('Kanban')?.description}</p>
      </Modal>

      <Modal 
        isOpen={moscowModal.isOpen} 
        title={getDefinitionByAcronym('MoSCoW')?.acronym}
        onClose={moscowModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('MoSCoW')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('MoSCoW')?.fullName}"</strong>.
        </p>
        <p>{getDefinitionByAcronym('MoSCoW')?.description}</p>
      </Modal>
    </>
  )
}

import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { realisations, allReferentiels, referentielCategories } from '../../data/realisations'
import { getDefinitionByAcronym } from '../../data/definitions'
import { getContrastColor } from '../../utils/contrast'
import Carrousel from '../../components/Carrousel'
import Gantt from '../../components/Gantt'
import Definition from '../../components/Definition'
import GalerieModale from '../../components/GalerieModale'
import Modal from '../../components/Modal'
import { useModal } from '../../hooks/useModal'

const NVBimage = new URL('../../Img/NVB.webp', import.meta.url).href

const crmPdf = new URL('../../Img/CRM Nice volleyball - Gestion de projet IRIS.pdf', import.meta.url).href
const crmPreview = new URL('../../Img/Gestion de proj CRM NICE.webp', import.meta.url).href

const RACI = 'https://docs.google.com/spreadsheets/d/18OlagBLWm_W4wWc6CsgUYbAXz637wBlW4IR48dBREc0/edit?usp=sharing'
const RACIPreview = new URL('../../Img/Matrice RACI.webp', import.meta.url).href

const PresFinale = 'https://canva.link/23v7iolfs7glgoi'
const PresFinalePreview = new URL('../../Img/PresFinale.webp', import.meta.url).href

const MVP = new URL('../../Img/MVP.webp', import.meta.url).href

const login = new URL('../../Img/Screenshot CRM NVB/login.webp', import.meta.url).href
const contacts = new URL('../../Img/Screenshot CRM NVB/contacts.webp', import.meta.url).href
const dashboard = new URL('../../Img/Screenshot CRM NVB/dashboard.webp', import.meta.url).href
const events = new URL('../../Img/Screenshot CRM NVB/events.webp', import.meta.url).href
const stats = new URL('../../Img/Screenshot CRM NVB/stats.webp', import.meta.url).href



export default function NiceVolley() {
  const navigate = useNavigate()
  
  // Modales pour les outils et acronymes
  const crmModal = useModal()
  const irisModal = useModal()
  const weezeventModal = useModal()
  const brevoModal = useModal()
  const kanbanModal = useModal()
  const mvpModal = useModal()
  const raciModal = useModal()
  const rgpdModal = useModal()
  const meriseModal = useModal()
  const bddModal = useModal()
  const layerModal = useModal()
  const APIModal = useModal()
  const segmentModal = useModal()
  const frontModal = useModal()
  const backModal = useModal()
  const SISRModal = useModal()
  const moscowModal = useModal()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const realisation = realisations.find(r => r.id === 1)
  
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

  const screenshotsGalerie = [
    {
      titre: "Login",
      url: login
    },
    {
      titre: "Dashboard",
      url: dashboard
    },
    {
      titre: "Événements",
      url: events
    },
    {
      titre: "Statistiques",
      url: stats
    },
    {
      titre: "Gestion des contacts",
      url: contacts
    }
  ]

  const preuves = [
    {
      type: 'pdf',
      title: "Documentation de gestion de projet",
      description: <>Périmètre, <Definition terme="MVP" />, <Definition terme="MoSCoW" />, échanges client et points d'avancement de la semaine.</>,
      image: crmPreview,
      link: crmPdf
    },
    {
      title: "MVP",
      description: <>La version minimale du <Definition terme="CRM" /> qui répond aux besoins principaux du club.</>,
      image: MVP,
      link: MVP,
      linkText: "Voir le MVP"
    },
    {
      title: "Matrice RACI",
      description: <>Le rôle de chaque pôle sur chaque tâche du projet (<Definition terme="RACI" />).</>,
      image: RACIPreview,
      link: RACI,
      linkText: "Voir la RACI"
    },
    {
      title: "Présentation finale",
      description: <>Présentation utilisée pour la restitution du <Definition terme="CRM" /> au client.</>,
      image: PresFinalePreview,
      link: PresFinale,
      linkText: "Voir la présentation"
    }
  ]

  const etapes = [
    {
      titre: 'Cadrage',
      texte: <>Périmètre <Definition terme="IN / OUT" />, <Definition terme="MVP" /> et priorisation <Definition terme="MoSCoW" />.</>,
      couleur: 'text-primary',
      preuve: 'documentation'
    },
    {
      titre: 'Coordination des pôles',
      texte: <>Matrice <Definition terme="RACI" /> et <Definition terme="Kanban" /> / <Definition terme="Gantt" /> sur <Definition terme="Notion" /> pour répartir et suivre les tâches.</>,
      couleur: 'text-purple',
      preuve: 'matrice RACI'
    },
    {
      titre: 'Relation client',
      texte: <>Précisions sur les <Definition terme="API" />, relance pour l'accès <Definition terme="Weezevent" />, question du <Definition terme="DPO" /> et mentions légales manquantes signalées.</>,
      couleur: 'text-info',
      preuve: 'documentation'
    },
    {
      titre: 'Suivi et restitution',
      texte: <>Points d'avancement matin et soir, puis présentation finale du <Definition terme="CRM" /> au client.</>,
      couleur: 'text-warning',
      preuve: 'présentation finale'
    }
  ]

  // Planning de la semaine, reconstitué depuis les points d'avancement
  const periodesGantt = ['Mar. 16/06', 'Mer. 17/06', 'Jeu. 18/06', 'Ven. 19/06']
  const colonnesGantt = [
    { periode: 0 },
    {
      jalon: 1,
      titre: 'Socle technique prêt : base de données, premières routes API, Docker',
      libelle: <>Socle technique prêt : base de données, premières routes <Definition terme="API" />, <Definition terme="Docker" /></>
    },
    { periode: 1 }, { periode: 2 }, { periode: 3 },
    { jalon: 2, titre: 'Restitution du CRM au client', libelle: <>Restitution du <Definition terme="CRM" /> au client</> }
  ]
  const gantt = [
    {
      nom: 'Phase 1 : Socle technique',
      couleur: 'bg-primary',
      taches: [
        { id: '1.1', nom: <>Script <Definition terme="SQL" /> et base <Definition terme="PostgreSQL" /></>, owner: <>Pôle <Definition terme="Merise" /></>, duree: '1 jour', debut: 0, fin: 0 },
        { id: '1.2', nom: <><Definition terme="Docker" /> de développement</>, owner: <>Pôle <Definition terme="SISR" /></>, duree: '1 jour', debut: 0, fin: 0 },
        { id: '1.3', nom: <>Premières routes <Definition terme="API" /></>, owner: <>Pôle <Definition terme="Back-end">Backend</Definition></>, duree: '1 jour', debut: 0, fin: 0 },
        { id: '1.4', nom: <><Definition terme="RACI" /> V1 et <Definition terme="Gantt" /> V1</>, owner: 'Gestion de projet', duree: '1 jour', debut: 0, fin: 0 }
      ]
    },
    {
      nom: 'Phase 2 : Fonctionnalités',
      couleur: 'bg-info',
      taches: [
        { id: '2.1', nom: <>Connexion <Definition terme="API" /> <Definition terme="Weezevent" /></>, owner: <>Pôle <Definition terme="Back-end">Backend</Definition></>, duree: '2 jours', debut: 1, fin: 2 },
        { id: '2.2', nom: <>Routes statistiques et <Definition terme="Segment">segments</Definition></>, owner: <>Pôle <Definition terme="Back-end">Backend</Definition></>, duree: '1 jour', debut: 1, fin: 1 },
        { id: '2.3', nom: <>Synchronisation <Definition terme="Brevo" /></>, owner: <>Pôle <Definition terme="Back-end">Backend</Definition></>, duree: '1 jour', debut: 1, fin: 1 },
        { id: '2.4', nom: <>Fiche contact et <Definition terme="Dashboard">dashboard</Definition></>, owner: <>Pôle <Definition terme="Front-end">Frontend</Definition></>, duree: '1 jour', debut: 1, fin: 1 },
        { id: '2.5', nom: <>Script de sauvegarde <Definition terme="PostgreSQL" /></>, owner: <>Pôle <Definition terme="SISR" /></>, duree: '1 jour', debut: 1, fin: 1 },
        { id: '2.6', nom: <>Documentation <Definition terme="RGPD" /></>, owner: <>Pôle <Definition terme="RGPD" /></>, duree: '1 jour', debut: 1, fin: 1 }
      ]
    },
    {
      nom: 'Phase 3 : Sécurisation et restitution',
      couleur: 'bg-warning',
      taches: [
        { id: '3.1', nom: 'Authentification et protection des routes', owner: <>Pôles <Definition terme="Back-end">Backend</Definition> / <Definition terme="Front-end">Frontend</Definition></>, duree: '1 jour', debut: 2, fin: 2 },
        { id: '3.2', nom: 'Checklist sécurité', owner: <>Pôle <Definition terme="SISR" /></>, duree: '1 jour', debut: 2, fin: 2 },
        { id: '3.3', nom: 'Vidéo et présentation PowerPoint', owner: 'Gestion de projet', duree: '2 jours', debut: 1, fin: 2 },
        { id: '3.4', nom: 'Restitution au client', owner: 'Gestion de projet', duree: '1 jour', debut: 3, fin: 3 }
      ]
    }
  ]

  const fonctionnalites = [
    { titre: 'Statistiques', texte: <>Affluence et contacts, récupérés par <Definition terme="API" /> depuis <Definition terme="Weezevent" /> et <Definition terme="Brevo" />.</> },
    { titre: 'Segments', texte: <>Les nouveaux contacts d'un événement ajoutés à un <Definition terme="Segment">segment</Definition> <Definition terme="Brevo" />.</> },
    { titre: 'Contacts', texte: "Tous les contacts récupérés, consultables au même endroit." },
    { titre: 'Synchronisation', texte: "Des boutons pour mettre à jour les données à la demande." },
    { titre: 'Connexion', texte: "Un mot de passe réserve l'accès à l'administration du club." },
    { titre: 'Identité du club', texte: "Le logo et les couleurs du club niçois." }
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
          <p className="text-muted no-margin no-padding"><Definition terme="CRM" /> pour Customer Relationship Management*</p>
        </div>
      </section>

      <section className="py-4 px-3 border-bottom">
        <div className="container container-max-80">

          <div className="row g-5 d-flex justify-content-center align-items-center mb-4">
            <div className="col-lg-5">
              <div className="card border-0 shadow-sm overflow-hidden">
                <div className="card-body p-0">
                  <img 
                    src={NVBimage}
                    alt="Club Nice Volley-Ball"
                    className="img-cover h-320 object-position-terrain"
                  />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <p className="lead text-muted text-intro-sm">
                L'équipe administrative du Nice Volley-Ball a sollicité ma classe
                {' '}<button className="modal-trigger-btn" onClick={irisModal.open}>IRIS</button>
                {' '}pour concevoir un
                {' '}<button className="modal-trigger-btn" onClick={crmModal.open}>CRM</button>
                {' '}interne. Avec mon binôme, j'étais en charge de la gestion de projet et du lien avec le client.
              </p>
            </div>
          </div>

          <div className="row g-3 mt-4 px-5">
            <div className="col-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-3">
                <i className="fa-solid fa-calendar-days text-primary icon-sm mb-2"></i>
                <div className="fw-bold">1 semaine intensive</div>
                <small className="text-muted">Du 16 au 19 juin 2026</small>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-3">
                <i className="fa-solid fa-users text-info icon-sm mb-2"></i>
                <div className="fw-bold">Classe <Definition terme="IRIS" /> 1, 6 pôles</div>
                <small className="text-muted">Coordonnés par notre binôme</small>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-3">
                <i className="fa-solid fa-plug text-warning icon-sm mb-2"></i>
                <div className="fw-bold">2 <Definition terme="API" /> connectées</div>
                <small className="text-muted"><Definition terme="Weezevent" /> et <Definition terme="Brevo" /></small>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-3">
                <i className="fa-solid fa-bullseye text-danger icon-sm mb-2"></i>
                <div className="fw-bold"><Definition terme="MVP" /> en 4 pages</div>
                <small className="text-muted">Login, <Definition terme="Dashboard">dashboard</Definition>, contacts, statistiques</small>
              </div>
            </div>
          </div>

          <div className="row g-4 mt-4 px-5">
            <h5 className="fw-semibold mb-3">Constat</h5>
            <p className="text-muted text-body-justified mb-0">
              Les données du club étaient éparpillées (<Definition terme="Weezevent" />, <Definition terme="Brevo" />, fichiers <Definition terme="Excel" />), le mailing restait manuel et les supporters n'étaient pas suivis d'un événement à l'autre.
            </p>
          </div>
          <div className="row g-4 mt-4 px-5 mb-5">
            <div className="col-lg-6">
              <h5 className="fw-semibold mb-3">Parties prenantes</h5>
              <ul className="list-unstyled text-muted mb-0">
                <li className="mb-2"><strong>Administration du NVB</strong> : commanditaire et utilisateur final</li>
                <li className="mb-2"><strong>Notre binôme</strong> : gestion de projet et lien avec le client</li>
                <li>
                  <strong>6 pôles techniques</strong> :
                  {' '}<button className="modal-trigger-btn" onClick={rgpdModal.open}>RGPD</button>,
                  {' '}<button className="modal-trigger-btn" onClick={meriseModal.open}>Merise</button> /
                  {' '}<button className="modal-trigger-btn" onClick={bddModal.open}>BDD</button>, Maquettage,
                  {' '}<button className="modal-trigger-btn" onClick={frontModal.open}>Frontend</button>,
                  {' '}<button className="modal-trigger-btn" onClick={backModal.open}>Backend</button>,
                  {' '}<button className="modal-trigger-btn" onClick={SISRModal.open}>SISR</button>
                </li>
              </ul>
            </div>
            <div className="col-lg-6">
              <h5 className="fw-semibold mb-3">Hors périmètre (<Definition terme="IN / OUT" />)</h5>
              <ul className="list-unstyled text-muted mb-0">
                <li className="mb-2"><strong>Site du club</strong> : pas de refonte, le <Definition terme="CRM" /> reste interne</li>
                <li className="mb-2"><strong>Licences</strong> : elles passent par la fédération</li>
                <li className="mb-2"><strong>Billetterie</strong> : <Definition terme="Weezevent" /> reste l'outil de vente</li>
                <li><strong>Mailing</strong> : on s'appuie sur <Definition terme="Brevo" /> sans le remplacer</li>
              </ul>
            </div>
          </div>

          <div className="row g-4 mt-5 px-5 mb-5">
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-semibold text-warning mb-3">Centraliser les données</h5>
                  <p className="card-text text-muted text-desc-sm">
                    Réunir les données de
                    {' '}<button className="modal-trigger-btn" onClick={weezeventModal.open}>Weezevent</button> et
                    {' '}<button className="modal-trigger-btn" onClick={brevoModal.open}>Brevo</button>, récupérées par
                    {' '}<button className="modal-trigger-btn" onClick={APIModal.open}>API</button>, dans une seule base.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-semibold text-info mb-3">Suivre les supporters</h5>
                  <p className="card-text text-muted text-desc-sm">
                    Une fiche par contact et des statistiques utiles, comme l'affluence.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-semibold text-purple mb-3">Faciliter le mailing</h5>
                  <p className="card-text text-muted text-desc-sm">
                    Créer des
                    {' '}<button className="modal-trigger-btn" onClick={segmentModal.open}>segments</button> de contacts et les envoyer vers <Definition terme="Brevo" /> en quelques clics.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-semibold text-primary mb-3">Rester simple</h5>
                  <p className="card-text text-muted text-desc-sm">
                    Une interface compréhensible par n'importe quel membre de l'administration.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 mb-5">
            <h5 className="fw-semibold mb-3">Méthode</h5>
            <p className="text-muted text-body-justified mb-4">
              Projet découpé en <Definition terme="WBS" />, puis suivi en
              {' '}<button className="modal-trigger-btn" onClick={kanbanModal.open}>Kanban</button> sur <Definition terme="Notion" />. La matrice
              {' '}<button className="modal-trigger-btn" onClick={raciModal.open}>RACI</button> fixe le rôle de chaque pôle, et le
              {' '}<button className="modal-trigger-btn" onClick={mvpModal.open}>MVP</button> définit ce qui doit être livré en une semaine.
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
                      <td className="text-muted">Base <Definition terme="PostgreSQL" />, connexion <Definition terme="Weezevent" />, synchronisation <Definition terme="Brevo" />, pages contacts et <Definition terme="Dashboard">dashboard</Definition>, segmentation simple, <Definition terme="Docker" /> de développement</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-warning text-nowrap">Should</td>
                      <td className="text-muted">Authentification et deux rôles, détection des doublons, historique des synchronisations, sauvegarde automatique</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-info text-nowrap">Could</td>
                      <td className="text-muted">Production <Definition terme="Nginx" /> + <Definition terme="HTTPS" />, graphiques avancés, tests automatisés, <Definition terme="CI/CD" /></td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted text-nowrap">Won't</td>
                      <td className="text-muted">Application mobile, espace supporter public, paiement intégré, refonte du site du club</td>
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
                      <td className="fw-semibold"><span className="text-primary me-2">L1</span><Definition terme="CRM" /> fonctionnel</td>
                      <td className="text-muted">Login, <Definition terme="Dashboard">dashboard</Definition>, contacts et statistiques, synchronisés avec <Definition terme="Weezevent" /> et <Definition terme="Brevo" /></td>
                      <td className="text-nowrap">L2</td>
                    </tr>
                    <tr>
                      <td className="fw-semibold"><span className="text-primary me-2">L2</span>Cahier des charges</td>
                      <td className="text-muted">Les besoins du club et le périmètre du projet</td>
                      <td className="text-muted"></td>
                    </tr>
                    <tr>
                      <td className="fw-semibold"><span className="text-primary me-2">L3</span><Definition terme="README" /></td>
                      <td className="text-muted">Documentation technique du code et de l'installation</td>
                      <td className="text-nowrap">L1</td>
                    </tr>
                    <tr>
                      <td className="fw-semibold"><span className="text-primary me-2">L4</span>Vidéo de présentation</td>
                      <td className="text-muted">Démonstration fonctionnelle du <Definition terme="CRM" /></td>
                      <td className="text-nowrap">L1</td>
                    </tr>
                    <tr>
                      <td className="fw-semibold"><span className="text-primary me-2">L5</span>Présentation finale</td>
                      <td className="text-muted">Restitution du projet au client</td>
                      <td className="text-nowrap">L1, L4</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <h5 className="fw-semibold mb-3 mt-5">Planning de la semaine (<Definition terme="Gantt" />)</h5>
            <Gantt periodes={periodesGantt} colonnes={colonnesGantt} phases={gantt} />
          </div>
        </div>
      </section>

      <section className="py-4 px-3 border-bottom bg-body-secondary">
        <div className="container container-max-80">
          <h2 className="display-5 fw-bold text-center mb-3">Mon travail</h2>
          <p className="text-center text-muted mb-4">
            En binôme, nous avons piloté le projet : coordonner les 6 pôles et faire le lien avec le client.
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
          <h2 className="display-5 fw-bold text-center mb-3">Le résultat</h2>
          <p className="text-center text-muted mb-4">
            Un
            {' '}<button className="modal-trigger-btn" onClick={layerModal.open}>Layer</button>
            {' '}au-dessus des outils du club : il centralise leurs données sans les remplacer.
          </p>

          <GalerieModale images={screenshotsGalerie} />

          <div className="row g-4 mt-3 px-5 mb-4">
            {fonctionnalites.map((fonctionnalite) => (
              <div key={fonctionnalite.titre} className="col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title fw-semibold mb-2">{fonctionnalite.titre}</h5>
                    <p className="card-text text-muted text-desc-sm mb-0">{fonctionnalite.texte}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-4 px-3 border-bottom bg-body-secondary">
        <div className="container container-max-80">
          <h2 className="display-5 fw-bold text-center mb-4">Bilan</h2>
          <p className="text-center text-muted">
            <Definition terme="CRM" /> livré et présenté en fin de semaine, client très satisfait. J'en retiens la difficulté de coordonner plusieurs équipes, même sur un projet court.
          </p>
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
                {realisation.referentiels.map((refId, idx) => {
                  const referentiel = allReferentiels.find(ref => ref.id === refId)
                  const category = referentiel ? referentielCategories[referentiel.category] : null
                  const bgColor = category?.color || 'var(--palette-green-house)'
                  const textColor = getContrastColor(bgColor)
                  return (
                    <button 
                      key={idx} 
                      className="badge" 
                      style={{ 
                        backgroundColor: bgColor, 
                        color: textColor, 
                        borderRadius: '20px', 
                        paddingLeft: '0.75rem', 
                        paddingRight: '0.75rem', 
                        paddingTop: '0.5rem',
                        paddingBottom: '0.5rem',
                        fontSize: '0.85rem',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        whiteSpace: 'normal',
                        textAlign: 'left'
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

      {/* Modales pour les outils et acronymes */}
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
        isOpen={irisModal.isOpen} 
        title={getDefinitionByAcronym('IRIS')?.acronym}
        onClose={irisModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('IRIS')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('IRIS')?.fullName}"</strong>.
        </p>
        <p>{getDefinitionByAcronym('IRIS')?.description}</p>
      </Modal>

      <Modal 
        isOpen={weezeventModal.isOpen} 
        title={getDefinitionByAcronym('Weezevent')?.acronym}
        onClose={weezeventModal.close}
      >
        <p>{getDefinitionByAcronym('Weezevent')?.description}</p>
      </Modal>

      <Modal 
        isOpen={brevoModal.isOpen} 
        title={getDefinitionByAcronym('Brevo')?.acronym}
        onClose={brevoModal.close}
      >
        <p>{getDefinitionByAcronym('Brevo')?.description}</p>
      </Modal>

      <Modal 
        isOpen={kanbanModal.isOpen} 
        title={getDefinitionByAcronym('Kanban')?.acronym}
        onClose={kanbanModal.close}
      >
        <p>{getDefinitionByAcronym('Kanban')?.description}</p>
      </Modal>

      <Modal 
        isOpen={mvpModal.isOpen} 
        title={getDefinitionByAcronym('MVP')?.acronym}
        onClose={mvpModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('MVP')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('MVP')?.fullName}"</strong>.
        </p>
        <p>{getDefinitionByAcronym('MVP')?.description}</p>
      </Modal>

      <Modal 
        isOpen={raciModal.isOpen} 
        title={getDefinitionByAcronym('RACI')?.acronym}
        onClose={raciModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('RACI')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('RACI')?.fullName}"</strong>.
        </p>
        <p>{getDefinitionByAcronym('RACI')?.description}</p>
      </Modal>

      <Modal 
        isOpen={rgpdModal.isOpen} 
        title={getDefinitionByAcronym('RGPD')?.acronym}
        onClose={rgpdModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('RGPD')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('RGPD')?.fullName}"</strong>.
        </p>
        <p>{getDefinitionByAcronym('RGPD')?.description}</p>
      </Modal>

      <Modal 
        isOpen={meriseModal.isOpen} 
        title={getDefinitionByAcronym('Merise')?.acronym}
        onClose={meriseModal.close}
      >
        <p>{getDefinitionByAcronym('Merise')?.description}</p>
      </Modal>

      <Modal 
        isOpen={bddModal.isOpen} 
        title={getDefinitionByAcronym('BDD')?.acronym}
        onClose={bddModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('BDD')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('BDD')?.fullName}"</strong>.
        </p>
        <p>{getDefinitionByAcronym('BDD')?.description}</p>
      </Modal>

      <Modal 
        isOpen={layerModal.isOpen} 
        title={getDefinitionByAcronym('Layer')?.acronym}
        onClose={layerModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('Layer')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('Layer')?.fullName}"</strong>.
        </p>
        <p>{getDefinitionByAcronym('Layer')?.description}</p>
      </Modal>

      <Modal 
        isOpen={APIModal.isOpen} 
        title={getDefinitionByAcronym('API')?.acronym}
        onClose={APIModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('API')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('API')?.fullName}"</strong>.
        </p>
        <p>{getDefinitionByAcronym('API')?.description}</p>
      </Modal>

      <Modal 
        isOpen={segmentModal.isOpen} 
        title={getDefinitionByAcronym('Segment')?.acronym}
        onClose={segmentModal.close}
      >
        <p>{getDefinitionByAcronym('Segment')?.description}</p>
      </Modal>

      <Modal 
        isOpen={frontModal.isOpen} 
        title={getDefinitionByAcronym('Front-end')?.acronym}
        onClose={frontModal.close}
      >
        <p>{getDefinitionByAcronym('Front-end')?.description}</p>
      </Modal>

      <Modal 
        isOpen={backModal.isOpen} 
        title={getDefinitionByAcronym('Back-end')?.acronym}
        onClose={backModal.close}
      >
        <p>{getDefinitionByAcronym('Back-end')?.description}</p>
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

      <Modal 
        isOpen={SISRModal.isOpen} 
        title={getDefinitionByAcronym('SISR')?.acronym}
        onClose={SISRModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('SISR')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('SISR')?.fullName}"</strong>.
        </p>
        <p>{getDefinitionByAcronym('SISR')?.description}</p>
      </Modal>
      
    </>
  )
}

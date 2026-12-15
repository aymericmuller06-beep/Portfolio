import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { socialLinks } from '../config'
import Definition from '../components/Definition'
import { getContrastColor } from '../utils/contrast'
import profileImage from '../Img/Aymeric png.webp'

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <section className="py-5 px-4 text-center hero-section min-h-100vh">
        <div className="container-max-700">
          <div className="mb-3">
            <span className="badge bg-warning fw-normal mb-3 me-3" style={{color: getContrastColor('var(--palette-mellow)')}}>
              <i className="fa-solid fa-star me-2"></i>Bienvenue sur mon portfolio
            </span>
            <span className="badge bg-info fw-normal mb-3" style={{color: getContrastColor('var(--palette-riviera)')}}>
              <i className="fa-solid fa-info me-2"></i>Cliquez sur les mots soulignés pour leurs significations
            </span>
          </div>
          <h1 className="responsive-title responsive-title--large">
            Muller Aymeric
          </h1>
          <p className="text-hero-subtitle text-muted">
            Alternant en Réseaux et Services Informatiques
          </p>
          <p className="text-body-justified text-muted">
            Étudiant en <Definition terme="BTS" /> <Definition terme="SIO" /> option <Definition terme="SISR" />, mon objectif est d'obtenir le plus de compétences possible pour me rendre disponible auprès d'entreprises et de clients.
          </p>
          <div className="d-flex flex-wrap gap-3 justify-content-center mb-4">
            <a href="#about" className="btn btn-primary px-4 py-2 fw-semibold">
              <i className="fa-solid fa-arrow-down me-2"></i>Découvrir mon profil
            </a>
            <a href={`mailto:${socialLinks.email}`} className="btn btn-outline-primary px-4 py-2">
              <i className="fa-solid fa-envelope me-2"></i>Me contacter
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="py-5 px-4 border-top">
        <div className="container">
          <h2 className="display-5 fw-bold mb-5 text-center">À propos de moi</h2>
          <div className="row g-5">
            <div className="col-lg-4 text-center">
              <div className="image-container image-container--square">
                <img src={profileImage} alt="Aymeric Muller" className="img-fluid" />
              </div>
            </div>
            <div className="col-lg-8">
              <p className="body-text body-text--large">
                Je suis actuellement étudiant en <Definition terme="BTS" /> <Definition terme="SIO" /> <Definition terme="SISR" /> en alternance chez
                {' '}<Link to="/pages/mon_entreprise" className="modal-trigger-btn">Azurinfo</Link>
                . Mon objectif est de devenir assez compétent pour pouvoir me rendre indispensable auprès d'entreprises et de clients.
              </p>
              <p className="body-text body-text--large mb-5">
                J'apprends à développer une culture informatique solide, à maîtriser les systèmes et réseaux, et à comprendre les besoins des entreprises pour leur proposer des solutions adaptées.
              </p>

              <h3 className="h4 fw-bold mb-4">Mon parcours</h3>
              <div className="timeline">
                <div className="row g-0 mb-4 pb-4 border-bottom">
                  <div className="col-md-3 text-md-end pe-md-4">
                    <h6 className="fw-bold text-primary mb-1">2025 - 2027</h6>
                    <p className="text-muted small mb-0">Campus Mediaschool,</p>
                    <p className="text-muted small mb-0">Nice</p>
                  </div>
                  <div className="col-md-9 ps-md-4">
                    <h5 className="fw-bold mb-2"><Definition terme="BTS" /> <Definition terme="SIO" /> <Definition terme="SISR" /> en Alternance</h5>
                    <p className="text-muted mb-2">
                      Formation en alternance chez
                      {' '}<Link to="/pages/mon_entreprise" className="modal-trigger-btn">Azurinfo</Link>
                    </p>
                    <div className="d-flex flex-wrap gap-2">
                      <span className="badge bg-success text-black">Systèmes</span>
                      <span className="badge bg-success text-black">Réseaux</span>
                      <span className="badge bg-success text-black">Développement</span>
                    </div>
                  </div>
                </div>
                <div className="row g-0 mb-4 pb-4 border-bottom">
                  <div className="col-md-3 text-md-end pe-md-4">
                    <h6 className="fw-bold text-primary mb-1">2025</h6>
                    <p className="text-muted small mb-0">Lycée Renée-Goscinny,</p>
                    <p className="text-muted small mb-0">Drap</p>
                  </div>
                  <div className="col-md-9 ps-md-4">
                    <h5 className="fw-bold mb-2">Baccalauréat technologique <Definition terme="STI2D" /> option <Definition terme="SIN" /></h5>
                    <div className="d-flex flex-wrap gap-2">
                      <span className="badge bg-success text-black">Mention très bien</span>
                    </div>
                  </div>
                </div>
                <div className="row g-0">
                  <div className="col-md-3 text-md-end pe-md-4">
                    <h6 className="fw-bold text-primary mb-1">2022</h6>
                    <p className="text-muted small mb-0">Collège François-Rabelais,</p>
                    <p className="text-muted small mb-0">L'Escarene</p>
                  </div>
                  <div className="col-md-9 ps-md-4">
                    <h5 className="fw-bold mb-2">Brevet</h5>
                    <div className="d-flex flex-wrap gap-2">
                      <span className="badge bg-success text-black">Mention très bien</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 px-4 border-top bg-body-secondary">
        <div className="container">
          <h2 className="display-5 fw-bold mb-3 text-center">Mes compétences</h2>
          <p className="text-center text-muted mb-5">Définitions au clic, et toutes regroupées dans l'annuaire</p>
          <div className="row g-4">
            <div className="col-12">
              <div className="card carte-specialite shadow-sm">
                <div className="card-body p-4">
                  <div className="d-flex align-items-center flex-wrap gap-3 mb-3">
                    <i className="fa-solid fa-server text-primary icon-sm"></i>
                    <h5 className="card-title mb-0">Systèmes & Réseaux</h5>
                    <span className="badge bg-primary fw-normal">Ma spécialité</span>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="badge bg-success text-black"><Definition terme="TCP/IP">Réseaux TCP/IP</Definition> (<Definition terme="DHCP" />, <Definition terme="DNS" />)</span>
                    <span className="badge bg-success text-black"><Definition terme="Windows Server" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Active Directory" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Linux" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Virtualisation" /></span>
                    <span className="badge bg-success text-black"><Definition terme="KVM" /></span>
                    <span className="badge bg-success text-black"><Definition terme="VLAN" /></span>
                    <span className="badge bg-success text-black"><Definition terme="ACL" /></span>
                    <span className="badge bg-success text-black"><Definition terme="OpenLDAP" /></span>
                    <span className="badge bg-success text-black"><Definition terme="SSH" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Packet Tracer">Cisco Packet Tracer</Definition></span>
                    <span className="badge bg-success text-black">Déploiement de postes (<Definition terme="PXE" />, <Definition terme="WAPT" />)</span>
                    <span className="badge bg-success text-black"><Definition terme="GLPI" /></span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card border-0 h-100 shadow-sm">
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <i className="fa-solid fa-tools text-primary icon-sm"></i>
                    <h5 className="card-title mb-0 ms-3">Outils & méthodes</h5>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="badge bg-success text-black"><Definition terme="Docker" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Git" /> / <Definition terme="GitHub" /></span>
                    <span className="badge bg-success text-black"><Definition terme="VS Code" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Kanban" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Gantt" /></span>
                    <span className="badge bg-success text-black"><Definition terme="RACI" /></span>
                    <span className="badge bg-success text-black"><Definition terme="WBS" /></span>
                    <span className="badge bg-success text-black"><Definition terme="MoSCoW" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Vaultwarden" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Notion" /></span>
                    <span className="badge bg-success text-black"><Definition terme="RGPD" /></span>
                    <span className="badge bg-success text-black"><Definition terme="HOTLINE">Support utilisateurs</Definition></span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card border-0 h-100 shadow-sm">
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <i className="fa-solid fa-code text-primary icon-sm"></i>
                    <h5 className="card-title mb-0 ms-3">Développement web</h5>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="badge bg-success text-black"><Definition terme="HTML" /></span>
                    <span className="badge bg-success text-black"><Definition terme="CSS" /></span>
                    <span className="badge bg-success text-black"><Definition terme="SCSS" /></span>
                    <span className="badge bg-success text-black"><Definition terme="JavaScript" /></span>
                    <span className="badge bg-success text-black"><Definition terme="React" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Bootstrap" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Vite" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Figma" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Responsive Design" /></span>
                    <span className="badge bg-success text-black"><Definition terme="SQL" /></span>
                    <span className="badge bg-success text-black"><Definition terme="API" /></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}

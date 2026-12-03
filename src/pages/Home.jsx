import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { socialLinks } from '../config'
import { definitions, getDefinitionByAcronym } from '../data/definitions'
import Modal from '../components/Modal'
import Definition from '../components/Definition'
import { useModal } from '../hooks/useModal'
import { getContrastColor } from '../utils/contrast'
import profileImage from '../Img/Aymeric png.webp'

export default function Home() {
  const sti2dModal = useModal()
  const sinModal = useModal()
  const btsModal = useModal()
  const sioModal = useModal()
  const sisrModal = useModal()
  const htmlModal = useModal()
  const cssModal = useModal()
  const scssModal = useModal()
  const tcpModal = useModal()
  const vsCodeModal = useModal()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <section className="py-5 px-4 text-center hero-section min-h-100vh">
        <div className="container-max-700">
          <div className="mb-3">
            <span className="badge bg-warning fw-normal mb-3 me-3" style={{color: getContrastColor('#ffc107')}}>
              <i className="fa-solid fa-star me-2"></i>Bienvenue sur mon portfolio
            </span>
            <span className="badge bg-info fw-normal mb-3" style={{color: getContrastColor('#0dcaf0')}}>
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
            Étudiant en 
            {' '}<button className="modal-trigger-btn" onClick={btsModal.open}>BTS</button>
            {' '}<button className="modal-trigger-btn" onClick={sioModal.open}>SIO</button>
            {' '}option
            {' '}<button className="modal-trigger-btn" onClick={sisrModal.open}>SISR</button>
            , mon objectif est d'obtenir le plus de compétences possible pour me rendre disponible auprès d'entreprises et de clients.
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
          <div className="row g-4 align-items-center mb-5">
            <div className="col-lg-4 text-center">
              <div className="image-container image-container--square">
                <img src={profileImage} alt="Aymeric Muller" className="img-fluid" />
              </div>
            </div>
            <div className="col-lg-8">
              <p className="body-text body-text--large">
                Je suis actuellement étudiant en 
                {' '}<button className="modal-trigger-btn" onClick={btsModal.open}>BTS</button>
                {' '}<button className="modal-trigger-btn" onClick={sioModal.open}>SIO</button>
                {' '}<button className="modal-trigger-btn" onClick={sisrModal.open}>SISR</button>
                {' '}en alternance chez 
                {' '}<Link to="/pages/mon_entreprise" className="modal-trigger-btn">Azurinfo</Link>
                . Mon objectif est de devenir assez compétent pour pouvoir me rendre indispensable auprès d'entreprises et de clients.
              </p>
              <p className="body-text body-text--large">
                J'apprends à développer une culture informatique solide, à maîtriser les systèmes et réseaux, et à comprendre les besoins des entreprises pour leur proposer des solutions adaptées.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 px-4 border-top bg-body-secondary">
        <div className="container">
          <h2 className="display-5 fw-bold mb-5 text-center">Mes compétences principales</h2>
          <span className="badge bg-info fw-normal mb-3" style={{color: getContrastColor('#0dcaf0')}}>
              <i className="fa-solid fa-info me-2"></i>Définitions dans la page "annuaire"
          </span>
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="card border-0 h-100 shadow-sm">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <i className="fa-solid fa-code text-primary icon-sm"></i>
                    <h5 className="card-title mb-0 ms-3">Développement Web</h5>
                  </div>
                  <div className="mb-3">
                    <div className="d-flex align-items-center mb-2">
                      <span className="badge bg-success text-black me-2"><button className="modal-trigger-btn" onClick={htmlModal.open}>HTML</button></span>
                      <span className="badge bg-success text-black me-2"><button className="modal-trigger-btn" onClick={cssModal.open}>CSS</button></span>
                      <span className="badge bg-success text-black me-2"><button className="modal-trigger-btn" onClick={scssModal.open}>SCSS</button></span>
                      <span className="badge bg-success text-black"><Definition terme="JavaScript" /></span>
                    </div>
                    <div className="d-flex align-items-center mb-2">
                      <span className="badge bg-success text-black me-2"><Definition terme="React" /></span>
                      <span className="badge bg-success text-black me-2"><Definition terme="Bootstrap" /></span>
                      <span className="badge bg-success text-black"><Definition terme="Responsive Design" /></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card border-0 h-100 shadow-sm">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <i className="fa-solid fa-server text-primary icon-sm"></i>
                    <h5 className="card-title mb-0 ms-3">Systèmes & Réseaux</h5>
                  </div>
                  <div className="mb-3">
                    <div className="d-flex align-items-center mb-2">
                      <span className="badge bg-success text-black me-2"><Definition terme="Windows Server" /></span>
                      <span className="badge bg-success text-black me-2"><Definition terme="Linux" /></span>
                      <span className="badge bg-success text-black"><Definition terme="Active Directory" /></span>
                    </div>
                    <div className="d-flex align-items-center mb-2">
                      <span className="badge bg-success text-black me-2">
                        <button className="modal-trigger-btn" onClick={tcpModal.open}>Réseaux TCP/IP</button>
                      </span>
                      <span className="badge bg-success text-black me-2"><Definition terme="Virtualisation" /></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <i className="fa-solid fa-tools text-primary icon-sm"></i>
                    <h5 className="card-title mb-0 ms-3">Outils & Technologies</h5>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="badge bg-success text-black"><Definition terme="Git" /> / <Definition terme="GitHub" /></span>
                    <span className="badge bg-success text-black">
                      <button className="modal-trigger-btn" onClick={vsCodeModal.open}>VS Code</button>
                    </span>
                    <span className="badge bg-success text-black"><Definition terme="Vite" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Docker" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Figma" /></span>
                    <span className="badge bg-success text-black"><Definition terme="Agile" /></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 px-4 border-top">
        <div className="container">
          <h2 className="display-5 fw-bold mb-5 text-center">Mon parcours</h2>
          <div className="row g-4">
            <div className="col-lg-8 mx-auto">
              <div className="timeline">
                <div className="row g-0 mb-4 pb-4 border-bottom">
                  <div className="col-md-3 text-md-end pe-md-4">
                    <h6 className="fw-bold text-primary mb-1">2025 - 2027</h6>
                    <p className="text-muted small mb-0">Campus Mediaschool,</p>
                    <p className="text-muted small mb-0">Nice</p>
                  </div>
                  <div className="col-md-9 ps-md-4">
                    <h5 className="fw-bold mb-2">
                      {' '}<button className="modal-trigger-btn" onClick={btsModal.open}>BTS</button>
                      {' '}<button className="modal-trigger-btn" onClick={sioModal.open}>SIO</button>
                      {' '}<button className="modal-trigger-btn" onClick={sisrModal.open}>SISR</button>
                      {' '}en Alternance
                    </h5>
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
                    <h5 className="fw-bold mb-2">Baccalauréat technologique
                      {' '}<button className="modal-trigger-btn" onClick={sti2dModal.open}>STI2D</button> 
                      {' '}option 
                      {' '}<button className="modal-trigger-btn" onClick={sinModal.open}>SIN</button>
                    </h5>
                    <div className="d-flex flex-wrap gap-2">
                      <span className="badge bg-success text-black">Mention très bien</span>
                    </div>
                  </div>
                </div>
                <div className="row g-0 mb-4 pb-4">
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

      <Modal 
        isOpen={sti2dModal.isOpen} 
        title={getDefinitionByAcronym('STI2D')?.acronym}
        onClose={sti2dModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('STI2D')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('STI2D')?.fullName}"</strong>.
        </p>
      </Modal>

      <Modal 
        isOpen={sinModal.isOpen} 
        title={getDefinitionByAcronym('SIN')?.acronym}
        onClose={sinModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('SIN')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('SIN')?.fullName}"</strong>.
        </p>
      </Modal>

      <Modal 
        isOpen={btsModal.isOpen} 
        title={getDefinitionByAcronym('BTS')?.acronym}
        onClose={btsModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('BTS')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('BTS')?.fullName}"</strong>.
        </p>
      </Modal>

      <Modal 
        isOpen={sioModal.isOpen} 
        title={getDefinitionByAcronym('SIO')?.acronym}
        onClose={sioModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('SIO')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('SIO')?.fullName}"</strong>.
        </p>
      </Modal>

      <Modal 
        isOpen={sisrModal.isOpen} 
        title={getDefinitionByAcronym('SISR')?.acronym}
        onClose={sisrModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('SISR')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('SISR')?.fullName}"</strong>.
        </p>
      </Modal>

      <Modal 
        isOpen={htmlModal.isOpen} 
        title={getDefinitionByAcronym('HTML')?.acronym}
        onClose={htmlModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('HTML')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('HTML')?.fullName}"</strong>.
        </p>
      </Modal>

      <Modal 
        isOpen={cssModal.isOpen} 
        title={getDefinitionByAcronym('CSS')?.acronym}
        onClose={cssModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('CSS')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('CSS')?.fullName}"</strong>.
        </p>
      </Modal>

      <Modal 
        isOpen={scssModal.isOpen} 
        title={getDefinitionByAcronym('SCSS')?.acronym}
        onClose={scssModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('SCSS')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('SCSS')?.fullName}"</strong>.
        </p>
      </Modal>

      <Modal 
        isOpen={tcpModal.isOpen} 
        title={getDefinitionByAcronym('TCP/IP')?.acronym}
        onClose={tcpModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('TCP/IP')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('TCP/IP')?.fullName}"</strong>.
        </p>
      </Modal>

      <Modal 
        isOpen={vsCodeModal.isOpen} 
        title={getDefinitionByAcronym('VS Code')?.acronym}
        onClose={vsCodeModal.close}
      >
        <p>
          <strong>{getDefinitionByAcronym('VS Code')?.acronym}</strong> signifie <strong>"{getDefinitionByAcronym('VS Code')?.fullName}"</strong>.
        </p>
      </Modal>

    </>
  )
}

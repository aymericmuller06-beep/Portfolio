import { useNavigate } from 'react-router-dom'
import { allReferentiels, referentielCategories } from '../data/realisations'
import Badge from './Badge'

// Badges des compétences du référentiel, colorés selon leur catégorie.
// Un clic mène au tableau de synthèse.
export default function Referentiels({ ids, centered = false, className = '' }) {
  const navigate = useNavigate()

  return (
    <div className={`d-flex flex-wrap gap-1 ${centered ? 'justify-content-center' : ''} ${className}`}>
      {ids.map((refId) => {
        const referentiel = allReferentiels.find((ref) => ref.id === refId)
        return (
          <Badge
            key={refId}
            as="button"
            type="button"
            className="badge-competence"
            color={referentielCategories[referentiel?.category]?.color}
            onClick={() => navigate('/pages/tableau_synthese')}
            title={`${referentiel?.category} : ${referentiel?.text}`}
          >
            {referentiel?.text}
          </Badge>
        )
      })}
    </div>
  )
}

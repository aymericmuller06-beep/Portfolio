import { getDefinitionByAcronym } from '../data/definitions'
import Modal from './Modal'
import { useModal } from '../hooks/useModal'

/**
 * Terme cliquable qui ouvre sa définition de l'annuaire dans une modale
 * - terme    : acronyme tel qu'enregistré dans data/definitions.js
 * - children : texte affiché (par défaut, le terme)
 */
export default function Definition({ terme, children }) {
  const modal = useModal()
  const definition = getDefinitionByAcronym(terme)

  if (!definition) return children ?? terme

  return (
    <>
      <button className="modal-trigger-btn" onClick={modal.open}>{children ?? terme}</button>
      <Modal
        isOpen={modal.isOpen}
        title={definition.acronym}
        onClose={modal.close}
      >
        {definition.fullName && definition.fullName !== definition.acronym && (
          <p><strong>{definition.fullName}</strong></p>
        )}
        <p>{definition.description}</p>
      </Modal>
    </>
  )
}

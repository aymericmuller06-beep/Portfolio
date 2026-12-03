import { Fragment } from 'react'

/**
 * Diagramme de Gantt
 * - periodes : libellés des colonnes de temps
 * - colonnes : ordre des colonnes, { periode: index } ou { jalon: n, titre, libelle? }
 *              (libelle : version JSX du titre affichée dans la ligne, le titre restant l'info-bulle)
 * - phases   : [{ nom, couleur, taches: [{ id, nom, owner, duree, debut, fin }] }]
 *
 * Chaque jalon s'affiche sur sa propre ligne, juste après la phase qu'il clôture
 * (la phase qui se termine sur la période précédant la colonne du jalon).
 */
export default function Gantt({ periodes = [], colonnes = [], phases = [] }) {
  // Période qui précède chaque jalon, pour le rattacher à la phase qu'il clôture
  const jalonsParFin = {}
  colonnes.forEach((col, idx) => {
    if (!col.jalon) return
    const precedente = colonnes.slice(0, idx).reverse().find((c) => !c.jalon)
    if (precedente) (jalonsParFin[precedente.periode] ||= []).push(col)
  })
  const finDePhase = (phase) => Math.max(...phase.taches.map((t) => t.fin))

  return (
    <div className="card border-0 shadow-sm overflow-hidden">
      <div className="table-responsive">
        <table className="table align-middle table-projet table-gantt">
          <thead>
            <tr>
              <th className="gantt-tache">Tâche</th>
              <th>Responsable</th>
              <th>Durée</th>
              {colonnes.map((col) => col.jalon ? (
                <th key={`j${col.jalon}`} className="gantt-jalon" title={col.titre}>J{col.jalon}</th>
              ) : (
                <th key={col.periode} className="gantt-periode">{periodes[col.periode]}</th>
              ))}
            </tr>
          </thead>
          <tbody className="text-desc-sm">
            {phases.map((phase) => (
              <Fragment key={phase.nom}>
                <tr className="gantt-phase">
                  <td colSpan={3 + colonnes.length} className={phase.couleur}>{phase.nom}</td>
                </tr>
                {phase.taches.map((tache) => (
                  <tr key={tache.id}>
                    <td className="gantt-tache"><span className="text-primary fw-semibold me-2">{tache.id}</span>{tache.nom}</td>
                    <td className="text-muted text-nowrap">{tache.owner}</td>
                    <td className="text-nowrap">{tache.duree}</td>
                    {colonnes.map((col) => col.jalon ? (
                      <td key={`j${col.jalon}`} className="gantt-jalon"></td>
                    ) : (
                      <td key={col.periode} className="gantt-cell">
                        {col.periode >= tache.debut && col.periode <= tache.fin && (
                          <div className={`gantt-bar ${phase.couleur}${col.periode === tache.debut ? ' gantt-bar--debut' : ''}${col.periode === tache.fin ? ' gantt-bar--fin' : ''}`}></div>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
                {(jalonsParFin[finDePhase(phase)] || []).map((jalon) => (
                  <tr key={`j${jalon.jalon}`} className="gantt-ligne-jalon">
                    <td className="gantt-tache"><span className="text-danger fw-semibold me-2">J{jalon.jalon}</span>{jalon.libelle ?? jalon.titre}</td>
                    <td></td>
                    <td className="text-nowrap">0 jour</td>
                    {colonnes.map((col) => col.jalon ? (
                      <td key={`j${col.jalon}`} className="gantt-jalon">
                        {col.jalon === jalon.jalon && (
                          <span className="gantt-losange" data-titre={`J${col.jalon} : ${col.titre}`} tabIndex={0}></span>
                        )}
                      </td>
                    ) : (
                      <td key={col.periode} className="gantt-cell"></td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

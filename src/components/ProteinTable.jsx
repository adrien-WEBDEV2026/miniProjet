import { useState } from 'react'
import { exportToCSV, exportToPDF } from '../utils/export'
import './ProteinTable.css'

// Afficher le tableau des résultats avec options d'export
function ProteinTable({ data, goals, hasErrors }) {
  const [exportLoading, setExportLoading] = useState(false)

  // Noms affichés pour chaque objectif
  const goalLabels = {
    'sedentaire': 'Sédentaire',
    'endurance': 'Endurance',
    'conservation': 'Conservation',
    'prise-masse': 'Prise de masse'
  }

  // Télécharger le tableau en CSV
  const handleExportCSV = () => {
    if (data.length === 0) return
    exportToCSV(data, goals)
  }

  // Télécharger le tableau en PDF
  const handleExportPDF = async () => {
    if (data.length === 0) return
    setExportLoading(true)
    try {
      await exportToPDF(data, goals)
    } finally {
      setExportLoading(false)
    }
  }

  // États de rendu
  if (hasErrors) {
    return (
      <div className="protein-table">
        <h2 className="table-title">Tableau des résultats</h2>
        <div className="empty-state">
          <p>Veuillez corriger les erreurs indiquées pour générer le tableau.</p>
        </div>
      </div>
    )
  }

  if (goals.length === 0) {
    return (
      <div className="protein-table">
        <h2 className="table-title">Tableau des résultats</h2>
        <div className="empty-state">
          <p>Veuillez sélectionner au moins un objectif pour générer le tableau.</p>
        </div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="protein-table">
        <h2 className="table-title">Tableau des résultats</h2>
        <div className="empty-state">
          <p>Aucune donnée à afficher.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="protein-table">
      <div className="table-header">
        <h2 className="table-title">Tableau des résultats</h2>
        <div className="export-buttons">
          <button
            onClick={handleExportCSV}
            className="export-btn csv-btn"
            title="Exporter le tableau en CSV"
          >
            Export CSV
          </button>
          <button
            onClick={handleExportPDF}
            className="export-btn pdf-btn"
            disabled={exportLoading}
            title="Exporter le tableau en PDF"
          >
            {exportLoading ? 'Export PDF...' : 'Export PDF'}
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="protein-table-element">
          <thead>
            <tr>
              <th className="weight-column">Poids (kg)</th>
              {goals.map(goal => (
                <th key={goal} className="goal-column">
                  {goalLabels[goal] || goal}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className={index % 2 === 0 ? 'even-row' : 'odd-row'}>
                <td className="weight-cell">
                  <strong>{row.weight} kg</strong>
                </td>
                {goals.map(goal => (
                  <td key={`${index}-${goal}`} className="goal-cell">
                    {row[goal]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <p className="table-info">
          Tableau généré avec {data.length} lignes et {goals.length} objectif(s)
        </p>
      </div>
    </div>
  )
}

export default ProteinTable

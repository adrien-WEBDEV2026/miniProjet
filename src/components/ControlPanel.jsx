import './ControlPanel.css'

// Panneau de contrôle pour définir les paramètres
function ControlPanel({
  selectedGoals,
  onGoalToggle,
  minWeight,
  onMinWeightChange,
  maxWeight,
  onMaxWeightChange,
  numLines,
  onNumLinesChange,
  errors,
  onReset
}) {
  // Liste des objectifs disponibles
  const goalOptions = [
    { id: 'sedentaire', label: 'Sédentaire', range: '0,8 – 1,0 g/kg' },
    { id: 'endurance', label: 'Endurance', range: '1,2 – 1,6 g/kg' },
    { id: 'conservation', label: 'Conservation de masse', range: '1,6 – 1,8 g/kg' },
    { id: 'prise-masse', label: 'Prise de masse musculaire', range: '1,8 – 2,2 g/kg' }
  ]

  return (
    <div className="control-panel">
      <h2 className="control-title">Paramètres</h2>

      <div className="control-group">
        <label className="control-label">
          <strong>Objectifs sportifs</strong>
          <span className="label-hint">(Sélectionnez au moins un objectif)</span>
        </label>
        <div className="goals-container">
          {goalOptions.map(goal => (
            <div key={goal.id} className="goal-option">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={selectedGoals.includes(goal.id)}
                  onChange={() => onGoalToggle(goal.id)}
                  className="checkbox-input"
                />
                <span className="checkbox-text">
                  <strong>{goal.label}</strong>
                  <span className="goal-range">{goal.range}</span>
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="control-group">
        <label htmlFor="minWeight" className="control-label">
          <strong>Poids minimum (kg)</strong>
        </label>
        <input
          id="minWeight"
          type="number"
          value={minWeight === 0 ? '' : minWeight}
          onChange={(e) => onMinWeightChange(e.target.value === '' ? 0 : Number(e.target.value))}
          className="input-field"
          step="0.1"
          min="0"
        />
      </div>

      <div className="control-group">
        <label htmlFor="maxWeight" className="control-label">
          <strong>Poids maximum (kg)</strong>
        </label>
        <input
          id="maxWeight"
          type="number"
          value={maxWeight === 0 ? '' : maxWeight}
          onChange={(e) => onMaxWeightChange(e.target.value === '' ? 0 : Number(e.target.value))}
          className="input-field"
          step="0.1"
          min="0"
        />
      </div>

      <div className="control-group">
        <label htmlFor="numLines" className="control-label">
          <strong>Nombre de lignes</strong>
        </label>
        <div className="lines-input-group">
          <input
            id="numLines"
            type="number"
            value={numLines === 0 ? '' : numLines}
            onChange={(e) => onNumLinesChange(e.target.value === '' ? 0 : Number(e.target.value))}
            className="input-field"
            min="1"
            max="10"
          />
          <span className="input-hint">1 - 10 lignes</span>
        </div>
      </div>

      {errors.length > 0 && (
        <div className="error-container">
          <h3 className="error-title">Erreurs de validation</h3>
          <ul className="error-list">
            {errors.map((error, index) => (
              <li key={index} className="error-item">{error}</li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={onReset}
        className="reset-button"
        title="Réinitialiser tous les paramètres à leurs valeurs par défaut"
      >
        Réinitialiser
      </button>
    </div>
  )
}

export default ControlPanel

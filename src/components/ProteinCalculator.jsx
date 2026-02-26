import { useState, useEffect } from 'react'
import ControlPanel from './ControlPanel'
import ProteinTable from './ProteinTable'
import { generateWeights, generateTableData, validateData } from '../utils/calculations'
import './ProteinCalculator.css'

// Composant principal qui orchestre la calculatrice de protéines
function ProteinCalculator() {
  // Gérer les objectifs, poids et nombre de lignes
  const [selectedGoals, setSelectedGoals] = useState(['sedentaire'])
  const [minWeight, setMinWeight] = useState(75)
  const [maxWeight, setMaxWeight] = useState(80)
  const [numLines, setNumLines] = useState(4)
  
  // Gérer les erreurs et les données du tableau
  const [errors, setErrors] = useState([])
  const [tableData, setTableData] = useState([])

  // Mettre à jour le tableau quand les paramètres changent
  useEffect(() => {
    updateTable()
  }, [selectedGoals, minWeight, maxWeight, numLines])

  // Mettre à jour le tableau avec les paramètres actuels
  const updateTable = () => {
    // Valider les données
    const validation = validateData(minWeight, maxWeight, numLines)
    setErrors(validation.errors)
    
    if (!validation.isValid) {
      setTableData([])
      return
    }

    // Si aucun objectif n'est sélectionné, ne rien afficher
    if (selectedGoals.length === 0) {
      setTableData([])
      return
    }

    // Générer les poids
    const weights = generateWeights(minWeight, maxWeight, numLines)
    
    // Générer les données du tableau
    const data = generateTableData(weights, selectedGoals)
    setTableData(data)
  }

  // Gérer la sélection/désélection des objectifs
  const handleGoalToggle = (goal) => {
    setSelectedGoals(prev => 
      prev.includes(goal) 
        ? prev.filter(g => g !== goal)
        : [...prev, goal]
    )
  }

  // Réinitialiser tous les paramètres aux valeurs par défaut
  const handleReset = () => {
    setSelectedGoals(['sedentaire'])
    setMinWeight(75)
    setMaxWeight(80)
    setNumLines(4)
    setErrors([])
  }

  return (
    <>
      <div className="control-section">
        <ControlPanel
          selectedGoals={selectedGoals}
          onGoalToggle={handleGoalToggle}
          minWeight={minWeight}
          onMinWeightChange={setMinWeight}
          maxWeight={maxWeight}
          onMaxWeightChange={setMaxWeight}
          numLines={numLines}
          onNumLinesChange={setNumLines}
          errors={errors}
          onReset={handleReset}
        />
      </div>

      <div className="table-section">
        <ProteinTable
          data={tableData}
          goals={selectedGoals}
          hasErrors={errors.length > 0}
        />
      </div>
    </>
  )
}

export default ProteinCalculator

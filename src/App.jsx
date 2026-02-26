import { useState } from 'react'
import './App.css'
import ProteinCalculator from './components/ProteinCalculator'

function App() {
  return (
    <div className="app-container">
      <div className="app-header">
        <h1>Calculatrice de Protéines</h1>
        <p>Calculez vos besoins quotidiens en protéines selon vos objectifs</p>
      </div>
      <div className="app-content">
        <ProteinCalculator />
      </div>
    </div>
  )
}

export default App

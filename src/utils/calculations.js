// Calcule les besoins en protéines pour une plage de poids
export const getProteinRequirements = (weight, goal) => {
  const requirements = {
    'sedentaire': { min: 0.8, max: 1.0 },
    'endurance': { min: 1.2, max: 1.6 },
    'conservation': { min: 1.6, max: 1.8 },
    'prise-masse': { min: 1.8, max: 2.2 }
  };

  const req = requirements[goal];
  if (!req) return null;

  return {
    min: Math.round(weight * req.min),
    max: Math.round(weight * req.max)
  };
};

// Génère les poids à afficher dans le tableau
export const generateWeights = (minWeight, maxWeight, lines) => {
  if (lines <= 1) return [minWeight];
  
  const weights = [];
  const step = (maxWeight - minWeight) / (lines - 1);
  
  for (let i = 0; i < lines; i++) {
    weights.push(Math.round((minWeight + step * i) * 10) / 10);
  }
  
  return weights;
};

// Génère les données du tableau complet
export const generateTableData = (weights, goals) => {
  return weights.map((weight) => {
    const row = { weight };
    
    goals.forEach((goal) => {
      const req = getProteinRequirements(weight, goal);
      if (req) {
        row[goal] = `${req.min} – ${req.max} g/jour`;
      }
    });
    
    return row;
  });
};

// Valide les données d'entrée
export const validateData = (minWeight, maxWeight, lines) => {
  const errors = [];

  if (!minWeight || isNaN(minWeight) || minWeight <= 0) {
    errors.push('Le poids minimum doit être un nombre positif');
  }

  if (!maxWeight || isNaN(maxWeight) || maxWeight <= 0) {
    errors.push('Le poids maximum doit être un nombre positif');
  }

  if (minWeight && maxWeight && minWeight >= maxWeight) {
    errors.push('Le poids minimum doit être inférieur au poids maximum');
  }

  if (!lines || isNaN(lines) || lines < 1) {
    errors.push('Le nombre de lignes doit être au moins 1');
  }

  if (lines > 100) {
    errors.push('Le nombre de lignes ne peut pas dépasser 100');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

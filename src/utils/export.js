import Papa from 'papaparse';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Exporte le tableau en CSV
 * @param {array} data - Les données du tableau
 * @param {array} goals - Les objectifs sélectionnés
 */
export const exportToCSV = (data, goals) => {
  // Préparer les colonnes
  const columns = ['Poids (kg)', ...goals.map(goal => {
    const goalNames = {
      'sedentaire': 'Sédentaire',
      'endurance': 'Endurance',
      'conservation': 'Conservation de masse',
      'prise-masse': 'Prise de masse'
    };
    return goalNames[goal] || goal;
  })];

  // Préparer les données
  const rows = data.map(row => [
    row.weight,
    ...goals.map(goal => row[goal] || '-')
  ]);

  // Créer CSV avec Papa Parse
  const csv = Papa.unparse({
    fields: columns,
    data: rows
  });

  // Télécharger le fichier
  const link = document.createElement('a');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  link.href = URL.createObjectURL(blob);
  link.download = `tableau-proteines-${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
};

/**
 * Exporte le tableau en PDF
 * @param {array} data - Les données du tableau
 * @param {array} goals - Les objectifs sélectionnés
 */
export const exportToPDF = async (data, goals) => {
  try {
    // Créer le HTML du tableau
    const tableHTML = generateTableHTML(data, goals);
    
    // Créer un conteneur temporaire
    const container = document.createElement('div');
    container.innerHTML = tableHTML;
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.padding = '20px';
    container.style.backgroundColor = 'white';
    container.style.maxWidth = '800px';
    document.body.appendChild(container);

    // Convertir le HTML en canvas
    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      logging: false
    });

    // Créer le PDF
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 190;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    // Ajouter le titre
    pdf.setFontSize(16);
    pdf.text('Tableau de Besoins en Protéines', 10, 15);
    pdf.setFontSize(10);
    pdf.text(`Généré le: ${new Date().toLocaleDateString('fr-FR')}`, 10, 22);
    
    position = 30;

    // Ajouter l'image du tableau
    while (heightLeft >= 0) {
      const pageHeight = pdf.internal.pageSize.getHeight();
      if (position + heightLeft > pageHeight - 10) {
        pdf.addPage();
        position = 10;
      }

      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      position = 10;
    }

    // Télécharger le PDF
    pdf.save(`tableau-proteines-${new Date().toISOString().split('T')[0]}.pdf`);

    // Nettoyer
    document.body.removeChild(container);
  } catch (error) {
    console.error('Erreur lors de l\'export PDF:', error);
    alert('Une erreur s\'est produite lors de l\'export en PDF');
  }
};

/**
 * Génère le HTML du tableau pour l'export
 * @param {array} data - Les données du tableau
 * @param {array} goals - Les objectifs sélectionnés
 * @returns {string} - HTML du tableau
 */
const generateTableHTML = (data, goals) => {
  const goalNames = {
    'sedentaire': 'Sédentaire',
    'endurance': 'Endurance',
    'conservation': 'Conservation de masse',
    'prise-masse': 'Prise de masse'
  };

  let html = '<table style="width: 100%; border-collapse: collapse; font-family: Arial, sans-serif;">';
  
  // En-têtes
  html += '<thead>';
  html += '<tr style="background-color: #667eea; color: white;">';
  html += '<th style="border: 1px solid #ddd; padding: 10px; text-align: left;">Poids (kg)</th>';
  goals.forEach(goal => {
    html += `<th style="border: 1px solid #ddd; padding: 10px; text-align: left;">${goalNames[goal] || goal}</th>`;
  });
  html += '</tr>';
  html += '</thead>';

  // Corps du tableau
  html += '<tbody>';
  data.forEach((row, index) => {
    const bgColor = index % 2 === 0 ? '#f9f9f9' : 'white';
    html += `<tr style="background-color: ${bgColor};">`;
    html += `<td style="border: 1px solid #ddd; padding: 10px; font-weight: bold;">${row.weight} kg</td>`;
    goals.forEach(goal => {
      html += `<td style="border: 1px solid #ddd; padding: 10px;">${row[goal] || '-'}</td>`;
    });
    html += '</tr>';
  });
  html += '</tbody>';
  html += '</table>';

  return html;
};

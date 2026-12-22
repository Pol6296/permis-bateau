// Paramètres des examens d'entraînement. Le nombre de questions et le seuil reprennent
// l'épreuve officielle (arrêté du 28 septembre 2007 modifié, art. 1) ; les durées sont des
// conventions d'entraînement, signalées comme telles à l'apprenant.
export const examen = {
  nbQuestions: 40,
  seuil: 35,
  erreursMax: 5,
  chronos: {
    aucun: { libelle: 'Sans chronomètre', description: 'Prenez le temps qu\'il faut.' },
    global: { libelle: '30 minutes pour l\'ensemble', secondes: 30 * 60, description: 'Ordre de grandeur de la durée annoncée par un opérateur d\'examen. Le texte officiel ne fixe pas de durée.' },
    question: { libelle: '20 secondes par question', secondes: 20, description: 'Rythme annoncé par un opérateur d\'examen (passage automatique à la question suivante). Le texte officiel ne fixe pas de durée.' }
  },
  sources: ['program', 'time']
};

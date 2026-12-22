// Catalogue des interactifs pédagogiques (contrat ARCHITECTURE.md §9).
// Chaque module exporte par défaut { titre, monter(element, contexte) } ;
// contexte = { niveau, rendreVisuel }. monter() renvoie une fonction de nettoyage.
import balisageExplorateur from './balisage-explorateur.js';
import feuxTourHorizon from './feux-tour-horizon.js';
import rencontres from './rencontres.js';
import mareeDouziemes from './maree-douziemes.js';
import beaufort from './beaufort.js';
import autonomieCarburant from './autonomie-carburant.js';

export const interactifs = {
  'balisage-explorateur': balisageExplorateur,
  'feux-tour-horizon': feuxTourHorizon,
  'rencontres': rencontres,
  'maree-douziemes': mareeDouziemes,
  'beaufort': beaufort,
  'autonomie-carburant': autonomieCarburant
};

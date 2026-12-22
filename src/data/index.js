// Agrégation des contenus. Chaque module est rédigé dans src/data/cours/<id>.js.
import depart from './cours/depart.js';
import balisage from './cours/balisage.js';
import route from './cours/route.js';
import feux from './cours/feux.js';
import signaux from './cours/signaux.js';
import securite from './cours/securite.js';
import vhf from './cours/vhf.js';
import meteo from './cours/meteo.js';
import cartes from './cours/cartes.js';
import loisirs from './cours/loisirs.js';
import environnement from './cours/environnement.js';
import { glossaire as glossaire1 } from './glossaire.js';
import { glossaire as glossaire2 } from './glossaire-2.js';
export { programme } from './programme.js';
export { sources } from './sources.js';
export { demarches, ressources } from './demarches.js';
export { examen } from './examen.js';

const brut = [depart, balisage, route, feux, signaux, securite, vhf, meteo, cartes, loisirs, environnement];

export const modules = brut.map((m, i) => ({
  id: m.id, titre: m.titre, resume: m.resume, numero: i + 1,
  lecons: m.lecons.map((l, j) => ({ ...l, module: m.id, numero: j + 1 }))
}));

export const questions = brut.flatMap(m => m.questions.map(q => ({ ...q, module: m.id })));

const cle = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// Fusion des deux glossaires (le premier l'emporte en cas de doublon).
const vus = new Set();
const glossaireBrut = [...glossaire1, ...glossaire2].filter(g => { const k = cle(g.terme); if (vus.has(k)) return false; vus.add(k); return true; });
export const glossaire = [...glossaireBrut]
  .map(g => ({ ...g, slug: cle(g.terme).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') }))
  .sort((a, b) => cle(a.terme).localeCompare(cle(b.terme), 'fr'));

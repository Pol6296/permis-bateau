import { esc, lienBouton } from '../dom.js';
import { accueil, diagnostic } from './accueil.js';
import { cours, moduleVue, lecon } from './cours.js';
import { session } from './session.js';
import { exercices, examens } from './exercices.js';
import { resultat } from './resultat.js';
import { glossaire } from './glossaire.js';
import { tableau } from './tableau.js';
import { examenOfficiel, sourcesVue } from './officiel.js';
import { profil } from './profil.js';

const introuvable = () => ({
  titre: 'Page introuvable',
  html: `<div class="empty-state stack measure"><h1>Cette page n'existe pas</h1><p>Le lien suivi est peut-être ancien ou incomplet.</p>${lienBouton('Revenir à l\'accueil', '#/accueil', { style: 'primary' })}</div>`
});
const erreur = (ctx, [e]) => ({
  titre: 'Un problème est survenu',
  html: `<div class="empty-state stack measure"><h1>Un problème est survenu</h1><p>Cette page n'a pas pu s'afficher. Votre progression n'est pas perdue.</p><p class="muted">${esc(e?.message || '')}</p>${lienBouton('Revenir à l\'accueil', '#/accueil', { style: 'primary' })}</div>`
});

export const vues = {
  accueil, diagnostic,
  cours: (ctx, p) => (p[0] ? moduleVue(ctx, p) : cours(ctx)),
  lecon, session, exercices, examens, resultat, glossaire, tableau,
  'examen-officiel': examenOfficiel, sources: sourcesVue, profil,
  introuvable, erreur
};

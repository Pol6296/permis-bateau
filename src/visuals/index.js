// Catalogue des schémas pédagogiques (contrat ARCHITECTURE.md §8). Mission 3.
// rendreVisuel(cle, { masque }) renvoie un SVG en ligne accessible (role="img", <title>, <desc>).
// La clé peut porter le suffixe « ?masque » : variante sans libellé qui donnerait la réponse.
import { entrees as balisage } from './balisage.js';
import { entrees as feux } from './feux.js';
import { entrees as rencontres } from './rencontres.js';
import { entrees as signaux } from './signaux.js';
import { entrees as meteo } from './meteo.js';
import { entrees as bateau } from './bateau.js';
import { entrees as loisirs } from './loisirs.js';
import { cadre, C, texte } from './commun.js';

const sources = { ...bateau, ...balisage, ...feux, ...rencontres, ...signaux, ...meteo, ...loisirs };

const desEchappe = (s) => s.replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
const lireDesc = (svg) => {
  const m = svg.match(/<desc[^>]*>([\s\S]*?)<\/desc>/);
  return m ? desEchappe(m[1]) : '';
};

/**
 * catalogue[cle] = { titre, alt, altMasque, categorie, aVerifier? }
 * alt : description complète pour lecteur d'écran (variante normale).
 * altMasque : description de l'apparence seule (variante masquée).
 */
export const catalogue = {};
for (const [cle, e] of Object.entries(sources)) {
  catalogue[cle] = {
    titre: e.titre,
    alt: e.alt || lireDesc(e.dessiner({ masque: false })),
    altMasque: e.altMasque || lireDesc(e.dessiner({ masque: true })),
    categorie: e.categorie
  };
  if (e.aVerifier) catalogue[cle].aVerifier = e.aVerifier;
}

/** Analyse une clé « famille/nom?masque » → { cle, masque }. */
export function analyserCle(cleBrute) {
  const [cle, requete = ''] = String(cleBrute).split('?');
  return { cle, masque: requete.split('&').includes('masque') };
}

export function existeVisuel(cleBrute) {
  return Object.hasOwn(sources, analyserCle(cleBrute).cle);
}

/** Renvoie le SVG du schéma. Clé inconnue : schéma neutre « à venir » (jamais d'exception). */
export function rendreVisuel(cleBrute, { masque = false } = {}) {
  const { cle, masque: masqueCle } = analyserCle(cleBrute);
  const e = sources[cle];
  if (!e) {
    return cadre({
      titre: 'Schéma à venir',
      desc: `Le schéma « ${cle} » n’est pas encore disponible.`,
      w: 360, h: 120, fond: C.merClaire,
      corps: texte(180, 66, 'Schéma à venir', { taille: 16, poids: 600, ancre: 'middle', couleur: C.encreDouce })
    });
  }
  return e.dessiner({ masque: masque || masqueCle });
}

export { MARQUES } from './balisage.js';

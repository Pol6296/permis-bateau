// Outils communs aux schémas de Cap au large (mission 3).
// Tous les schémas sont des SVG en ligne, originaux, simplifiés pour l'apprentissage.
// Même trait, même palette, mer et ciel sobres. Aucun n'est une carte marine.

export const C = {
  encre: '#102A3C',
  encreDouce: '#46596A',
  papier: '#F6F7F3',
  blanc: '#FFFFFF',
  ciel: '#F1F6F8',
  mer: '#C6DDE7',
  merClaire: '#DCEAF0',
  merProfonde: '#9FC2D3',
  vague: '#8DB3C5',
  terre: '#EADFC0',
  terreTrait: '#B9A77A',
  estran: '#D9E6C8',
  magenta: '#A3256B',
  marine: '#17466E',
  // Couleurs AISM (balisage)
  rouge: '#C8102E',
  vert: '#00843D',
  jaune: '#F2C200',
  noir: '#1A1A1A',
  bleu: '#1F5FBF',
  // Nuit et feux
  nuit: '#0B1E2D',
  nuitMer: '#0F2A3F',
  nuitTrait: '#2D4A63',
  nuitTexte: '#DCE7EF',
  feuRouge: '#FF4D4D',
  feuVert: '#3DDC84',
  feuBlanc: '#FFFFFF',
  feuJaune: '#FFD23F',
  feuBleu: '#5CA8FF'
};

export const POLICE = '"Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';

export const esc = (s) => String(s)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

let compteur = 0;
export const uid = (prefixe = 'v') => `${prefixe}${(++compteur).toString(36)}`;

/** Cadre SVG accessible : role="img", <title>, <desc>. */
export function cadre({ titre, desc, w = 360, h = 300, corps, fond = C.ciel, classe = '' }) {
  const id = uid('svg');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="${id}-t ${id}-d" class="schema ${classe}" font-family='${POLICE}' stroke-linecap="round" stroke-linejoin="round"><title id="${id}-t">${esc(titre)}</title><desc id="${id}-d">${esc(desc)}</desc>${fond ? `<rect width="${w}" height="${h}" fill="${fond}"/>` : ''}${corps}</svg>`;
}

/** Texte multiligne. lignes : chaîne ou tableau de chaînes. */
export function texte(x, y, lignes, { taille = 15, poids = 400, ancre = 'start', couleur = C.encre, interligne = 1.25, italique = false } = {}) {
  const ls = Array.isArray(lignes) ? lignes : [lignes];
  const tspans = ls.map((l, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : (taille * interligne).toFixed(1)}">${esc(l)}</tspan>`).join('');
  return `<text x="${x}" y="${y}" font-size="${taille}" font-weight="${poids}" text-anchor="${ancre}" fill="${couleur}"${italique ? ' font-style="italic"' : ''}>${tspans}</text>`;
}

/** Texte avec liseré de fond pour rester lisible sur un schéma chargé. */
export function etiquette(x, y, lignes, opts = {}) {
  const fondCouleur = opts.fond || C.blanc;
  const t = texte(x, y, lignes, opts);
  const halo = t.replace('<text ', `<text stroke="${fondCouleur}" stroke-width="4" stroke-linejoin="round" paint-order="stroke" `);
  return halo;
}

export const ligne = (x1, y1, x2, y2, couleur = C.encre, ep = 2, extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${couleur}" stroke-width="${ep}" ${extra}/>`;

/** Flèche droite ou courbe (chemin SVG « d »), tête pleine. */
export function fleche(d, { couleur = C.encre, ep = 3, tirets = false } = {}) {
  const id = uid('m');
  return `<defs><marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="${ep > 2 ? 4 : 5}" markerHeight="${ep > 2 ? 4 : 5}" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${couleur}"/></marker></defs><path d="${d}" fill="none" stroke="${couleur}" stroke-width="${ep}"${tirets ? ' stroke-dasharray="8 6"' : ''} marker-end="url(#${id})"/>`;
}

/** Repère de légende : trait fin terminé par un point, de (x1,y1) vers l'objet (x2,y2). */
export const renvoi = (x1, y1, x2, y2, couleur = C.encre) =>
  `${ligne(x1, y1, x2, y2, couleur, 1.5)}<circle cx="${x2}" cy="${y2}" r="2.6" fill="${couleur}"/>`;

/** Mer en élévation : bande d'eau et quelques vagues. */
export function merElevation(w, y, h) {
  let v = '';
  for (let x = 12; x < w; x += 46) v += `<path d="M${x} ${y + 14} q6 -5 12 0 t12 0" fill="none" stroke="${C.vague}" stroke-width="1.6"/>`;
  for (let x = 34; x < w; x += 46) v += `<path d="M${x} ${y + 30} q6 -5 12 0 t12 0" fill="none" stroke="${C.vague}" stroke-width="1.6"/>`;
  return `<rect x="0" y="${y}" width="${w}" height="${h}" fill="${C.mer}"/>${ligne(0, y, w, y, C.vague, 2)}${v}`;
}

/** Petite note « schéma simplifié » en bas à droite. */
export const noteSchema = (w, h, couleur = C.encreDouce) =>
  texte(w - 8, h - 8, 'Schéma simplifié, ne pas utiliser pour naviguer', { taille: 11, ancre: 'end', couleur });

/** Coque vue du dessus, centrée sur (0,0), étrave vers le haut ; longueur ~ 2*l. */
export function coqueDessus({ l = 30, b = 12, couleur = C.blanc, trait = C.encre, voilier = false, voileCote = 1, lettre = '' } = {}) {
  const d = `M0 ${-l} C${b * 0.9} ${-l * 0.55} ${b} ${-l * 0.1} ${b} ${l * 0.55} Q${b} ${l} ${b * 0.55} ${l} H${-b * 0.55} Q${-b} ${l} ${-b} ${l * 0.55} C${-b} ${-l * 0.1} ${-b * 0.9} ${-l * 0.55} 0 ${-l}Z`;
  let s = `<path d="${d}" fill="${couleur}" stroke="${trait}" stroke-width="2"/>`;
  if (voilier) {
    // Mât et bôme : la voile est du côté opposé au vent (voileCote = +1 tribord, -1 bâbord)
    s += `<circle cx="0" cy="${-l * 0.25}" r="2.6" fill="${trait}"/>`;
    s += `<path d="M0 ${-l * 0.25} Q${voileCote * b * 1.1} ${l * 0.2} ${voileCote * b * 1.5} ${l * 0.75}" fill="none" stroke="${trait}" stroke-width="3"/>`;
  } else {
    s += `<rect x="${-b * 0.55}" y="${-l * 0.15}" width="${b * 1.1}" height="${l * 0.5}" rx="3" fill="${C.merClaire}" stroke="${trait}" stroke-width="1.5"/>`;
  }
  if (lettre) s += `<text x="0" y="${l * 0.72}" font-size="13" font-weight="700" text-anchor="middle" fill="${trait}">${esc(lettre)}</text>`;
  return s;
}

/** Place un élément en (x,y) avec rotation en degrés (0 = vers le haut, sens horaire). */
export const place = (x, y, rot, contenu) => `<g transform="translate(${x} ${y}) rotate(${rot})">${contenu}</g>`;

/** Rose simplifiée indiquant le nord. */
export function nord(x, y, r = 16, couleur = C.encre) {
  return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${C.blanc}" stroke="${couleur}" stroke-width="1.5"/><path d="M0 ${-r + 3} L5 4 L0 1 L-5 4Z" fill="${couleur}"/><text y="${-r - 5}" font-size="13" font-weight="700" text-anchor="middle" fill="${couleur}">N</text></g>`;
}

/** Arc de secteur (angles en degrés, 0 = haut, sens horaire). */
export function secteur(cx, cy, r, a1, a2) {
  const p = (a) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  const [x1, y1] = p(a1);
  const [x2, y2] = p(a2);
  const grand = (a2 - a1) % 360 > 180 ? 1 : 0;
  return `M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${grand} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
}

/** Point lumineux de nuit avec halo. */
export function feu(x, y, couleur, r = 6) {
  return `<circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="${couleur}" opacity="0.16"/><circle cx="${x}" cy="${y}" r="${r * 1.6}" fill="${couleur}" opacity="0.3"/><circle cx="${x}" cy="${y}" r="${r}" fill="${couleur}"/>`;
}

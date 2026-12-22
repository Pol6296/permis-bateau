// Météo, marées, carte. Mission 3. Schémas pédagogiques, jamais des prévisions ni des cartes réelles.
import { C, cadre, texte, etiquette, ligne, fleche, noteSchema, coqueDessus, place } from './commun.js';

/** Échelle de Beaufort (vitesses en nœuds, état de la mer au large). Réutilisée par l'interactif. */
export const BEAUFORT = [
  { force: 0, nom: 'Calme', min: 0, max: 1, mer: 'Mer d’huile, comme un miroir.' },
  { force: 1, nom: 'Très légère brise', min: 1, max: 3, mer: 'Quelques rides, sans écume.' },
  { force: 2, nom: 'Légère brise', min: 4, max: 6, mer: 'Vaguelettes courtes, crêtes lisses.' },
  { force: 3, nom: 'Petite brise', min: 7, max: 10, mer: 'Grandes vaguelettes, quelques moutons épars.' },
  { force: 4, nom: 'Jolie brise', min: 11, max: 16, mer: 'Petites vagues, moutons nombreux.' },
  { force: 5, nom: 'Bonne brise', min: 17, max: 21, mer: 'Vagues modérées et allongées, beaucoup de moutons, quelques embruns.' },
  { force: 6, nom: 'Vent frais', min: 22, max: 27, mer: 'Lames qui se forment, crêtes d’écume blanche étendues, embruns.' },
  { force: 7, nom: 'Grand frais', min: 28, max: 33, mer: 'La mer grossit, l’écume s’étire en traînées dans le lit du vent.' },
  { force: 8, nom: 'Coup de vent', min: 34, max: 40, mer: 'Lames assez hautes et longues, crêtes qui déferlent en tourbillons d’embruns.' },
  { force: 9, nom: 'Fort coup de vent', min: 41, max: 47, mer: 'Grosses lames, épaisses traînées d’écume, embruns qui gênent la visibilité.' },
  { force: 10, nom: 'Tempête', min: 48, max: 55, mer: 'Très grosses lames déferlantes, mer blanche d’écume.' },
  { force: 11, nom: 'Violente tempête', min: 56, max: 63, mer: 'Lames exceptionnellement hautes, visibilité réduite.' },
  { force: 12, nom: 'Ouragan', min: 64, max: null, mer: 'Air plein d’écume et d’embruns, mer entièrement blanche.' }
];
export const vitesseBeaufort = (b) => (b.max === null ? `${b.min} nœuds et plus` : b.force === 0 ? 'moins de 1 nœud' : `${b.min} à ${b.max} nœuds`);

function decouper(t, n) {
  const lignes = [''];
  for (const mot of t.split(' ')) {
    const cur = lignes[lignes.length - 1];
    if ((cur + ' ' + mot).trim().length > n && cur) lignes.push(mot);
    else lignes[lignes.length - 1] = (cur + ' ' + mot).trim();
  }
  return lignes;
}

function beaufort({ masque }) {
  const w = 360, top = 34;
  const rangs = BEAUFORT.map((b) => ({ b, mer: masque ? [] : decouper(b.mer, 46) }));
  let y = top, s = masque ? '' : texte(14, 22, 'Force · nom · vent moyen · état de la mer', { taille: 13, couleur: C.encreDouce });
  for (const { b, mer } of rangs) {
    const lh = masque ? 40 : 26 + mer.length * 16;
    // Pastille d'intensité : une seule teinte, plus foncée avec la force (le chiffre porte l'information)
    const t = b.force / 12;
    const couleur = `rgb(${Math.round(198 - t * 175)} ${Math.round(221 - t * 170)} ${Math.round(231 - t * 120)})`;
    s += `<rect x="14" y="${y + 4}" width="8" height="${lh - 10}" rx="3" fill="${couleur}"/>`;
    s += texte(58, y + 24, String(b.force), { taille: 22, poids: 700, ancre: 'end' });
    if (!masque) {
      s += texte(70, y + 17, `${b.nom} · ${vitesseBeaufort(b)}`, { taille: 14, poids: 650 });
      s += texte(70, y + 35, mer, { taille: 13, couleur: C.encreDouce, interligne: 1.23 });
    }
    s += ligne(14, y + lh - 2, w - 14, y + lh - 2, '#D5DDE2', 1);
    y += lh;
  }
  const h = y + 8;
  return cadre({
    // Revue des schémas G6 : en masqué, ni le titre ni la desc ne disent ce que mesure l’échelle.
    titre: masque ? 'Échelle numérotée de 0 à 12' : 'Échelle de Beaufort',
    desc: masque ? 'Une échelle de treize niveaux numérotés de 0 à 12, de plus en plus foncés.' : `Échelle de Beaufort, de la force 0 à la force 12 : ${BEAUFORT.map((b) => `force ${b.force}, ${b.nom}, ${vitesseBeaufort(b)} : ${b.mer}`).join(' ')}`,
    w, h, corps: s, fond: C.blanc
  });
}

function brises({ masque }) {
  const w = 360, h = 430;
  const panneau = (y0, jour) => {
    let s = `<rect x="0" y="${y0}" width="${w}" height="200" fill="${jour ? C.ciel : '#DCE3EC'}"/>`;
    s += `<rect x="0" y="${y0 + 140}" width="180" height="60" fill="${C.mer}"/>`;
    s += `<path d="M180 ${y0 + 140} L210 ${y0 + 128} H360 V${y0 + 200} H180 Z" fill="${C.terre}" stroke="${C.terreTrait}" stroke-width="2"/>`;
    s += jour ? `<circle cx="300" cy="${y0 + 36}" r="16" fill="#F2C200"/>` : `<path d="M300 ${y0 + 20} a16 16 0 1 0 12 28 a12 12 0 1 1 -12 -28z" fill="${C.encreDouce}"/>`;
    // Boucle de circulation : en surface de la mer vers la terre le jour, l'inverse la nuit
    // Revue des schémas G8 : en masqué, pas de flèches de circulation (elles donneraient la réponse).
    if (!masque) s += jour
      ? fleche(`M60 ${y0 + 124} H230`, { couleur: C.magenta, ep: 3.5 }) + fleche(`M250 ${y0 + 118} V${y0 + 70}`, { couleur: C.encreDouce, ep: 2, tirets: true }) + fleche(`M236 ${y0 + 58} H70`, { couleur: C.encreDouce, ep: 2, tirets: true }) + fleche(`M54 ${y0 + 66} V${y0 + 112}`, { couleur: C.encreDouce, ep: 2, tirets: true })
      : fleche(`M230 ${y0 + 124} H60`, { couleur: C.magenta, ep: 3.5 }) + fleche(`M44 ${y0 + 118} V${y0 + 70}`, { couleur: C.encreDouce, ep: 2, tirets: true }) + fleche(`M60 ${y0 + 58} H226`, { couleur: C.encreDouce, ep: 2, tirets: true }) + fleche(`M244 ${y0 + 66} V${y0 + 112}`, { couleur: C.encreDouce, ep: 2, tirets: true });
    if (!masque) {
      s += texte(14, y0 + 24, jour ? 'Le jour : brise de mer' : 'La nuit : brise de terre', { taille: 16, poids: 700 });
      s += texte(14, y0 + 44, jour ? 'La terre chauffe plus vite que la mer.' : 'La terre refroidit plus vite que la mer.', { taille: 13, couleur: C.encreDouce });
      s += etiquette(60, y0 + 166, 'Mer', { taille: 14, poids: 600, fond: C.mer });
      s += etiquette(260, y0 + 172, 'Terre', { taille: 14, poids: 600, fond: C.terre });
      s += etiquette(jour ? 70 : 70, y0 + 108, jour ? 'Vent de la mer vers la terre' : 'Vent de la terre vers la mer', { taille: 13, poids: 650, fond: jour ? C.ciel : '#DCE3EC', couleur: C.magenta });
    }
    return s;
  };
  return cadre({
    titre: masque ? 'Brises côtières' : 'Brise de mer et brise de terre',
    desc: masque ? 'Deux coupes d’un littoral, mer à gauche et terre à droite : en haut de jour (soleil), en bas de nuit (lune).' : 'Deux coupes d’un littoral. Le jour, la terre chauffe plus vite que la mer : l’air chaud monte au-dessus de la terre et, près de la surface, le vent souffle de la mer vers la terre (brise de mer), surtout l’après-midi. La nuit, la terre refroidit plus vite : le vent s’inverse et souffle de la terre vers la mer (brise de terre), plus faible.',
    w, h, corps: panneau(0, true) + ligne(0, 212, w, 212, C.blanc, 6) + panneau(222, false) + (masque ? '' : noteSchema(w, h)), fond: null
  });
}

function depression({ masque }) {
  const w = 360, h = 330;
  let s = '';
  const centre = (cx, cy, lettre) => {
    let c = '';
    for (const r of [34, 66, 98]) c += `<ellipse cx="${cx}" cy="${cy}" rx="${r * 0.82}" ry="${r}" fill="none" stroke="${C.encreDouce}" stroke-width="1.6"/>`;
    c += texte(cx, cy + 10, lettre, { taille: 30, poids: 700, ancre: 'middle' });
    return c;
  };
  // Revue des schémas G7 : en masqué, centres numérotés 1 et 2 au lieu de D et A.
  s += centre(96, 160, masque ? '1' : 'D') + centre(272, 160, masque ? '2' : 'A');
  // Dépression : sens inverse des aiguilles d'une montre, vent légèrement rentrant
  s += fleche('M120 92 Q96 88 74 100', { couleur: C.magenta, ep: 3 }) + fleche('M72 228 Q96 234 120 222', { couleur: C.magenta, ep: 3 }) + fleche('M150 186 Q156 160 146 136', { couleur: C.magenta, ep: 3 }) + fleche('M42 134 Q36 160 46 186', { couleur: C.magenta, ep: 3 });
  // Anticyclone : sens des aiguilles d'une montre, vent légèrement sortant
  // (revue M10 : le rayon augmente le long de chaque flèche, sens horaire)
  s += fleche('M248 100 Q272 88 298 92', { couleur: C.encre, ep: 3 }) + fleche('M298 222 Q272 236 246 228', { couleur: C.encre, ep: 3 }) + fleche('M324 136 Q336 160 330 190', { couleur: C.encre, ep: 3 }) + fleche('M218 186 Q208 160 216 130', { couleur: C.encre, ep: 3 });
  if (!masque) {
    s += texte(96, 290, ['Dépression : le vent', 'tourne dans le sens', 'inverse des aiguilles'], { taille: 13, ancre: 'middle' });
    s += texte(272, 290, ['Anticyclone : le vent', 'tourne dans le sens', 'des aiguilles'], { taille: 13, ancre: 'middle' });
    s += texte(180, 26, 'Hémisphère nord · isobares serrées = vent fort', { taille: 13, poids: 600, ancre: 'middle', couleur: C.encreDouce });
  }
  return cadre({
    titre: masque ? 'Centres de pression' : 'Dépression et anticyclone (hémisphère nord)',
    desc: masque ? 'Deux centres numérotés 1 et 2, entourés d’isobares, avec des flèches de vent qui tournent en sens opposés.' : 'Carte simplifiée de l’hémisphère nord. Autour d’une dépression (D), le vent tourne dans le sens inverse des aiguilles d’une montre en rentrant légèrement vers le centre. Autour d’un anticyclone (A), il tourne dans le sens des aiguilles d’une montre en s’écartant légèrement du centre. Plus les isobares sont serrées, plus le vent est fort.',
    w, h, corps: s, fond: C.ciel
  });
}

// Marées ---------------------------------------------------------------------------
/** Règle des douzièmes : part du marnage pour chaque heure de marée. */
export const DOUZIEMES = [1, 2, 3, 3, 2, 1];

function courbe({ masque }) {
  const w = 360, h = 300, x0 = 40, x1 = 340, yBM = 230, yPM = 70;
  const pts = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    pts.push(`${(x0 + t * (x1 - x0)).toFixed(1)} ${(yBM - (yBM - yPM) * (1 - Math.cos(2 * Math.PI * t)) / 2).toFixed(1)}`);
  }
  let s = ligne(x0, 260, x1, 260, C.encre, 2) + ligne(x0, 260, x0, 40, C.encre, 2);
  s += ligne(x0, yBM, x1, yBM, C.encreDouce, 1, 'stroke-dasharray="4 5"') + ligne(x0, yPM, x1, yPM, C.encreDouce, 1, 'stroke-dasharray="4 5"');
  s += `<path d="M${pts.join(' L')}" fill="none" stroke="${C.marine}" stroke-width="3"/>`;
  if (!masque) {
    s += fleche(`M${x0 + 26} ${yBM - 4} V${yPM + 6}`, { couleur: C.magenta, ep: 2.5 }) + fleche(`M${x0 + 26} ${yPM + 6} V${yBM - 4}`, { couleur: C.magenta, ep: 2.5 });
    s += etiquette(x0 + 34, 156, 'Marnage', { taille: 14, poids: 700, couleur: C.magenta, fond: C.blanc });
    s += etiquette(190, yPM - 10, 'Pleine mer (PM)', { taille: 14, poids: 700, ancre: 'middle', fond: C.blanc });
    s += etiquette(x0 + 6, yBM + 18, 'Basse mer (BM)', { taille: 14, poids: 700, fond: C.blanc });
    s += texte(115, 282, 'Montant ≈ 6 h', { taille: 13, ancre: 'middle' }) + texte(265, 282, 'Perdant ≈ 6 h', { taille: 13, ancre: 'middle' });
    s += texte(x0 - 6, 266, '0', { taille: 13, ancre: 'end' }) + texte(14, 36, 'Hauteur', { taille: 13 });
    s += texte(x1, 254, 'Zéro des cartes', { taille: 12, ancre: 'end', couleur: C.encreDouce });
  }
  return cadre({
    titre: masque ? 'Courbe de marée' : 'La courbe de marée',
    desc: masque ? 'Courbe de hauteur d’eau en fonction du temps : elle monte d’un point bas à un point haut, puis redescend.' : 'Courbe de la hauteur d’eau au-dessus du zéro des cartes pendant une marée. La mer monte pendant environ 6 heures (le montant), de la basse mer (BM) à la pleine mer (PM), puis descend pendant environ 6 heures (le perdant). La différence de hauteur entre pleine mer et basse mer s’appelle le marnage. La montée est lente au début, rapide au milieu, lente à la fin.',
    w, h, corps: s, fond: C.blanc
  });
}

function douziemes({ masque }) {
  const w = 360, h = 320, x0 = 44, base = 250, u = 15, bw = 40;
  let s = ligne(x0 - 6, base, w - 14, base, C.encre, 2);
  let cumul = 0;
  DOUZIEMES.forEach((d, i) => {
    cumul += d;
    const x = x0 + i * (bw + 9);
    s += `<rect x="${x}" y="${base - d * u * 3}" width="${bw}" height="${d * u * 3}" rx="3" fill="#17466E" opacity="${0.45 + d * 0.18}"/>`;
    s += texte(x + bw / 2, base - d * u * 3 - 8, `${d}/12`, { taille: 15, poids: 700, ancre: 'middle' });
    s += texte(x + bw / 2, base + 20, `${i + 1}re h`.replace('1re h', '1re h').replace(/^(\d)re h$/, (m, n) => (n === '1' ? '1re h' : `${n}e h`)), { taille: 13, ancre: 'middle' });
    if (!masque) s += texte(x + bw / 2, base + 40, `${cumul}/12`, { taille: 13, ancre: 'middle', couleur: C.magenta, poids: 650 });
  });
  if (!masque) {
    s += texte(14, 26, 'Part du marnage gagnée à chaque heure', { taille: 15, poids: 700 });
    s += texte(14, 46, 'Repère : 1, 2, 3, 3, 2, 1', { taille: 14 });
    s += texte(14, 304, 'En magenta : total depuis la basse mer', { taille: 13, couleur: C.magenta });
  }
  return cadre({
    titre: masque ? 'Règle des douzièmes' : 'La règle des douzièmes',
    desc: masque ? 'Six barres, une par heure de marée, de hauteurs 1, 2, 3, 3, 2, 1.' : 'Règle des douzièmes, pour une marée régulière d’environ 6 heures : pendant la 1re heure, la mer monte de 1 douzième du marnage ; 2e heure, 2 douzièmes (total 3) ; 3e heure, 3 douzièmes (total 6, soit la moitié) ; 4e heure, 3 douzièmes (total 9) ; 5e heure, 2 douzièmes (total 11) ; 6e heure, 1 douzième (total 12, la pleine mer). C’est une approximation ; l’annuaire des marées fait référence.',
    w, h, corps: s, fond: C.blanc
  });
}

function hauteurs({ masque }) {
  const w = 360, h = 340, zero = 210, surface = 120;
  let s = `<rect width="${w}" height="${surface}" fill="${C.ciel}"/><rect y="${surface}" width="${w}" height="${h - surface}" fill="${C.mer}"/>`;
  // Fond : estran découvrant à gauche (au-dessus du zéro), fond plus profond à droite
  s += `<path d="M0 150 C40 170 70 190 110 ${zero - 4} C150 ${zero + 30} 200 ${zero + 70} 360 ${zero + 84} V${h} H0 Z" fill="${C.terre}" stroke="${C.terreTrait}" stroke-width="2"/>`;
  s += ligne(0, surface, w, surface, '#4F8BA6', 2.5);
  s += ligne(0, zero, w, zero, C.encre, 1.5, 'stroke-dasharray="7 5"');
  // Bateau
  s += `<path d="M232 ${surface - 14} H300 L292 ${surface + 12} H242 Z" fill="${C.blanc}" stroke="${C.encre}" stroke-width="2"/><path d="M262 ${surface + 12} V${surface + 40} H274 V${surface + 12}" fill="${C.encreDouce}"/>`;
  const fondBateau = zero + 78; // la flèche « hauteur d’eau » touche le fond (revue M9)
  if (!masque) {
    s += fleche(`M200 ${zero - 2} V${surface + 4}`, { couleur: C.magenta, ep: 2.5 }) + etiquette(160, 168, ['Hauteur', 'de marée'], { taille: 13, poids: 700, couleur: C.magenta, ancre: 'end', fond: C.mer });
    s += fleche(`M200 ${zero + 2} V${zero + 44}`, { couleur: C.encre, ep: 2.5 }) + etiquette(206, zero + 30, 'Sonde', { taille: 13, poids: 700, fond: C.mer });
    s += fleche(`M320 ${surface + 2} V${fondBateau}`, { couleur: '#17466E', ep: 2.5 }) + etiquette(352, 186, ['Hauteur', 'd’eau'], { taille: 13, poids: 700, ancre: 'end', fond: C.mer });
    s += etiquette(280, surface + 58, ['Tirant', 'd’eau'], { taille: 12, ancre: 'middle', fond: C.mer });
    s += etiquette(14, zero - 8, 'Zéro des cartes', { taille: 13, poids: 650, fond: C.mer });
    s += etiquette(14, 140, ['Estran', '(découvre)'], { taille: 12, fond: C.mer });
    s += etiquette(14, 24, 'Hauteur d’eau = sonde + hauteur de marée', { taille: 14, poids: 700, fond: C.ciel });
    s += noteSchema(w, h);
  }
  return cadre({
    titre: masque ? 'Coupe d’un fond marin' : 'Hauteur d’eau, sonde et hauteur de marée',
    desc: masque ? 'Coupe verticale : la surface de la mer, une ligne pointillée plus bas, un fond qui remonte vers la gauche, au-dessus de la ligne pointillée, et un bateau en surface.' : 'Coupe verticale. Les profondeurs de la carte (sondes) sont comptées à partir du zéro des cartes, un niveau très bas que la mer ne descend presque jamais en dessous. La hauteur de marée, donnée par l’annuaire, est comptée à partir du même zéro. La hauteur d’eau réelle à un endroit égale la sonde plus la hauteur de marée. Elle doit rester supérieure au tirant d’eau du bateau, avec une marge de sécurité (le pied de pilote). À gauche, l’estran est découvert à basse mer.',
    w, h, corps: s, fond: null
  });
}

function symboles({ masque }) {
  const w = 360, h = 440, hc = 100;
  const M = '#A3256B';
  const cases = [
    { p: (x, y) => `<path d="M${x} ${y - 14} L${x + 4} ${y - 4} L${x + 14} ${y - 4} L${x + 6} ${y + 3} L${x + 9} ${y + 14} L${x} ${y + 7} L${x - 9} ${y + 14} L${x - 6} ${y + 3} L${x - 14} ${y - 4} L${x - 4} ${y - 4}Z" fill="${C.encre}"/><path d="M${x + 2} ${y + 2} q16 -26 34 -16 q-14 2 -34 16z" fill="${M}"/>`, l: ['Phare ou feu', '(flamme magenta)'] },
    { p: (x, y) => `<path d="M${x - 8} ${y + 10} L${x} ${y - 14} L${x + 8} ${y + 10}Z" fill="${C.vert}" stroke="${C.encre}" stroke-width="1.2"/><circle cx="${x}" cy="${y + 12}" r="3" fill="none" stroke="${C.encre}" stroke-width="1.5"/>`, l: ['Bouée (couleur', 'et forme simplifiées)'] },
    { p: (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="#C6E0EC" stroke="${C.encre}" stroke-width="1.4" stroke-dasharray="2 3"/>${ligne(x - 7, y, x + 7, y, C.encre, 2)}${ligne(x, y - 7, x, y + 7, C.encre, 2)}`, l: ['Roche toujours', 'couverte, dangereuse'] },
    { p: (x, y) => `${[0, 45, 90, 135].map((a) => { const r = a * Math.PI / 180; return ligne(x - Math.cos(r) * 10, y - Math.sin(r) * 10, x + Math.cos(r) * 10, y + Math.sin(r) * 10, C.encre, 2.2); }).join('')}`, l: ['Roche qui couvre', 'et découvre'] },
    { p: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="24" ry="12" fill="#C6E0EC" stroke="${C.encre}" stroke-width="1.4" stroke-dasharray="2 3"/>${ligne(x - 16, y, x + 16, y, C.encre, 2)}${ligne(x - 8, y - 6, x - 8, y + 6, C.encre, 2)}${ligne(x, y - 7, x, y + 7, C.encre, 2)}${ligne(x + 8, y - 6, x + 8, y + 6, C.encre, 2)}`, l: ['Épave', 'dangereuse'] },
    { p: (x, y) => `${texte(x - 6, y + 8, '12', { taille: 20, ancre: 'middle', italique: true })}${texte(x + 10, y + 13, '5', { taille: 13, italique: true })}`, l: ['Sonde : 12,5 m', 'sous le zéro'] },
    { p: (x, y) => `<path d="M${x - 40} ${y + 4} C${x - 20} ${y - 14} ${x + 10} ${y + 16} ${x + 40} ${y - 4}" fill="none" stroke="#4F8BA6" stroke-width="1.8"/>${etiquette(x, y + 4, '10', { taille: 12, ancre: 'middle', fond: C.blanc, couleur: '#2F6A85' })}`, l: ['Isobathe : ligne', 'des fonds de 10 m'] },
    { p: (x, y) => `<circle cx="${x}" cy="${y - 12}" r="3.5" fill="none" stroke="${M}" stroke-width="2"/>${ligne(x, y - 8, x, y + 14, M, 2.4)}${ligne(x - 8, y - 4, x + 8, y - 4, M, 2.4)}<path d="M${x - 13} ${y + 4} Q${x - 10} ${y + 16} ${x} ${y + 15} Q${x + 10} ${y + 16} ${x + 13} ${y + 4}" fill="none" stroke="${M}" stroke-width="2.4"/>`, l: ['Mouillage', 'conseillé'] }
  ];
  let s = '';
  cases.forEach((c, i) => {
    const cx = 90 + (i % 2) * 180, cy = 40 + Math.floor(i / 2) * hc;
    s += c.p(cx, cy);
    if (!masque) s += texte(cx, cy + 40, c.l, { taille: 13.5, ancre: 'middle' });
    if (i % 2 === 0) s += ligne(180, cy - 26, 180, cy + 66, '#D5DDE2', 1);
  });
  if (!masque) s += noteSchema(w, h);
  return cadre({
    titre: masque ? 'Symboles de carte' : 'Quelques symboles de la carte marine',
    desc: masque ? 'Huit symboles de carte marine, dessinés sans légende.' : 'Quelques symboles simplifiés de la carte marine : une étoile avec une flamme magenta pour un phare ou un feu ; un petit triangle coloré sur un rond pour une bouée ; une croix dans un cercle pointillé pour une roche toujours couverte et dangereuse ; un astérisque pour une roche qui couvre et découvre ; un trait barré de trois traits dans un ovale pointillé pour une épave dangereuse ; un nombre en italique pour une sonde, ici 12,5 mètres sous le zéro des cartes ; une ligne continue chiffrée pour une isobathe ; une ancre magenta pour un mouillage conseillé.',
    w, h, corps: s, fond: C.blanc
  });
}

export const entrees = {
  'meteo/beaufort': { titre: 'Échelle de Beaufort', categorie: 'meteo', dessiner: beaufort },
  'meteo/brises': { titre: 'Brise de mer et brise de terre', categorie: 'meteo', dessiner: brises },
  'meteo/depression': { titre: 'Dépression et anticyclone (hémisphère nord)', categorie: 'meteo', dessiner: depression },
  'maree/courbe': { titre: 'La courbe de marée', categorie: 'cartes', dessiner: courbe },
  'maree/douziemes': { titre: 'La règle des douzièmes', categorie: 'cartes', dessiner: douziemes },
  'maree/hauteurs': { titre: 'Hauteur d’eau, sonde et hauteur de marée', categorie: 'cartes', dessiner: hauteurs },
  // Revue réglementaire § 3.4 : conforme, sous réserve. Simplifications fidèles de la nomenclature INT 1 ;
  // réserve : l’ouvrage 1D du Shom n’a pas pu être consulté en entier. La mention « Schéma simplifié,
  // ne pas utiliser pour naviguer » du dessin doit rester.
  'carte/symboles': { titre: 'Quelques symboles de la carte marine', categorie: 'cartes', dessiner: symboles }
};

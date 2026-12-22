// Bateau, cap et relèvement, sécurité, VHF. Mission 3.
import { C, cadre, texte, etiquette, ligne, fleche, merElevation, renvoi } from './commun.js';

function vocabulaire({ masque }) {
  const w = 360, h = 470, cx = 180, cy = 170;
  let s = `<rect width="${w}" height="300" fill="${C.merClaire}"/>`;
  // Vue du dessus
  s += `<path d="M${cx} 46 C${cx + 40} 86 ${cx + 48} 130 ${cx + 48} 200 Q${cx + 48} 270 ${cx + 30} 272 H${cx - 30} Q${cx - 48} 270 ${cx - 48} 200 C${cx - 48} 130 ${cx - 40} 86 ${cx} 46Z" fill="${C.blanc}" stroke="${C.encre}" stroke-width="2.4"/>`;
  s += `<rect x="${cx - 24}" y="150" width="48" height="56" rx="6" fill="${C.merClaire}" stroke="${C.encre}" stroke-width="1.6"/>`;
  s += ligne(cx - 80, cy + 10, cx + 80, cy + 10, C.encreDouce, 1.5, 'stroke-dasharray="5 5"');
  s += `<rect x="${cx - 56}" y="${cy - 30}" width="8" height="22" rx="2" fill="${C.rouge}"/><rect x="${cx + 48}" y="${cy - 30}" width="8" height="22" rx="2" fill="${C.vert}"/>`;
  if (!masque) {
    s += texte(cx, 26, 'Avant', { taille: 16, poids: 700, ancre: 'middle' });
    s += texte(cx, 292, 'Arrière', { taille: 16, poids: 700, ancre: 'middle' });
    s += texte(cx - 62, cy - 24, ['Bâbord', '(gauche)'], { taille: 15, poids: 700, ancre: 'end', couleur: C.rouge });
    s += texte(cx + 62, cy - 24, ['Tribord', '(droite)'], { taille: 15, poids: 700, couleur: C.vert });
    s += renvoi(cx + 46, 62, cx + 6, 52) + texte(cx + 50, 66, 'Étrave', { taille: 14 });
    s += renvoi(cx + 66, 270, cx + 34, 266) + texte(cx + 70, 274, ['Poupe', '(tableau arrière)'], { taille: 14 });
    s += texte(cx + 84, cy + 30, 'Travers', { taille: 14, couleur: C.encreDouce });
    s += texte(14, cy + 76, ['Regard tourné', 'vers l’avant'], { taille: 13, couleur: C.encreDouce });
  }
  // Vue de côté
  const yf = 400;
  s += merElevation(w, yf, h - yf);
  s += `<path d="M60 360 H300 L286 ${yf + 22} Q240 ${yf + 34} 100 ${yf + 24} Z" fill="${C.blanc}" stroke="${C.encre}" stroke-width="2.2"/><path d="M170 ${yf + 28} V${yf + 52} H190 V${yf + 26}" fill="${C.encreDouce}"/>`;
  if (!masque) {
    s += texte(14, 330, 'Vu de côté', { taille: 14, poids: 700 });
    s += fleche(`M312 362 V${yf - 2}`, { couleur: C.magenta, ep: 2 }) + texte(346, 352, 'Franc-bord', { taille: 13, couleur: C.magenta, poids: 650, ancre: 'end' });
    s += fleche(`M220 ${yf + 2} V${yf + 52}`, { couleur: C.encre, ep: 2 }) + etiquette(226, yf + 44, 'Tirant d’eau', { taille: 13, poids: 650, fond: C.mer });
    s += etiquette(14, yf - 6, 'Flottaison', { taille: 13, poids: 650, fond: C.ciel });
  }
  return cadre({
    titre: masque ? 'Le bateau vu du dessus et de côté' : 'Le vocabulaire du bateau',
    desc: masque ? 'Un bateau vu du dessus, avec une marque rouge sur son côté gauche et une verte sur son côté droit ; en dessous, le même bateau vu de côté, posé sur l’eau.' : 'Vu du dessus, en regardant vers l’avant : l’avant se termine par l’étrave, l’arrière par la poupe (le tableau arrière). Le côté gauche est bâbord, repéré en rouge ; le côté droit est tribord, repéré en vert. Le travers est la direction perpendiculaire à l’axe du bateau. Vu de côté : la flottaison est la ligne où la coque entre dans l’eau ; le franc-bord est la hauteur de coque hors de l’eau ; le tirant d’eau est la profondeur de la partie immergée, du niveau de l’eau au point le plus bas.',
    w, h, corps: s, fond: C.ciel
  });
}

function capRelevement({ masque }) {
  const w = 360, h = 380, cx = 180, cy = 196, r = 128;
  const pt = (a, rr) => [cx + rr * Math.sin(a * Math.PI / 180), cy - rr * Math.cos(a * Math.PI / 180)];
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.blanc}" stroke="${C.encre}" stroke-width="2"/>`;
  for (let a = 0; a < 360; a += 10) {
    const [x1, y1] = pt(a, r);
    const [x2, y2] = pt(a, r - (a % 30 === 0 ? 12 : 6));
    s += ligne(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1), C.encre, a % 30 === 0 ? 2 : 1);
  }
  for (const [a, t] of [[0, 'N'], [90, 'E'], [180, 'S'], [270, 'O']]) {
    const [x, y] = pt(a, r - 26);
    s += texte(x.toFixed(1), (y + 6).toFixed(1), t, { taille: 17, poids: 700, ancre: 'middle' });
  }
  // Cap 040° : direction de l'étrave
  const [bx, by] = pt(40, r - 8);
  s += fleche(`M${cx} ${cy} L${bx.toFixed(1)} ${by.toFixed(1)}`, { couleur: C.encre, ep: 3.5 });
  s += `<g transform="translate(${cx} ${cy}) rotate(40)"><path d="M0 -24 C9 -14 10 -4 10 16 Q10 22 6 22 H-6 Q-10 22 -10 16 C-10 -4 -9 -14 0 -24Z" fill="${C.merClaire}" stroke="${C.encre}" stroke-width="2"/></g>`;
  // Relèvement 110° d'un phare
  const [px, py] = pt(110, r + 28);
  s += ligne(cx, cy, px.toFixed(1), py.toFixed(1), C.magenta, 2.5, 'stroke-dasharray="7 5"');
  s += `<g transform="translate(${px.toFixed(1)} ${py.toFixed(1)})"><path d="M-6 16 L-3 -10 H3 L6 16Z" fill="${C.blanc}" stroke="${C.encre}" stroke-width="1.6"/><rect x="-4" y="-16" width="8" height="6" fill="${C.jaune}" stroke="${C.encre}" stroke-width="1.2"/></g>`;
  if (!masque) {
    s += `<path d="M${pt(0, 46).map((v) => v.toFixed(1)).join(' ')} A46 46 0 0 1 ${pt(40, 46).map((v) => v.toFixed(1)).join(' ')}" fill="none" stroke="${C.encre}" stroke-width="1.5"/>`;
    s += `<path d="M${pt(0, 70).map((v) => v.toFixed(1)).join(' ')} A70 70 0 0 1 ${pt(110, 70).map((v) => v.toFixed(1)).join(' ')}" fill="none" stroke="${C.magenta}" stroke-width="1.5"/>`;
    s += etiquette(232, 70, 'Cap 040°', { taille: 15, poids: 700, fond: C.blanc });
    s += etiquette(352, 344, ['Relèvement', 'du phare : 110°'], { taille: 15, poids: 700, couleur: C.magenta, ancre: 'end', fond: C.ciel });
    s += texte(14, 24, 'Angles comptés depuis le nord,', { taille: 13, couleur: C.encreDouce }) + texte(14, 42, 'dans le sens des aiguilles', { taille: 13, couleur: C.encreDouce });
  }
  return cadre({
    titre: masque ? 'Rose des directions' : 'Cap et relèvement',
    desc: masque ? 'Une rose graduée avec le nord en haut, un bateau au centre orienté vers le nord-est et un phare à l’est-sud-est.' : 'Rose graduée de 0 à 360 degrés, le nord en haut. Le cap est la direction vers laquelle pointe l’étrave du bateau : ici 040°, vers le nord-est. Le relèvement est la direction dans laquelle on voit un objet depuis le bateau, mesurée elle aussi depuis le nord dans le sens des aiguilles d’une montre : ici le phare est au 110°. Cap et relèvement sont indépendants.',
    w, h, corps: s, fond: C.ciel
  });
}

function armement({ masque }) {
  const w = 360, hc = 104, h = 4 * hc + 64;
  const cases = [
    { p: (x, y) => `<path d="M${x - 16} ${y - 18} L${x - 6} ${y - 22} Q${x} ${y - 12} ${x + 6} ${y - 22} L${x + 16} ${y - 18} L${x + 18} ${y + 22} H${x - 18} Z" fill="#F28C28" stroke="${C.encre}" stroke-width="1.6"/>${ligne(x, y - 12, x, y + 22, C.encre, 1.4)}`, l: ['Gilet de sauvetage', '(un par personne)'] },
    { p: (x, y) => `<rect x="${x - 8}" y="${y - 4}" width="16" height="26" rx="3" fill="${C.encre}"/><path d="M${x - 12} ${y - 4} h24 l-4 -12 h-16z" fill="${C.jaune}" stroke="${C.encre}" stroke-width="1.4"/>`, l: ['Lampe', 'étanche'] },
    { p: (x, y) => `<rect x="${x - 9}" y="${y - 12}" width="18" height="34" rx="6" fill="${C.rouge}" stroke="${C.encre}" stroke-width="1.4"/><path d="M${x - 4} ${y - 12} v-6 h12 l6 4" fill="none" stroke="${C.encre}" stroke-width="2"/>`, l: ['Extincteur'] },
    { p: (x, y) => `<path d="M${x - 20} ${y - 6} H${x + 12} L${x + 6} ${y + 16} H${x - 14} Z" fill="${C.jaune}" stroke="${C.encre}" stroke-width="1.6"/>${ligne(x + 12, y - 6, x + 22, y - 16, C.encre, 3)}`, l: ['Écope ou pompe', '(assèchement)'] },
    { p: (x, y) => `<circle cx="${x}" cy="${y - 16}" r="4" fill="none" stroke="${C.encre}" stroke-width="2"/>${ligne(x, y - 12, x, y + 16, C.encre, 2.6)}${ligne(x - 10, y - 6, x + 10, y - 6, C.encre, 2.6)}<path d="M${x - 16} ${y + 4} Q${x - 12} ${y + 20} ${x} ${y + 18} Q${x + 12} ${y + 20} ${x + 16} ${y + 4}" fill="none" stroke="${C.encre}" stroke-width="2.6"/>`, l: ['Ancre et ligne', 'de mouillage'] },
    { p: (x, y) => `<circle cx="${x}" cy="${y}" r="20" fill="${C.blanc}" stroke="${C.encre}" stroke-width="2"/><path d="M${x} ${y - 15} L${x + 5} ${y} L${x} ${y + 15} L${x - 5} ${y}Z" fill="${C.rouge}"/>${texte(x, y - 23, 'N', { taille: 11, poids: 700, ancre: 'middle' })}`, l: ['Compas', '(boussole marine)'] },
    { p: (x, y) => `<path d="M${x - 24} ${y - 16} L${x - 8} ${y - 20} L${x + 8} ${y - 14} L${x + 24} ${y - 18} V${y + 18} L${x + 8} ${y + 22} L${x - 8} ${y + 16} L${x - 24} ${y + 20}Z" fill="${C.merClaire}" stroke="${C.encre}" stroke-width="1.5"/>${ligne(x - 8, y - 20, x - 8, y + 16, C.encre, 1)}${ligne(x + 8, y - 14, x + 8, y + 22, C.encre, 1)}`, l: ['Carte marine', 'de la zone'] },
    // Trois feux rouges à main (armement côtier, faits-clés A3 et S12)
    { p: (x, y) => `${[-18, -4, 10].map((dx) => `<rect x="${x + dx}" y="${y - 10}" width="8" height="30" rx="2" fill="${C.rouge}" stroke="${C.encre}" stroke-width="1.2"/>`).join('')}<path d="M${x - 14} ${y - 12} l-4 -8 M${x} ${y - 12} v-9 M${x + 14} ${y - 12} l4 -8" stroke="${C.feuJaune}" stroke-width="2.4"/>`, l: ['Trois feux', 'rouges à main'] }
  ];
  let s = '';
  cases.forEach((c, i) => {
    const cx = 90 + (i % 2) * 180, cy = 40 + Math.floor(i / 2) * hc;
    s += c.p(cx, cy);
    if (!masque) s += texte(cx, cy + 44, c.l, { taille: 14, ancre: 'middle' });
    if (i % 2 === 0) s += ligne(180, cy - 30, 180, cy + 66, '#D5DDE2', 1);
  });
  if (!masque) s += texte(14, h - 30, ['Exemples. La liste obligatoire dépend de la distance', 'd’un abri et du bateau : voir la leçon.'], { taille: 13, couleur: C.encreDouce });
  return cadre({
    titre: masque ? 'Équipements de bord' : 'Exemples d’équipements de sécurité',
    desc: masque ? 'Huit objets de bord dessinés : un gilet orange, une lampe, un extincteur rouge, une écope, une ancre, une boussole, une carte pliée, trois bâtons rouges.' : 'Exemples d’équipements de sécurité à bord : gilet de sauvetage (un par personne), lampe étanche, extincteur, écope ou pompe pour assécher, ancre avec sa ligne de mouillage, compas (boussole marine), carte marine de la zone, trois feux rouges à main. La liste obligatoire dépend de la distance à laquelle on s’éloigne d’un abri et des caractéristiques du bateau : elle est détaillée dans la leçon.',
    w, h, corps: s, fond: C.blanc
  });
}

function hommeALaMer({ masque }) {
  const w = 360, hc = 126, h = 3 * hc + 16;
  const pers = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${C.encre}"/><path d="M${x - 14} ${y + 10} q7 -6 14 0 t14 0" fill="none" stroke="#4F8BA6" stroke-width="2"/>`;
  const cases = [
    { p: (x, y) => `${pers(x + 26, y + 34)}<path d="M${x - 30} ${y + 10} h14 l16 -10 v30 l-16 -10 h-14z" fill="${C.encre}"/>`, l: ['1. Crier « Un homme', 'à la mer ! »'] },
    { p: (x, y) => `${pers(x + 22, y + 36)}<circle cx="${x - 10}" cy="${y + 20}" r="13" fill="none" stroke="#F28C28" stroke-width="7"/>`, l: ['2. Lancer tout de suite', 'une bouée'] },
    { p: (x, y) => `${pers(x + 30, y + 36)}<circle cx="${x - 26}" cy="${y + 10}" r="6" fill="${C.encre}"/>${ligne(x - 26, y + 16, x - 26, y + 40, C.encre, 3.5)}${ligne(x - 26, y + 22, x + 10, y + 26, C.encre, 3)}`, l: ['3. Ne pas le quitter', 'des yeux, le montrer'] },
    { p: (x, y) => `<rect x="${x - 18}" y="${y}" width="36" height="44" rx="5" fill="${C.encre}"/><rect x="${x - 13}" y="${y + 5}" width="26" height="20" fill="${C.merClaire}"/><rect x="${x - 10}" y="${y + 30}" width="20" height="9" rx="2" fill="${C.rouge}"/>${texte(x, y + 37.5, 'MOB', { taille: 8, poids: 700, ancre: 'middle', couleur: C.blanc })}`, l: ['4. Marquer la position', '(touche MOB du GPS)'] },
    { p: (x, y) => `${pers(x + 30, y + 14)}<path d="M${x - 40} ${y + 44} C${x - 40} ${y + 4} ${x} ${y - 4} ${x + 10} ${y + 16}" fill="none" stroke="${C.magenta}" stroke-width="3"/><path d="M${x + 4} ${y + 6} l8 12 l-14 0z" fill="${C.magenta}"/>`, l: ['5. Revenir doucement,', 'point mort près de lui'] },
    { p: (x, y) => `<rect x="${x - 12}" y="${y + 4}" width="24" height="40" rx="4" fill="${C.encre}"/>${ligne(x + 6, y + 4, x + 6, y - 8, C.encre, 3)}<rect x="${x - 8}" y="${y + 10}" width="16" height="9" fill="${C.merClaire}"/>${texte(x, y + 36, '16', { taille: 11, poids: 700, ancre: 'middle', couleur: C.blanc })}`, l: ['6. Alerter les secours', 'sans attendre (CROSS :', 'VHF 16 ou tél. 196)'] }
  ];
  let s = '';
  cases.forEach((c, i) => {
    const cx = 90 + (i % 2) * 180, top = 14 + Math.floor(i / 2) * hc;
    s += c.p(cx, top);
    if (!masque) s += texte(cx, top + 74, c.l, { taille: 13.5, ancre: 'middle' });
    if (i % 2 === 0) s += ligne(180, top - 4, 180, top + hc - 18, '#D5DDE2', 1);
  });
  return cadre({
    titre: masque ? 'Réagir à une chute à la mer' : 'Homme à la mer : les bons réflexes',
    desc: masque ? 'Six vignettes montrant une personne tombée à l’eau et les actions d’un équipage.' : 'Homme à la mer, dans l’ordre : 1, crier « Un homme à la mer ! » pour alerter tout l’équipage ; 2, lancer tout de suite une bouée ; 3, désigner un équipier qui ne quitte pas la personne des yeux et la montre du bras ; 4, marquer la position, par exemple avec la touche MOB du GPS ; 5, revenir vers la personne à faible vitesse et mettre le moteur au point mort près d’elle, pour ne pas la blesser avec l’hélice ; 6, alerter les secours sans attendre (CROSS : VHF canal 16 ou téléphone 196) si la personne n’est pas récupérée tout de suite.',
    w, h, corps: s, fond: C.blanc
  });
}

function messageDetresse({ masque }) {
  const w = 360, lh = 42, lignes = [
    ['MAYDAY, MAYDAY, MAYDAY', 'Le signal de détresse, 3 fois'],
    ['Ici Albatros, Albatros, Albatros', 'Le nom du bateau, 3 fois (et indicatif, MMSI)'],
    ['MAYDAY Albatros', 'Le signal et le nom, une fois'],
    ['Position', 'Coordonnées, ou distance et relèvement d’un amer'],
    ['Nature de la détresse', 'Voie d’eau, incendie, homme à la mer…'],
    ['Assistance demandée', 'Ce dont vous avez besoin'],
    ['Personnes à bord', 'Leur nombre, les blessés'],
    ['Autres informations', 'Description du bateau, intentions'],
    ['À vous', 'Pour inviter à répondre']
  ];
  const top = 66, h = top + lignes.length * lh + 64;
  let s = '';
  if (!masque) {
    s += texte(14, 26, 'VHF, canal 16, puissance maximale', { taille: 15, poids: 700 });
    s += texte(14, 46, 'Parler lentement et clairement. Exemple fictif.', { taille: 13, couleur: C.encreDouce });
  }
  lignes.forEach(([a, b], i) => {
    const y = top + i * lh;
    s += `<circle cx="26" cy="${y + 12}" r="11" fill="none" stroke="${C.encre}" stroke-width="1.6"/>` + texte(26, y + 17, String(i + 1), { taille: 13, poids: 700, ancre: 'middle' });
    // Variante masquée : lignes 4 à 8 à compléter (revue des schémas G4)
    s += texte(46, y + 12, masque && i >= 3 && i <= 7 ? '……' : a, { taille: 15, poids: 700 });
    if (!masque) s += texte(46, y + 30, b, { taille: 12.5, couleur: C.encreDouce });
  });
  if (!masque) s += texte(14, h - 30, ['Avec une VHF ASN : appuyer d’abord 5 secondes sur', 'le bouton DISTRESS (alerte sur le canal 70).'], { taille: 13, couleur: C.encre });
  return cadre({
    titre: masque ? 'Message radio' : 'Le message de détresse (MAYDAY)',
    desc: masque ? 'Un message radio en neuf lignes numérotées : les trois premières et la dernière sont écrites, les lignes 4 à 8 sont à compléter.' : `Message de détresse à la VHF, sur le canal 16, puissance maximale, avec un bateau fictif nommé Albatros : ${lignes.map(([a, b], i) => `${i + 1}, ${a} (${b})`).join(' ; ')}. Avec une VHF ASN, on envoie d’abord l’alerte en appuyant 5 secondes sur le bouton de détresse, ce qui émet sur le canal 70.`,
    w, h, corps: s, fond: C.blanc
  });
}

export const entrees = {
  'bateau/vocabulaire': { titre: 'Le vocabulaire du bateau', categorie: 'depart', dessiner: vocabulaire },
  'bateau/cap-relevement': { titre: 'Cap et relèvement', categorie: 'cartes', dessiner: capRelevement },
  'securite/armement': { titre: 'Exemples d’équipements de sécurité', categorie: 'securite', dessiner: armement },
  'securite/homme-a-la-mer': { titre: 'Homme à la mer : les bons réflexes', categorie: 'securite', dessiner: hommeALaMer }, // Revue réglementaire § 3.4 : conforme (bonne pratique, pas d’ordre officiel)
  'vhf/message-detresse': { titre: 'Le message de détresse (MAYDAY)', categorie: 'vhf', dessiner: messageDetresse } // Revue réglementaire § 3.4 : conforme au modèle du manuel CRR de l’ANFR
};

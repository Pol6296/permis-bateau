// Loisirs et environnement : écluse, mouillage hors herbier, marquage des captures. Mission 3.
// Demandes de la Mission 2b (docs/demandes/visuels-2b.md).
import { C, cadre, texte, etiquette, ligne, renvoi, noteSchema } from './commun.js';

const MUR = '#D9D2BF', MUR_TRAIT = '#A89E83', SOL = '#C9BC97';

// Écluse : coupe latérale, bief aval à gauche (bas), bief amont à droite (haut) ------------------
function ecluse({ masque }) {
  const w = 360, h = 300;
  const eauAval = 200, eauAmont = 130, fondAval = 262, fondAmont = 214;
  let s = `<rect width="${w}" height="${h}" fill="${C.ciel}"/>`;
  // Mur du fond du sas (vu de face derrière le bateau) avec bollards encastrés
  s += `<rect x="110" y="92" width="160" height="${fondAval - 92}" fill="${MUR}" stroke="${MUR_TRAIT}" stroke-width="1.2"/>`;
  for (let y = 108; y < fondAval; y += 18) s += ligne(110, y, 270, y, MUR_TRAIT, 0.6);
  // Eau
  s += `<rect x="0" y="${eauAval}" width="270" height="${fondAval - eauAval}" fill="${C.mer}" opacity="0.92"/>`;
  s += `<rect x="270" y="${eauAmont}" width="90" height="${fondAmont - eauAmont}" fill="${C.mer}" opacity="0.92"/>`;
  s += ligne(0, eauAval, 270, eauAval, C.vague, 2) + ligne(270, eauAmont, 360, eauAmont, C.vague, 2);
  // Fonds et radier (marche sous la porte amont)
  s += `<path d="M0 ${fondAval} H270 V${fondAmont} H360 V${h} H0 Z" fill="${SOL}" stroke="${MUR_TRAIT}" stroke-width="1.5"/>`;
  // Bajoyers (dessus des murs) et berges
  s += `<path d="M0 92 H110 V100 H0 Z M270 92 H360 V100 H270 Z" fill="${MUR}" stroke="${MUR_TRAIT}" stroke-width="1.2"/>`;
  // Bollards encastrés dans le mur, au-dessus de l'eau
  const bollard = (x, y) => `<rect x="${x - 7}" y="${y - 5}" width="14" height="10" rx="2" fill="#3B4650"/><rect x="${x - 3}" y="${y - 9}" width="6" height="8" rx="2" fill="#3B4650"/>`;
  s += bollard(124, 150) + bollard(256, 150);
  // Porte aval ouverte (rabattue dans son enclave : tracé en tirets) ; porte amont fermée
  s += `<rect x="104" y="96" width="10" height="${fondAval - 96}" fill="none" stroke="#5B4A2E" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  s += `<rect x="266" y="96" width="10" height="${fondAmont - 96}" fill="#7A6440" stroke="#5B4A2E" stroke-width="1.6"/>`;
  // Feu vert sur mât à l'entrée aval
  s += ligne(78, 92, 78, 46, '#3B4650', 3) + `<rect x="70" y="30" width="16" height="18" rx="3" fill="#22303A"/><circle cx="78" cy="39" r="11" fill="${C.feuVert}" opacity="0.3"/><circle cx="78" cy="39" r="5.5" fill="${C.feuVert}"/>`;
  // Bateau amarré, étrave vers l'amont (à droite), pare-battages contre le mur
  s += `<path d="M152 ${eauAval - 14} H238 L230 ${eauAval + 8} Q196 ${eauAval + 14} 160 ${eauAval + 8} Z" fill="${C.blanc}" stroke="${C.encre}" stroke-width="1.8"/>`;
  s += `<rect x="178" y="${eauAval - 30}" width="34" height="16" rx="3" fill="#E8EDF0" stroke="${C.encre}" stroke-width="1.4"/>`;
  for (const x of [172, 196, 220]) s += ligne(x, eauAval - 14, x, eauAval - 6, C.encre, 1) + `<ellipse cx="${x}" cy="${eauAval - 1}" rx="3.5" ry="6" fill="#2E5E8C"/>`;
  // Amarres longues avec du mou : de l'avant et de l'arrière vers les bollards
  s += `<path d="M234 ${eauAval - 14} Q262 ${eauAval + 2} 256 146" fill="none" stroke="${C.magenta}" stroke-width="2.2"/>`;
  s += `<path d="M156 ${eauAval - 14} Q118 ${eauAval + 2} 124 146" fill="none" stroke="${C.magenta}" stroke-width="2.2"/>`;
  if (!masque) {
    s += etiquette(14, 228, 'Bief aval', { taille: 14, poids: 700, fond: C.mer });
    s += etiquette(346, 160, ['Bief', 'amont'], { taille: 14, poids: 700, ancre: 'end', fond: C.mer });
    s += etiquette(190, 248, 'Sas', { taille: 15, poids: 700, ancre: 'middle', fond: C.mer });
    s += renvoi(296, 74, 276, 104) + texte(298, 70, 'Porte', { taille: 13 });
    s += renvoi(128, 74, 112, 104) + texte(130, 70, ['Porte', '(ouverte)'], { taille: 13 });
    s += renvoi(214, 130, 250, 146) + etiquette(164, 134, 'Bollard', { taille: 13, fond: MUR });
    s += etiquette(260, 196, ['Amarre', 'avant'], { taille: 12.5, poids: 650, couleur: C.magenta, fond: C.mer });
    s += etiquette(118, 196, ['Amarre', 'arrière'], { taille: 12.5, poids: 650, couleur: C.magenta, ancre: 'end', fond: C.mer });
    s += texte(96, 24, 'Feu vert : entrée autorisée', { taille: 12.5, couleur: C.encreDouce });
    s += noteSchema(w, h);
  }
  return cadre({
    titre: masque ? 'Bateau dans une écluse' : 'Une écluse et son sas',
    desc: masque
      ? 'Coupe d’une écluse : à gauche une eau basse, à droite une eau haute retenue par une porte fermée. Entre les deux, un bassin fermé par deux portes, dont celle de gauche est ouverte. Un petit bateau y flotte, tenu au mur par deux longues cordes avec du mou, l’une partant de l’avant, l’autre de l’arrière, chacune passée sur un plot fixé dans le mur. Des pare-battages séparent la coque du mur. Un feu vert est allumé sur un mât à l’entrée de gauche.'
      : 'Coupe d’une écluse. À gauche, le bief aval (eau basse) ; à droite, le bief amont (eau haute), retenu par la porte amont fermée. Entre les deux, le sas, dont la porte aval est ouverte : l’eau du sas est au niveau aval. Un feu vert, sur un mât à l’entrée aval, autorise à entrer. Dans le sas, un petit bateau est amarré au mur par deux amarres longues, avec du mou : une amarre avant et une amarre arrière, chacune passée sur un bollard encastré dans le mur. Des pare-battages protègent la coque. Pendant la montée de l’eau, on reprend le mou ; à la descente, on le donne.',
    w, h, corps: s, fond: null
  });
}

// Mouillage : sable plutôt qu'herbier -------------------------------------------------------------
function mouillageHerbier({ masque }) {
  const w = 360, h = 320, surf = 64, fond = 262;
  let s = `<rect width="${w}" height="${surf}" fill="${C.ciel}"/><rect y="${surf}" width="${w}" height="${h - surf}" fill="${C.mer}"/>`;
  s += ligne(0, surf, w, surf, C.vague, 2);
  // Fond : sédiment, tache de sable claire à gauche
  s += `<path d="M0 ${fond} Q90 ${fond - 6} 180 ${fond} T360 ${fond - 4} V${h} H0 Z" fill="#B8AE86"/>`;
  s += `<path d="M44 ${fond - 1} Q92 ${fond - 9} 150 ${fond - 1} L150 ${h} H44 Z" fill="#F0E2B6"/>`;
  // Herbier : touffes de feuilles en ruban, sauf sur la tache de sable et dans le sillon
  const touffe = (x, haut = 44) => {
    let t = '';
    for (const [dx, k] of [[-5, -1], [-1, 0.6], [3, -0.4], [7, 1]]) t += `<path d="M${x + dx} ${fond} q${k * 8} ${-haut * 0.5} ${k * 3} ${-haut}" fill="none" stroke="#2E7D4F" stroke-width="3.2" stroke-linecap="round"/>`;
    return t;
  };
  for (let x = 8; x < 360; x += 16) {
    if (x > 40 && x < 154) continue; // tache de sable
    if (x > 236 && x < 312) { s += touffe(x, 12); continue; } // sillon : feuilles arrachées, souches courtes
    s += touffe(x);
  }
  // Sillon labouré
  s += `<path d="M236 ${fond - 2} Q274 ${fond + 6} 312 ${fond - 2}" fill="none" stroke="#7A6A44" stroke-width="3"/>`;
  // Bateaux
  const coque = (x) => `<path d="M${x - 34} ${surf - 12} H${x + 34} L${x + 26} ${surf + 6} Q${x} ${surf + 11} ${x - 26} ${surf + 6} Z" fill="${C.blanc}" stroke="${C.encre}" stroke-width="1.8"/><rect x="${x - 12}" y="${surf - 26}" width="24" height="14" rx="3" fill="#E8EDF0" stroke="${C.encre}" stroke-width="1.3"/>`;
  s += coque(90) + coque(282);
  const ancre = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 -16 V6 M-6 -10 H6 M-12 0 Q-10 10 0 8 Q10 10 12 0" fill="none" stroke="#3B4650" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-19" r="3" fill="none" stroke="#3B4650" stroke-width="2"/></g>`;
  // À gauche : chaîne posée sur le sable, ancre dans le sable
  s += `<path d="M116 ${surf + 2} Q120 ${fond - 30} 126 ${fond - 6} L100 ${fond - 6}" fill="none" stroke="#3B4650" stroke-width="2.6" stroke-dasharray="5 2"/>` + ancre(92, fond - 8, -80);
  // À droite : chaîne et ancre qui traînent dans l'herbier, feuilles arrachées qui flottent
  s += `<path d="M258 ${surf + 2} Q262 ${fond - 40} 296 ${fond - 6} L246 ${fond - 6}" fill="none" stroke="#3B4650" stroke-width="2.6" stroke-dasharray="5 2"/>` + ancre(240, fond - 8, -80);
  for (const [x, y, r] of [[250, 150, 20], [284, 176, -30], [314, 132, 50], [230, 196, -10], [300, 212, 15]]) s += `<path d="M${x} ${y} q8 -6 18 -2" transform="rotate(${r} ${x} ${y})" fill="none" stroke="#2E7D4F" stroke-width="3" stroke-linecap="round"/>`;
  if (!masque) {
    s += etiquette(97, 300, 'Sable', { taille: 14, poids: 700, ancre: 'middle', fond: '#F0E2B6' });
    s += etiquette(196, 300, 'Herbier', { taille: 14, poids: 700, ancre: 'middle', fond: '#B8AE86' });
    s += etiquette(14, 108, ['Ancre sur le sable :', 'herbier préservé'], { taille: 13.5, poids: 650, fond: C.mer });
    s += etiquette(346, 104, ['Chaîne qui laboure', 'l’herbier'], { taille: 13.5, poids: 650, ancre: 'end', fond: C.mer });
    s += noteSchema(w, 28);
  }
  return cadre({
    titre: masque ? 'Deux bateaux au mouillage' : 'Mouiller sur le sable, pas dans l’herbier',
    desc: masque
      ? 'Coupe sous-marine d’un fond peu profond, couvert presque partout de longues feuilles vertes en ruban, avec une tache de sable clair à gauche. Deux bateaux en surface. À gauche, l’ancre et la chaîne reposent dans la tache de sable, les feuilles autour sont intactes. À droite, l’ancre et la chaîne traînent au milieu des feuilles : un sillon est creusé et des feuilles arrachées flottent dans l’eau.'
      : 'Coupe sous-marine d’un fond peu profond couvert d’un herbier (longues feuilles en ruban, comme la posidonie), avec une tache de sable clair. À gauche, le bateau a mouillé son ancre dans la tache de sable : l’ancre et la chaîne reposent sur le sable, l’herbier est préservé. À droite, l’ancre et la chaîne traînent dans l’herbier : la chaîne laboure le fond, creuse un sillon et arrache des feuilles qui flottent. On choisit toujours une zone de sable pour mouiller.',
    w, h, corps: s, fond: null
  });
}

// Marquage d'une capture : lobe inférieur de la caudale coupé ----------------------------------
function marquage({ masque }) {
  const w = 360, h = masque ? 200 : 240;
  let s = `<rect width="${w}" height="${h}" fill="${C.ciel}"/>`;
  // Corps du bar, tête à gauche
  s += `<path d="M34 104 Q60 70 130 64 Q210 58 262 86 L280 96 L280 112 L262 120 Q210 146 130 142 Q60 138 34 110 Z" fill="#B7C4CC" stroke="${C.encre}" stroke-width="2"/>`;
  s += `<path d="M48 104 Q150 98 270 102" fill="none" stroke="#6F8290" stroke-width="1.4"/>`; // ligne latérale
  s += `<circle cx="58" cy="94" r="6" fill="${C.blanc}" stroke="${C.encre}" stroke-width="1.6"/><circle cx="59" cy="94" r="3" fill="${C.encre}"/>`;
  s += `<path d="M34 108 Q42 112 52 110" fill="none" stroke="${C.encre}" stroke-width="1.6"/><path d="M88 80 Q96 100 88 124" fill="none" stroke="${C.encre}" stroke-width="1.4"/>`;
  // Nageoires dorsales, pectorale, anale
  s += `<path d="M120 66 L132 40 L150 62 Z M168 62 L188 44 L214 66 Z" fill="#9AABB6" stroke="${C.encre}" stroke-width="1.4"/>`;
  s += `<path d="M104 116 Q120 128 104 132 Z M190 138 L206 158 L222 136 Z" fill="#9AABB6" stroke="${C.encre}" stroke-width="1.4"/>`;
  // Caudale : lobe supérieur entier, lobe inférieur coupé net (partie manquante en pointillé)
  s += `<path d="M278 98 L330 58 Q322 82 318 104 L296 104 L278 108 Z" fill="#9AABB6" stroke="${C.encre}" stroke-width="1.6"/>`;
  s += `<path d="M278 108 L296 104 L318 104 L302 118 L278 112 Z" fill="#9AABB6" stroke="${C.encre}" stroke-width="1.6"/>`;
  s += `<path d="M318 104 Q322 126 330 150 L302 118" fill="none" stroke="${C.encre}" stroke-width="1.6" stroke-dasharray="4 4"/>`;
  s += `<path d="M302 118 L318 104" stroke="${C.magenta}" stroke-width="3" stroke-linecap="round"/>`;
  if (!masque) {
    s += renvoi(250, 186, 312, 128, C.magenta);
    s += texte(180, 196, ['Partie inférieure de la nageoire', 'caudale coupée'], { taille: 14.5, poids: 650, ancre: 'middle', couleur: C.magenta });
    s += texte(180, 232, 'Partie retirée en pointillé', { taille: 12, ancre: 'middle', couleur: C.encreDouce });
  }
  return cadre({
    titre: masque ? 'Poisson dont la queue est modifiée' : 'Marquage d’une capture de pêche de loisir',
    desc: masque
      ? 'Profil d’un poisson, tête à gauche. Sur la nageoire de la queue, le lobe du haut est entier ; le lobe du bas est coupé net, sa forme d’origine étant indiquée en pointillé.'
      : 'Profil d’un bar, tête à gauche. Sur la nageoire de la queue (nageoire caudale), le lobe inférieur est coupé net ; sa forme d’origine est indiquée en pointillé. C’est le marquage demandé aux pêcheurs de loisir sur certaines espèces : couper la partie inférieure de la nageoire caudale pour que le poisson ne puisse pas être vendu.',
    w, h, corps: s, fond: null
  });
}

export const entrees = {
  'ecluse/sas': { titre: 'Une écluse et son sas', categorie: 'loisirs', dessiner: ecluse },
  'environnement/mouillage-herbier': { titre: 'Mouiller sur le sable, pas dans l’herbier', categorie: 'environnement', dessiner: mouillageHerbier },
  'peche/marquage': { titre: 'Marquage d’une capture de pêche de loisir', categorie: 'environnement', dessiner: marquage }
};

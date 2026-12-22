// Feux de navires (vue de l'observateur, de nuit) et marques de jour (RIPAM). Mission 3.
// Secteurs : tête de mât blanc 225°, côté rouge (bâbord) et vert (tribord) 112,5° chacun, poupe blanc 135°.
import { C, cadre, texte, etiquette, renvoi, merElevation, feu, coqueDessus, place, secteur, ligne } from './commun.js';

const W = 360, H = 280, HORIZON = 196;
const SIL = '#22405A';
const SIL_TRAIT = '#3A5E7C';

// Silhouettes (traits discrets, absentes en variante masquée) ---------------
const sil = {
  moteurProfil: () => `<path d="M78 ${HORIZON} L84 184 L278 184 L262 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/><rect x="146" y="158" width="74" height="26" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(200, 158, 200, 112, SIL_TRAIT, 3)}`,
  moteurFace: () => `<path d="M132 184 L228 184 L212 ${HORIZON} L148 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/><rect x="150" y="158" width="60" height="26" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(180, 158, 180, 110, SIL_TRAIT, 3)}`,
  grandFace: () => `<path d="M100 182 L260 182 L242 ${HORIZON} L118 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/><rect x="128" y="150" width="104" height="32" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(180, 150, 180, 84, SIL_TRAIT, 3)}`,
  petit: () => `<path d="M130 ${HORIZON} L134 184 L236 184 L226 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(150, 184, 150, 148, SIL_TRAIT, 2.5)}`,
  voilierFace: () => `<path d="M156 184 L204 184 L194 ${HORIZON} L166 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(180, 184, 180, 60, SIL_TRAIT, 2.5)}<path d="M182 66 L182 178 L206 178 Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.2"/>`,
  voilierProfil: () => `<path d="M100 ${HORIZON} L106 182 L262 182 L248 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(180, 182, 180, 56, SIL_TRAIT, 2.5)}<path d="M176 62 L176 172 L112 172 Z M184 62 L250 178 L184 178 Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.2"/>`,
  pecheFace: () => `<path d="M138 182 L222 182 L208 ${HORIZON} L152 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/><rect x="156" y="158" width="48" height="24" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(180, 158, 180, 86, SIL_TRAIT, 3)}`,
  remorqueurFace: () => `<path d="M136 182 L224 182 L210 ${HORIZON} L150 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/><rect x="154" y="152" width="52" height="30" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(180, 152, 180, 84, SIL_TRAIT, 3)}`,
  arretProfil: () => `<path d="M78 ${HORIZON} L84 184 L278 184 L262 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/><rect x="146" y="158" width="74" height="26" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(180, 158, 180, 86, SIL_TRAIT, 3)}${ligne(180, 92, 272, 182, SIL_TRAIT, 1.2)}`
};

// Pictogramme d'orientation : vue du dessus, l'observateur est en bas.
function picto(rotation) {
  // Placé dans le bandeau de légende, à droite, pour ne jamais gêner les étiquettes des feux.
  const cx = 334, cy = 218;
  return `<g aria-hidden="true"><circle cx="${cx}" cy="${cy}" r="18" fill="${C.nuitMer}" stroke="${C.nuitTrait}" stroke-width="1.5"/>${place(cx, cy, rotation, coqueDessus({ l: 11, b: 5, couleur: C.nuitTexte, trait: C.nuitTexte }))}${ligne(cx, cy + 18, cx, cy + 24, C.nuitTexte, 1.5)}<path d="M${cx - 8} ${cy + 31} q8 -7 16 0 q-8 7 -16 0Z" fill="none" stroke="${C.nuitTexte}" stroke-width="1.5"/><circle cx="${cx}" cy="${cy + 31}" r="2.2" fill="${C.nuitTexte}"/>${texte(cx, cy + 52, 'vous', { taille: 12, ancre: 'middle', couleur: C.nuitTexte })}</g>`;
}

/**
 * Scène de nuit. feux : [{ x, y, couleur, label: [lignes], cote: 'g'|'d', ly }]
 */
function scene({ titre, desc, descMasque, silhouette, feux, rotation, legende, masque }) {
  let s = `<rect width="${W}" height="${HORIZON}" fill="${C.nuit}"/><rect y="${HORIZON}" width="${W}" height="${H - HORIZON}" fill="${C.nuitMer}"/>${ligne(0, HORIZON, W, HORIZON, C.nuitTrait, 1.5)}`;
  if (!masque) s += silhouette;
  for (const f of feux) s += feu(f.x, f.y, f.couleur, 6);
  if (!masque) {
    for (const f of feux) {
      if (!f.label) continue;
      const ly = f.ly ?? f.y;
      // tx : abscisse du texte, quand la position par défaut recouvrirait un feu.
      if (f.cote === 'd') {
        const tx = f.tx ?? 262;
        s += renvoi(tx - 6, ly - 5, f.x + 12, f.y, C.nuitTexte) + texte(tx, ly, f.label, { taille: 14, couleur: C.nuitTexte });
      } else {
        const tx = f.tx ?? 98;
        s += renvoi(tx + 6, ly - 5, f.x - 12, f.y, C.nuitTexte) + texte(tx, ly, f.label, { taille: 14, couleur: C.nuitTexte, ancre: 'end' });
      }
    }
    s += picto(rotation);
    s += texte(14, 226, legende, { taille: 14, couleur: C.nuitTexte, poids: 600 });
  }
  return cadre({ titre: masque ? 'Feux à identifier' : titre, desc: masque ? descMasque : desc, w: W, h: H, corps: s, fond: null, classe: 'schema--nuit' });
}

const B = C.feuBlanc, R = C.feuRouge, V = C.feuVert, J = C.feuJaune;

const FEUX = {
  'moteur-avant': {
    titre: 'Navire à moteur vu de face',
    silhouette: sil.moteurFace, rotation: 180,
    feux: [
      { x: 180, y: 110, couleur: B, label: ['Blanc :', 'tête de mât'], cote: 'g' },
      { x: 150, y: 170, couleur: V, label: ['Vert :', 'son tribord'], cote: 'g', ly: 168 },
      { x: 210, y: 170, couleur: R, label: ['Rouge :', 'son bâbord'], cote: 'd', ly: 150 }
    ],
    legende: ['Il vient vers vous : vert à gauche,', 'rouge à droite, blanc au-dessus.'],
    desc: 'De nuit, un navire à moteur vient droit sur l’observateur. On voit un feu blanc en hauteur (feu de tête de mât), un feu vert à gauche (son tribord) et un feu rouge à droite (son bâbord). Les deux feux de côté visibles ensemble signifient qu’il fait route vers vous.',
    descMasque: 'De nuit : un feu blanc en hauteur au centre, un feu vert plus bas à gauche et un feu rouge plus bas à droite.'
  },
  'moteur-tribord': {
    titre: 'Navire à moteur vu par son tribord',
    silhouette: sil.moteurProfil, rotation: 90,
    feux: [
      { x: 200, y: 110, couleur: B, label: ['Blanc :', 'tête de mât'], cote: 'g' },
      { x: 222, y: 168, couleur: V, label: ['Vert :', 'son tribord'], cote: 'd', ly: 150 }
    ],
    legende: ['Il passe de gauche à droite devant vous :', 'vous voyez son côté tribord, vert.'],
    desc: 'De nuit, un navire à moteur est vu par son côté tribord : il fait route vers la droite de l’observateur. On voit un feu blanc en hauteur (tête de mât) et un feu vert (feu de côté tribord). Le feu de poupe n’est pas visible sous cet angle.',
    descMasque: 'De nuit : un feu blanc en hauteur et, plus bas, un seul feu vert.'
  },
  'moteur-babord': {
    titre: 'Navire à moteur vu par son bâbord',
    silhouette: () => `<g transform="translate(360 0) scale(-1 1)">${sil.moteurProfil()}</g>`, rotation: 270,
    feux: [
      { x: 160, y: 110, couleur: B, label: ['Blanc :', 'tête de mât'], cote: 'd', ly: 104 },
      { x: 138, y: 168, couleur: R, label: ['Rouge :', 'son bâbord'], cote: 'g' }
    ],
    legende: ['Il passe de droite à gauche devant vous :', 'vous voyez son côté bâbord, rouge.'],
    desc: 'De nuit, un navire à moteur est vu par son côté bâbord : il fait route vers la gauche de l’observateur. On voit un feu blanc en hauteur (tête de mât) et un feu rouge (feu de côté bâbord). Le feu de poupe n’est pas visible sous cet angle.',
    descMasque: 'De nuit : un feu blanc en hauteur et, plus bas, un seul feu rouge.'
  },
  'moteur-arriere': {
    titre: 'Navire à moteur vu de l’arrière',
    silhouette: sil.moteurFace, rotation: 0,
    feux: [{ x: 180, y: 176, couleur: B, label: ['Blanc :', 'feu de poupe'], cote: 'g' }],
    legende: ['Il s’éloigne de vous : seul le feu', 'de poupe blanc est visible.'],
    desc: 'De nuit, un navire à moteur est vu de l’arrière : il s’éloigne de l’observateur. Seul le feu de poupe blanc, bas sur l’eau, est visible. Le feu de tête de mât et les feux de côté ne sont pas visibles sous cet angle.',
    descMasque: 'De nuit : un seul feu blanc, bas sur l’eau.'
  },
  'moteur-grand-avant': {
    titre: 'Navire à moteur de 50 m ou plus, vu de face',
    silhouette: sil.grandFace, rotation: 180,
    feux: [
      { x: 180, y: 84, couleur: B, label: ['Blanc arrière,', 'plus haut'], cote: 'g' },
      { x: 180, y: 120, couleur: B, label: ['Blanc avant,', 'plus bas'], cote: 'g', ly: 128 },
      { x: 124, y: 168, couleur: V, label: ['Vert'], cote: 'g', ly: 176 },
      { x: 236, y: 168, couleur: R, label: ['Rouge'], cote: 'd', ly: 160 }
    ],
    legende: ['Deux feux de tête de mât : navire de', '50 m ou plus, qui vient vers vous.'],
    desc: 'De nuit, un navire à moteur de 50 mètres ou plus vient droit sur l’observateur. On voit deux feux blancs de tête de mât l’un au-dessus de l’autre (celui de l’arrière est plus haut), un feu vert à gauche (son tribord) et un feu rouge à droite (son bâbord).',
    descMasque: 'De nuit : deux feux blancs alignés verticalement au centre, un feu vert plus bas à gauche et un feu rouge plus bas à droite, assez écartés.'
  },
  'moteur-petit': {
    titre: 'Petit navire à moteur de moins de 7 m',
    silhouette: sil.petit, rotation: 90,
    feux: [{ x: 150, y: 146, couleur: B, label: ['Blanc, visible', 'sur tout', 'l’horizon'], cote: 'g', ly: 128 }],
    legende: ['Moins de 7 m et 7 nœuds au plus : un feu blanc', 'visible de partout ; feux de côté si possible.'],
    desc: 'De nuit, un petit navire à moteur de moins de 7 mètres, dont la vitesse maximale ne dépasse pas 7 nœuds, peut se contenter d’un feu blanc visible sur tout l’horizon. Il montre aussi ses feux de côté si c’est possible.',
    descMasque: 'De nuit : un seul feu blanc, à faible hauteur.'
  },
  'voilier-avant': {
    titre: 'Voilier sous voiles vu de face',
    silhouette: sil.voilierFace, rotation: 180,
    feux: [
      { x: 168, y: 182, couleur: V, label: ['Vert :', 'son tribord'], cote: 'g', ly: 172 },
      { x: 192, y: 182, couleur: R, label: ['Rouge :', 'son bâbord'], cote: 'd', ly: 160 }
    ],
    legende: ['Vert et rouge sans feu blanc au-dessus :', 'un voilier qui vient vers vous.'],
    desc: 'De nuit, un voilier sous voiles seules vient droit sur l’observateur. On voit un feu vert à gauche (son tribord) et un feu rouge à droite (son bâbord), proches l’un de l’autre, sans feu blanc de tête de mât au-dessus.',
    descMasque: 'De nuit : un feu vert à gauche et un feu rouge à droite, proches l’un de l’autre et bas sur l’eau, sans autre feu.'
  },
  'voilier-tribord': {
    titre: 'Voilier sous voiles vu par son tribord',
    silhouette: sil.voilierProfil, rotation: 90,
    feux: [{ x: 252, y: 180, couleur: V, label: ['Vert :', 'son tribord'], cote: 'd', ly: 150 }],
    legende: ['Un seul feu vert, sans blanc au-dessus :', 'un voilier vu par son tribord.'],
    desc: 'De nuit, un voilier sous voiles est vu par son côté tribord : il fait route vers la droite de l’observateur. On ne voit qu’un feu vert, sans feu blanc au-dessus.',
    descMasque: 'De nuit : un seul feu vert, bas sur l’eau, sans autre feu.'
  },
  'voilier-babord': {
    titre: 'Voilier sous voiles vu par son bâbord',
    silhouette: () => `<g transform="translate(360 0) scale(-1 1)">${sil.voilierProfil()}</g>`, rotation: 270,
    feux: [{ x: 108, y: 180, couleur: R, label: ['Rouge :', 'son bâbord'], cote: 'g', ly: 150 }],
    legende: ['Un seul feu rouge, sans blanc au-dessus :', 'un voilier vu par son bâbord.'],
    desc: 'De nuit, un voilier sous voiles est vu par son côté bâbord : il fait route vers la gauche de l’observateur. On ne voit qu’un feu rouge, sans feu blanc au-dessus.',
    descMasque: 'De nuit : un seul feu rouge, bas sur l’eau, sans autre feu.'
  },
  'voilier-arriere': {
    titre: 'Voilier vu de l’arrière',
    silhouette: sil.voilierFace, rotation: 0,
    feux: [{ x: 180, y: 182, couleur: B, label: ['Blanc :', 'feu de poupe'], cote: 'g', ly: 170 }],
    legende: ['Il s’éloigne de vous : seul le feu', 'de poupe blanc est visible.'],
    desc: 'De nuit, un voilier est vu de l’arrière : il s’éloigne de l’observateur. Seul son feu de poupe blanc est visible.',
    descMasque: 'De nuit : un seul feu blanc, bas sur l’eau.'
  },
  'mouillage': {
    titre: 'Navire au mouillage',
    silhouette: sil.arretProfil, rotation: 90,
    feux: [{ x: 262, y: 128, couleur: B, label: ['Blanc,', 'tout', 'horizon'], cote: 'd', ly: 104, tx: 282 }],
    legende: ['Au mouillage (moins de 50 m) : un feu blanc', 'visible de partout, à l’avant.'],
    desc: 'De nuit, un navire de moins de 50 mètres au mouillage montre un feu blanc visible sur tout l’horizon, à l’avant, là où on le voit le mieux. Il ne montre ni feux de côté ni feu de tête de mât. Au-delà de 50 mètres, un second feu blanc, plus bas, est placé à l’arrière.',
    descMasque: 'De nuit : un seul feu blanc, à mi-hauteur.'
  },
  'chalutier': {
    titre: 'Chalutier en pêche, faisant route, vu de face',
    silhouette: sil.pecheFace, rotation: 180,
    feux: [
      { x: 180, y: 86, couleur: V, label: ['Vert', 'au-dessus'], cote: 'g', ly: 80 },
      { x: 180, y: 112, couleur: B, label: ['Blanc', 'au-dessous'], cote: 'g', ly: 122 },
      { x: 152, y: 170, couleur: V, label: ['Vert (côté)'], cote: 'g', ly: 176 },
      { x: 208, y: 170, couleur: R, label: ['Rouge (côté)'], cote: 'd', ly: 160 }
    ],
    legende: ['Vert sur blanc, visibles de partout :', 'un chalutier en pêche.'],
    desc: 'De nuit, un chalutier en train de chaluter et faisant route vient vers l’observateur. On voit en haut deux feux visibles sur tout l’horizon, vert au-dessus de blanc, puis ses feux de côté : vert à gauche, rouge à droite. Moyen de s’en souvenir : « vert sur blanc, chalutier ».',
    descMasque: 'De nuit : en haut, un feu vert au-dessus d’un feu blanc ; plus bas, un feu vert à gauche et un feu rouge à droite.'
  },
  'pecheur': {
    titre: 'Navire en pêche (autre que chalutier), faisant route, vu de face',
    silhouette: sil.pecheFace, rotation: 180,
    feux: [
      { x: 180, y: 86, couleur: R, label: ['Rouge', 'au-dessus'], cote: 'g', ly: 80 },
      { x: 180, y: 112, couleur: B, label: ['Blanc', 'au-dessous'], cote: 'g', ly: 122 },
      { x: 152, y: 170, couleur: V, label: ['Vert (côté)'], cote: 'g', ly: 176 },
      { x: 208, y: 170, couleur: R, label: ['Rouge (côté)'], cote: 'd', ly: 160 }
    ],
    legende: ['Rouge sur blanc, visibles de partout :', 'un navire en pêche (filets, lignes…).'],
    desc: 'De nuit, un navire en train de pêcher autrement qu’au chalut (filets, lignes…) et faisant route vient vers l’observateur. On voit en haut deux feux visibles sur tout l’horizon, rouge au-dessus de blanc, puis ses feux de côté : vert à gauche, rouge à droite.',
    descMasque: 'De nuit : en haut, un feu rouge au-dessus d’un feu blanc ; plus bas, un feu vert à gauche et un feu rouge à droite.'
  },
  'non-maitre': {
    titre: 'Navire non maître de sa manœuvre',
    silhouette: sil.arretProfil, rotation: 90,
    feux: [
      { x: 180, y: 90, couleur: R, label: ['Rouge'], cote: 'g', ly: 94 },
      { x: 180, y: 118, couleur: R, label: ['Rouge'], cote: 'g', ly: 122 }
    ],
    legende: ['Deux rouges superposés, visibles de partout :', 'navire non maître de sa manœuvre.'],
    desc: 'De nuit, un navire non maître de sa manœuvre (panne, avarie de barre) montre deux feux rouges superposés, visibles sur tout l’horizon. Ici il ne fait pas route. S’il avance, il montre en plus ses feux de côté et son feu de poupe.',
    descMasque: 'De nuit : deux feux rouges l’un au-dessus de l’autre, sans autre feu.'
  },
  'capacite-restreinte': {
    titre: 'Navire à capacité de manœuvre restreinte',
    silhouette: sil.arretProfil, rotation: 90,
    feux: [
      { x: 180, y: 84, couleur: R, label: ['Rouge'], cote: 'g', ly: 88 },
      { x: 180, y: 108, couleur: B, label: ['Blanc'], cote: 'g', ly: 112 },
      { x: 180, y: 132, couleur: R, label: ['Rouge'], cote: 'g', ly: 136 }
    ],
    legende: ['Rouge, blanc, rouge : navire à capacité', 'de manœuvre restreinte (travaux, dragage…).'],
    desc: 'De nuit, un navire à capacité de manœuvre restreinte (travaux sous-marins, dragage, pose de câble, ravitaillement…) montre trois feux superposés visibles sur tout l’horizon : rouge, blanc, rouge. Ici il ne fait pas route. S’il avance, il montre en plus ses feux de tête de mât, de côté et de poupe.',
    descMasque: 'De nuit : trois feux superposés, rouge en haut, blanc au milieu, rouge en bas.'
  },
  // Revue des schémas B1 : vu par le travers tribord, le remorqué derrière, pour ne plus ressembler
  // au navire de 50 m ou plus vu de face (feux/moteur-grand-avant).
  'remorquage': {
    titre: 'Remorquage vu par son tribord (remorque de 200 m au plus)',
    silhouette: () => `<path d="M200 ${HORIZON} L204 184 L310 184 L300 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/><rect x="236" y="160" width="40" height="24" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(250, 160, 250, 80, SIL_TRAIT, 3)}<path d="M30 ${HORIZON} L34 186 L150 186 L142 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(150, 190, 204, 190, SIL_TRAIT, 1.5)}`,
    rotation: 90,
    feux: [
      { x: 250, y: 84, couleur: B, label: ['Deux blancs', 'superposés'], cote: 'd', ly: 80, tx: 268 },
      { x: 250, y: 108, couleur: B },
      { x: 296, y: 176, couleur: V, label: ['Vert'], cote: 'd', ly: 150, tx: 306 },
      { x: 136, y: 180, couleur: V, label: ['Vert du', 'remorqué'], cote: 'g', ly: 150 }
    ],
    legende: ['Deux blancs superposés, un second navire', 'derrière : un remorquage vu par le côté.'],
    desc: 'De nuit, un navire qui en remorque un autre passe de gauche à droite devant l’observateur : on le voit par son tribord. Le remorqueur, à droite, montre deux feux blancs de tête de mât superposés (trois si la remorque dépasse 200 mètres) et, plus bas, son feu de côté vert. Plus loin à gauche, le navire remorqué montre son propre feu de côté vert, au ras de l’eau. Vu de l’arrière, le remorqueur montrerait un feu jaune de remorquage au-dessus de son feu de poupe.',
    descMasque: 'De nuit : à droite, deux feux blancs l’un au-dessus de l’autre et, plus bas, un feu vert ; plus loin à gauche, au ras de l’eau, un second feu vert.'
  },
  'echoue': {
    titre: 'Navire échoué',
    silhouette: sil.arretProfil, rotation: 90,
    feux: [
      { x: 262, y: 128, couleur: B, label: ['Blanc', '(mouil.)'], cote: 'd', ly: 104, tx: 282 },
      { x: 180, y: 86, couleur: R, label: ['Rouge'], cote: 'g', ly: 90 },
      { x: 180, y: 112, couleur: R, label: ['Rouge'], cote: 'g', ly: 116 }
    ],
    legende: ['Feu de mouillage + deux rouges superposés :', 'navire échoué.'],
    desc: 'De nuit, un navire échoué montre le feu blanc de mouillage, visible sur tout l’horizon, et en plus deux feux rouges superposés visibles sur tout l’horizon.',
    descMasque: 'De nuit : un feu blanc à l’avant, et deux feux rouges l’un au-dessus de l’autre au milieu.'
  }
};

function secteurs({ masque }) {
  const w = 360, h = 400, cx = 180, cy = 206;
  let s = `<rect width="${w}" height="${h}" fill="${C.nuit}"/>`;
  s += `<path d="${secteur(cx, cy, 150, -112.5, 112.5)}" fill="${B}" opacity="0.14" stroke="${B}" stroke-width="1.2" stroke-opacity="0.6"/>`;
  s += `<path d="${secteur(cx, cy, 104, 0, 112.5)}" fill="${V}" opacity="0.4"/>`;
  s += `<path d="${secteur(cx, cy, 104, -112.5, 0)}" fill="${R}" opacity="0.4"/>`;
  s += `<path d="${secteur(cx, cy, 104, 112.5, 247.5)}" fill="${B}" opacity="0.3"/>`;
  // Axe longitudinal et travers
  s += ligne(cx, cy - 160, cx, cy + 120, C.nuitTrait, 1.2, 'stroke-dasharray="4 5"');
  s += ligne(cx - 160, cy, cx + 160, cy, C.nuitTrait, 1.2, 'stroke-dasharray="4 5"');
  s += place(cx, cy, 0, coqueDessus({ l: 34, b: 13, couleur: '#2F4E68', trait: C.nuitTexte }));
  s += feu(cx, cy - 12, B, 3.5) + feu(cx - 12, cy - 4, R, 3.5) + feu(cx + 12, cy - 4, V, 3.5) + feu(cx, cy + 32, B, 3.5);
  if (!masque) {
    const o = { taille: 14, couleur: C.nuitTexte };
    s += texte(cx, 30, ['Tête de mât : blanc, 225°'], { ...o, ancre: 'middle', poids: 700 });
    s += texte(cx, 48, ['de l’avant jusqu’à 22,5° sur l’arrière du travers'], { ...o, ancre: 'middle', taille: 12.5 });
    s += texte(352, 150, ['Tribord :', 'vert, 112,5°'], { ...o, ancre: 'end', poids: 700 });
    s += texte(8, 150, ['Bâbord :', 'rouge, 112,5°'], { ...o, poids: 700 });
    s += texte(cx, 352, ['Poupe : blanc, 135°'], { ...o, ancre: 'middle', poids: 700 });
    s += texte(cx, 370, ['67,5° de chaque côté de l’arrière'], { ...o, ancre: 'middle', taille: 12.5 });
    s += texte(cx + 6, cy - 120, 'Avant', { ...o, taille: 12.5 });
  }
  return cadre({
    titre: masque ? 'Secteurs de feux' : 'Secteurs de visibilité des feux de route',
    desc: masque
      ? 'Vue du dessus d’un navire, étrave vers le haut, entouré de secteurs lumineux : un grand secteur blanc vers l’avant, un secteur rouge à gauche, un secteur vert à droite, un secteur blanc vers l’arrière.'
      : 'Vue du dessus d’un navire à moteur, étrave vers le haut. Le feu de tête de mât blanc éclaire vers l’avant sur 225°, jusqu’à 22,5° sur l’arrière du travers de chaque bord. Le feu de côté rouge éclaire à bâbord (gauche) et le vert à tribord (droite), chacun sur 112,5°, de l’avant jusqu’à 22,5° sur l’arrière du travers. Le feu de poupe blanc éclaire vers l’arrière sur 135°, soit 67,5° de chaque côté. Ce que vous voyez d’un navire dépend donc de l’angle sous lequel vous le regardez.',
    w, h, corps: s, fond: null, classe: 'schema--nuit'
  });
}

// Marques de jour -------------------------------------------------------------
const boule = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.noir}"/>`;
const losange = (x, y, r = 11) => `<path d="M${x} ${y - r} L${x + r * 0.8} ${y} L${x} ${y + r} L${x - r * 0.8} ${y} Z" fill="${C.noir}"/>`;
const cone = (x, y, haut, r = 11) => haut ? `<path d="M${x} ${y - r} L${x + r} ${y + r * 0.8} L${x - r} ${y + r * 0.8} Z" fill="${C.noir}"/>` : `<path d="M${x} ${y + r} L${x + r} ${y - r * 0.8} L${x - r} ${y - r * 0.8} Z" fill="${C.noir}"/>`;
const navireJour = (mat = 180) => `<path d="M60 214 L66 196 L292 196 L276 214 Z" fill="#5B6B78" stroke="${C.encre}" stroke-width="1.6"/><rect x="128" y="170" width="80" height="26" fill="#8A99A6" stroke="${C.encre}" stroke-width="1.6"/>${ligne(mat, 170, mat, 40, C.encre, 2.5)}${ligne(mat, 46, 286, 196, C.encre, 1.2)}`;
const voilierJour = () => `<path d="M96 214 L102 198 L262 198 L248 214 Z" fill="#E8EDF0" stroke="${C.encre}" stroke-width="1.6"/>${ligne(176, 198, 176, 36, C.encre, 2.5)}<path d="M172 44 L172 190 L110 190 Z" fill="${C.blanc}" stroke="${C.encre}" stroke-width="1.4"/><path d="M180 44 L242 186 L180 186 Z" fill="${C.blanc}" stroke="${C.encre}" stroke-width="1.4"/>${ligne(176, 40, 258, 198, C.encre, 1.2)}`;

const MARQUES_JOUR = {
  'mouillage': { titre: 'Marque de jour : navire au mouillage', fond: navireJour, formes: () => boule(250, 142), lx: 266, ly: 112, label: ['Une boule', 'noire,', 'à l’avant'], desc: 'De jour, un navire au mouillage montre une boule noire à l’avant, là où on la voit le mieux.', descMasque: 'Un navire arrêté montre une boule noire à l’avant.' },
  'non-maitre': { titre: 'Marque de jour : navire non maître de sa manœuvre', fond: navireJour, formes: () => boule(180, 66) + boule(180, 94), label: ['Deux boules', 'noires', 'superposées'], desc: 'De jour, un navire non maître de sa manœuvre montre deux boules noires superposées.', descMasque: 'Un navire montre deux boules noires l’une au-dessus de l’autre.' },
  'capacite-restreinte': { titre: 'Marque de jour : navire à capacité de manœuvre restreinte', fond: navireJour, formes: () => boule(180, 60) + losange(180, 90) + boule(180, 120), label: ['Boule, losange,', 'boule'], desc: 'De jour, un navire à capacité de manœuvre restreinte montre trois formes noires superposées : une boule, un losange, une boule.', descMasque: 'Un navire montre trois formes noires superposées : une boule, un losange, une boule.' },
  'peche': { titre: 'Marque de jour : navire en pêche', fond: navireJour, formes: () => cone(180, 66, false) + cone(180, 92, true), label: ['Deux cônes', 'pointe contre', 'pointe'], desc: 'De jour, un navire en train de pêcher (chalut, filets…) montre deux cônes noirs réunis par leurs pointes, en forme de sablier.', descMasque: 'Un navire montre deux cônes noirs réunis par leurs pointes, en forme de sablier.' },
  'voilier-au-moteur': { titre: 'Marque de jour : voilier faisant route au moteur', fond: voilierJour, formes: () => cone(212, 104, false), lx: 238, ly: 92, label: ['Un cône,', 'pointe en bas'], desc: 'De jour, un voilier qui avance au moteur, même avec ses voiles hissées, montre à l’avant un cône noir pointe en bas. Il applique alors les règles des navires à moteur.', descMasque: 'Un voilier, voiles hissées, montre à l’avant un cône noir pointe en bas.' },
  'echoue': { titre: 'Marque de jour : navire échoué', fond: navireJour, formes: () => boule(180, 56) + boule(180, 82) + boule(180, 108), label: ['Trois boules', 'noires', 'superposées'], desc: 'De jour, un navire échoué montre trois boules noires superposées.', descMasque: 'Un navire montre trois boules noires l’une au-dessus de l’autre.' },
  'remorquage': {
    titre: 'Marque de jour : remorque de plus de 200 m',
    // Revue des schémas G1 : les deux coques ont l’étrave à gauche (sens de la route) ;
    // la remorque part de l’arrière du remorqueur vers l’avant du remorqué.
    fond: () => `<path d="M24 214 L14 200 L130 200 L128 214 Z" fill="#5B6B78" stroke="${C.encre}" stroke-width="1.6"/><rect x="60" y="178" width="44" height="22" fill="#8A99A6" stroke="${C.encre}" stroke-width="1.6"/>${ligne(82, 178, 82, 92, C.encre, 2.5)}<path d="M244 214 L236 198 L344 198 L342 214 Z" fill="#8A99A6" stroke="${C.encre}" stroke-width="1.6"/>${ligne(300, 198, 300, 120, C.encre, 2.5)}<path d="M130 206 Q186 226 236 206" fill="none" stroke="${C.encre}" stroke-width="1.6"/>`,
    formes: () => losange(82, 108) + losange(300, 136), lx: 96, ly: 92, label: ['Un losange', 'sur chacun'],
    desc: 'De jour, quand la longueur de la remorque dépasse 200 mètres, le remorqueur et l’objet remorqué montrent chacun un losange noir. Ici le remorqueur, à gauche, fait route vers la gauche et tire le navire placé derrière lui.',
    descMasque: 'Un remorqueur, à gauche, fait route vers la gauche et tire un navire placé derrière lui, à droite ; chacun montre un losange noir.'
  }
};

function marqueJour(cle, { masque }) {
  const m = MARQUES_JOUR[cle];
  let s = `<rect width="${W}" height="${H}" fill="${C.ciel}"/>` + merElevation(W, 210, 70) + m.fond() + m.formes();
  if (!masque) {
    const lx = m.lx ?? 196, ly = m.ly ?? 64;
    s += etiquette(lx, ly, m.label, { taille: 15, poids: 600, fond: C.ciel });
    s += etiquette(14, 252, m.titre.replace('Marque de jour : ', ''), { taille: 14, poids: 700, fond: C.mer });
  }
  return cadre({ titre: masque ? 'Marque de jour à identifier' : m.titre, desc: masque ? m.descMasque : m.desc, w: W, h: H, corps: s, fond: null });
}


// Demandes Mission 2 (docs/demandes/visuels.md) -------------------------------
Object.assign(FEUX, {
  'voilier-tricolore': {
    titre: 'Voilier de moins de 20 m avec feu tricolore, vu de face',
    silhouette: () => `<path d="M156 184 L204 184 L194 ${HORIZON} L166 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(180, 184, 180, 50, SIL_TRAIT, 2.5)}<path d="M182 62 L182 178 L206 178 Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.2"/>`,
    rotation: 180,
    feux: [
      { x: 175, y: 46, couleur: V, label: ['Vert :', 'secteur tribord'], cote: 'g', ly: 44 },
      { x: 185, y: 46, couleur: R, label: ['Rouge :', 'secteur bâbord'], cote: 'd', ly: 44 }
    ],
    legende: ['Un seul fanal en haut du mât :', 'voilier de moins de 20 m, de face.'],
    desc: 'De nuit, un voilier de moins de 20 mètres vient vers l’observateur. Tout en haut du mât, un seul fanal (le feu tricolore) montre le vert (secteur tribord, à gauche pour vous) et le rouge (secteur bâbord, à droite). Il n’y a aucun feu à hauteur du pont et aucun feu blanc de tête de mât. Vu de l’arrière, le même fanal montrerait du blanc.',
    descMasque: 'De nuit : très haut, un feu vert et un feu rouge collés l’un à l’autre ; aucun autre feu.'
  },
  'tirant-eau': {
    titre: 'Navire gêné par son tirant d’eau, vu de face',
    // Grand navire (≥ 50 m, règle 23 a ii) : deux feux de tête de mât, alignés sur l’axe vu de face ;
    // les trois rouges de la règle 28 sont portés à côté, là où on les voit le mieux.
    silhouette: () => `<path d="M96 182 L264 182 L246 ${HORIZON} L114 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/><rect x="150" y="146" width="84" height="36" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(180, 146, 180, 80, SIL_TRAIT, 3)}${ligne(222, 146, 222, 70, SIL_TRAIT, 3)}`,
    rotation: 180,
    feux: [
      { x: 180, y: 84, couleur: B, label: ['Deux blancs :', 'tête de mât'], cote: 'g', ly: 88 },
      { x: 180, y: 116, couleur: B },
      { x: 222, y: 76, couleur: R, label: ['Trois rouges', 'superposés,', 'visibles de', 'partout'], cote: 'd', ly: 70 },
      { x: 222, y: 100, couleur: R },
      { x: 222, y: 124, couleur: R },
      { x: 120, y: 176, couleur: V, label: ['Vert'], cote: 'g', ly: 172 },
      { x: 240, y: 176, couleur: R, label: ['Rouge'], cote: 'd', ly: 172 }
    ],
    legende: ['Trois rouges en plus des feux de route :', 'navire gêné par son tirant d’eau.'],
    desc: 'De nuit, un grand navire gêné par son tirant d’eau vient vers l’observateur. En plus de ses feux de route (deux feux blancs de tête de mât, puisqu’il mesure 50 mètres ou plus, vert à gauche et rouge à droite), il montre trois feux rouges superposés visibles sur tout l’horizon. Il ne peut pas sortir de sa route : laissez-lui le passage.',
    descMasque: 'De nuit : trois feux rouges l’un au-dessus de l’autre, juste à droite de deux feux blancs superposés ; un feu vert bas à gauche et un feu rouge bas à droite.'
  },
  // Revue des schémas B2 (feux-q046) : chalutier vu par son tribord, règle 26 b ; un seul feu de côté.
  'chalutier-tribord': {
    titre: 'Chalutier en pêche, faisant route, vu par son tribord',
    silhouette: () => `<path d="M78 ${HORIZON} L84 184 L278 184 L262 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/><rect x="150" y="158" width="56" height="26" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(180, 158, 180, 80, SIL_TRAIT, 3)}`,
    rotation: 90,
    feux: [
      { x: 180, y: 86, couleur: V, label: ['Vert', 'au-dessus'], cote: 'g', ly: 80 },
      { x: 180, y: 112, couleur: B, label: ['Blanc', 'au-dessous'], cote: 'g', ly: 122 },
      { x: 240, y: 172, couleur: V, label: ['Vert : son', 'tribord'], cote: 'd', ly: 150 }
    ],
    legende: ['Vert sur blanc, un seul vert plus bas :', 'chalutier vu par son tribord.'],
    desc: 'De nuit, un chalutier en train de chaluter et faisant route passe de gauche à droite devant l’observateur : on le voit par son tribord. En haut, deux feux visibles sur tout l’horizon, vert au-dessus de blanc ; plus bas et plus à droite, un seul feu de côté, vert (son tribord). Le feu rouge de bâbord est caché.',
    descMasque: 'De nuit : en haut, un feu vert au-dessus d’un feu blanc ; plus bas et plus à droite, un seul feu vert.'
  },
  pilote: {
    titre: 'Bateau-pilote en service, vu par son tribord',
    silhouette: () => `<path d="M96 ${HORIZON} L102 182 L252 182 L240 ${HORIZON} Z" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/><rect x="150" y="158" width="56" height="24" fill="${SIL}" stroke="${SIL_TRAIT}" stroke-width="1.5"/>${ligne(178, 158, 178, 94, SIL_TRAIT, 3)}`,
    rotation: 90,
    feux: [
      { x: 178, y: 98, couleur: B, label: ['Blanc', 'au-dessus'], cote: 'g', ly: 92 },
      { x: 178, y: 122, couleur: R, label: ['Rouge', 'en dessous'], cote: 'd', ly: 118 },
      { x: 214, y: 174, couleur: V, label: ['Vert : il', 'fait route'], cote: 'd', ly: 162 }
    ],
    legende: ['Blanc sur rouge, visibles de partout :', 'bateau-pilote en service, faisant route.'],
    desc: 'De nuit, un bateau-pilote en service passe de gauche à droite devant l’observateur. En tête de mât, un feu blanc au-dessus d’un feu rouge, tous deux visibles sur tout l’horizon. Plus bas, son feu de côté vert (tribord) indique qu’il fait route.',
    descMasque: 'De nuit : en hauteur, un feu blanc au-dessus d’un feu rouge ; plus bas à droite, un feu vert.'
  }
});

export const entrees = {};
for (const [cle, f] of Object.entries(FEUX)) {
  entrees[`feux/${cle}`] = {
    titre: f.titre, alt: f.desc, altMasque: f.descMasque, categorie: 'feux',
    dessiner: ({ masque }) => scene({ ...f, silhouette: f.silhouette(), masque })
  };
}
entrees['feux/secteurs'] = { titre: 'Secteurs de visibilité des feux de route', categorie: 'feux', dessiner: secteurs };
for (const [cle, m] of Object.entries(MARQUES_JOUR)) {
  entrees[`marques/${cle}`] = { titre: m.titre, alt: m.desc, altMasque: m.descMasque, categorie: 'feux', dessiner: (o) => marqueJour(cle, o) };
}

/** Données pour l'interactif « tour d'horizon » : feux d'un type selon l'angle d'observation. */
export const TYPES_FEUX = {
  moteur: { nom: 'Navire à moteur (moins de 50 m)', mat: 1, cote: true, poupe: true },
  'moteur-grand': { nom: 'Navire à moteur de 50 m ou plus', mat: 2, cote: true, poupe: true },
  voilier: { nom: 'Voilier sous voiles seules', mat: 0, cote: true, poupe: true },
  remorqueur: { nom: 'Remorqueur (remorque de 200 m au plus)', mat: 2, cote: true, poupe: true, remorquage: true }
};

// Rencontres vues du dessus (RIPAM, règles 9, 12 à 18). Mission 3.
// Route = flèche en tirets encre ; manœuvre d'évitement = flèche magenta (absente en variante masquée).
import { C, cadre, texte, etiquette, fleche, coqueDessus, place, ligne, secteur } from './commun.js';

const W = 360, H = 420, BAS = 312;

const vous = (x, y, rot, opts = {}) => place(x, y, rot, coqueDessus({ l: 24, b: 10, couleur: C.blanc, trait: C.encre, ...opts }));
const autre = (x, y, rot, opts = {}) => place(x, y, rot, coqueDessus({ l: 24, b: 10, couleur: '#D3DEE6', trait: C.encre, ...opts }));
const nom = (x, y, t, ancre = 'middle') => etiquette(x, y, t, { taille: 15, poids: 700, ancre, fond: C.merClaire });
const route = (d) => fleche(d, { couleur: C.encre, ep: 2, tirets: true });
const manoeuvre = (d) => fleche(d, { couleur: C.magenta, ep: 3.5 });
const vent = (x, y) => `${fleche(`M${x} ${y} V${y + 46}`, { couleur: C.encreDouce, ep: 3 })}${texte(x + 10, y + 16, ['Vent'], { taille: 14, poids: 600, couleur: C.encreDouce })}`;

function panneau(lignes) {
  return `<rect x="0" y="${BAS}" width="${W}" height="${H - BAS}" fill="${C.blanc}"/>${ligne(0, BAS, W, BAS, C.encre, 2)}${texte(14, BAS + 26, lignes, { taille: 15, interligne: 1.3 })}`;
}

export const SITUATIONS = {
  'face-a-face': {
    titre: 'Deux navires à moteur face à face',
    regle: 'RIPAM, règle 14',
    qui: 'Les deux navires manœuvrent.',
    comment: 'Chacun vient sur tribord (à sa droite) ; ils se croisent bâbord contre bâbord.',
    dessin: (m) => `${vous(180, 270, 0)}${autre(180, 66, 180)}${nom(212, 288, 'A (vous)', 'start')}${nom(212, 58, 'B', 'start')}
      ${route('M180 236 V120')}${route('M180 100 V214')}
      ${m ? '' : manoeuvre('M180 240 Q180 200 226 186 V118') + manoeuvre('M180 96 Q180 136 134 150 V218')}`,
    texte: ['Face à face : chacun vient sur tribord', '(à sa droite). Les deux navires se croisent', 'bâbord contre bâbord.'],
    desc: 'Vue du dessus. Votre bateau A, à moteur, monte vers le haut. Le navire à moteur B descend vers vous, exactement en face : risque d’abordage. Chacun vient sur tribord, c’est-à-dire à sa droite : A s’écarte vers la droite de l’image, B vers la gauche de l’image. Ils se croisent bâbord contre bâbord.',
    descMasque: 'Vue du dessus. Votre bateau A, à moteur, monte vers le haut. Un navire à moteur B descend vers vous, exactement en face, sur la même ligne.'
  },
  'croisement-tribord': {
    titre: 'Croisement : l’autre navire arrive sur votre tribord',
    regle: 'RIPAM, règles 15, 16 et 17',
    qui: 'Vous (A) devez vous écarter. B garde son cap et sa vitesse.',
    comment: 'Manœuvrez tôt et franchement : venez sur tribord ou ralentissez pour passer derrière B, jamais devant lui.',
    dessin: (m) => `${vous(140, 270, 0)}${autre(290, 130, 270)}${nom(110, 300, 'A (vous)', 'end')}${nom(290, 100, 'B', 'middle')}
      ${route('M140 236 V96')}${route('M260 130 H40')}
      ${m ? '' : manoeuvre('M140 240 Q146 190 210 180 Q300 170 334 150 V110')}`,
    texte: ['B arrive sur votre tribord : vous vous', 'écartez. Venez nettement sur tribord (ou', 'ralentissez) pour passer derrière lui.'],
    desc: 'Vue du dessus. Votre bateau A, à moteur, monte vers le haut. Le navire à moteur B arrive de votre droite (votre tribord) et va vers la gauche : vos routes se croisent. C’est à vous de vous écarter : vous venez franchement sur tribord, ou vous ralentissez, pour passer derrière B. B maintient son cap et sa vitesse.',
    descMasque: 'Vue du dessus. Votre bateau A, à moteur, monte vers le haut. Un navire à moteur B arrive de votre droite et va vers la gauche : vos routes se croisent devant vous.'
  },
  'croisement-babord': {
    titre: 'Croisement : l’autre navire arrive sur votre bâbord',
    regle: 'RIPAM, règles 15 et 17',
    qui: 'B doit s’écarter. Vous (A) gardez votre cap et votre vitesse.',
    comment: 'Surveillez B. S’il ne manœuvre pas à temps, agissez pour éviter l’abordage, de préférence sans venir sur bâbord.',
    dessin: (m) => `${vous(220, 230, 0)}${autre(70, 130, 90)}${nom(244, 238, 'A (vous)', 'start')}${nom(70, 100, 'B', 'middle')}
      ${route('M220 196 V96')}${route('M100 130 H330')}
      ${m ? '' : manoeuvre('M100 132 Q140 160 160 230 Q176 290 260 290')}`,
    texte: ['B arrive sur votre bâbord : c’est lui qui', 's’écarte. Gardez cap et vitesse, surveillez ;', 's’il ne manœuvre pas, agissez pour l’éviter.'],
    desc: 'Vue du dessus. Votre bateau A, à moteur, monte vers le haut. Le navire à moteur B arrive de votre gauche (votre bâbord) et va vers la droite. C’est B qui doit s’écarter, en venant sur sa droite pour passer derrière vous. Vous maintenez votre cap et votre vitesse en le surveillant ; s’il ne manœuvre pas à temps, vous devez agir pour éviter l’abordage, en évitant de venir sur bâbord.',
    descMasque: 'Vue du dessus. Votre bateau A, à moteur, monte vers le haut. Un navire à moteur B arrive de votre gauche et va vers la droite : vos routes se croisent devant vous.'
  },
  'rattrapage': {
    titre: 'Rattrapage',
    regle: 'RIPAM, règle 13',
    qui: 'Vous (A), qui rattrapez, devez vous écarter, à moteur comme à la voile.',
    comment: 'Dépassez par un bord ou l’autre avec une large marge, jusqu’à être bien paré de B.',
    dessin: (m) => `<path d="${secteur(180, 120, 190, 112.5, 247.5)}" fill="${C.mer}" opacity="0.8"/>${m ? '' : etiquette(70, 250, ['Secteur arrière', 'de B'], { taille: 13, fond: C.mer })}
      ${autre(180, 120, 0)}${vous(180, 274, 0)}${nom(208, 132, 'B', 'start')}${nom(208, 292, 'A (vous)', 'start')}
      ${route('M180 86 V30')}${route('M180 240 V170')}
      ${m ? '' : manoeuvre('M180 244 Q180 200 250 180 V40')}`,
    texte: ['Vous rattrapez B en venant de son secteur', 'arrière : vous vous écartez de sa route', 'jusqu’à l’avoir dépassé et être bien paré.'],
    desc: 'Vue du dessus. Le navire B fait route vers le haut. Votre bateau A le suit et va plus vite : vous arrivez dans son secteur arrière (plus de 22,5° sur l’arrière de son travers). Vous êtes le navire qui rattrape : vous devez vous écarter de sa route, par un bord ou l’autre, jusqu’à l’avoir dépassé et être bien paré. Cette règle s’applique aussi bien à moteur qu’à la voile.',
    descMasque: 'Vue du dessus. Un navire B fait route vers le haut. Votre bateau A le suit, dans son sillage, sur la même route, et va plus vite que lui.'
  },
  'moteur-voilier': {
    titre: 'Navire à moteur et voilier',
    regle: 'RIPAM, règle 18',
    qui: 'Vous (A, à moteur) devez vous écarter du voilier B.',
    comment: 'Venez sur tribord ou ralentissez pour passer derrière le voilier. Exceptions : un voilier qui rattrape s’écarte ; un voilier ne gêne pas un grand navire tenu de rester dans un chenal étroit.',
    dessin: (m) => `${vent(40, 26)}${vous(140, 270, 0)}${autre(290, 140, 270, { voilier: true, voileCote: -1 })}${nom(124, 300, 'A (vous, moteur)', 'end')}${nom(290, 104, 'B (voilier)', 'middle')}
      ${route('M140 236 V96')}${route('M262 140 H60')}
      ${m ? '' : manoeuvre('M140 240 Q146 196 210 188 Q300 178 334 160 V120')}`,
    texte: ['À moteur, vous vous écartez de la route', 'd’un voilier, de quelque côté qu’il arrive', '(sauf s’il vous rattrape).'],
    desc: 'Vue du dessus. Votre bateau A, à moteur, monte vers le haut. Un voilier B, sous voiles, arrive de votre droite et va vers la gauche. Un navire à moteur doit s’écarter de la route d’un voilier, de quelque côté qu’il arrive : vous venez sur tribord, ou vous ralentissez, pour passer derrière lui. Exceptions : le voilier qui rattrape un navire à moteur doit s’écarter, et un voilier ne doit pas gêner un grand navire tenu de rester dans un chenal étroit.',
    descMasque: 'Vue du dessus, le vent venant du haut. Votre bateau A, à moteur, monte vers le haut. Un voilier B arrive de votre droite et va vers la gauche : vos routes se croisent.'
  },
  'voiliers-amures': {
    titre: 'Deux voiliers d’amures différentes',
    regle: 'RIPAM, règle 12',
    qui: 'Le voilier bâbord amures (A) s’écarte du voilier tribord amures (B).',
    comment: 'A abat (s’éloigne du lit du vent) pour passer derrière B. Mêmes amures : celui qui est au vent s’écarte.',
    dessin: (m) => `${vent(180, 22)}${vous(100, 262, 45, { voilier: true, voileCote: 1 })}${autre(260, 262, 315, { voilier: true, voileCote: -1 })}
      ${nom(70, 300, 'A (vous)', 'middle')}${nom(298, 244, 'B', 'middle')}
      ${route('M124 238 L200 162')}${route('M236 238 L160 162')}
      ${m ? '' : manoeuvre('M118 246 Q176 284 248 292 Q304 298 330 262')}
      ${m ? '' : etiquette(14, 196, ['Bâbord', 'amures'], { taille: 13, fond: C.merClaire }) + etiquette(346, 196, ['Tribord', 'amures'], { taille: 13, fond: C.merClaire, ancre: 'end' })}`,
    texte: ['A reçoit le vent par bâbord (bâbord amures) :', 'il s’écarte de B, tribord amures, en abattant', 'pour passer derrière lui.'],
    desc: 'Vue du dessus, le vent venant du haut. Votre voilier A remonte vers la droite en recevant le vent par son côté gauche : il est bâbord amures, sa voile est à droite. Le voilier B remonte vers la gauche en recevant le vent par son côté droit : il est tribord amures. Leurs routes se croisent. Le voilier bâbord amures s’écarte : A abat (s’éloigne du vent) pour passer derrière B. Si les deux avaient les mêmes amures, celui qui est au vent s’écarterait.',
    descMasque: 'Vue du dessus, le vent venant du haut. Votre voilier A remonte vers la droite, voile à sa droite. Un voilier B remonte vers la gauche, voile à sa gauche. Leurs routes se croisent devant eux.'
  },
  'chenal-etroit': {
    titre: 'Chenal étroit',
    regle: 'RIPAM, règle 9',
    qui: 'Vous (petit bateau ou voilier) ne devez pas gêner le grand navire.',
    comment: 'Serrez le bord tribord du chenal, ne le coupez pas devant un navire qui ne peut naviguer qu’à l’intérieur, ne mouillez pas dans le chenal.',
    dessin: (m) => `<rect x="0" y="0" width="70" height="${BAS}" fill="${C.terre}"/><rect x="290" y="0" width="70" height="${BAS}" fill="${C.terre}"/>${ligne(70, 0, 70, BAS, C.terreTrait, 2)}${ligne(290, 0, 290, BAS, C.terreTrait, 2)}
      <rect x="110" y="0" width="140" height="${BAS}" fill="${C.mer}"/>${m ? '' : etiquette(180, 300, 'Chenal', { taille: 13, ancre: 'middle', fond: C.mer }) + etiquette(180, 26, 'Partie profonde', { taille: 13, ancre: 'middle', fond: C.mer })}
      ${place(180, 110, 180, coqueDessus({ l: 62, b: 18, couleur: '#D3DEE6' }))}
      ${nom(176, 194, 'Navire', 'middle')}${route('M180 182 V250')}
      ${m
        // Revue des schémas G9 : en masqué, A attend à l’entrée du chenal, au centre, sans route (la position donnerait la réponse).
        ? vous(180, 290, 0, { l: 18, b: 7.5 }) + nom(200, 300, 'A (vous)', 'start')
        : vous(262, 240, 0, { l: 18, b: 7.5 }) + nom(262, 280, 'A (vous)', 'middle') + route('M262 214 V60')}`,
    texte: ['Serrez le côté tribord du chenal. Petit bateau', '(moins de 20 m) ou voilier : ne gênez pas', 'un navire qui ne peut naviguer que dans le chenal.'],
    desc: 'Vue du dessus d’un chenal étroit entre deux rives. Un grand navire descend au milieu du chenal, la seule partie assez profonde pour lui. Votre petit bateau A remonte en serrant le bord du chenal situé à sa droite (son tribord). Dans un chenal étroit, on navigue près du bord tribord ; un navire de moins de 20 mètres ou un voilier ne doit pas gêner le passage d’un navire qui ne peut naviguer qu’à l’intérieur du chenal.',
    descMasque: 'Vue du dessus d’un chenal étroit entre deux rives. Un grand navire descend au milieu. Votre petit bateau A arrive par le bas, à l’entrée du chenal.'
  },
  'navire-peche': {
    titre: 'Navire en pêche',
    regle: 'RIPAM, règle 18',
    qui: 'Vous (A) devez vous écarter du navire en pêche.',
    comment: 'Écartez-vous largement et tôt. Si vous passez sur son arrière, passez bien au-delà du chalut, qui traîne loin derrière lui.',
    dessin: (m) => `${autre(110, 130, 270)}${ligne(132, 124, 250, 156, C.encreDouce, 1.4)}${ligne(132, 136, 250, 168, C.encreDouce, 1.4)}
      <path d="M250 150 L286 158 L286 168 L250 174 Z" fill="none" stroke="${C.encreDouce}" stroke-width="1.6" stroke-dasharray="3 3"/>
      ${vous(200, 280, 0)}${nom(110, 100, 'B (pêche)', 'middle')}${nom(230, 300, 'A (vous)', 'start')}${m ? '' : etiquette(250, 196, ['Chalut'], { taille: 13, fond: C.merClaire })}
      ${route('M84 130 H30')}${route('M200 246 V120')}
      ${m ? '' : manoeuvre('M200 250 Q206 220 270 214 Q334 206 334 150 V70')}`,
    // Texte proposé par la revue réglementaire § 3.4 (RIPAM règles 3 d, 18 a iii et 26) ; aucune distance chiffrée.
    texte: ['Un navire en pêche est gêné par ses engins :', 'écartez-vous largement. Si vous passez sur', 'son arrière, passez bien au-delà du chalut,', 'qui traîne loin derrière lui.'],
    desc: 'Vue du dessus. Le chalutier B fait route vers la gauche en traînant son chalut loin derrière lui. Votre bateau A monte vers lui. Un navire en train de pêcher avec des engins qui restreignent sa manœuvre est privilégié : vous vous écartez de sa route, largement. Ici, votre route d’évitement passe sur son arrière, bien au-delà du bout du chalut, qui traîne loin derrière lui.',
    descMasque: 'Vue du dessus. Un chalutier B fait route vers la gauche en traînant un filet derrière lui. Votre bateau A monte vers lui.'
  }
};

function dessiner(cle, { masque }) {
  const sit = SITUATIONS[cle];
  let s = `<rect width="${W}" height="${H}" fill="${C.merClaire}"/>` + sit.dessin(masque);
  s += masque ? '' : panneau(sit.texte);
  return cadre({ titre: masque ? 'Situation de rencontre' : sit.titre, desc: masque ? sit.descMasque : sit.desc, w: W, h: masque ? BAS : H, corps: s, fond: null });
}

export const entrees = {};
for (const [cle, sit] of Object.entries(SITUATIONS)) {
  entrees[`rencontre/${cle}`] = { titre: sit.titre, alt: sit.desc, altMasque: sit.descMasque, categorie: 'route', dessiner: (o) => dessiner(cle, o) };
}
// rencontre/navire-peche : encadré aligné sur la revue réglementaire § 3.4 ; plus de réserve.

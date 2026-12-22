// Balisage AISM (région A, France) : marques et scènes. Mission 3.
// Conventions vérifiées : ARCHITECTURE.md §8, archive/v0/REGLEMENTATION.md « Points de contrôle des schémas ».
import { C, cadre, texte, etiquette, renvoi, merElevation, noteSchema, uid, fleche, coqueDessus, place, nord, ligne } from './commun.js';

// Séquences lumineuses : liste de [allumé ms, éteint ms], répétée. Couleur du feu.
const Q = [300, 700];
const repete = (n, motif) => Array.from({ length: n }, () => [...motif]);

/** Données de référence des marques (utilisées aussi par l'interactif balisage-explorateur). */
export const MARQUES = {
  'lateral-babord-a': {
    titre: 'Marque latérale bâbord (région A)', famille: 'Latérale', region: 'A',
    corps: { bandes: [C.rouge] }, voyant: 'cylindre', couleurVoyant: C.rouge,
    apparence: 'Marque rouge surmontée d’un voyant cylindrique rouge.',
    sens: 'En venant du large vers le port (sens conventionnel du balisage), on la laisse à bâbord, c’est-à-dire à gauche. En sortant du port, on la laisse à droite.',
    annotVoyant: ['Voyant :', 'cylindre rouge'], annotCorps: ['Corps rouge'], passage: ['À gauche en', 'rentrant au port'],
    feu: { couleur: C.feuRouge, nom: 'rouge', rythme: 'Fl R 4 s (exemple)', description: 'Feu rouge, rythme quelconque sauf le rythme (2+1) réservé aux bifurcations. Exemple : un éclat rouge toutes les 4 secondes.', sequence: [[500, 3500]] }
  },
  'lateral-tribord-a': {
    titre: 'Marque latérale tribord (région A)', famille: 'Latérale', region: 'A',
    corps: { bandes: [C.vert] }, voyant: 'cone-haut', couleurVoyant: C.vert,
    apparence: 'Marque verte surmontée d’un voyant conique vert, pointe vers le haut.',
    sens: 'En venant du large vers le port (sens conventionnel du balisage), on la laisse à tribord, c’est-à-dire à droite. En sortant du port, on la laisse à gauche.',
    annotVoyant: ['Voyant : cône vert,', 'pointe en haut'], annotCorps: ['Corps vert'], passage: ['À droite en', 'rentrant au port'],
    feu: { couleur: C.feuVert, nom: 'vert', rythme: 'Fl G 4 s (exemple)', description: 'Feu vert, rythme quelconque sauf le rythme (2+1) réservé aux bifurcations. Exemple : un éclat vert toutes les 4 secondes.', sequence: [[500, 3500]] }
  },
  'lateral-babord-b': {
    titre: 'Marque latérale bâbord (région B)', famille: 'Latérale', region: 'B',
    corps: { bandes: [C.vert] }, voyant: 'cylindre', couleurVoyant: C.vert,
    apparence: 'Marque verte surmontée d’un voyant cylindrique vert.',
    sens: 'Région B (Amériques, Japon, Corée, Philippines) : les couleurs sont inversées par rapport à la région A, les formes sont conservées. En venant du large, on la laisse à bâbord (à gauche).',
    annotVoyant: ['Voyant :', 'cylindre vert'], annotCorps: ['Corps vert'], passage: ['À gauche en', 'rentrant au port'],
    feu: { couleur: C.feuVert, nom: 'vert', rythme: 'Fl G 4 s (exemple)', description: 'Feu vert en région B. Exemple : un éclat vert toutes les 4 secondes.', sequence: [[500, 3500]] }
  },
  'lateral-tribord-b': {
    titre: 'Marque latérale tribord (région B)', famille: 'Latérale', region: 'B',
    corps: { bandes: [C.rouge] }, voyant: 'cone-haut', couleurVoyant: C.rouge,
    apparence: 'Marque rouge surmontée d’un voyant conique rouge, pointe vers le haut.',
    sens: 'Région B (Amériques, Japon, Corée, Philippines) : les couleurs sont inversées par rapport à la région A, les formes sont conservées. En venant du large, on la laisse à tribord (à droite).',
    annotVoyant: ['Voyant : cône rouge,', 'pointe en haut'], annotCorps: ['Corps rouge'], passage: ['À droite en', 'rentrant au port'],
    feu: { couleur: C.feuRouge, nom: 'rouge', rythme: 'Fl R 4 s (exemple)', description: 'Feu rouge en région B. Exemple : un éclat rouge toutes les 4 secondes.', sequence: [[500, 3500]] }
  },
  'bifurcation-tribord-a': {
    titre: 'Bifurcation : chenal principal à tribord (région A)', famille: 'Latérale modifiée', region: 'A',
    corps: { bandes: [C.rouge, C.vert, C.rouge] }, voyant: 'cylindre', couleurVoyant: C.rouge,
    apparence: 'Marque rouge portant une large bande horizontale verte, surmontée d’un voyant cylindrique rouge.',
    sens: 'Marque bâbord modifiée, à l’endroit où le chenal se divise. En venant du large, on la laisse à bâbord (à gauche) pour suivre le chenal principal, qui part sur tribord.',
    annotVoyant: ['Voyant :', 'cylindre rouge'], annotCorps: ['Rouge, large', 'bande verte'], passage: ['Chenal principal', 'à tribord'],
    feu: { couleur: C.feuRouge, nom: 'rouge', rythme: 'Fl (2+1) R', description: 'Feu rouge à éclats groupés deux plus un : deux éclats, une pause courte, un éclat, puis l’obscurité.', sequence: [[400, 600], [400, 1600], [400, 6600]] }
  },
  'bifurcation-babord-a': {
    titre: 'Bifurcation : chenal principal à bâbord (région A)', famille: 'Latérale modifiée', region: 'A',
    corps: { bandes: [C.vert, C.rouge, C.vert] }, voyant: 'cone-haut', couleurVoyant: C.vert,
    apparence: 'Marque verte portant une large bande horizontale rouge, surmontée d’un voyant conique vert, pointe vers le haut.',
    sens: 'Marque tribord modifiée, à l’endroit où le chenal se divise. En venant du large, on la laisse à tribord (à droite) pour suivre le chenal principal, qui part sur bâbord.',
    annotVoyant: ['Voyant : cône vert,', 'pointe en haut'], annotCorps: ['Vert, large', 'bande rouge'], passage: ['Chenal principal', 'à bâbord'],
    feu: { couleur: C.feuVert, nom: 'vert', rythme: 'Fl (2+1) G', description: 'Feu vert à éclats groupés deux plus un : deux éclats, une pause courte, un éclat, puis l’obscurité.', sequence: [[400, 600], [400, 1600], [400, 6600]] }
  },
  'cardinal-n': {
    titre: 'Marque cardinale Nord', famille: 'Cardinale',
    corps: { bandes: [C.noir, C.jaune] }, voyant: 'cones-haut', couleurVoyant: C.noir,
    apparence: 'Marque noire en haut et jaune en bas, surmontée de deux cônes noirs superposés, pointes vers le haut.',
    sens: 'Les eaux saines sont au nord de la marque : on passe au nord. Le danger est au sud. Vérifiez toujours sur la carte.',
    annotVoyant: ['2 cônes noirs,', 'pointes en haut'], annotCorps: ['Noir en haut,', 'jaune en bas'], passage: ['Passer au nord'],
    feu: { couleur: C.feuBlanc, nom: 'blanc', rythme: 'Q ou VQ', description: 'Feu blanc scintillant continu (Q, environ un éclat par seconde) ou scintillant rapide continu (VQ).', sequence: [Q] }
  },
  'cardinal-e': {
    titre: 'Marque cardinale Est', famille: 'Cardinale',
    corps: { bandes: [C.noir, C.jaune, C.noir] }, voyant: 'cones-bases', couleurVoyant: C.noir,
    apparence: 'Marque noire portant une large bande horizontale jaune (noir, jaune, noir), surmontée de deux cônes noirs opposés base contre base : pointe du haut vers le haut, pointe du bas vers le bas.',
    sens: 'Les eaux saines sont à l’est de la marque : on passe à l’est. Le danger est à l’ouest. Vérifiez toujours sur la carte.',
    annotVoyant: ['2 cônes noirs,', 'base contre base'], annotCorps: ['Noir, jaune,', 'noir'], passage: ['Passer à l’est'],
    feu: { couleur: C.feuBlanc, nom: 'blanc', rythme: 'Q(3) 10 s ou VQ(3) 5 s', description: 'Feu blanc : 3 scintillements toutes les 10 secondes (ou 3 scintillements rapides toutes les 5 secondes). Trois, comme 3 heures sur un cadran : l’est.', sequence: [...repete(2, Q), [300, 7700]] }
  },
  'cardinal-s': {
    titre: 'Marque cardinale Sud', famille: 'Cardinale',
    corps: { bandes: [C.jaune, C.noir] }, voyant: 'cones-bas', couleurVoyant: C.noir,
    apparence: 'Marque jaune en haut et noire en bas, surmontée de deux cônes noirs superposés, pointes vers le bas.',
    sens: 'Les eaux saines sont au sud de la marque : on passe au sud. Le danger est au nord. Vérifiez toujours sur la carte.',
    annotVoyant: ['2 cônes noirs,', 'pointes en bas'], annotCorps: ['Jaune en haut,', 'noir en bas'], passage: ['Passer au sud'],
    feu: { couleur: C.feuBlanc, nom: 'blanc', rythme: 'Q(6)+LFl 15 s ou VQ(6)+LFl 10 s', description: 'Feu blanc : 6 scintillements suivis d’un éclat long, toutes les 15 secondes (ou version rapide toutes les 10 secondes). Six, comme 6 heures : le sud.', sequence: [...repete(5, Q), [300, 700], [2000, 7000]] }
  },
  'cardinal-o': {
    titre: 'Marque cardinale Ouest', famille: 'Cardinale',
    corps: { bandes: [C.jaune, C.noir, C.jaune] }, voyant: 'cones-pointes', couleurVoyant: C.noir,
    apparence: 'Marque jaune portant une large bande horizontale noire (jaune, noir, jaune), surmontée de deux cônes noirs opposés pointe contre pointe.',
    sens: 'Les eaux saines sont à l’ouest de la marque : on passe à l’ouest. Le danger est à l’est. Vérifiez toujours sur la carte.',
    annotVoyant: ['2 cônes noirs,', 'pointe contre pointe'], annotCorps: ['Jaune, noir,', 'jaune'], passage: ['Passer à l’ouest'],
    feu: { couleur: C.feuBlanc, nom: 'blanc', rythme: 'Q(9) 15 s ou VQ(9) 10 s', description: 'Feu blanc : 9 scintillements toutes les 15 secondes (ou 9 scintillements rapides toutes les 10 secondes). Neuf, comme 9 heures : l’ouest.', sequence: [...repete(8, Q), [300, 6700]] }
  },
  'danger-isole': {
    titre: 'Marque de danger isolé', famille: 'Danger isolé',
    corps: { bandes: [C.noir, C.rouge, C.noir] }, voyant: 'spheres', couleurVoyant: C.noir,
    apparence: 'Marque noire portant une large bande horizontale rouge, surmontée de deux sphères noires superposées.',
    sens: 'Elle est posée sur un danger de faible étendue, entouré d’eaux navigables. On ne passe pas à côté de près : on s’en écarte largement, après avoir consulté la carte.',
    annotVoyant: ['2 sphères', 'noires'], annotCorps: ['Noir, large', 'bande rouge'], passage: ['S’écarter du', 'danger'],
    feu: { couleur: C.feuBlanc, nom: 'blanc', rythme: 'Fl(2)', description: 'Feu blanc à deux éclats groupés, puis l’obscurité (par exemple toutes les 5 ou 10 secondes).', sequence: [[500, 1000], [500, 3000]] }
  },
  'eaux-saines': {
    titre: 'Marque d’eaux saines', famille: 'Eaux saines',
    corps: { verticales: [C.rouge, C.blanc] }, voyant: 'sphere', couleurVoyant: C.rouge,
    apparence: 'Marque à bandes verticales rouges et blanches, surmontée d’une sphère rouge.',
    sens: 'Les eaux sont navigables tout autour. Elle signale souvent l’atterrissage, le début d’un chenal ou son milieu.',
    annotVoyant: ['1 sphère', 'rouge'], annotCorps: ['Bandes verticales', 'rouges et blanches'], passage: ['Eaux navigables', 'tout autour'],
    feu: { couleur: C.feuBlanc, nom: 'blanc', rythme: 'Iso, Oc, LFl 10 s ou Mo(A)', description: 'Feu blanc isophase, à occultations, à un éclat long toutes les 10 secondes ou en morse « A » (court, long). Exemple montré : un éclat long toutes les 10 secondes.', sequence: [[2000, 8000]] }
  },
  'speciale': {
    titre: 'Marque spéciale', famille: 'Spéciale',
    corps: { bandes: [C.jaune] }, voyant: 'croix-x', couleurVoyant: C.jaune,
    apparence: 'Marque jaune surmontée d’un voyant jaune en forme de croix de Saint-André (X).',
    sens: 'Elle signale une zone ou un objet particulier (zone de baignade, de mouillage, câble, conduite, zone militaire…). Consultez la carte ou les documents locaux.',
    annotVoyant: ['Voyant jaune', 'en forme de X'], annotCorps: ['Corps jaune'], passage: ['Zone particulière :', 'voir la carte'],
    feu: { couleur: C.feuJaune, nom: 'jaune', rythme: 'Fl Y (exemple)', description: 'Feu jaune, rythme différent de ceux des feux blancs des autres marques. Exemple : un éclat jaune toutes les 4 secondes.', sequence: [[500, 3500]] }
  },
  'danger-nouveau': {
    titre: 'Bouée de danger nouveau', famille: 'Danger nouveau',
    corps: { verticales: [C.bleu, C.jaune] }, voyant: 'croix-droite', couleurVoyant: C.jaune,
    apparence: 'Bouée à bandes verticales bleues et jaunes, en nombre égal, surmontée d’une croix jaune droite (+).',
    sens: 'Elle signale un danger récent, pas encore porté sur les cartes ni dans les documents nautiques (une épave par exemple). On l’évite largement, comme le danger qu’elle marque.',
    annotVoyant: ['Croix jaune', 'droite (+)'], annotCorps: ['Bandes verticales', 'bleues et jaunes'], passage: ['Danger récent,', 'à éviter'],
    feu: { couleur: C.feuBleu, nom: 'bleu et jaune alternés', rythme: 'Al Bu Y', description: 'Feu alternatif bleu et jaune : un éclat bleu puis un éclat jaune, d’environ une seconde chacun, séparés d’une courte obscurité.', sequence: [[1000, 500, 'bleu'], [1000, 500, 'jaune']] }
  }
};

// Géométrie de la marque en élévation (pilier), centrée sur x. Ligne d'eau en y=250.
function voyantSvg(type, x, couleur) {
  const contour = `stroke="${C.noir}" stroke-width="1.5"`;
  const cone = (yc, haut) => haut
    ? `<path d="M${x} ${yc - 14} L${x + 17} ${yc + 14} L${x - 17} ${yc + 14} Z" fill="${couleur}" ${contour}/>`
    : `<path d="M${x} ${yc + 14} L${x + 17} ${yc - 14} L${x - 17} ${yc - 14} Z" fill="${couleur}" ${contour}/>`;
  switch (type) {
    case 'cylindre': return `<rect x="${x - 15}" y="${62}" width="30" height="34" fill="${couleur}" ${contour}/>`;
    case 'cone-haut': return cone(80, true);
    case 'cones-haut': return cone(54, true) + cone(88, true);
    case 'cones-bas': return cone(54, false) + cone(88, false);
    case 'cones-bases': return cone(54, true) + cone(90, false);
    case 'cones-pointes': return cone(52, false) + cone(88, true);
    case 'sphere': return `<circle cx="${x}" cy="80" r="15" fill="${couleur}" ${contour}/>`;
    case 'spheres': return `<circle cx="${x}" cy="56" r="13.5" fill="${couleur}" ${contour}/><circle cx="${x}" cy="88" r="13.5" fill="${couleur}" ${contour}/>`;
    case 'croix-x': return `<path d="M${x - 15} ${63} L${x + 15} ${93} M${x + 15} ${63} L${x - 15} ${93}" stroke="${C.noir}" stroke-width="11" stroke-linecap="butt"/><path d="M${x - 14} ${64} L${x + 14} ${92} M${x + 14} ${64} L${x - 14} ${92}" stroke="${couleur}" stroke-width="7" stroke-linecap="butt"/>`;
    case 'croix-droite': return `<path d="M${x} ${60} V${98} M${x - 18} ${78} H${x + 18}" stroke="${C.noir}" stroke-width="11" stroke-linecap="butt"/><path d="M${x} ${61.5} V${96.5} M${x - 16.5} ${78} H${x + 16.5}" stroke="${couleur}" stroke-width="7" stroke-linecap="butt"/>`;
    default: return '';
  }
}

/** Dessine la marque (pilier + flotteur + voyant). Renvoie le SVG (sans cadre). */
export function dessinerMarque(cle, x = 180) {
  const m = MARQUES[cle];
  const id = uid('clip');
  const tour = `M${x - 34} 236 L${x - 20} 128 L${x + 20} 128 L${x + 34} 236 Z`;
  const flotteur = `M${x - 54} 262 L${x - 46} 232 L${x + 46} 232 L${x + 54} 262 Z`;
  let peinture = '';
  if (m.corps.bandes) {
    const n = m.corps.bandes.length;
    const h = (262 - 128) / n;
    peinture = m.corps.bandes.map((c, i) => `<rect x="${x - 60}" y="${(128 + i * h).toFixed(1)}" width="120" height="${(h + 0.5).toFixed(1)}" fill="${c}"/>`).join('');
  } else {
    const n = 8;
    const larg = 108 / n;
    peinture = Array.from({ length: n }, (_, i) => `<rect x="${(x - 54 + i * larg).toFixed(1)}" y="128" width="${(larg + 0.3).toFixed(1)}" height="140" fill="${m.corps.verticales[i % 2]}"/>`).join('');
  }
  return `<g>
    <defs><clipPath id="${id}"><path d="${tour}"/><path d="${flotteur}"/></clipPath></defs>
    ${ligne(x, 128, x, 46, C.noir, 3)}
    <rect x="${x - 6}" y="114" width="12" height="14" rx="2" fill="#5B6B78" stroke="${C.noir}" stroke-width="1.2"/>
    ${voyantSvg(m.voyant, x, m.couleurVoyant)}
    <g clip-path="url(#${id})">${peinture}</g>
    <path d="${tour}" fill="none" stroke="${C.noir}" stroke-width="1.6"/>
    <path d="${flotteur}" fill="none" stroke="${C.noir}" stroke-width="1.6"/>
  </g>`;
}

function marqueVisuel(cle, { masque }) {
  const m = MARQUES[cle];
  if (masque) {
    return cadre({
      titre: 'Marque à identifier', desc: `${m.apparence}`,
      w: 360, h: 300,
      corps: dessinerMarque(cle, 180) + merElevation(360, 250, 50)
    });
  }
  const x = 96;
  const col = 186;
  const corps = dessinerMarque(cle, x) + merElevation(360, 250, 70)
    + texte(col, 34, coupe(nomCourt(m.titre), 16), { taille: 17, poids: 700 })
    + (/région [AB]/.test(m.titre) ? texte(col, 54, `Région ${m.titre.match(/région ([AB])/)[1]}`, { taille: 14, couleur: C.encreDouce }) : '')
    + renvoi(col - 4, 80, x + 22, 76) + texte(col, 76, m.annotVoyant, { taille: 15 })
    + renvoi(col - 4, 166, x + 30, 168) + texte(col, 162, m.annotCorps, { taille: 15 })
    + texte(col, 218, m.passage, { taille: 15, poids: 700, couleur: C.magenta })
    + etiquette(14, 280, [`De nuit : feu ${m.feu.nom}`, m.feu.rythme], { taille: 15, fond: C.mer, poids: 600 });
  return cadre({ titre: m.titre, desc: `${m.apparence} ${m.sens} De nuit : ${m.feu.description}`, w: 360, h: 320, corps });
}

/** Nom court affiché dans la fiche (le titre complet reste dans <title> et la légende). */
function nomCourt(t) {
  const c = t.replace(/^(Marque|Bouée) (de |d’)?/, '').replace(/ \(région [AB]\)/, '').replace(/ :.*$/, '');
  return c.charAt(0).toUpperCase() + c.slice(1);
}

function coupe(t, n) {
  const mots = t.split(' ');
  const lignes = [''];
  for (const mot of mots) {
    const cur = lignes[lignes.length - 1];
    if ((cur + ' ' + mot).trim().length > n && cur) lignes.push(mot);
    else lignes[lignes.length - 1] = (cur + ' ' + mot).trim();
  }
  return lignes;
}

// Petite marque (pour les scènes vues du dessus) : dessin en élévation réduit.
function miniMarque(cle, x, y, echelle = 0.3) {
  // La marque est dessinée avec sa ligne d'eau en y=250 ; on la ramène en (x, y).
  return `<g transform="translate(${x} ${y}) scale(${echelle}) translate(-180 -250)">${dessinerMarque(cle, 180)}</g>`;
}

// Bouée sphérique jaune (plages) vue de côté, petite.
const boueeJaune = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.jaune}" stroke="${C.noir}" stroke-width="1.4"/>`;
// Bouées jaunes du chenal traversier, vues de côté (arrêté du 27/03/1991, art. 2 et annexe I) :
// sans voyant ; c'est la bouée elle-même qui est cylindrique (à gauche) ou conique (à droite)
// pour un bateau venant du large. t = demi-largeur ; les bouées d'entrée sont plus grosses.
const boueeCylindre = (x, y, t = 5) => `<rect x="${x - t}" y="${y - 1.2 * t}" width="${2 * t}" height="${2.2 * t}" rx="1" fill="${C.jaune}" stroke="${C.noir}" stroke-width="1.4"/>`;
const boueeCone = (x, y, t = 5) => `<path d="M${x} ${y - 1.5 * t} L${x + 1.25 * t} ${y + t} L${x - 1.25 * t} ${y + t} Z" fill="${C.jaune}" stroke="${C.noir}" stroke-width="1.4" stroke-linejoin="round"/>`;

// Scènes ------------------------------------------------------------------
function sceneChenalEntree({ masque }) {
  const w = 360, h = 440;
  let s = `<rect width="${w}" height="${h}" fill="${C.merClaire}"/>`;
  // Port en haut : deux jetées
  s += `<path d="M0 0 H130 V70 H118 V22 H0 Z" fill="${C.terre}" stroke="${C.terreTrait}" stroke-width="2"/>`;
  s += `<path d="M360 0 H230 V70 H242 V22 H360 Z" fill="${C.terre}" stroke="${C.terreTrait}" stroke-width="2"/>`;
  if (!masque) s += texte(180, 22, 'Port', { taille: 16, poids: 700, ancre: 'middle' });
  // Bouées : rouges à gauche, vertes à droite (en montant vers le port)
  for (const [y] of [[150], [250], [350]]) {
    s += miniMarque('lateral-babord-a', 110, y);
    s += miniMarque('lateral-tribord-a', 250, y);
  }
  // Bateau qui entre et flèche du sens conventionnel
  s += place(180, 392, 0, coqueDessus({ l: 22, b: 9 }));
  s += fleche('M180 360 V96', { couleur: C.encre, ep: 3 });
  if (!masque) {
    s += etiquette(20, 410, ['Venant du large'], { taille: 14, fond: C.merClaire, poids: 600 });
    s += etiquette(8, 186, ['Rouge,', 'cylindre :', 'à bâbord'], { taille: 14, fond: C.merClaire, poids: 600 });
    s += etiquette(352, 186, ['Vert,', 'cône :', 'à tribord'], { taille: 14, fond: C.merClaire, poids: 600, ancre: 'end' });
    s += etiquette(192, 300, ['Sens', 'conventionnel'], { taille: 13, fond: C.merClaire });
    s += noteSchema(w, h);
  }
  return cadre({
    titre: masque ? 'Chenal à identifier' : 'Entrée d’un chenal en région A',
    desc: masque
      ? 'Vue du dessus d’un chenal menant à un port, en haut. Trois marques rouges à voyant cylindrique sur la gauche, trois marques vertes à voyant conique sur la droite. Un bateau arrive du large, en bas, et remonte vers le port.'
      : 'Vue du dessus. Un bateau arrive du large, en bas, et remonte le chenal vers le port, en haut : c’est le sens conventionnel du balisage. Il laisse les marques rouges à voyant cylindrique à sa gauche (bâbord) et les marques vertes à voyant conique à sa droite (tribord). En sortant du port, ce serait l’inverse.',
    w, h, corps: s, fond: null
  });
}

function sceneCardinales({ masque }) {
  const w = 360, h = 400, cx = 180, cy = 200;
  let s = `<rect width="${w}" height="${h}" fill="${C.merClaire}"/>`;
  // Quadrants : diagonales NE-SO et NO-SE
  s += ligne(cx - 150, cy - 150, cx + 150, cy + 150, C.vague, 1.5, 'stroke-dasharray="6 6"');
  s += ligne(cx + 150, cy - 150, cx - 150, cy + 150, C.vague, 1.5, 'stroke-dasharray="6 6"');
  // Danger central : roche
  s += `<g transform="translate(${cx} ${cy})"><circle r="30" fill="${C.merProfonde}" opacity="0.6"/><path d="M-18 10 L-9 -10 L-2 -3 L6 -16 L18 10 Z" fill="#8C7A5B" stroke="${C.encre}" stroke-width="1.5"/></g>`;
  if (!masque) s += etiquette(cx, cy + 50, 'Danger', { taille: 15, poids: 700, ancre: 'middle', fond: C.merClaire });
  const pos = [
    ['cardinal-n', cx, cy - 96, 'Nord', 'passer au nord', cx + 84, cy - 124],
    ['cardinal-e', cx + 112, cy + 18, 'Est', 'passer à l’est', cx + 112, cy + 46],
    ['cardinal-s', cx, cy + 132, 'Sud', 'passer au sud', cx, cy + 160],
    ['cardinal-o', cx - 112, cy + 18, 'Ouest', 'passer à l’ouest', cx - 112, cy + 46]
  ];
  for (const [cle, x, y, nom, conseil, tx, ty] of pos) {
    s += miniMarque(cle, x, y, 0.36);
    if (!masque) s += etiquette(tx, ty, [nom, conseil], { taille: 14, poids: 600, ancre: 'middle', fond: C.merClaire });
  }
  s += nord(36, 40);
  if (!masque) s += noteSchema(w, h);
  return cadre({
    titre: masque ? 'Cardinales autour d’un danger' : 'Les quatre cardinales autour d’un danger',
    desc: masque
      ? 'Vue d’ensemble, nord en haut : une roche au centre, entourée de quatre marques cardinales, une dans chaque quadrant (nord, est, sud, ouest).'
      : 'Vue d’ensemble, nord en haut. Un danger (une roche) est au centre. La cardinale Nord est placée au nord du danger : on passe au nord d’elle. La cardinale Est, à l’est : on passe à l’est. La cardinale Sud, au sud : on passe au sud. La cardinale Ouest, à l’ouest : on passe à l’ouest. Chaque cardinale indique le côté où se trouvent les eaux saines.',
    w, h, corps: s, fond: null
  });
}

function scenePlage({ masque }) {
  const w = 360, h = 440;
  let s = `<rect width="${w}" height="${h}" fill="${C.merClaire}"/>`;
  // Plage en bas
  s += `<path d="M0 372 Q90 360 180 368 T360 366 V440 H0 Z" fill="${C.terre}" stroke="${C.terreTrait}" stroke-width="2"/>`;
  // Limite des 300 m : bouées jaunes sphériques
  s += ligne(0, 110, 360, 110, C.encreDouce, 1.5, 'stroke-dasharray="4 7"');
  for (let x = 20; x <= 340; x += 40) if (x < 210 || x > 310) s += boueeJaune(x, 110);
  // Zone de baignade (à gauche)
  s += `<rect x="24" y="290" width="150" height="74" fill="none" stroke="${C.jaune}" stroke-width="2" stroke-dasharray="2 8"/>`;
  for (let x = 24; x <= 174; x += 30) s += boueeJaune(x, 290, 5.5);
  s += boueeJaune(24, 327, 5.5) + boueeJaune(174, 327, 5.5);
  // Chenal traversier (à droite) : bouées jaunes, entrée marquée côté large
  // Le bateau descend vers la plage : son bâbord est à droite de l’image. Cylindres jaunes à bâbord (x 294), cônes à tribord (x 236), sans voyant
  for (let y = 152; y <= 350; y += 40) { s += boueeCone(236, y, 4.5); s += boueeCylindre(294, y, 4.5); }
  // Entrée côté large : mêmes formes, plus grosses
  s += boueeCone(236, 112, 7.5) + boueeCylindre(294, 112, 7.5);
  s += place(265, 54, 180, coqueDessus({ l: 16, b: 7 }));
  s += fleche('M265 76 V172', { couleur: C.encre, ep: 2.5 });
  if (!masque) {
    s += etiquette(12, 96, 'Limite des 300 m', { taille: 15, poids: 700, fond: C.merClaire });
    s += etiquette(12, 150, ['Bande des 300 m :', 'vitesse limitée', 'à 5 nœuds', '(arrêtés des', 'préfets maritimes)'], { taille: 14, fond: C.merClaire });
    s += etiquette(26, 282, 'Zone de baignade', { taille: 14, poids: 700, fond: C.merClaire });
    s += etiquette(218, 240, ['Chenal', 'traversier'], { taille: 13, poids: 700, fond: C.merClaire, ancre: 'end' });
    s += etiquette(180, 412, 'Plage', { taille: 15, poids: 700, ancre: 'middle', fond: C.terre });
    s += noteSchema(w, h);
  }
  return cadre({
    titre: masque ? 'Balisage d’une plage' : 'Balisage d’une plage et bande des 300 m',
    desc: masque
      ? 'Vue du dessus d’une plage, en bas. Une ligne de bouées jaunes sphériques parallèle au rivage. Près du bord, à gauche, un rectangle délimité par de petites bouées jaunes. À droite, un couloir perpendiculaire au rivage bordé de bouées jaunes sans voyant : celles du côté droit de l’image sont cylindriques, celles du côté gauche de l’image coniques ; les deux bouées d’entrée, en haut côté large, sont plus grosses. Un bateau, en haut, descend vers la plage, étrave vers le bas.'
      : 'Vue du dessus d’une plage, en bas. Des bouées jaunes sphériques matérialisent la limite de la bande des 300 mètres, où la vitesse est limitée à 5 nœuds (arrêtés des préfets maritimes). Près du bord, une zone de baignade est délimitée par de petites bouées jaunes : les bateaux n’y entrent pas. À droite, un chenal traversier bordé de bouées jaunes sans voyant permet aux bateaux de rejoindre le rivage ou le large à petite vitesse : le bateau qui arrive du large, en haut, et descend vers la plage laisse les bouées cylindriques à sa gauche (bâbord, à droite de l’image) et les bouées coniques à sa droite (tribord). À l’entrée côté large, une bouée jaune cylindrique et une bouée jaune conique, plus grosses que les suivantes.',
    w, h, corps: s, fond: null
  });
}

function sceneChenalTraversier({ masque }) {
  const w = 360, h = 400;
  let s = `<rect width="${w}" height="${h}" fill="${C.merClaire}"/>`;
  s += `<path d="M0 340 Q120 330 180 336 T360 334 V400 H0 Z" fill="${C.terre}" stroke="${C.terreTrait}" stroke-width="2"/>`;
  // Couloir
  s += `<rect x="130" y="80" width="100" height="256" fill="${C.mer}" opacity="0.55"/>`;
  // Bateau venant du large (en haut) et descendant vers la plage : son bâbord est à droite de l’image.
  // Cylindres jaunes à bâbord (x 230), cônes jaunes à tribord (x 130), sans voyant (arrêté du 27/03/1991).
  // Espacement qui se resserre vers le rivage (facultatif dans la revue, non chiffré ici).
  for (const y of [150, 212, 260, 296, 320]) { s += boueeCone(130, y, 6); s += boueeCylindre(230, y, 6); }
  s += boueeCone(130, 80, 10) + boueeCylindre(230, 80, 10);
  s += place(180, 132, 180, coqueDessus({ l: 18, b: 8 }));
  s += fleche('M180 28 V100', { couleur: C.encre, ep: 2.5 });
  s += fleche('M180 160 V300', { couleur: C.encre, ep: 2.5, tirets: true });
  // Baigneurs hors du chenal
  for (const [x, y] of [[60, 300], [86, 316], [290, 306]]) s += `<circle cx="${x}" cy="${y}" r="5" fill="${C.encre}"/><path d="M${x - 9} ${y + 6} q4.5 -4 9 0 t9 0" fill="none" stroke="${C.encre}" stroke-width="1.6"/>`;
  if (!masque) {
    s += etiquette(114, 40, ['Entrée :', 'bouée jaune', 'conique'], { taille: 14, ancre: 'end', fond: C.merClaire, poids: 600 });
    s += etiquette(248, 40, ['Entrée :', 'bouée jaune', 'cylindrique'], { taille: 14, fond: C.merClaire, poids: 600 });
    s += etiquette(248, 176, ['Bouées', 'jaunes,', 'sans', 'voyant'], { taille: 14, fond: C.merClaire });
    s += etiquette(180, 240, 'Petite vitesse', { taille: 13, fond: C.mer, poids: 700, ancre: 'middle' });
    s += etiquette(16, 190, ['Baignade', 'interdite', 'dans le chenal'], { taille: 14, fond: C.merClaire });
    s += etiquette(180, 380, 'Plage', { taille: 15, poids: 700, ancre: 'middle', fond: C.terre });
    s += noteSchema(w, h);
  }
  return cadre({
    titre: masque ? 'Couloir vers une plage' : 'Chenal traversier',
    desc: masque
      ? 'Vue du dessus : un couloir perpendiculaire à la plage, en bas, bordé de bouées jaunes sans voyant. Les bouées du côté droit de l’image sont cylindriques, celles du côté gauche de l’image coniques ; les deux bouées d’entrée, en haut côté large, sont plus grosses. Un bateau, en haut, descend vers la plage, étrave vers le bas. Des baigneurs nagent de part et d’autre, hors du couloir.'
      : 'Vue du dessus d’un chenal traversier : un couloir perpendiculaire à la plage, bordé de bouées jaunes, qui permet de rejoindre le rivage ou d’en partir à travers la bande des 300 mètres. Les bouées n’ont pas de voyant. Le bateau qui arrive du large, en haut, et descend vers la plage laisse les bouées cylindriques à sa gauche (bâbord, à droite de l’image) et les bouées coniques à sa droite (tribord). À l’entrée côté large, une bouée jaune cylindrique et une bouée jaune conique, plus grosses que les suivantes. Le bateau y circule à petite vitesse, sans s’y arrêter ; la baignade y est interdite.',
    w, h, corps: s, fond: null
  });
}

export const entrees = {};
for (const cle of Object.keys(MARQUES)) {
  const m = MARQUES[cle];
  entrees[`bouee/${cle}`] = {
    titre: m.titre,
    alt: `${m.apparence} ${m.sens} De nuit : ${m.feu.description}`,
    altMasque: m.apparence,
    categorie: 'balisage',
    dessiner: (o) => marqueVisuel(cle, o)
  };
}
entrees['scene/chenal-entree'] = { titre: 'Entrée d’un chenal en région A', categorie: 'balisage', dessiner: sceneChenalEntree };
entrees['scene/cardinales-danger'] = { titre: 'Les quatre cardinales autour d’un danger', categorie: 'balisage', dessiner: sceneCardinales };
entrees['scene/plage-300m'] = { titre: 'Balisage d’une plage et bande des 300 m', categorie: 'balisage', dessiner: scenePlage }; // Conforme à la revue réglementaire § 3.4 (arrêté du 27/03/1991, art. 2 et annexe I)
entrees['scene/chenal-traversier'] = { titre: 'Chenal traversier', categorie: 'balisage', dessiner: sceneChenalTraversier }; // Idem § 3.4

// Demandes Mission 2 (docs/demandes/visuels.md) ------------------------------

/** Rythmes des feux sur une même échelle de 10 s. Séquences : [début, durée] des périodes de lumière, en secondes. */
const RYTHMES = [
  { nom: 'Fixe', code: 'F', on: [[0, 10]] },
  { nom: 'À éclats', code: 'Fl 5 s', on: [[0, 0.5], [5, 0.5]] },
  { nom: 'Éclats groupés 2', code: 'Fl(2) 5 s', on: [[0, 0.5], [1.5, 0.5], [5, 0.5], [6.5, 0.5]], periode: 5 },
  { nom: 'Scintillant', code: 'Q (≈ 60/min)', on: Array.from({ length: 10 }, (_, i) => [i, 0.3]) },
  { nom: 'Scintillant rapide', code: 'VQ (≈ 120/min)', on: Array.from({ length: 20 }, (_, i) => [i * 0.5, 0.15]) },
  { nom: 'Isophase', code: 'Iso 4 s', on: [[0, 2], [4, 2], [8, 2]] },
  { nom: 'À occultations', code: 'Oc 4 s', on: [[0, 3], [4, 3], [8, 2]] },
  { nom: 'Éclat long', code: 'LFl 10 s', on: [[0, 2]] }
];

function rythmesFeux({ masque }) {
  const w = 360, x0 = masque ? 44 : 138, x1 = 346, ech = (x1 - x0) / 10, lh = 38, top = 20;
  const h = top + RYTHMES.length * lh + 44;
  let s = '';
  RYTHMES.forEach((r, i) => {
    const y = top + i * lh;
    s += `<rect x="${x0}" y="${y + 6}" width="${x1 - x0}" height="16" fill="${C.blanc}" stroke="#8A99A6" stroke-width="1"/>`;
    for (const [d, l] of r.on) s += `<rect x="${(x0 + d * ech).toFixed(1)}" y="${y + 6}" width="${Math.max(l * ech, 2).toFixed(1)}" height="16" fill="${C.encre}"/>`;
    if (masque) s += texte(28, y + 19, String(i + 1), { taille: 15, poids: 700, ancre: 'middle' });
    else s += texte(14, y + 13, r.nom, { taille: 13.5, poids: 700 }) + texte(14, y + 28, r.code, { taille: 12, couleur: C.encreDouce });
    if (r.periode && !masque) {
      const xa = x0, xb = x0 + r.periode * ech, yb = y + 30;
      s += `<path d="M${xa} ${yb - 4} V${yb} H${xb} V${yb - 4}" fill="none" stroke="${C.magenta}" stroke-width="1.6"/>` + etiquette((xa + xb) / 2, yb + 3, 'période', { taille: 11, ancre: 'middle', couleur: C.magenta, fond: C.blanc });
    }
  });
  const ya = top + RYTHMES.length * lh + 4;
  s += ligne(x0, ya, x1, ya, C.encre, 1.5);
  for (let t = 0; t <= 10; t += 2) s += ligne(x0 + t * ech, ya, x0 + t * ech, ya + 5, C.encre, 1.5) + texte(x0 + t * ech, ya + 18, `${t} s`, { taille: 12, ancre: 'middle' });
  if (!masque) s += texte(14, h - 6, 'Noir = lumière, blanc = obscurité', { taille: 12, couleur: C.encreDouce });
  const lignesDesc = RYTHMES.map((r, i) => {
    const forme = { 'Fixe': 'lumière continue', 'À éclats': 'un bref éclat toutes les 5 secondes', 'Éclats groupés 2': 'deux brefs éclats rapprochés, répétés toutes les 5 secondes', 'Scintillant': 'environ un éclat par seconde', 'Scintillant rapide': 'environ deux éclats par seconde', 'Isophase': 'lumière et obscurité de même durée, 2 secondes chacune', 'À occultations': 'lumière plus longue que l’obscurité : 3 secondes allumé, 1 seconde éteint', 'Éclat long': 'un éclat d’au moins 2 secondes toutes les 10 secondes' }[r.nom];
    return masque ? `ligne ${i + 1} : ${forme}` : `${r.nom} (${r.code}) : ${forme}`;
  });
  return cadre({
    titre: masque ? 'Rythmes de feux à identifier' : 'Les rythmes des feux',
    desc: `Chronogrammes sur 10 secondes, une ligne par rythme, la lumière en noir et l’obscurité en blanc. ${lignesDesc.join(' ; ')}.`,
    w, h, corps: s, fond: C.blanc
  });
}

const vedette = (x, y, couleur) => `<g transform="translate(${x} ${y})"><path d="M-17 4 H15 L11 11 H-13 Z" fill="${couleur}"/><path d="M-8 4 V-3 H4 L8 4 Z" fill="${couleur}"/><path d="M-19 14 q4 -3 8 0 t8 0 t8 0 t8 0" fill="none" stroke="${couleur}" stroke-width="1.8"/></g>`;

function pictogrammePlage({ masque }) {
  const w = 360, h = masque ? 250 : 286;
  let s = merElevation(w, 196, h - 196);
  const bouee = (cx, panneau) => `${ligne(cx, 150, cx, 104, C.noir, 3)}${panneau}<circle cx="${cx}" cy="182" r="32" fill="${C.jaune}" stroke="${C.noir}" stroke-width="1.6"/><path d="M${cx - 40} 200 q10 -5 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#7FA9BD" stroke-width="2"/>`;
  // À gauche : autorisation (figure blanche sur fond bleu)
  s += bouee(96, `<rect x="62" y="38" width="68" height="68" rx="4" fill="${C.bleu}" stroke="${C.noir}" stroke-width="1.4"/>${vedette(96, 66, C.blanc)}`);
  // À droite : interdiction (figure noire sur blanc, bord et diagonale rouges)
  s += bouee(264, `<rect x="230" y="38" width="68" height="68" rx="4" fill="${C.blanc}" stroke="${C.rouge}" stroke-width="6"/>${vedette(264, 66, C.noir)}${ligne(236, 44, 292, 100, C.rouge, 6)}`);
  if (!masque) {
    s += etiquette(96, 252, 'Autorisé', { taille: 16, poids: 700, ancre: 'middle', fond: C.mer });
    s += etiquette(264, 252, 'Interdit', { taille: 16, poids: 700, ancre: 'middle', fond: C.mer });
    s += etiquette(180, 276, 'Ici : bateaux à moteur', { taille: 13, ancre: 'middle', fond: C.mer });
  }
  return cadre({
    titre: masque ? 'Pictogrammes sur bouées' : 'Pictogrammes de plage',
    desc: masque
      ? 'Deux bouées sphériques jaunes portent chacune un panneau carré : à gauche, un bateau à moteur blanc sur fond bleu ; à droite, un bateau à moteur noir sur fond blanc, avec un bord rouge et une barre diagonale rouge.'
      : 'Deux bouées sphériques jaunes portent chacune un panneau carré. À gauche, figure blanche sur fond bleu : l’activité représentée, ici les bateaux à moteur, est autorisée. À droite, figure noire sur fond blanc, bordé de rouge et barré d’une diagonale rouge : l’activité représentée est interdite.',
    w, h, corps: s, fond: C.ciel
  });
}

entrees['bouee/rythmes-feux'] = { titre: 'Les rythmes des feux', categorie: 'balisage', dessiner: rythmesFeux };
entrees['pictogramme/plage'] = { titre: 'Pictogrammes de plage', categorie: 'balisage', dessiner: pictogrammePlage };

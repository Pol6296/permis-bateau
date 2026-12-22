// Signaux sonores, portuaires, météo de jour, pavillons, détresse. Mission 3.
import { C, cadre, texte, etiquette, ligne, feu, merElevation } from './commun.js';

// Signaux sonores -------------------------------------------------------------
const BREF = 'b', LONG = 'l';
const SONORES = [
  { titre: 'Navires en vue l’un de l’autre' },
  { sons: [BREF], sens: ['Je viens sur tribord'] },
  { sons: [BREF, BREF], sens: ['Je viens sur bâbord'] },
  { sons: [BREF, BREF, BREF], sens: ['Je bats en arrière', '(machine arrière)'] },
  { sons: [BREF, BREF, BREF, BREF, BREF], sens: ['Je ne comprends pas vos', 'intentions (doute)'] },
  { sons: [LONG], sens: ['Approche d’un coude ou', 'd’un obstacle masquant la vue'] },
  { titre: 'Visibilité réduite (au moins toutes les 2 min)' },
  { sons: [LONG], sens: ['Navire à moteur', 'faisant route'] },
  { sons: [LONG, LONG], sens: ['Navire à moteur arrêté,', 'sans erre'] },
  { sons: [LONG, BREF, BREF], sens: ['Voilier, navire en pêche,', 'non maître, remorqueur…'] }
];

function sonores({ masque }) {
  const w = 360;
  let y = 36, s = '';
  if (!masque) s += texte(14, 24, 'Bref ≈ 1 s · Long : 4 à 6 s', { taille: 13, couleur: C.encreDouce });
  for (const r of SONORES) {
    if (r.titre) {
      if (masque) continue;
      y += 14;
      s += ligne(14, y + 4, w - 14, y + 4, C.encre, 2) + texte(14, y - 4, r.titre, { taille: 15, poids: 700 });
      y += 22;
      continue;
    }
    let x = 16;
    for (const son of r.sons) {
      const l = son === BREF ? 14 : 46;
      s += `<rect x="${x}" y="${y}" width="${l}" height="12" rx="6" fill="${C.encre}"/>`;
      x += l + 7;
    }
    if (!masque) s += texte(166, y + 4, r.sens, { taille: 14 });
    s += ligne(14, y + 30, w - 14, y + 30, '#D5DDE2', 1);
    y += 46;
  }
  const h = y + 6;
  return cadre({
    titre: masque ? 'Signaux sonores' : 'Signaux sonores de manœuvre et de brume',
    desc: masque
      ? 'Une liste de signaux sonores, dessinés en sons brefs (traits courts) et longs (traits longs) : un bref ; deux brefs ; trois brefs ; cinq brefs ; un long ; un long ; deux longs ; un long et deux brefs.'
      : 'Signaux sonores entre navires en vue l’un de l’autre : un son bref, je viens sur tribord ; deux brefs, je viens sur bâbord ; trois brefs, je bats en arrière ; au moins cinq brefs, je ne comprends pas vos intentions ; un son long, approche d’un coude ou d’un obstacle. Par visibilité réduite, au moins toutes les deux minutes : un long, navire à moteur faisant route ; deux longs, navire à moteur arrêté et sans erre ; un long suivi de deux brefs, voilier, navire en pêche, non maître de sa manœuvre, à capacité restreinte ou remorqueur. Un son bref dure environ une seconde, un son long de quatre à six secondes.',
    w, h, corps: s, fond: C.blanc
  });
}

// Signaux portuaires (feux superposés) ------------------------------------------
const PORT = {
  'port-danger': { feux: [C.feuRouge, C.feuRouge, C.feuRouge], eclats: true, titre: 'Signal portuaire : danger grave', sens: ['Tous les navires', 's’arrêtent ou', 'se déroutent'], desc: 'Trois feux rouges à éclats, superposés : danger grave, tous les navires s’arrêtent ou se déroutent.', apparence: 'Trois feux rouges superposés, à éclats (clignotants).' },
  'port-exemption': { feux: [C.feuRouge, C.feuRouge, C.feuRouge], exemption: true, titre: 'Signal portuaire : message d’exemption', sens: ['Feu jaune à gauche', 'du feu supérieur :', 'le message ne', 'concerne pas les', 'navires qui naviguent', 'hors du chenal', 'principal'], desc: 'Trois feux rouges fixes superposés (passage interdit), avec un feu jaune à gauche du feu supérieur : message d’exemption, les navires qui naviguent hors du chenal principal ne sont pas concernés par l’interdiction.', apparence: 'Trois feux rouges fixes superposés, et un feu jaune à gauche du feu du haut.' },
  'port-interdit': { feux: [C.feuRouge, C.feuRouge, C.feuRouge], titre: 'Signal portuaire : passage interdit', sens: ['Les navires ne', 'doivent pas passer'], desc: 'Trois feux rouges fixes (ou à occultations lentes), superposés : les navires ne doivent pas passer.', apparence: 'Trois feux rouges fixes, superposés.' },
  'port-sens-unique': { feux: [C.feuVert, C.feuVert, C.feuVert], titre: 'Signal portuaire : sens unique', sens: ['Passage autorisé,', 'trafic à sens', 'unique'], desc: 'Trois feux verts fixes, superposés : passage autorisé, trafic à sens unique.', apparence: 'Trois feux verts fixes, superposés.' },
  'port-double-sens': { feux: [C.feuVert, C.feuVert, C.feuBlanc], titre: 'Signal portuaire : double sens', sens: ['Passage autorisé,', 'trafic à double', 'sens'], desc: 'Deux feux verts au-dessus d’un feu blanc, fixes : passage autorisé, trafic à double sens.', apparence: 'Deux feux verts fixes au-dessus d’un feu blanc fixe.' },
  'port-autorisation': { feux: [C.feuVert, C.feuBlanc, C.feuVert], titre: 'Signal portuaire : sur autorisation', sens: ['Un navire ne passe', 'que s’il a reçu', 'une autorisation', 'spéciale'], desc: 'Un feu vert, un feu blanc, un feu vert, fixes et superposés : un navire ne passe que s’il a reçu une autorisation spéciale.', apparence: 'Un feu vert, un feu blanc, un feu vert, fixes et superposés.' }
};

function portuaire(cle, { masque }) {
  const p = PORT[cle];
  const w = 360, h = 300, x = masque ? 180 : 96;
  let s = `<rect width="${w}" height="${h}" fill="${C.ciel}"/>`;
  s += `<rect x="${x - 34}" y="30" width="68" height="214" rx="6" fill="${C.nuit}"/>${ligne(x, 244, x, 290, C.encre, 5)}`;
  if (p.exemption) s += `<rect x="${x - 74}" y="46" width="44" height="52" rx="6" fill="${C.nuit}"/>${feu(x - 52, 72, C.feuJaune, 10)}`;
  p.feux.forEach((c, i) => {
    const y = 72 + i * 64;
    s += feu(x, y, c, 11);
    if (p.eclats) for (const a of [-60, -20, 20, 60]) {
      const r = (a * Math.PI) / 180;
      s += ligne(x + Math.cos(r) * 22, y + Math.sin(r) * 22, x + Math.cos(r) * 30, y + Math.sin(r) * 30, C.feuJaune, 2.4);
      s += ligne(x - Math.cos(r) * 22, y + Math.sin(r) * 22, x - Math.cos(r) * 30, y + Math.sin(r) * 30, C.feuJaune, 2.4);
    }
  });
  if (!masque) {
    s += texte(162, 56, p.titre.replace('Signal portuaire : ', '').replace(/^./, (c) => c.toUpperCase()), { taille: 17, poids: 700 });
    s += texte(162, 90, p.sens, { taille: 15 });
    s += texte(162, 230, p.eclats ? ['Feux à éclats', '(clignotants)'] : ['Feux fixes'], { taille: 14, couleur: C.encreDouce, italique: true });
  }
  return cadre({ titre: masque ? 'Signal portuaire à identifier' : p.titre, desc: masque ? p.apparence : p.desc, w, h, corps: s, fond: null });
}

// Signaux internationaux d'avis de tempête (Shom, ouvrage 3, § 2.3.2 ; faits-clés G8)
const AVIS_TEMPETE = [
  { jour: ['boule'], nuit: ['blanc', 'vert'], sens: ['Vent fort', 'force 6 à 7'], jourTxt: 'une boule noire', nuitTxt: 'un feu blanc au-dessus d’un feu vert', signif: 'vent fort, force 6 à 7 Beaufort' },
  { jour: ['cone-haut'], nuit: ['rouge', 'rouge'], sens: ['Coup de vent (≥ 8)', 'débutant au NW'], jourTxt: 'un cône noir pointe en haut', nuitTxt: 'deux feux rouges superposés', signif: 'coup de vent (force 8 ou plus) débutant au nord-ouest' },
  { jour: ['cone-bas'], nuit: ['blanc', 'blanc'], sens: ['Coup de vent (≥ 8)', 'débutant au SW'], jourTxt: 'un cône noir pointe en bas', nuitTxt: 'deux feux blancs superposés', signif: 'coup de vent débutant au sud-ouest' },
  { jour: ['cone-haut', 'cone-haut'], nuit: ['rouge', 'blanc'], sens: ['Coup de vent (≥ 8)', 'débutant au NE'], jourTxt: 'deux cônes noirs pointes en haut', nuitTxt: 'un feu rouge au-dessus d’un feu blanc', signif: 'coup de vent débutant au nord-est' },
  { jour: ['cone-bas', 'cone-bas'], nuit: ['blanc', 'rouge'], sens: ['Coup de vent (≥ 8)', 'débutant au SE'], jourTxt: 'deux cônes noirs pointes en bas', nuitTxt: 'un feu blanc au-dessus d’un feu rouge', signif: 'coup de vent débutant au sud-est' },
  { jour: ['croix'], nuit: ['rouge', 'vert', 'rouge'], sens: ['Ouragan', '(force 12)'], jourTxt: 'une croix noire', nuitTxt: 'feux rouge, vert, rouge superposés', signif: 'ouragan, force 12' }
];

function formeJour(f, x, y) {
  const n = C.noir;
  if (f === 'boule') return `<circle cx="${x}" cy="${y}" r="13" fill="${n}"/>`;
  if (f === 'cone-haut') return `<path d="M${x} ${y - 14} L${x + 15} ${y + 12} L${x - 15} ${y + 12} Z" fill="${n}"/>`;
  if (f === 'cone-bas') return `<path d="M${x} ${y + 14} L${x + 15} ${y - 12} L${x - 15} ${y - 12} Z" fill="${n}"/>`;
  return `<path d="M${x - 13} ${y - 13} L${x + 13} ${y + 13} M${x + 13} ${y - 13} L${x - 13} ${y + 13}" stroke="${n}" stroke-width="7" stroke-linecap="butt"/>`;
}
const COUL_NUIT = () => ({ blanc: C.feuBlanc, rouge: C.feuRouge, vert: C.feuVert });

function signauxTempete(mode, { masque }) {
  const nuit = mode === 'nuit';
  if (nuit && masque) {
    // Demande Mission 2 : en variante masquée, une seule colonne (rouge sur rouge), sans étiquette.
    const w = 360, h = 220;
    const corps = `<rect width="${w}" height="${h}" fill="${C.nuit}"/>${ligne(180, 30, 180, 200, '#5B6B78', 2)}${feu(180, 70, C.feuRouge, 10)}${feu(180, 110, C.feuRouge, 10)}`;
    return cadre({ titre: 'Signal de nuit à identifier', desc: 'De nuit, sur un mât de sémaphore : deux feux rouges superposés.', w, h, corps, fond: null });
  }
  const w = 360, hc = 150, h = 3 * hc + (masque ? 10 : 40);
  let s = nuit ? `<rect width="${w}" height="${h}" fill="${C.nuit}"/>` : '';
  AVIS_TEMPETE.forEach((a, i) => {
    const cx = 90 + (i % 2) * 180, top = 18 + Math.floor(i / 2) * hc;
    s += ligne(cx, top, cx, top + 104, nuit ? '#5B6B78' : C.encreDouce, 2);
    if (nuit) a.nuit.forEach((c, k) => { s += feu(cx, top + 22 + k * 30, COUL_NUIT()[c], 8); });
    else a.jour.forEach((f, k) => { s += formeJour(f, cx, top + 26 + k * 38); });
    if (!masque) s += texte(cx, top + 124, a.sens, { taille: 14, ancre: 'middle', couleur: nuit ? C.nuitTexte : C.encre, poids: 600 });
  });
  if (!masque) s += texte(14, h - 14, 'Shom, ouvrage 3 · signaux hissés par les sémaphores', { taille: 12, couleur: nuit ? C.nuitTexte : C.encreDouce });
  const liste = AVIS_TEMPETE.map((a) => `${nuit ? a.nuitTxt : a.jourTxt}${masque ? '' : ` : ${a.signif}`}`).join(' ; ');
  return cadre({
    titre: masque ? `Signaux ${nuit ? 'de nuit' : 'de jour'} à identifier` : `Signaux d’avis de tempête, ${nuit ? 'de nuit' : 'de jour'}`,
    desc: (masque ? `Six signaux ${nuit ? 'lumineux' : 'hissés en haut d’un mât'} : ` : `Signaux internationaux d’avis de tempête ${nuit ? 'de nuit' : 'de jour'}, hissés par les sémaphores : `) + liste + '.',
    w, h, corps: s, fond: nuit ? null : C.ciel
  });
}

// Feu d'avis de vent fort pour plaisanciers (Shom, ouvrage 3, § 2.3.1 ; faits-clés G7)
function ventFort({ masque }) {
  const w = 360, h = masque ? 250 : 300;
  const etats = [
    { mode: 'eteint', l: ['Éteint :', 'vent < 6'] },
    { mode: 'discontinu', l: ['Scintillant', 'discontinu :', '> 6 prévu', 'dans les 6 h'] },
    { mode: 'continu', l: ['Scintillant', 'continu :', '≥ 6, ou prévu', 'dans les 3 h'] }
  ];
  let s = '';
  etats.forEach((e, i) => {
    const cx = 64 + i * 116, top = 34;
    s += ligne(cx, top + 26, cx, top + 120, C.encreDouce, 3);
    const allume = e.mode !== 'eteint';
    s += `<rect x="${cx - 13}" y="${top}" width="26" height="30" rx="5" fill="${allume ? C.feuBlanc : '#C9D3DA'}" stroke="${C.encre}" stroke-width="1.6"/>`;
    if (allume) for (const a of [-165, -125, -55, -15, 15, 165]) {
      const r = (a * Math.PI) / 180;
      s += ligne((cx + Math.cos(r) * 21).toFixed(1), (top + 15 + Math.sin(r) * 21).toFixed(1), (cx + Math.cos(r) * 29).toFixed(1), (top + 15 + Math.sin(r) * 29).toFixed(1), '#7A4A00', 2);
    }
    // Chronogramme sur 16 s : trait = lumière scintillante
    const x0 = cx - 48, y0 = top + 142, larg = 96;
    s += `<rect x="${x0}" y="${y0}" width="${larg}" height="14" fill="#E2EDF1" stroke="${C.encreDouce}" stroke-width="1"/>`;
    if (e.mode === 'continu') for (let k = 0; k < 32; k++) s += `<rect x="${(x0 + k * 3).toFixed(1)}" y="${y0 + 2}" width="1.6" height="10" fill="${C.encre}"/>`;
    if (e.mode === 'discontinu') for (let p = 0; p < 2; p++) for (let k = 0; k < 8; k++) s += `<rect x="${(x0 + p * 48 + k * 3).toFixed(1)}" y="${y0 + 2}" width="1.6" height="10" fill="${C.encre}"/>`;
    if (!masque) s += texte(cx, y0 + 34, e.l, { taille: 13.5, ancre: 'middle', poids: 600 });
  });
  if (!masque) {
    s += texte(14, 22, 'De jour seulement · force du vent en Beaufort', { taille: 13, couleur: C.encreDouce });
    // faits-clés G7 : « période 8 s », sans découpage allumé/éteint chiffré.
    s += texte(14, h - 8, 'Chronogramme sur 16 s (période 8 s)', { taille: 12, couleur: C.encreDouce });
  }
  return cadre({
    titre: masque ? 'Feu de port à identifier' : 'Feu d’avis de vent fort (3 états)',
    desc: masque
      ? 'Trois mâts portant chacun une lanterne blanche : la première est éteinte ; la deuxième scintille, s’éteint, puis recommence, toutes les 8 secondes ; la troisième scintille sans interruption.'
      : 'Feu d’avis de vent fort pour les plaisanciers, montré de jour seulement dans certains ports. Éteint : vent inférieur à force 6 et pas de force 6 prévue dans les 6 heures. Blanc scintillant discontinu (période 8 secondes) : vent supérieur à force 6 prévu dans les 6 heures. Blanc scintillant continu : vent de force 6 ou plus, ou prévu dans les 3 heures.',
    w, h, corps: s, fond: C.ciel
  });
}

// Pavillons ---------------------------------------------------------------------
function pavillonAlpha({ masque }) {
  const w = 360, h = 260;
  let s = ligne(60, 20, 60, masque ? 240 : 170, C.encre, 5);
  s += `<path d="M62 30 H140 V150 H62 Z" fill="${C.blanc}" stroke="${C.encre}" stroke-width="1.6"/>`;
  s += `<path d="M140 30 H250 L206 90 L250 150 H140 Z" fill="#1E4FA0" stroke="${C.encre}" stroke-width="1.6"/>`;
  if (!masque) {
    s += texte(62, 186, 'Pavillon A (Alpha)', { taille: 17, poids: 700 });
    s += texte(62, 210, ['Plongeurs en immersion : tenez-vous', 'à distance, à petite vitesse.', 'Réplique rigide d’au moins 1 m (règle 27 e).'], { taille: 14 });
  }
  return cadre({
    titre: masque ? 'Pavillon à identifier' : 'Pavillon Alpha',
    desc: masque ? 'Un pavillon blanc côté mât et bleu côté flottant, découpé en queue d’hirondelle (une encoche en V au bout).' : 'Pavillon A (Alpha) du code international : blanc côté mât, bleu côté flottant, découpé en queue d’hirondelle. Il signale des plongeurs en immersion : on s’en tient à distance et on passe à petite vitesse. Le navire qui le montre en arbore une réplique rigide d’au moins 1 mètre de haut (RIPAM, règle 27 e).',
    w, h, corps: s, fond: C.ciel
  });
}

function pavillonPlongee({ masque }) {
  const w = 360, h = masque ? 300 : 360;
  let s = merElevation(w, 220, h - 220) + '<g transform="translate(30 50)">';
  s += `<path d="M120 178 Q150 160 180 178 Q150 196 120 178Z" fill="${C.jaune}" stroke="${C.noir}" stroke-width="1.5"/>${ligne(150, 170, 150, 50, C.encre, 3)}`;
  s += `<rect x="152" y="54" width="96" height="66" fill="#D32F2F" stroke="${C.encre}" stroke-width="1.5"/><path d="M152 54 L248 120" stroke="${C.blanc}" stroke-width="14" stroke-linecap="butt"/><rect x="152" y="54" width="96" height="66" fill="none" stroke="${C.encre}" stroke-width="1.5"/>`;
  for (const [x, y, r] of [[210, 206, 4], [222, 196, 3], [214, 186, 2.5], [232, 214, 3.5]]) s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.blanc}" stroke-width="1.6"/>`;
  s += '</g>';
  if (!masque) {
    s += texte(14, 26, ['Pavillon rouge à diagonale blanche :', 'des plongeurs sont sous l’eau'], { taille: 15, poids: 700 });
    // Encadré (revue réglementaire § 3.2 et § 3.4 : arrêtés des trois préfets maritimes)
    s += `<rect x="12" y="282" width="336" height="66" rx="6" fill="${C.blanc}" stroke="${C.encre}" stroke-width="1.5"/>`;
    s += texte(24, 306, ['Exigé par les préfets maritimes :', 'restez à plus de 100 m, à vitesse réduite.'], { taille: 14, poids: 600 });
  }
  return cadre({
    titre: masque ? 'Pavillon à identifier' : 'Pavillon rouge à diagonale blanche : des plongeurs sont sous l’eau',
    desc: masque ? 'Une petite bouée jaune porte un pavillon rouge barré d’une diagonale blanche ; des bulles remontent à côté.' : 'Une bouée porte un pavillon rouge barré d’une diagonale blanche ; des bulles remontent à côté. Ce pavillon, exigé par les arrêtés des préfets maritimes, signale des plongeurs ou un chasseur sous-marin : on se tient à plus de 100 m, à vitesse réduite. Le bateau qui soutient les plongeurs arbore en plus le pavillon A (Alpha).',
    w, h, corps: s, fond: C.ciel
  });
}

// Signaux de détresse -------------------------------------------------------------
function detresse({ masque }) {
  const w = 360, rangs = 4, hc = 128, h = rangs * hc + 10;
  const cases = [
    { p: (x, y) => `${ligne(x, y + 64, x, y + 20, C.encreDouce, 1.5, 'stroke-dasharray="3 4"')}<path d="M${x - 14} ${y + 16} Q${x} ${y - 4} ${x + 14} ${y + 16}" fill="none" stroke="${C.encre}" stroke-width="1.6"/>${ligne(x - 14, y + 16, x, y + 30, C.encre, 1)}${ligne(x + 14, y + 16, x, y + 30, C.encre, 1)}${feu(x, y + 34, C.rouge, 6)}`, l: ['Fusée à parachute', 'rouge'] },
    { p: (x, y) => `<rect x="${x - 5}" y="${y + 30}" width="10" height="34" rx="2" fill="${C.encre}"/>${feu(x, y + 24, C.rouge, 9)}`, l: ['Feu à main', 'rouge'] },
    { p: (x, y) => `<rect x="${x - 7}" y="${y + 44}" width="14" height="20" rx="2" fill="${C.encre}"/><path d="M${x} ${y + 44} C${x - 20} ${y + 30} ${x + 18} ${y + 22} ${x - 4} ${y + 6} C${x + 22} ${y + 14} ${x + 10} ${y + 36} ${x + 4} ${y + 44}Z" fill="#F28C28"/>`, l: ['Fumigène orange', '(de jour)'] },
    { p: (x, y) => `<circle cx="${x}" cy="${y + 30}" r="7" fill="${C.encre}"/>${ligne(x, y + 37, x, y + 62, C.encre, 4)}${ligne(x, y + 42, x - 22, y + 18, C.encre, 3.5)}${ligne(x, y + 42, x + 22, y + 18, C.encre, 3.5)}<path d="M${x - 30} ${y + 30} q-4 10 0 20 M${x + 30} ${y + 30} q4 10 0 20" fill="none" stroke="${C.encreDouce}" stroke-width="1.6"/>`, l: ['Bras écartés, levés et', 'abaissés lentement'] },
    { p: (x, y) => `<rect x="${x - 13}" y="${y + 12}" width="26" height="50" rx="5" fill="${C.encre}"/>${ligne(x + 6, y + 12, x + 6, y - 2, C.encre, 3)}<rect x="${x - 8}" y="${y + 18}" width="16" height="10" fill="${C.merClaire}"/><circle cx="${x}" cy="${y + 46}" r="5" fill="${C.rouge}"/>`, l: ['VHF : « MAYDAY » sur le', 'canal 16 ; ASN canal 70'] },
    { p: (x, y) => `<path d="M${x - 24} ${y + 30} h10 l18 -12 v34 l-18 -12 h-10z" fill="${C.encre}"/><path d="M${x + 12} ${y + 24} q8 11 0 22 M${x + 20} ${y + 18} q12 17 0 34" fill="none" stroke="${C.encre}" stroke-width="2"/>`, l: ['Son continu d’un', 'appareil sonore'] },
    { p: (x, y) => {
      let d = `<rect x="${x - 22}" y="${y}" width="44" height="30" fill="${C.blanc}" stroke="${C.encre}" stroke-width="1.2"/>`;
      // Pavillon N : damier bleu et blanc de 4 × 4 cases
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) d += `<rect x="${x - 22 + i * 11}" y="${y + j * 7.5}" width="11" height="7.5" fill="#1E4FA0"/>`;
      d += `<rect x="${x - 22}" y="${y + 34}" width="44" height="30" fill="#1E4FA0"/><rect x="${x - 22}" y="${y + 40}" width="44" height="5" fill="${C.blanc}"/><rect x="${x - 22}" y="${y + 46.5}" width="44" height="5" fill="#D32F2F"/><rect x="${x - 22}" y="${y + 53}" width="44" height="5" fill="${C.blanc}"/><rect x="${x - 22}" y="${y + 34}" width="44" height="30" fill="none" stroke="${C.encre}" stroke-width="1.2"/>`;
      return d;
    }, l: ['Pavillons N', 'au-dessus de C'] },
    { p: (x, y) => `${[0, 1, 2].map((i) => `<circle cx="${x - 72 + i * 10}" cy="${y + 34}" r="3.5" fill="${C.encre}"/>`).join('')}${[0, 1, 2].map((i) => `<rect x="${x - 40 + i * 27}" y="${y + 31}" width="21" height="6" rx="3" fill="${C.encre}"/>`).join('')}${[0, 1, 2].map((i) => `<circle cx="${x + 48 + i * 10}" cy="${y + 34}" r="3.5" fill="${C.encre}"/>`).join('')}`, l: ['SOS en morse', '(lumière ou son)'] }
  ];
  let s = '';
  cases.forEach((c, i) => {
    const cx = 90 + (i % 2) * 180, top = 14 + Math.floor(i / 2) * hc;
    s += c.p(cx, top);
    if (!masque) s += texte(cx, top + 88, c.l, { taille: 14, ancre: 'middle' });
    if (i % 2 === 0) s += ligne(180, top - 4, 180, top + hc - 12, '#D5DDE2', 1);
  });
  return cadre({
    titre: masque ? 'Signaux à identifier' : 'Signaux de détresse',
    desc: masque
      ? 'Huit signaux : une fusée rouge descendant sous un parachute ; un feu rouge tenu à la main ; une fumée orange ; une personne levant et abaissant les bras écartés ; une radio VHF avec un bouton rouge ; un haut-parleur émettant un son ; deux pavillons superposés, un à damier bleu et blanc au-dessus d’un bleu à bandes blanche et rouge ; une suite de trois points, trois traits, trois points.'
      : 'Signaux de détresse : fusée à parachute rouge ; feu à main rouge ; fumigène orange, de jour ; bras tendus de chaque côté, levés et abaissés lentement et de façon répétée ; appel « MAYDAY » à la VHF sur le canal 16, ou alerte ASN (appel sélectif numérique) par le bouton de détresse, sur le canal 70 ; son continu d’un appareil sonore ; pavillons N au-dessus de C du code international ; SOS en morse, par la lumière ou le son.',
    w, h, corps: s, fond: C.blanc
  });
}

export const entrees = {
  'signaux/sonores': { titre: 'Signaux sonores de manœuvre et de brume', categorie: 'signaux', dessiner: sonores },
  'signaux/meteo-jour': { titre: 'Signaux d’avis de tempête, de jour', categorie: 'signaux', dessiner: (o) => signauxTempete('jour', o) },
  'signaux/vent-fort': { titre: 'Feu d’avis de vent fort (3 états)', categorie: 'signaux', dessiner: ventFort },
  'signaux/meteo-nuit': { titre: 'Signaux d’avis de tempête, de nuit', categorie: 'signaux', dessiner: (o) => signauxTempete('nuit', o) },
  'pavillon/alpha': { titre: 'Pavillon Alpha', categorie: 'signaux', dessiner: pavillonAlpha },
  // Arbitrage Mission 1 (revue réglementaire § 3.2 et § 3.4) : exigé par les arrêtés des trois préfets maritimes.
  'pavillon/plongee': { titre: 'Pavillon rouge à diagonale blanche : des plongeurs sont sous l’eau', categorie: 'signaux', dessiner: pavillonPlongee },
  'signaux/detresse': { titre: 'Signaux de détresse', categorie: 'signaux', dessiner: detresse }
};
for (const [cle, p] of Object.entries(PORT)) {
  entrees[`signaux/${cle}`] = { titre: p.titre, alt: p.desc, altMasque: p.apparence, categorie: 'signaux', dessiner: (o) => portuaire(cle, o) };
}

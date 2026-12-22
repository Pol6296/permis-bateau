// Schémas originaux et volontairement simplifiés, pour l'apprentissage.
// Aucun de ces schémas n'est une carte marine ni une prédiction réelle.
const ink = '#163743';
const blue = '#256277';
const red = '#bc3537';
const green = '#087453';
const yellow = '#f1c344';
const black = '#202726';
const white = '#fffefa';
const water = '#e0edeb';
const rule = '#a4bfbc';

const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const label = (x, y, value, size = 17, color = ink, anchor = 'middle', weight = 500) => `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${esc(value)}</text>`;
const line = (x1, y1, x2, y2, stroke = ink, width = 2, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`;
const frame = (title, description, body, w = 360, h = 235) => ({
  title,
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(description)}" font-family="Arial, sans-serif" stroke-linejoin="round"><title>${esc(title)}</title><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="10" fill="${water}"/>${body}</svg>`,
});

const surface = (y = 190, x = 70, end = 290) => `${line(x, y, end, y, rule)}${line(x + 24, y + 8, end - 24, y + 8, rule)}`;
const arrow = (x1, y1, x2, y2, color = blue, width = 3, dashed = false) => {
  const theta = Math.atan2(y2 - y1, x2 - x1);
  const ox = Math.cos(theta) * 11;
  const oy = Math.sin(theta) * 11;
  const px = -Math.sin(theta) * 6;
  const py = Math.cos(theta) * 6;
  return `${line(x1, y1, x2, y2, color, width, dashed ? 'stroke-dasharray="7 6"' : '')}<path d="M${x2} ${y2} L${x2 - ox + px} ${y2 - oy + py} L${x2 - ox - px} ${y2 - oy - py} Z" fill="${color}"/>`;
};
const triangle = (x, y, direction, color = black) => direction === 'up'
  ? `<path d="M${x} ${y - 11} l-13 22 h26 z" fill="${color}" stroke="${black}" stroke-width="1.3"/>`
  : `<path d="M${x} ${y + 11} l-13 -22 h26 z" fill="${color}" stroke="${black}" stroke-width="1.3"/>`;
const cardinals = {
  nord: {name: 'Nord', top: ['up', 'up'], bands: [black, yellow], wording: 'Deux pointes vers le haut, noir sur jaune.', light: 'Blanc : Q ou VQ continu', safe: 'Passer au nord'},
  est: {name: 'Est', top: ['up', 'down'], bands: [black, yellow, black], wording: 'Pointes opposées, noir–jaune–noir.', light: 'Blanc : Q(3) 10 s ou VQ(3) 5 s', safe: 'Passer à l’est'},
  sud: {name: 'Sud', top: ['down', 'down'], bands: [yellow, black], wording: 'Deux pointes vers le bas, jaune sur noir.', light: 'Blanc : Q(6)+LFl 15 s ou VQ(6)+LFl 10 s', safe: 'Passer au sud'},
  ouest: {name: 'Ouest', top: ['down', 'up'], bands: [yellow, black, yellow], wording: 'Pointes rapprochées, jaune–noir–jaune.', light: 'Blanc : Q(9) 15 s ou VQ(9) 10 s', safe: 'Passer à l’ouest'},
};
function cardinalShape(c, x = 180, y = 31, scale = 1) {
  const height = 68 / c.bands.length;
  const strips = c.bands.map((fill, i) => `<rect x="-20" y="${75 + i * height}" width="40" height="${height + .2}" fill="${fill}"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${scale})">${line(0, 0, 0, 73, black, 3)}${triangle(0, 16, c.top[0])}${triangle(0, 42, c.top[1])}<rect x="-14" y="63" width="28" height="12" fill="${black}" rx="3"/>${strips}<rect x="-20" y="75" width="40" height="68" fill="none" stroke="${black}" stroke-width="1.8"/><path d="M-30 143 h60 l7 13 h-74 z" fill="${c.bands.at(-1)}" stroke="${black}" stroke-width="1.5"/></g>`;
}
function cardinalVisual(c, question = false) {
  return frame(question ? 'Marque à identifier' : `Cardinale ${c.name}`,
    `${c.wording}${question ? '' : ` ${c.safe}. ${c.light}.`}`,
    surface() + cardinalShape(c) + (question ? '' : `${label(180, 218, c.safe, 21, ink, 'middle', 700)}${label(180, 244, c.light, 12.5)}`), 360, question ? 210 : 260);
}

const lateral = {
  babord: {title: 'Marque latérale bâbord', color: red, shape: 'cylinder', side: 'gauche', wording: 'Corps rouge et voyant cylindrique rouge.'},
  tribord: {title: 'Marque latérale tribord', color: green, shape: 'cone', side: 'droite', wording: 'Corps vert et voyant conique vert, pointe en haut.'},
};
function lateralShape(c, x, y = 30, scale = 1) {
  const top = c.shape === 'cylinder' ? `<rect x="-17" y="0" width="34" height="26" fill="${c.color}" stroke="${black}" stroke-width="1.5"/><ellipse cx="0" cy="0" rx="17" ry="4" fill="${c.color}" stroke="${black}" stroke-width="1.5"/>` : triangle(0, 13, 'up', c.color);
  const body = c.shape === 'cylinder' ? `<rect x="-26" y="80" width="52" height="58" rx="3" fill="${c.color}" stroke="${black}" stroke-width="1.5"/>` : `<path d="M0 68 L-28 138 H28 Z" fill="${c.color}" stroke="${black}" stroke-width="1.5"/>`;
  return `<g transform="translate(${x} ${y}) scale(${scale})">${line(0, 0, 0, 81, black, 4)}${top}<rect x="-10" y="39" width="20" height="14" rx="2" fill="${c.color}" stroke="${black}" stroke-width="1.5"/>${body}<path d="M-33 138 h66 l7 14 h-80 z" fill="${c.color}" stroke="${black}" stroke-width="1.5"/></g>`;
}
function lateralVisual(c, question = false) {
  return frame(question ? 'Marque à identifier' : c.title,
    `${c.wording}${question ? '' : ` En région A, elle est laissée à ${c.side} en suivant le sens conventionnel de balisage.`}`,
    surface() + lateralShape(c, 180) + (question ? '' : `${label(180, 218, `À ${c.side} dans le sens conventionnel`, 16, ink, 'middle', 700)}${label(180, 242, 'Région de balisage A')}`), 360, question ? 210 : 260);
}

const marks = {
  'danger-isole': { title: 'Danger isolé', wording: 'Marque noire à large bande rouge horizontale, surmontée de deux sphères noires.', hint: 'Danger à proximité immédiate', light: 'Feu blanc à deux éclats groupés', shape: `<circle cx="0" cy="12" r="12" fill="${black}"/><circle cx="0" cy="41" r="12" fill="${black}"/><rect x="-22" y="72" width="44" height="70" rx="2" fill="${black}"/><rect x="-22" y="97" width="44" height="22" fill="${red}"/>`},
  'eaux-saines': { title: 'Eaux saines', wording: 'Marque à bandes verticales rouges et blanches, surmontée d’une sphère rouge.', hint: 'Eaux navigables tout autour', light: 'Feu blanc (p. ex. Morse A)', shape: `<circle cx="0" cy="18" r="14" fill="${red}" stroke="${black}" stroke-width="1.5"/><rect x="-26" y="72" width="52" height="70" rx="2" fill="${white}"/><path d="M-26 72 h10 v70 h-10 z M-5 72 h10 v70 h-10 z M16 72 h10 v70 h-10 z" fill="${red}"/><rect x="-26" y="72" width="52" height="70" fill="none" stroke="${black}" stroke-width="1.4"/>`},
  'marque-speciale': { title: 'Marque spéciale', wording: 'Marque jaune portant une croix de Saint-André jaune (X).', hint: 'Zone ou usage particulier', light: 'Feu jaune si elle est lumineuse', shape: `<path d="M-14 3 l28 28 M14 3 l-28 28" stroke="${black}" stroke-width="9" stroke-linecap="square"/><path d="M-14 3 l28 28 M14 3 l-28 28" stroke="${yellow}" stroke-width="6" stroke-linecap="square"/><rect x="-25" y="72" width="50" height="70" rx="9" fill="${yellow}" stroke="${black}" stroke-width="1.5"/>`},
};
function markVisual(m, question = false) {
  return frame(question ? 'Marque à identifier' : m.title, `${m.wording}${question ? '' : ` ${m.hint}. ${m.light}.`}`,
    surface() + `<g transform="translate(180 30)">${line(0, 8, 0, 73, black, 3)}${m.shape}</g>` + (question ? '' : `${label(180, 215, m.hint, 18, ink, 'middle', 700)}${label(180, 241, m.light, 15)}`), 360, question ? 210 : 260);
}

function boat(x, y, rotation = 0, name = '') {
  return `<g transform="translate(${x} ${y}) rotate(${rotation})"><path d="M0 -34 C-11 -24 -16 -12 -16 22 Q0 32 16 22 C16 -12 11 -24 0 -34Z" fill="#fffefa" stroke="${ink}" stroke-width="2.3"/><path d="M-8 -2 Q0 -11 8 -2 V14 H-8 Z" fill="#b7d1d1" stroke="${ink}" stroke-width="1.5"/>${name && label(0, 8, name, 12, ink, 'middle', 700)}</g>`;
}
function obstacle(x, y) {
  return `<g transform="translate(${x} ${y})"><path d="M-24 18 L-13 -8 L-4 0 L6 -22 L22 18 Z" fill="#a48761" stroke="${ink}" stroke-width="1.4"/>${line(-30, 18, 30, 18, blue)}</g>`;
}
const visualEntries = {};
for (const [direction, details] of Object.entries(cardinals)) {
  visualEntries[`cardinal-${direction}`] = cardinalVisual(details);
  visualEntries[`question-cardinal-${direction}`] = cardinalVisual(details, true);
}
for (const [side, details] of Object.entries(lateral)) {
  visualEntries[`lateral-${side}`] = lateralVisual(details);
  visualEntries[`question-lateral-${side}`] = lateralVisual(details, true);
}
for (const [name, details] of Object.entries(marks)) {
  visualEntries[name] = markVisual(details);
  visualEntries[`question-${name}`] = markVisual(details, true);
}

visualEntries.cardinales = frame('Les quatre cardinales', 'Le danger est au centre. Les cardinales indiquent les eaux saines dans leur quadrant : nord en haut, est à droite, sud en bas et ouest à gauche. Les deux cônes noirs et les bandes noires et jaunes différencient les quatre marques.',
  `<circle cx="180" cy="175" r="121" fill="none" stroke="${rule}" stroke-dasharray="6 5"/>
  ${obstacle(180, 179)}${label(180, 218, 'Danger', 14)}
  ${cardinalShape(cardinals.nord, 180, 34, .57)}${label(180, 23, 'NORD', 15, ink, 'middle', 700)}
  ${cardinalShape(cardinals.est, 294, 130, .57)}${label(294, 111, 'EST', 15, ink, 'middle', 700)}
  ${cardinalShape(cardinals.sud, 180, 242, .57)}${label(180, 348, 'SUD', 15, ink, 'middle', 700)}
  ${cardinalShape(cardinals.ouest, 66, 130, .57)}${label(66, 111, 'OUEST', 15, ink, 'middle', 700)}
  ${label(180, 375, 'Passer du côté indiqué par la cardinale', 14, ink, 'middle', 600)}`, 360, 390);

visualEntries.laterales = frame('Entrée de port en région A', 'En remontant le chenal dans le sens conventionnel de balisage, le bateau laisse les marques cylindriques rouges à gauche et les marques coniques vertes à droite.',
  `<path d="M1 1 H65 V248 H1 Z M295 1 H359 V248 H295 Z" fill="#dcd5c1"/><path d="M65 1 V248 M295 1 V248" stroke="#b3ab93" stroke-width="2"/>
  ${lateralShape(lateral.babord, 100, 54, .62)}${lateralShape(lateral.tribord, 260, 54, .62)}
  ${arrow(180, 156, 180, 52)}${boat(180, 206)}${label(180, 25, 'Vers le port', 19, ink, 'middle', 700)}
  ${label(100, 165, 'Bâbord', 15, red, 'middle', 700)}${label(260, 165, 'Tribord', 15, green, 'middle', 700)}
  ${label(180, 268, 'Sens conventionnel de balisage ↑', 15, ink, 'middle', 600)}`, 360, 282);

const routeNote = (top, bottom) => `${label(180, 20, top, 17, ink, 'middle', 700)}${label(180, 251, bottom, 14, ink, 'middle', 600)}`;
visualEntries['route-face-a-face'] = frame('Deux navires à moteur de routes opposées', 'Deux navires à moteur en vue se rencontrent presque de face. Chacun vient sur tribord, ce qui conduit à un passage bâbord sur bâbord.',
  `${line(180, 45, 180, 230, rule, 2, 'stroke-dasharray="7 6"')}
  ${boat(180, 212, 0, 'A')}${boat(180, 60, 180, 'B')}
  <path d="M180 170 Q180 150 215 137 V89" fill="none" stroke="${blue}" stroke-width="3"/><path d="M215 79 l-6 12 h12 z" fill="${blue}"/>
  <path d="M180 102 Q180 122 145 135 V183" fill="none" stroke="${blue}" stroke-width="3"/><path d="M145 193 l-6 -12 h12 z" fill="${blue}"/>
  ${label(235, 138, 'A', 15)}${label(125, 138, 'B', 15)}${routeNote('Chacun vient sur tribord', 'Passage bâbord sur bâbord')}`, 360, 265);

visualEntries['route-croisement'] = frame('Croisement de deux navires à moteur', 'A, montant vers le nord, voit B, qui se dirige vers l’ouest, sur tribord. En risque d’abordage, A doit s’écarter et éviter si possible de passer devant B. B maintient initialement sa route et sa vitesse.',
  `${line(180, 220, 180, 70, rule, 2, 'stroke-dasharray="5 5"')}${line(314, 105, 50, 105, rule, 2, 'stroke-dasharray="5 5"')}
  ${boat(180, 210, 0, 'A')}${boat(302, 105, 270, 'B')}
  ${arrow(255, 105, 67, 105)}<path d="M180 167 C185 135 216 163 250 160 L287 150" fill="none" stroke="${blue}" stroke-width="3"/>
  ${arrow(261, 157, 288, 150)}${label(117, 207, 'A s’écarte', 15, ink, 'middle', 600)}${label(215, 83, 'Route de B', 15)}
  ${routeNote('B arrive sur tribord de A', 'A passe derrière B si possible')}`, 360, 265);

visualEntries['route-rattrapage'] = frame('Navire rattrapant un autre', 'A arrive de l’arrière, dans le secteur de plus de 22,5 degrés sur l’arrière du travers de B. A est rattrapant et doit se tenir à l’écart jusqu’à être entièrement paré.',
  `<path d="M180 72 L320 226 L40 226 Z" fill="#cfdeda" stroke="${rule}" stroke-dasharray="5 5"/>
  ${boat(180, 70, 0, 'B')}${boat(180, 209, 0, 'A')}${arrow(180, 34, 180, 17)}
  <path d="M180 167 Q239 145 239 91 V52" fill="none" stroke="${blue}" stroke-width="3"/>${arrow(239, 68, 239, 42)}
  ${label(112, 145, 'Secteur arrière', 14)}${label(112, 161, 'de B', 14)}${label(180, 251, 'A doit se tenir à l’écart', 16, ink, 'middle', 700)}`, 360, 265);

function lightBoat(x, y, power) {
  return `<g transform="translate(${x} ${y})"><path d="M0 -54 C-18 -36 -22 -12 -22 39 Q0 51 22 39 C22 -12 18 -36 0 -54 Z" fill="#355462" stroke="#b6c8c8" stroke-width="2"/>
  <circle cx="-18" cy="-20" r="10" fill="${red}" stroke="${white}" stroke-width="2"/><text x="-18" y="-17" text-anchor="middle" font-size="9" font-weight="700" fill="white">R</text>
  <circle cx="18" cy="-20" r="10" fill="${green}" stroke="${white}" stroke-width="2"/><text x="18" y="-17" text-anchor="middle" font-size="9" font-weight="700" fill="white">V</text>
  ${power ? `<circle cx="0" cy="-28" r="8" fill="${white}" stroke="${white}" stroke-width="1.5"/>` : ''}<circle cx="0" cy="42" r="9" fill="${white}" stroke="#b6c8c8" stroke-width="1.5"/>
  </g>`;
}
visualEntries['feux-nav'] = frame('Feux de route usuels', 'De dessus, deux navires font route vers le haut. Navire à moteur : feu de tête de mât blanc, feu rouge à bâbord, feu vert à tribord, feu de poupe blanc. Voilier sous voiles : feu rouge à bâbord, feu vert à tribord et feu de poupe blanc, hors cas particuliers autorisés.',
  `<rect x="1" y="1" width="358" height="258" rx="10" fill="#0c303b"/>
  ${label(90, 28, 'À moteur', 17, white, 'middle', 700)}${label(270, 28, 'Sous voiles', 17, white, 'middle', 700)}
  ${lightBoat(90, 106, true)}${lightBoat(270, 106, false)}
  ${line(90, 78, 42, 44, '#c2d4d3', 1.5)}${label(13, 167, 'R : bâbord (rouge)', 12, white, 'start')}
  ${label(13, 186, 'V : tribord (vert)', 12, white, 'start')}
  ${label(13, 205, 'Blanc : poupe et tête de mât à moteur', 12, white, 'start')}
  ${label(13, 233, 'Vue de dessus. Configurations usuelles.', 12, '#d6e5e3', 'start')}`, 360, 260);

visualEntries['signaux-sonores'] = frame('Signaux de manœuvre', 'Un son bref : je viens sur tribord. Deux sons brefs : je viens sur bâbord. Trois sons brefs : je bats en arrière. Cinq sons brefs rapides au moins : doute sur les intentions ou la manœuvre de l’autre navire. Signaux usuels en vue.',
  `${[ ['Tribord', 1], ['Bâbord', 2], ['Je bats en arrière', 3], ['Doute', 5] ].map(([text, count], i) => `${label(14, 43 + 48 * i, text, 15, ink, 'start', 600)}${Array.from({length: count}, (_, j) => `<rect x="${195 + 27 * j}" y="${24 + 48 * i}" width="18" height="22" rx="3" fill="${blue}"/>`).join('')}${count === 5 ? label(343, 42 + 48 * i, '+', 15, ink, 'end', 700) : ''}`).join('')}${label(180, 231, 'Un rectangle = un son bref', 15)}`, 360, 245);

function alpha(question = false) {
  return frame(question ? 'Pavillon à identifier' : 'Pavillon Alpha', `Pavillon blanc côté hampe et bleu côté flottant, découpé en queue d’aronde.${question ? '' : ' Plongeur à l’eau : s’écarter largement et passer à vitesse réduite.'}`,
    `${line(84, 27, 84, 188, black, 4)}<path d="M85 35 H175 V140 H85 Z" fill="${white}" stroke="${black}" stroke-width="1.5"/><path d="M175 35 H278 L232 87 L278 140 H175 Z" fill="#155a99" stroke="${black}" stroke-width="1.5"/>${surface(188, 54, 305)}${question ? '' : `${label(180, 213, 'Plongeur à l’eau', 19, ink, 'middle', 700)}${label(180, 236, 'S’écarter. Réduire la vitesse.', 15)}`}`, 360, question ? 210 : 250);
}
visualEntries['pavillon-alpha'] = alpha();
visualEntries['question-pavillon-alpha'] = alpha(true);

visualEntries.meteo = frame('Vent, vagues et visibilité', 'Schéma fictif : vent venant de l’ouest, vagues sur la mer, banc de brouillard au loin. Les conditions doivent être évaluées ensemble à l’aide du bulletin marin local.',
  `<rect x="2" y="2" width="356" height="102" rx="10" fill="#f0f3ea"/><path d="M2 104 H358 V216 H2 Z" fill="#c6dddc"/>
  ${label(14, 29, 'Vent d’ouest', 17, ink, 'start', 700)}${arrow(15, 47, 150, 47)}${arrow(32, 63, 117, 63)}
  <path d="M10 128 Q30 111 50 128 T90 128 T130 128 T170 128 T210 128" stroke="${blue}" fill="none" stroke-width="3"/>
  <path d="M10 147 Q30 130 50 147 T90 147 T130 147 T170 147 T210 147" stroke="${blue}" fill="none" stroke-width="3"/>
  ${label(103, 176, 'État de la mer', 14, ink, 'middle', 600)}
  <path d="M248 83 Q255 68 277 76 Q290 59 309 77 Q328 65 344 86" fill="#dce4df" stroke="#76918f" stroke-width="2"/>${line(235, 90, 344, 90, '#76918f')}${line(245, 98, 350, 98, '#76918f')}
  ${label(289, 123, 'Visibilité', 14, ink, 'middle', 600)}${label(180, 230, 'Illustration, sans valeur de prévision', 14, ink)}`, 360, 248);

visualEntries.marees = frame('La hauteur d’eau change avec la marée', 'Courbe fictive : la hauteur d’eau augmente jusqu’à la pleine mer, descend jusqu’à la basse mer, puis augmente de nouveau. Les horaires et hauteurs réels se consultent auprès du Shom.',
  `${line(43, 205, 343, 205, ink)}${line(43, 205, 43, 36, ink)}
  ${line(43, 67, 343, 67, rule, 1, 'stroke-dasharray="5 5"')}${line(43, 177, 343, 177, rule, 1, 'stroke-dasharray="5 5"')}
  <path d="M43 151 C83 151 85 67 124 67 S178 177 222 177 S280 67 320 67" fill="none" stroke="${blue}" stroke-width="3.5"/>
  <circle cx="124" cy="67" r="5" fill="${blue}"/><circle cx="222" cy="177" r="5" fill="${blue}"/>
  ${label(124, 51, 'Pleine mer', 14, ink, 'middle', 700)}${label(222, 164, 'Basse mer', 14, ink, 'middle', 700)}
  ${label(46, 26, 'Hauteur d’eau', 15, ink, 'start', 600)}${label(330, 224, 'Temps', 14, ink, 'end')}${label(180, 248, 'Courbe illustrative, sans horaires réels', 13)}`, 360, 260);

visualEntries.securite = frame('Exemples de matériel de sécurité', 'Exemples illustratifs : équipement individuel de flottabilité, extincteur et lampe. Consulter la division 240 pour la liste du matériel correspondant à la navigation pratiquée.',
  `<g transform="translate(70 43)"><path d="M-30 24 L-12 5 L-3 15 Q0 28 3 15 L12 5 L30 24 L25 102 H-25 Z" fill="#e79245" stroke="${ink}" stroke-width="2"/><path d="M0 26 V102" stroke="${ink}" stroke-width="3"/><path d="M-26 62 H26" stroke="${ink}" stroke-width="4"/><rect x="-6" y="56" width="12" height="12" fill="${white}" stroke="${ink}"/></g>
  <g transform="translate(180 45)"><rect x="-21" y="25" width="42" height="85" rx="13" fill="${red}" stroke="${ink}" stroke-width="2"/><rect x="-10" y="13" width="20" height="13" fill="${black}"/><path d="M-13 13 Q-24 -13 -34 3 M8 13 L22 10" fill="none" stroke="${ink}" stroke-width="4"/><rect x="-13" y="49" width="26" height="26" rx="2" fill="${white}"/></g>
  <g transform="translate(285 61)"><path d="M-27 0 H27 V25 L17 39 V87 H-17 V39 L-27 25 Z" fill="#e4c15b" stroke="${ink}" stroke-width="2"/><rect x="-27" y="0" width="54" height="13" fill="${white}" stroke="${ink}" stroke-width="2"/><rect x="-6" y="48" width="12" height="16" rx="4" fill="${ink}"/></g>
  ${label(70, 174, 'Flottabilité', 14, ink, 'middle', 700)}${label(180, 174, 'Extincteur', 14, ink, 'middle', 700)}${label(285, 174, 'Lampe', 14, ink, 'middle', 700)}
  ${label(180, 211, 'Exemples, selon la navigation pratiquée', 14)}`, 360, 230);

export const visuals = Object.freeze(visualEntries);

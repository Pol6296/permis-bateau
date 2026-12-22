// Module 9 · Cartes, marées, orientation. Contenu original (Mission 2b · Pédagogie), vérifié le 21/12/2026
// sur le Shom (REFMAR « Références de hauteur » : zeroHydro ; ouvrage 1D INT 1 : cards ; prédictions : tides),
// la division 240 édition 2026 (safety, art. 240-2.03 et 240-2.04) et l’arrêté du 28/09/2007 (program, art. 4.2 pour
// la règle des douzièmes, au programme de l’extension hauturière). Thème aides-numeriques : communiqué du 26/11/2026.
export default {
  id: 'cartes',
  titre: 'Cartes, marées et orientation',
  resume: 'Lire une carte marine, savoir combien d’eau il y a sous la coque, comprendre la marée et se repérer, avec ou sans écran.',
  lecons: [
    {
      id: 'cartes-lire',
      titre: 'Lire une carte marine',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Savoir ce qu’est une carte marine officielle et ce qu’elle montre.',
        'Reconnaître quelques symboles élémentaires.',
        'Connaître l’obligation de carte à bord en navigation côtière.'
      ],
      intro: 'Une carte marine ne ressemble pas à une carte routière. Elle montre peu la terre, mais elle décrit avec précision ce qui compte pour un marin : les profondeurs, les dangers cachés sous l’eau, les balises et les feux. Quelques symboles suffisent pour commencer.',
      blocs: [
        { type: 'texte', titre: 'Qu’est-ce qu’une carte marine ?', texte: 'Une [[Carte marine]] représente la mer et le littoral pour la navigation. En France, les cartes officielles sont éditées par le [[Shom]], le service hydrographique et océanographique de la Marine. Elles indiquent les **profondeurs**, la nature des fonds, les **dangers** (roches, épaves), le **balisage**, les **feux**, les **mouillages**, ainsi que les repères visibles de la côte. Les symboles et abréviations sont expliqués dans l’ouvrage 1D du Shom (dit « INT 1 »).' },
        { type: 'texte', titre: 'Les couleurs', texte: 'Sur une carte du Shom :\n- la **terre** est en teinte beige ;\n- l’[[Estran]], la zone qui couvre et découvre avec la marée, est en **vert** ;\n- les **petits fonds** sont en **bleu**, souvent plus soutenu près de la côte ;\n- les eaux **plus profondes** restent **blanches**.\nLes feux sont repérés par une petite **flamme magenta**.' },
        { type: 'visuel', cle: 'carte/symboles', legende: 'Quelques symboles simplifiés de la carte marine : phare, bouée, roches, épave, sonde, isobathe, mouillage conseillé.' },
        { type: 'texte', titre: 'Les symboles à connaître', texte: '- **Phare ou feu** : une étoile avec une flamme magenta.\n- **Roche toujours couverte**, dangereuse : une croix, souvent entourée d’un pointillé qui signale un danger.\n- **Roche qui couvre et découvre** : un astérisque.\n- **Épave** dangereuse : un trait barré dans un ovale pointillé.\n- **Sonde** : un nombre en italique, la profondeur en mètres (le petit chiffre indique les décimètres : 12 suivi d’un petit 5 = 12,5 m).\n- [[Isobathe]] : ligne qui relie les points de même profondeur.\n- **Mouillage conseillé** : une ancre magenta.' },
        { type: 'texte', titre: 'Une carte à jour à bord', texte: 'En navigation côtière (de 2 à moins de 6 milles d’un abri), la division 240 impose à bord **les cartes marines officielles** des zones fréquentées, ou leurs extraits, **élaborées à partir des informations d’un service hydrographique national** et **tenues à jour**. Elles peuvent être sur **papier** ou sur **support électronique**, avec l’appareil qui permet de les lire.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Avant de partir vers une île, vous ouvrez la carte : vous repérez le chenal balisé, une zone verte qui découvre à basse mer près de la pointe, et un astérisque au milieu de la baie. Vous savez déjà où ne pas passer à marée basse.' },
        { type: 'astuce', texte: 'Sur la carte, **l’italique sert aux profondeurs** et le **magenta aux feux et aux informations importantes** (mouillages, zones réglementées).' },
        { type: 'attention', texte: 'Une carte n’est fiable que si elle est à jour. Les épaves, les bancs de sable et le balisage changent : le Shom publie des corrections, et les applications doivent être mises à jour elles aussi.' }
      ],
      pointsCles: [
        'Les cartes marines officielles françaises sont éditées par le Shom.',
        'Couleurs : terre beige, estran vert, petits fonds bleus, eaux profondes blanches.',
        'Sondes en italique, en mètres ; feux en magenta.',
        'En côtier : cartes officielles à jour, sur papier ou sur écran avec son lecteur.'
      ],
      termes: ['Carte marine', 'Shom', 'Estran', 'Isobathe'],
      themes: ['carte-maree'],
      sources: ['cards', 'safety']
    },
    {
      id: 'cartes-profondeurs',
      titre: 'Sondes, zéro des cartes et hauteur d’eau',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Comprendre ce que représente une sonde.',
        'Savoir ce qu’est le zéro des cartes.',
        'Calculer la hauteur d’eau et vérifier qu’on peut passer.'
      ],
      intro: 'Une question revient sans cesse : « est-ce que ça passe ? ». La carte donne la profondeur à marée très basse, l’annuaire donne la hauteur de la marée. Il suffit d’additionner.',
      blocs: [
        { type: 'texte', titre: 'Le zéro des cartes', texte: 'Les profondeurs de la carte sont comptées depuis un niveau de référence très bas : le [[Zéro des cartes]], ou zéro hydrographique. En France, il correspond à peu près au niveau des **plus basses mers astronomiques**. La mer ne descend donc presque jamais en dessous. Ce n’est **pas** le niveau moyen de la mer.' },
        { type: 'texte', titre: 'Sonde et hauteur de marée', texte: 'Une [[Sonde]] est la profondeur, sur la carte, **sous le zéro des cartes**. La [[Hauteur de marée]], donnée par l’annuaire des marées ou le site du Shom pour une heure et un lieu, est comptée **au-dessus du même zéro**. D’où la règle :\n**hauteur d’eau = sonde + hauteur de marée**.\nSur l’estran, la carte indique au contraire une hauteur **au-dessus** du zéro : c’est une sonde découvrante, écrite **soulignée**. Il faut alors la **retrancher** de la hauteur de marée.' },
        { type: 'visuel', cle: 'maree/hauteurs', legende: 'La sonde et la hauteur de marée sont comptées depuis le zéro des cartes ; leur somme donne la hauteur d’eau.' },
        { type: 'texte', titre: 'Le pied de pilote', texte: 'Votre bateau s’enfonce dans l’eau de la valeur de son [[Tirant d’eau]]. Pour passer sans toucher, il faut une marge supplémentaire sous la coque : le [[Pied de pilote]]. On le choisit plus grand quand la mer est agitée (le bateau monte et descend dans les vagues) ou quand le fond est rocheux.\n**Il faut : [[Hauteur d’eau]] ≥ tirant d’eau + pied de pilote.**' },
        { type: 'exemple', titre: 'Un calcul simple', texte: 'Sonde sur la carte : 1,5 m. Hauteur de marée à 11 h : 2,0 m. Hauteur d’eau à 11 h : 1,5 + 2,0 = **3,5 m**.\nVotre bateau cale 0,8 m et vous voulez 0,5 m de pied de pilote : il vous faut 1,3 m. Avec 3,5 m, vous passez largement.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Sur l’estran, la carte indique un « 1 » souligné, à l’endroit où vous voulez débarquer. L’annuaire annonce 2,5 m de hauteur de marée à l’heure prévue.', question: 'Combien d’eau aurez-vous ?', reponse: 'Le chiffre souligné indique que le fond est 1 m au-dessus du zéro des cartes. Hauteur d’eau = 2,5 − 1 = 1,5 m. Pour un bateau qui cale 0,8 m, il reste 0,7 m de marge : possible avec prudence, mais la marée qui descend réduira vite cette marge.' },
        { type: 'attention', texte: 'Le zéro des cartes est bas, mais pas infranchissable : par forte pression atmosphérique ou vent de terre, la mer peut descendre un peu en dessous des hauteurs prévues. Gardez toujours de la marge.' }
      ],
      pointsCles: [
        'Le zéro des cartes est proche des plus basses mers astronomiques.',
        'Hauteur d’eau = sonde + hauteur de marée.',
        'Sonde soulignée : le fond découvre, on la retranche de la hauteur de marée.',
        'Il faut une hauteur d’eau au moins égale au tirant d’eau plus le pied de pilote.'
      ],
      termes: ['Zéro des cartes', 'Sonde', 'Hauteur de marée', 'Hauteur d’eau', 'Pied de pilote'],
      themes: ['carte-maree'],
      sources: ['zeroHydro', 'cards', 'tides']
    },
    {
      id: 'cartes-maree',
      titre: 'Comprendre la marée',
      duree: 8,
      niveau: 1,
      objectifs: [
        'Connaître le vocabulaire de la marée : pleine mer, basse mer, marnage.',
        'Comprendre le coefficient, la vive-eau et la morte-eau.',
        'Mesurer les conséquences de la marée sur la navigation.'
      ],
      intro: 'Sur les côtes de la Manche et de l’Atlantique, la mer monte et descend deux fois par jour, parfois de plusieurs mètres. Un mouillage confortable à midi peut être à sec à 17 h. Comprendre la marée, c’est éviter la plupart des échouages.',
      blocs: [
        { type: 'texte', titre: 'Pleine mer, basse mer, marnage', texte: 'Le niveau le plus haut atteint par la mer est la [[Pleine mer]] (PM) ; le plus bas, la [[Basse mer]] (BM). Sur nos côtes de Manche et d’Atlantique, il y a en général **deux pleines mers et deux basses mers par jour**. La mer monte pendant **environ 6 heures** (le montant), puis descend pendant environ 6 heures (le perdant). La différence de hauteur entre une pleine mer et la basse mer qui la suit ou la précède est le [[Marnage]].' },
        { type: 'visuel', cle: 'maree/courbe', legende: 'Courbe de marée : la mer monte de la basse mer à la pleine mer en environ 6 heures, puis redescend. L’écart entre les deux est le marnage.' },
        { type: 'texte', titre: 'Coefficient, vive-eau et morte-eau', texte: 'Le [[Coefficient de marée]] indique l’importance de la marée. Il va de **20** (marée la plus faible) à **120** (marée la plus forte). Le Shom retient **45** pour une morte-eau moyenne et **95** pour une vive-eau moyenne. En [[Vive-eau]], vers la nouvelle lune et la pleine lune, le marnage est grand : la mer monte plus haut et descend plus bas. En [[Morte-eau]], vers les quartiers de lune, le marnage est faible.' },
        { type: 'texte', titre: 'Où trouver les heures et les hauteurs', texte: 'Les heures et hauteurs de pleine mer et de basse mer se trouvent dans l’annuaire des marées ou sur le site du Shom (maree.shom.fr), port par port. La division 240 impose d’avoir à bord **un moyen de connaître les heures et coefficients de marée** du jour et de la zone, **sauf en Méditerranée**, où la marée est très faible.' },
        { type: 'texte', titre: 'Les conséquences pour vous', texte: '- **La hauteur d’eau change** : un passage praticable à pleine mer peut assécher à basse mer.\n- **Des courants de marée** se forment, forts près des pointes et dans les passages.\n- **Au [[Mouillage]]**, il faut assez de chaîne pour la pleine mer et assez d’eau pour la basse mer.\n- **La bande des 300 mètres** se mesure depuis la limite des eaux au moment considéré : elle se déplace avec la marée.\n- **L’accès à certains ports** n’est possible qu’autour de la pleine mer.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Vous mouillez à 11 h dans une jolie crique, une heure après la basse mer, avec 2 m d’eau. Vous comptez rester jusqu’à 16 h.', question: 'Faut-il s’inquiéter ?', reponse: 'Non pour la profondeur : la mer monte jusque vers 16 h 30 environ. En revanche, il faut avoir filé assez de chaîne pour la hauteur d’eau qu’il y aura à pleine mer, sinon l’ancre risque de déraper.' },
        { type: 'astuce', texte: 'Les coefficients de l’annuaire disent d’un coup d’œil si la journée est « à grosse marée » (au-dessus de 95, forts courants, basses mers très basses) ou « à petite marée » (vers 45 et en dessous).' },
        { type: 'approfondir', titre: 'Pour aller plus loin : la règle des douzièmes', texte: 'Pour estimer la hauteur de la mer entre la basse mer et la pleine mer, les navigateurs utilisent une méthode approchée, la [[Règle des douzièmes]] : pendant la 1re heure, la mer monte de 1/12 du marnage, puis de 2/12, 3/12, 3/12, 2/12 et 1/12. Elle monte donc lentement au début et à la fin, vite au milieu. Cette règle figure au programme de l’**extension hauturière**, pas de l’option côtière : retenez surtout l’idée que la mer bouge le plus vite à mi-marée. L’annuaire des marées reste la référence.' },
        { type: 'visuel', cle: 'maree/douziemes', legende: 'Règle des douzièmes (méthode approchée) : part du marnage gagnée à chaque heure, 1, 2, 3, 3, 2, 1.' },
        { type: 'interactif', cle: 'maree-douziemes' }
      ],
      pointsCles: [
        'Deux pleines mers et deux basses mers par jour en Manche et Atlantique ; environ 6 h de montant.',
        'Marnage = écart entre pleine mer et basse mer.',
        'Coefficients de 20 à 120 ; 45 = morte-eau moyenne, 95 = vive-eau moyenne.',
        'Heures et coefficients de marée obligatoires à bord, sauf en Méditerranée.'
      ],
      termes: ['Pleine mer', 'Basse mer', 'Marnage', 'Coefficient de marée', 'Vive-eau', 'Morte-eau', 'Règle des douzièmes'],
      themes: ['carte-maree'],
      sources: ['tides', 'zeroHydro', 'safety', 'program']
    },
    {
      id: 'cartes-cap',
      titre: 'Cap, relèvement et repères à terre',
      duree: 6,
      niveau: 2,
      objectifs: [
        'Exprimer une direction en degrés.',
        'Distinguer le cap et le relèvement.',
        'Utiliser des amers et des alignements pour se repérer.'
      ],
      intro: 'Pour aller d’un point à un autre, il faut une direction. En mer, on la donne en degrés, mesurés à partir du nord avec un compas. Et pour savoir où l’on est, rien ne vaut quelques repères bien choisis sur la côte.',
      blocs: [
        { type: 'texte', titre: 'Les directions en degrés', texte: 'On mesure une direction de **0 à 360°** dans le sens des aiguilles d’une montre, à partir du nord : **nord 0°** (ou 360°), **est 90°**, **sud 180°**, **ouest 270°**. Le [[Cap]] est la direction vers laquelle avance l’avant du bateau. Le [[Relèvement]] est la direction dans laquelle vous voyez un objet (un phare, un autre bateau) depuis votre bateau.' },
        { type: 'visuel', cle: 'bateau/cap-relevement', legende: 'Le cap est la direction suivie par le bateau ; le relèvement, la direction dans laquelle on voit un objet.' },
        { type: 'texte', titre: 'Le compas', texte: 'Le [[Compas]] magnétique indique le cap. En navigation côtière, la division 240 impose un **compas magnétique de route**, étanche, fixé au bateau, visible du poste de conduite et **indépendant de toute source d’énergie** (sauf son éclairage). Il est sensible aux masses métalliques et aux appareils électriques : on éloigne téléphone, outils et haut-parleurs de son voisinage.' },
        { type: 'texte', titre: 'Amers et alignements', texte: 'Un [[Amer]] est un repère fixe et bien visible de la côte, porté sur la carte : phare, clocher, château d’eau, tourelle. Quand deux amers se trouvent exactement l’un derrière l’autre, vous êtes sur leur [[Alignement]] : une ligne tracée sur la carte. Suivre un alignement permet d’entrer dans un chenal en évitant les dangers ; croiser deux alignements donne votre position.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Vous faites route au sud (cap 180°). Vous voyez un phare exactement sur votre droite, perpendiculairement à l’axe du bateau. Votre droite, c’est votre [[Tribord]] : le phare est « par le [[Travers]] tribord ». Faisant route au sud, votre droite est à l’ouest : son relèvement est 270°.' },
        { type: 'astuce', texte: 'Pour retenir le sens des degrés, pensez à une montre posée à plat, midi au nord : 3 heures = est = 90°, 6 heures = sud = 180°, 9 heures = ouest = 270°.' },
        { type: 'attention', texte: 'Un alignement ne vaut que sur la portion indiquée par la carte. Au-delà, il peut vous mener sur un danger : quittez-le là où la carte le prévoit.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Le nord du compas (nord magnétique) n’est pas exactement le nord de la carte (nord géographique). L’écart, la déclinaison, est indiqué sur la carte. Il faut aussi tenir compte de la déviation propre au bateau. Ces corrections relèvent surtout de la navigation hauturière.' }
      ],
      pointsCles: [
        'Nord 0°, est 90°, sud 180°, ouest 270°.',
        'Cap = direction du bateau ; relèvement = direction d’un objet vu du bord.',
        'Compas magnétique obligatoire en côtier, indépendant de toute énergie.',
        'Amer = repère fixe ; deux amers l’un derrière l’autre forment un alignement.'
      ],
      termes: ['Amer', 'Alignement'],
      themes: ['carte-maree'],
      sources: ['cards', 'safety']
    },
    {
      id: 'cartes-numerique',
      titre: 'GPS et applications : utiles, mais pas infaillibles',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Savoir ce qu’apportent le GPS, les applications et le traceur de cartes.',
        'Connaître leurs limites.',
        'Savoir ce qui reste obligatoire à bord malgré l’électronique.'
      ],
      intro: 'Un téléphone affiche aujourd’hui votre position sur une carte, votre vitesse et même les grands navires alentour. C’est un formidable outil. Mais un écran peut s’éteindre, se tromper ou ne pas tout montrer. Les nouvelles questions d’examen annoncées pour avril 2027 insistent sur ce point.',
      blocs: [
        { type: 'texte', titre: 'Ce que font les outils numériques', texte: 'Le [[GPS]] calcule votre position grâce à des satellites. Un **traceur de cartes** ou une **application** affiche cette position sur une carte électronique, avec votre route, votre vitesse et la direction suivie. L’[[AIS]] (système d’identification automatique) affiche la position, la route et la vitesse des navires qui en sont équipés. Ces outils aident beaucoup, surtout par mauvaise visibilité ou dans une zone inconnue.' },
        { type: 'texte', titre: 'Leurs limites', texte: '- **Panne et batterie** : un téléphone se décharge vite, chauffe au soleil et craint l’eau.\n- **Cartographie** : toutes les applications n’utilisent pas des cartes officielles, et elles ne sont pas toujours à jour.\n- **Lisibilité** : un écran se lit mal en plein soleil ou mouillé, et la carte zoomée cache des détails.\n- **AIS incomplet** : beaucoup de petits bateaux n’en ont pas. Un écran vide ne veut pas dire une mer vide.\n- **Distraction** : regarder l’écran, c’est ne pas regarder la mer.' },
        { type: 'texte', titre: 'Ce qui reste obligatoire', texte: 'En navigation côtière, la division 240 impose toujours un **compas magnétique** indépendant de toute source d’énergie, et des **cartes marines officielles tenues à jour**. Ces cartes peuvent être électroniques, à condition d’être officielles (issues d’un service hydrographique national), à jour, et accompagnées de leur appareil de lecture. Une application grand public n’est pas forcément une carte officielle. Enfin, le RIPAM impose une **[[Veille]] visuelle et auditive permanente** : aucun écran ne la remplace.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Vous suivez la route tracée sur votre application. L’écran montre de l’eau libre devant vous, mais vous apercevez des vagues qui se brisent à 200 m sur l’avant.', question: 'Que faites-vous ?', reponse: 'Vous croyez vos yeux : vous ralentissez, vous vous écartez des brisants, puis vous vérifiez sur la carte officielle. Des brisants signalent souvent une roche ou un haut-fond, que l’application peut mal représenter.' },
        { type: 'astuce', texte: 'Avant de partir, chargez le téléphone, emportez une batterie de secours dans une pochette étanche, et repérez sur la carte deux ou trois amers pour rentrer sans écran.' },
        { type: 'attention', texte: 'Ne laissez jamais l’électronique décider seule. Si l’écran et ce que vous voyez ne concordent pas, ralentissez et vérifiez.' }
      ],
      pointsCles: [
        'GPS, applications et AIS aident, mais peuvent tomber en panne ou se tromper.',
        'Compas magnétique et cartes officielles à jour restent obligatoires en côtier.',
        'Une carte électronique est admise si elle est officielle, à jour, avec son lecteur.',
        'La veille visuelle reste prioritaire sur l’écran.'
      ],
      termes: ['GPS', 'AIS'],
      themes: ['aides-numeriques'],
      sources: ['safety', 'reform2027', 'ripam']
    }
  ],
  questions: [
    // — Lire une carte —
    {
      id: 'cartes-q001', type: 'choix', lecon: 'cartes-lire', theme: 'carte-maree', difficulte: 1, examen: true,
      enonce: 'Quel organisme édite les cartes marines officielles françaises ?',
      options: ['Le Shom', 'Météo-France', 'L’Institut géographique national (IGN)'],
      correct: [0],
      explication: 'Le Shom (service hydrographique et océanographique de la Marine) produit les cartes marines officielles. Météo-France fait les prévisions météo ; l’IGN édite les cartes terrestres.',
      sources: ['cards'], reference: 'Shom, ouvrage 1D (INT 1)'
    },
    {
      id: 'cartes-q002', type: 'visuel', lecon: 'cartes-lire', theme: 'carte-maree', difficulte: 1, examen: true,
      enonce: 'Sur une carte marine, que signale une ancre dessinée en magenta ?',
      visuel: 'carte/symboles?masque',
      options: ['Un mouillage conseillé', 'Une épave', 'Un port de commerce'],
      correct: [0],
      explication: 'L’ancre magenta indique un mouillage conseillé. Une épave a son propre symbole (trait barré dans un pointillé) ; un port est représenté par ses ouvrages et son nom.',
      sources: ['cards'], reference: 'Shom, ouvrage 1D (INT 1)'
    },
    {
      id: 'cartes-q003', type: 'visuel', lecon: 'cartes-lire', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'Sur une carte marine, un nombre en italique écrit en mer, « 12 » suivi d’un petit « 5 », indique…',
      visuel: 'carte/symboles?masque',
      options: ['Une profondeur de 12,5 m sous le zéro des cartes', 'Une distance de 12,5 milles jusqu’au port', 'Un courant de 12,5 nœuds'],
      correct: [0],
      explication: 'Les sondes sont écrites en italique, en mètres ; le petit chiffre donne les décimètres. Elles sont comptées sous le zéro des cartes. Ce n’est ni une distance ni une vitesse de courant.',
      sources: ['cards', 'zeroHydro'], reference: 'Shom, ouvrage 1D (INT 1) ; Shom, REFMAR : références de hauteur (zéro hydrographique)'
    },
    {
      id: 'cartes-q004', type: 'visuel', lecon: 'cartes-lire', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'Comment s’appelle, sur une carte marine, la ligne qui relie les points de même profondeur ?',
      visuel: 'carte/symboles?masque',
      options: ['Une isobathe', 'Une isobare', 'Un alignement'],
      correct: [0],
      explication: 'L’isobathe relie les points de même profondeur. L’isobare est une ligne de même pression sur une carte météo ; l’alignement est une ligne définie par deux amers.',
      sources: ['cards'], reference: 'Shom, ouvrage 1D (INT 1)'
    },
    {
      id: 'cartes-q005', type: 'visuel', lecon: 'cartes-lire', theme: 'carte-maree', difficulte: 1, examen: true,
      enonce: 'Sur une carte marine, que représente une étoile accompagnée d’une petite flamme magenta ?',
      visuel: 'carte/symboles?masque',
      options: ['Un phare ou un feu', 'Une roche dangereuse', 'Une zone de pêche'],
      correct: [0],
      explication: 'La flamme magenta signale un feu, par exemple un phare. Les roches sont figurées par des croix ou des astérisques, sans flamme.',
      sources: ['cards'], reference: 'Shom, ouvrage 1D (INT 1)'
    },
    {
      id: 'cartes-q006', type: 'choix', lecon: 'cartes-lire', theme: 'carte-maree', difficulte: 3, examen: true,
      enonce: 'Sur une carte du Shom, de quelle couleur est en général la zone qui couvre et découvre avec la marée (l’estran) ?',
      options: ['Verte', 'Blanche', 'Rouge'],
      correct: [0],
      explication: 'L’estran est figuré en vert, entre la terre (beige) et les petits fonds (bleus). Le blanc est réservé aux eaux plus profondes ; le rouge n’est pas une couleur de fond sur la carte.',
      sources: ['cards'], reference: 'Shom, ouvrage 1D (INT 1)'
    },
    {
      id: 'cartes-q007', type: 'multi', lecon: 'cartes-lire', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'En navigation côtière, quelles affirmations sur les cartes marines exigées à bord sont exactes ? Plusieurs réponses possibles.',
      options: ['Ce sont des cartes officielles, élaborées à partir des données d’un service hydrographique national', 'Elles sont tenues à jour', 'Elles peuvent être sur support électronique, avec leur appareil de lecture', 'Une carte routière du littoral suffit'],
      correct: [0, 1, 2],
      explication: 'La division 240 exige des cartes marines officielles, tenues à jour, sur papier ou sur support électronique avec son lecteur. Une carte routière ne donne ni profondeurs, ni dangers, ni balisage.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.04, 6°'
    },
    {
      id: 'cartes-q008', type: 'choix', lecon: 'cartes-lire', theme: 'carte-maree', difficulte: 3, examen: true,
      enonce: 'Quel document du Shom explique les symboles et abréviations des cartes marines ?',
      options: ['L’ouvrage 1D (INT 1)', 'L’annuaire des marées', 'Le guide marine de Météo-France'],
      correct: [0],
      explication: 'L’ouvrage 1D, ou INT 1, recense les symboles, abréviations et termes des cartes. L’annuaire des marées donne les heures et hauteurs ; le guide marine concerne la météo.',
      sources: ['cards'], reference: 'Shom, ouvrage 1D (INT 1)'
    },
    {
      id: 'cartes-q009', type: 'choix', lecon: 'cartes-profondeurs', theme: 'carte-maree', difficulte: 3, examen: true,
      enonce: 'Sur l’estran, la carte porte un chiffre souligné : « 2 » souligné. Que signifie-t-il ?',
      options: ['Le fond est 2 m au-dessus du zéro des cartes : il découvre à basse mer', 'Il y a toujours au moins 2 m d’eau', 'Le point est à 2 milles de la côte'],
      correct: [0],
      explication: 'Une sonde soulignée est une hauteur au-dessus du zéro des cartes : le fond découvre quand la marée descend sous ce niveau. Ce n’est pas une profondeur garantie, ni une distance.',
      sources: ['cards', 'zeroHydro'], reference: 'Shom, ouvrage 1D (INT 1) ; Shom, REFMAR : références de hauteur (zéro hydrographique)'
    },
    // — Profondeurs —
    {
      id: 'cartes-q010', type: 'choix', lecon: 'cartes-profondeurs', theme: 'carte-maree', difficulte: 1, examen: true,
      enonce: 'À quoi correspond à peu près le zéro des cartes en France ?',
      options: ['Au niveau des plus basses mers astronomiques', 'Au niveau moyen de la mer', 'Au niveau des pleines mers'],
      correct: [0],
      explication: 'Le zéro hydrographique est une estimation des plus basses mers astronomiques : un niveau très bas, sous lequel la mer descend rarement. Ce n’est pas le niveau moyen de la mer, encore moins celui des pleines mers.',
      sources: ['zeroHydro'], reference: 'Shom, REFMAR, « Références de hauteur »'
    },
    {
      id: 'cartes-q011', type: 'visuel', lecon: 'cartes-profondeurs', theme: 'carte-maree', difficulte: 1, examen: true,
      enonce: 'Comment calcule-t-on la hauteur d’eau réelle à un endroit, à une heure donnée ?',
      visuel: 'maree/hauteurs?masque',
      options: ['Sonde + hauteur de marée', 'Sonde − hauteur de marée', 'Hauteur de marée seule'],
      correct: [0],
      explication: 'La sonde est comptée sous le zéro des cartes et la hauteur de marée au-dessus du même zéro : on les additionne. La hauteur de marée seule oublie la profondeur indiquée par la carte.',
      sources: ['zeroHydro'], reference: 'Shom, REFMAR : références de hauteur (zéro hydrographique)'
    },
    {
      id: 'cartes-q012', type: 'choix', lecon: 'cartes-profondeurs', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'La carte indique une sonde de 1,5 m. L’annuaire donne une hauteur de marée de 2,0 m à l’heure de votre passage. Quelle est la hauteur d’eau ?',
      options: ['3,5 m', '0,5 m', '2,0 m'],
      correct: [0],
      explication: 'Hauteur d’eau = sonde + hauteur de marée = 1,5 + 2,0 = 3,5 m. Soustraire (0,5 m) ou ne garder que la marée (2,0 m) sont des erreurs.',
      sources: ['zeroHydro'], reference: 'Shom, REFMAR : références de hauteur (zéro hydrographique)'
    },
    {
      id: 'cartes-q013', type: 'choix', lecon: 'cartes-profondeurs', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'Votre bateau a un tirant d’eau de 0,8 m et vous voulez un pied de pilote de 0,5 m. Quelle hauteur d’eau minimale vous faut-il ?',
      options: ['1,3 m', '0,8 m', '0,3 m'],
      correct: [0],
      explication: 'Il faut au moins le tirant d’eau plus le pied de pilote : 0,8 + 0,5 = 1,3 m. Avec 0,8 m seulement, la coque frôlerait le fond, sans aucune marge.',
      sources: ['zeroHydro'], reference: 'Shom, REFMAR : références de hauteur (zéro hydrographique)'
    },
    {
      id: 'cartes-q014', type: 'choix', lecon: 'cartes-profondeurs', theme: 'carte-maree', difficulte: 1, examen: true,
      enonce: 'Qu’appelle-t-on le « pied de pilote » ?',
      options: ['La marge de sécurité entre le dessous de la coque et le fond', 'La profondeur inscrite sur la carte', 'La distance minimale à garder avec la côte'],
      correct: [0],
      explication: 'Le pied de pilote est l’eau qu’on veut garder sous la coque en plus du tirant d’eau. La profondeur de la carte est la sonde ; la distance à la côte est une autre notion.',
      sources: ['zeroHydro'], reference: 'Shom, REFMAR : références de hauteur (zéro hydrographique)'
    },
    {
      id: 'cartes-q015', type: 'choix', lecon: 'cartes-profondeurs', theme: 'carte-maree', difficulte: 3, examen: true,
      enonce: 'Sonde : 0,6 m. Hauteur de marée prévue à votre passage : 1,2 m. Votre bateau cale 0,9 m et vous voulez 0,5 m de pied de pilote. Pouvez-vous passer ?',
      options: ['Oui : 1,8 m d’eau pour 1,4 m nécessaires', 'Non : il manque 0,2 m', 'On ne peut pas savoir sans GPS'],
      correct: [0],
      explication: 'Hauteur d’eau = 0,6 + 1,2 = 1,8 m. Besoin = 0,9 + 0,5 = 1,4 m. Il reste 0,4 m de marge supplémentaire. Le calcul se fait avec la carte et l’annuaire, sans GPS.',
      sources: ['zeroHydro', 'tides'], reference: 'Shom, REFMAR : références de hauteur (zéro hydrographique) ; Shom, horaires et hauteurs des marées'
    },
    {
      id: 'cartes-q016', type: 'choix', lecon: 'cartes-profondeurs', theme: 'carte-maree', difficulte: 3, examen: true,
      enonce: 'Pourquoi le zéro des cartes est-il choisi si bas ?',
      options: ['Pour que la profondeur réelle soit presque toujours au moins égale à la sonde de la carte', 'Pour faciliter le calcul des vitesses', 'Par simple tradition, sans conséquence pratique'],
      correct: [0],
      explication: 'Comme la mer ne descend presque jamais sous ce niveau, la sonde est une profondeur « prudente » : on a en général au moins cette profondeur. Ce choix est fait pour la sécurité, pas pour les calculs de vitesse.',
      sources: ['zeroHydro'], reference: 'Shom, REFMAR : références de hauteur (zéro hydrographique)'
    },
    {
      id: 'cartes-q017', type: 'scenario', lecon: 'cartes-profondeurs', theme: 'carte-maree', difficulte: 3, examen: false,
      enonce: 'Franchir un haut-fond à l’aller et au retour.',
      contexte: 'Pour rejoindre une plage, vous devez passer sur un haut-fond dont la sonde est de 0,5 m. Votre bateau cale 1,0 m et vous voulez 0,5 m de pied de pilote. L’annuaire indique : hauteur de marée 3,0 m à 10 h ; basse mer à 13 h avec 0,8 m.',
      visuel: 'maree/hauteurs',
      etapes: [
        { enonce: 'Quelle hauteur d’eau vous faut-il au minimum pour passer ?', options: ['1,5 m', '1,0 m', '0,5 m'], correct: [0], explication: 'Tirant d’eau + pied de pilote = 1,0 + 0,5 = 1,5 m.' },
        { enonce: 'À 10 h, pouvez-vous passer ?', options: ['Oui : 0,5 + 3,0 = 3,5 m d’eau', 'Non : il n’y a que 3,0 m', 'Non : la mer descend'], correct: [0], explication: 'Hauteur d’eau = sonde + hauteur de marée = 3,5 m, largement au-dessus de 1,5 m.' },
        { enonce: 'Vous pensiez revenir à 13 h, à basse mer. Que faites-vous ?', options: ['Je ne passe pas : 0,5 + 0,8 = 1,3 m, c’est insuffisant ; j’attends que la mer remonte ou je fais le tour', 'Je passe doucement, ça devrait aller', 'Je passe vite pour limiter le temps sur le haut-fond'], correct: [0], explication: 'Avec 1,3 m d’eau pour 1,5 m nécessaires, la marge n’y est plus. Ralentir ou accélérer ne change rien à la profondeur.' }
      ],
      explication: 'La hauteur d’eau change avec la marée : un passage praticable à l’aller peut ne plus l’être au retour. On fait le calcul pour chaque passage.',
      sources: ['zeroHydro', 'tides'], reference: 'Shom, REFMAR : références de hauteur (zéro hydrographique) ; Shom, horaires et hauteurs des marées'
    },
    // — Marée —
    {
      id: 'cartes-q018', type: 'visuel', lecon: 'cartes-maree', theme: 'carte-maree', difficulte: 1, examen: true,
      enonce: 'Comment appelle-t-on la différence de hauteur entre une pleine mer et la basse mer suivante ?',
      visuel: 'maree/courbe?masque',
      options: ['Le marnage', 'Le coefficient', 'La sonde'],
      correct: [0],
      explication: 'Le marnage est l’écart de hauteur entre pleine mer et basse mer. Le coefficient indique l’importance de la marée ; la sonde est une profondeur de la carte.',
      sources: ['tides'], reference: 'Shom, horaires et hauteurs des marées'
    },
    {
      id: 'cartes-q019', type: 'choix', lecon: 'cartes-maree', theme: 'carte-maree', difficulte: 1, examen: true,
      enonce: 'Sur les côtes de la Manche et de l’Atlantique, combien y a-t-il en général de pleines mers par jour ?',
      options: ['Deux', 'Une', 'Quatre'],
      correct: [0],
      explication: 'La marée de nos côtes de Manche et d’Atlantique est semi-diurne : deux pleines mers et deux basses mers par jour environ.',
      sources: ['tides'], reference: 'Shom, horaires et hauteurs des marées'
    },
    {
      id: 'cartes-q020', type: 'choix', lecon: 'cartes-maree', theme: 'carte-maree', difficulte: 1, examen: true,
      enonce: 'Combien de temps dure à peu près la montée de la mer, de la basse mer à la pleine mer ?',
      options: ['Environ 6 heures', 'Environ 1 heure', 'Environ 12 heures'],
      correct: [0],
      explication: 'Le montant dure environ 6 heures, le perdant aussi. 12 heures correspondent à peu près à un cycle complet.',
      sources: ['tides'], reference: 'Shom, horaires et hauteurs des marées'
    },
    {
      id: 'cartes-q021', type: 'choix', lecon: 'cartes-maree', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'L’annuaire indique un coefficient de 95. Comment qualifier cette marée ?',
      options: ['Une vive-eau moyenne', 'Une morte-eau moyenne', 'La marée la plus faible possible'],
      correct: [0],
      explication: 'Selon le Shom, 95 correspond à une vive-eau moyenne et 45 à une morte-eau moyenne. La marée la plus faible a un coefficient de 20.',
      sources: ['tides', 'zeroHydro'], reference: 'Shom, horaires et hauteurs des marées ; Shom, REFMAR : références de hauteur (zéro hydrographique)'
    },
    {
      id: 'cartes-q022', type: 'association', lecon: 'cartes-maree', theme: 'carte-maree', difficulte: 2, examen: false,
      enonce: 'Associez chaque coefficient de marée à sa signification.',
      paires: [
        ['20', 'Marée la plus faible'],
        ['45', 'Morte-eau moyenne'],
        ['95', 'Vive-eau moyenne'],
        ['120', 'Marée la plus forte']
      ],
      explication: 'Les coefficients vont de 20 à 120. Plus ils sont élevés, plus le marnage et les courants sont forts.',
      sources: ['tides'], reference: 'Shom, horaires et hauteurs des marées'
    },
    {
      id: 'cartes-q023', type: 'choix', lecon: 'cartes-maree', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'À quel moment se produisent les marées de vive-eau ?',
      options: ['Autour de la nouvelle lune et de la pleine lune', 'Au premier et au dernier quartier de lune', 'Uniquement en hiver'],
      correct: [0],
      explication: 'Les vives-eaux suivent la nouvelle lune et la pleine lune, quand Lune et Soleil conjuguent leurs effets. Les quartiers donnent les mortes-eaux. Il y a des vives-eaux en toute saison.',
      sources: ['tides'], reference: 'Shom, horaires et hauteurs des marées'
    },
    {
      id: 'cartes-q024', type: 'multi', lecon: 'cartes-maree', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'Quelles conséquences la marée a-t-elle sur votre navigation ? Plusieurs réponses possibles.',
      options: ['Un passage praticable à pleine mer peut assécher à basse mer', 'Des courants de marée se forment, forts près des pointes', 'La limite de la bande des 300 m se déplace avec la limite des eaux', 'Aucune, pour un bateau à moteur'],
      correct: [0, 1, 2],
      explication: 'La marée modifie la hauteur d’eau, crée des courants et déplace la limite des eaux, donc la bande des 300 m. Un bateau à moteur y est soumis comme les autres.',
      sources: ['tides', 'localAtl', 'localManche'], reference: 'Shom, horaires et hauteurs des marées ; Arrêtés des préfets maritimes : Manche 41/2018 ; Atlantique 2018/090'
    },
    {
      id: 'cartes-q025', type: 'choix', lecon: 'cartes-maree', theme: 'carte-maree', difficulte: 1, examen: true,
      enonce: 'Dans quelle mer la division 240 n’exige-t-elle pas d’avoir à bord un moyen de connaître les heures et coefficients de marée ?',
      options: ['La Méditerranée', 'La Manche', 'L’océan Atlantique'],
      correct: [0],
      explication: 'Ce document est requis partout dès la zone basique, sauf en Méditerranée, où la marée est très faible. En Manche et en Atlantique, il est indispensable.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.03, 7°'
    },
    {
      id: 'cartes-q026', type: 'choix', lecon: 'cartes-maree', theme: 'carte-maree', difficulte: 3, examen: false,
      enonce: 'Approfondissement (règle des douzièmes). Le marnage du jour est de 6 m. De combien la mer est-elle montée 3 heures après la basse mer ?',
      options: ['3 m', '1,5 m', '4,5 m'],
      correct: [0],
      explication: 'En 3 heures, la mer monte de 1 + 2 + 3 = 6 douzièmes du marnage, soit la moitié : 6 m × 6/12 = 3 m. 1,5 m correspond à 3/12 ; 4,5 m à 9/12, atteints au bout de 4 heures.',
      sources: ['program', 'tides'], reference: 'Arrêté du 28/09/2007, art. 4.2 (programme de l’extension hauturière)'
    },
    {
      id: 'cartes-q027', type: 'visuel', lecon: 'cartes-maree', theme: 'carte-maree', difficulte: 3, examen: false,
      enonce: 'Approfondissement. Selon la règle des douzièmes, pendant quelles heures la mer monte-t-elle le plus vite ?',
      visuel: 'maree/courbe?masque',
      options: ['La 3e et la 4e heure', 'La 1re et la 6e heure', 'La 2e et la 5e heure'],
      correct: [0],
      explication: 'La 3e et la 4e heure apportent chacune 3/12 du marnage : la mer bouge le plus vite à mi-marée. La 1re et la 6e heure n’apportent que 1/12, la 2e et la 5e 2/12.',
      sources: ['program', 'tides'], reference: 'Arrêté du 28 septembre 2007 (programme de l’option côtière) ; Shom, horaires et hauteurs des marées'
    },
    {
      id: 'cartes-q028', type: 'choix', lecon: 'cartes-maree', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'Par rapport à une morte-eau, que se passe-t-il à basse mer un jour de vive-eau ?',
      options: ['La mer descend plus bas, car le marnage est plus grand', 'La mer descend moins bas', 'La basse mer est toujours au même niveau'],
      correct: [0],
      explication: 'En vive-eau, le marnage est grand : pleines mers plus hautes et basses mers plus basses. Les passages peu profonds sont donc plus délicats à basse mer de vive-eau.',
      sources: ['tides'], reference: 'Shom, horaires et hauteurs des marées'
    },
    {
      id: 'cartes-q042', type: 'scenario', lecon: 'cartes-maree', theme: 'carte-maree', difficulte: 2, examen: false,
      enonce: 'Une après-midi au mouillage, en Bretagne.',
      contexte: 'Coefficient du jour : 100. Basse mer à 12 h, pleine mer vers 18 h. À 13 h, vous mouillez devant une plage, par 2,5 m d’eau, pour la baignade. Vous comptez repartir vers 19 h.',
      visuel: 'maree/courbe',
      etapes: [
        { enonce: 'Que vous apprend le coefficient de 100 ?', options: ['C’est une vive-eau : marnage important et courants forts', 'C’est une morte-eau : la mer bougera peu', 'Rien d’utile pour un mouillage'], correct: [0], explication: 'Au-dessus de 95 (vive-eau moyenne), le marnage est grand : la hauteur d’eau va beaucoup augmenter d’ici la pleine mer.' },
        { enonce: 'Comment préparez-vous votre mouillage ?', options: ['Je file assez de chaîne pour la hauteur d’eau prévue à pleine mer', 'Je file juste la longueur correspondant aux 2,5 m actuels', 'Je ne mets pas d’ancre, le bateau ne bougera pas'], correct: [0], explication: 'La mer va monter de plusieurs mètres : une longueur calculée pour 2,5 m deviendrait trop courte et l’ancre pourrait déraper.' },
        { enonce: 'À 19 h, la mer commence à descendre. La bande des 300 m est-elle au même endroit qu’à 13 h ?', options: ['Non : elle se mesure depuis la limite des eaux au moment considéré, qui a avancé avec la marée', 'Oui : elle est fixe, mesurée depuis la route côtière', 'Elle n’existe qu’à marée basse'], correct: [0], explication: 'La limite des eaux suit la marée : la bande des 300 m se déplace avec elle, et la limitation à 5 nœuds aussi.' }
      ],
      explication: 'Coefficient, longueur de mouillage et limite des 300 m : trois conséquences concrètes de la marée sur une simple après-midi de baignade.',
      sources: ['tides', 'localAtl', 'localManche'], reference: 'Shom, horaires et hauteurs des marées ; Arrêtés des préfets maritimes : Manche 41/2018 ; Atlantique 2018/090'
    },
    // — Cap et repères —
    {
      id: 'cartes-q029', type: 'visuel', lecon: 'cartes-cap', theme: 'carte-maree', difficulte: 1, examen: true,
      enonce: 'Comment s’appelle la direction vers laquelle avance votre bateau, mesurée en degrés depuis le nord ?',
      visuel: 'bateau/cap-relevement?masque',
      options: ['Le cap', 'Le relèvement', 'Le marnage'],
      correct: [0],
      explication: 'Le cap est la direction suivie par le bateau. Le relèvement est la direction dans laquelle on voit un objet ; le marnage concerne la marée.',
      sources: ['cards', 'safety'], reference: 'Shom, ouvrage 1D (INT 1) ; Division 240'
    },
    {
      id: 'cartes-q030', type: 'choix', lecon: 'cartes-cap', theme: 'carte-maree', difficulte: 1, examen: true,
      enonce: 'Vous suivez un cap de 90°. Vers où vous dirigez-vous ?',
      options: ['Vers l’est', 'Vers le nord', 'Vers le sud', 'Vers l’ouest'],
      correct: [0],
      explication: 'Les directions se comptent depuis le nord (0°) dans le sens des aiguilles d’une montre : 90° = est, 180° = sud, 270° = ouest.',
      sources: ['cards'], reference: 'Shom, ouvrage 1D (INT 1)'
    },
    {
      id: 'cartes-q031', type: 'choix', lecon: 'cartes-cap', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'Qu’est-ce qu’un alignement ?',
      options: ['Deux amers vus exactement l’un derrière l’autre, qui définissent une ligne portée sur la carte', 'Deux bouées de même couleur côte à côte', 'Un cap suivi au GPS'],
      correct: [0],
      explication: 'Quand deux amers se superposent à la vue, on est sur leur alignement, une ligne tracée sur la carte, souvent pour entrer dans un chenal. Deux bouées ou un cap au GPS ne forment pas un alignement.',
      sources: ['cards'], reference: 'Shom, ouvrage 1D (INT 1)'
    },
    {
      id: 'cartes-q032', type: 'choix', lecon: 'cartes-cap', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'Qu’appelle-t-on un « amer » ?',
      options: ['Un repère fixe et bien visible de la côte, porté sur la carte', 'Une bouée qui dérive avec le courant', 'Un bateau au mouillage'],
      correct: [0],
      explication: 'Un amer (phare, clocher, château d’eau…) est fixe, visible de loin et figure sur la carte : on peut donc s’y fier pour se repérer. Ni une bouée dérivante ni un bateau ne sont des repères fixes.',
      sources: ['cards'], reference: 'Shom, ouvrage 1D (INT 1)'
    },
    {
      id: 'cartes-q033', type: 'association', lecon: 'cartes-cap', theme: 'carte-maree', difficulte: 1, examen: false,
      enonce: 'Associez chaque point cardinal à sa valeur en degrés.',
      paires: [
        ['Nord', '0° (ou 360°)'],
        ['Est', '90°'],
        ['Sud', '180°'],
        ['Ouest', '270°']
      ],
      explication: 'On compte de 0 à 360° depuis le nord, dans le sens des aiguilles d’une montre.',
      sources: ['cards'], reference: 'Shom, ouvrage 1D (INT 1)'
    },
    {
      id: 'cartes-q034', type: 'choix', lecon: 'cartes-cap', theme: 'carte-maree', difficulte: 3, examen: true,
      enonce: 'Vous faites route au cap 180°. Un phare se trouve au relèvement 270°. Où le voyez-vous par rapport au bateau ?',
      options: ['Sur votre droite (tribord), perpendiculairement à l’axe du bateau', 'Sur votre gauche (bâbord)', 'Droit devant'],
      correct: [0],
      explication: 'Cap 180°, vous allez vers le sud : l’ouest (270°) est sur votre droite, à 90° de l’axe. Droit devant serait le relèvement 180° ; à gauche, l’est (90°).',
      sources: ['cards'], reference: 'Shom, ouvrage 1D (INT 1)'
    },
    {
      id: 'cartes-q035', type: 'choix', lecon: 'cartes-cap', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'Pourquoi éloigner le téléphone et les objets métalliques du compas ?',
      options: ['Ils peuvent dévier l’aiguille et fausser le cap', 'Ils risquent de surchauffer', 'Ils brouillent la VHF'],
      correct: [0],
      explication: 'Le compas magnétique est sensible aux masses métalliques et aux champs électriques : ils faussent le cap indiqué. Le risque de surchauffe ou de brouillage n’est pas la raison.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.04, 5° (compas compensé selon les champs perturbateurs)'
    },
    // — Outils numériques —
    {
      id: 'cartes-q036', type: 'choix', lecon: 'cartes-numerique', theme: 'aides-numeriques', difficulte: 1, examen: true,
      enonce: 'En navigation côtière, un GPS ou une application peut-il remplacer le compas magnétique obligatoire ?',
      options: ['Non : le compas magnétique reste obligatoire et doit fonctionner sans source d’énergie', 'Oui, si le téléphone est bien chargé', 'Oui, à condition d’avoir deux applications'],
      correct: [0],
      explication: 'La division 240 impose un compas magnétique de route indépendant de toute source d’énergie (sauf l’éclairage). Un GPS ou un téléphone dépend d’une batterie et ne le remplace pas, même en double.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.04, 5°'
    },
    {
      id: 'cartes-q037', type: 'multi', lecon: 'cartes-numerique', theme: 'aides-numeriques', difficulte: 2, examen: true,
      enonce: 'Quelles sont des limites des aides numériques à la navigation ? Plusieurs réponses possibles.',
      options: ['La batterie peut se vider ou l’appareil tomber en panne', 'La cartographie n’est pas toujours officielle ni à jour', 'L’écran se lit mal en plein soleil ou mouillé', 'Elles dispensent de la veille visuelle'],
      correct: [0, 1, 2],
      explication: 'Panne, cartographie douteuse et mauvaise lisibilité sont les limites classiques. Rien ne dispense de la veille visuelle et auditive imposée par le RIPAM.',
      sources: ['reform2027', 'ripam', 'safety'], reference: 'Ministère chargé de la Mer, réforme de l’épreuve théorique (1er avril 2027) ; RIPAM ; Division 240'
    },
    {
      id: 'cartes-q038', type: 'choix', lecon: 'cartes-numerique', theme: 'aides-numeriques', difficulte: 2, examen: true,
      enonce: 'L’application montre de l’eau libre devant vous, mais vous voyez des vagues se briser à 200 m sur l’avant. Que faites-vous ?',
      options: ['Je ralentis, je m’écarte des brisants, puis je vérifie sur la carte', 'Je suis l’écran : la carte électronique est plus fiable que mes yeux', 'J’accélère pour passer avant que la mer ne baisse'],
      correct: [0],
      explication: 'Des brisants signalent souvent une roche ou un haut-fond. Ce que l’on voit prime sur l’écran, qui peut être imprécis ou pas à jour. Accélérer aggraverait le choc.',
      sources: ['ripam', 'reform2027'], reference: 'RIPAM ; Ministère chargé de la Mer, réforme de l’épreuve théorique (1er avril 2027)'
    },
    {
      id: 'cartes-q039', type: 'choix', lecon: 'cartes-numerique', theme: 'aides-numeriques', difficulte: 3, examen: true,
      enonce: 'En côtier, une carte électronique peut-elle tenir lieu de carte marine obligatoire ?',
      options: ['Oui, si c’est une carte officielle d’un service hydrographique, tenue à jour, avec son appareil de lecture', 'Non, seule la carte papier est admise', 'Oui, n’importe quelle application de navigation convient'],
      correct: [0],
      explication: 'La division 240 admet le support électronique avec son lecteur, à condition que les cartes soient officielles et à jour. Le papier n’est donc pas seul admis, mais une application quelconque ne suffit pas.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.04, 6°'
    },
    {
      id: 'cartes-q040', type: 'choix', lecon: 'cartes-numerique', theme: 'aides-numeriques', difficulte: 2, examen: true,
      enonce: 'Votre écran AIS n’affiche aucun bateau autour de vous. Que pouvez-vous en conclure ?',
      options: ['Rien de sûr : beaucoup de bateaux n’ont pas d’AIS, la veille visuelle reste indispensable', 'La zone est vide, je peux relâcher la veille', 'Mon AIS est forcément en panne'],
      correct: [0],
      explication: 'L’AIS ne montre que les navires qui en sont équipés et qui émettent ; de nombreux petits bateaux n’en ont pas. Un écran vide ne prouve ni une mer vide ni une panne.',
      sources: ['ripam', 'reform2027'], reference: 'RIPAM, règle 5 (veille)'
    },
    {
      id: 'cartes-q041', type: 'scenario', lecon: 'cartes-numerique', theme: 'aides-numeriques', difficulte: 2, examen: false,
      enonce: 'Retour au port avec un téléphone presque vide.',
      contexte: 'Vous naviguez à 4 milles de la côte en suivant la route sur une application de votre téléphone. La batterie affiche 10 %. Le ciel se voile légèrement. Votre bateau dispose d’un compas magnétique et d’une carte papier officielle.',
      etapes: [
        { enonce: 'Que faites-vous en premier ?', options: ['Je repère ma position sur la carte papier tant que le téléphone fonctionne encore', 'Je continue à suivre l’écran jusqu’à l’extinction', 'Je coupe le moteur pour économiser la batterie'], correct: [0], explication: 'Reporter sa position sur la carte pendant qu’on la connaît permet de poursuivre sans écran.' },
        { enonce: 'Le téléphone s’éteint. Comment rentrez-vous ?', options: ['Au compas, en suivant un cap lu sur la carte, et en cherchant les amers connus', 'Au hasard vers la côte la plus proche', 'J’attends qu’un autre bateau passe'], correct: [0], explication: 'Le compas, la carte et les amers suffisent pour rentrer : c’est pourquoi ils restent obligatoires en côtier.' }
      ],
      explication: 'Les outils numériques aident, mais il faut toujours pouvoir naviguer sans eux : compas, carte officielle et repères à terre.',
      sources: ['safety', 'reform2027', 'cards'], reference: 'Division 240 ; Ministère chargé de la Mer, réforme de l’épreuve théorique (1er avril 2027) ; Shom, ouvrage 1D (INT 1)'
    },
    {
      id: 'cartes-q043', type: 'choix', lecon: 'cartes-numerique', theme: 'aides-numeriques', difficulte: 1, examen: true,
      enonce: 'Avant une sortie où vous comptez utiliser votre téléphone pour naviguer, quelle précaution est la plus utile ?',
      options: ['Le charger, prévoir une batterie de secours et une pochette étanche, et repérer des amers sur la carte', 'Désactiver la localisation pour économiser la batterie', 'Laisser la carte papier à terre puisque le téléphone suffit'],
      correct: [0],
      explication: 'Un téléphone chargé, protégé et secouru par une batterie reste utile plus longtemps ; les amers repérés permettent de rentrer sans lui. Sans localisation, il ne sert plus à naviguer ; et la carte officielle reste obligatoire en côtier.',
      sources: ['safety', 'reform2027'], reference: 'Division 240 ; Ministère chargé de la Mer, réforme de l’épreuve théorique (1er avril 2027)'
    }
  ]
};

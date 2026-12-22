// Module 2 · Le balisage. Contenu original (Mission 2 · Pédagogie), vérifié le 21/12/2026
// sur l’arrêté du 30/11/2017 (buoy) et l’ouvrage 3 du Shom (port), § 1.2 et 1.4.3.
export default {
  id: 'balisage',
  titre: 'Lire les balises',
  resume: 'Reconnaître de jour comme de nuit les marques qui jalonnent la mer, et savoir de quel côté passer.',
  lecons: [
    {
      id: 'balisage-reperes',
      titre: 'À quoi servent les balises ?',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Comprendre le rôle du balisage et ses cinq familles de marques.',
        'Savoir quels indices regarder : couleur, forme, voyant, feu.',
        'Lire les principaux rythmes de feux.'
      ],
      intro: 'La mer n’a ni lignes blanches ni panneaux. Les balises jouent ce rôle : elles montrent où passer, où se trouve un danger, ou qu’une zone est particulière. Toute la côte française suit un même système international, et quelques indices suffisent pour les lire.',
      blocs: [
        { type: 'texte', titre: 'Bouées et balises', texte: 'Une [[Bouée]] flotte, retenue au fond par une chaîne. Une [[Balise]] est fixe, plantée sur une roche ou un haut-fond. Dans les deux cas, on parle de **marques**. Le système de balisage français est celui de l’AISM (l’association internationale de signalisation maritime, souvent appelée par son sigle anglais IALA). Il comprend cinq familles : les marques **latérales**, **cardinales**, de **danger isolé**, d’**eaux saines** et les marques **spéciales**. S’y ajoute un balisage particulier des **dangers nouveaux**.' },
        { type: 'texte', titre: 'Quatre indices pour identifier une marque', texte: '1. **La couleur** du corps de la marque (rouge, vert, jaune et noir…).\n2. **La forme** : cylindrique, conique, sphérique, en espar (une longue perche), en fuseau.\n3. **Le [[Voyant]]** : la petite forme posée au sommet (cylindre, cône, sphère, croix…). C’est souvent le plus parlant de loin.\n4. **Le feu**, la nuit : sa couleur et son rythme.\nLa couleur et le voyant priment : une bouée « en fuseau » peut porter n’importe quelle famille de couleurs.' },
        { type: 'visuel', cle: 'bouee/rythmes-feux', legende: 'Les rythmes de feux les plus courants, dessinés comme une alternance de lumière (trait) et d’obscurité (blanc).' },
        { type: 'texte', titre: 'Les rythmes de feux', texte: 'Un feu se décrit par sa couleur et son rythme. Les plus utiles :\n- **fixe** : allumé en permanence ;\n- **à éclats** : des éclats courts séparés de longues obscurités ; « 2 éclats » = deux éclats groupés puis une pause ;\n- **scintillant** : de 50 à 79 éclats par minute (le plus souvent 60) ; **scintillant rapide** : de 80 à 159 éclats par minute (le plus souvent 100 ou 120) ;\n- **isophase** : lumière et obscurité de même durée ;\n- **à occultations** : la lumière domine, coupée par de brèves obscurités ;\n- **éclat long** : un éclat d’au moins 2 secondes.\nLa [[Période]] est la durée d’un cycle complet, par exemple « 2 éclats, 10 s ».' },
        { type: 'exemple', titre: 'Comment on l’écrit sur la carte', texte: 'Sur une carte, « Fl(2) 10s » signifie 2 éclats groupés toutes les 10 secondes ; « Q » un feu scintillant continu ; « VQ(3) 5s » trois scintillements rapides toutes les 5 secondes ; « Iso 4s » un feu isophase de période 4 secondes. Vous n’avez pas à retenir les abréviations anglaises pour l’examen, mais elles aident à lire une carte.' },
        { type: 'astuce', texte: 'Pour compter un rythme la nuit, chronométrez une période complète avec votre montre ou à voix basse (« un-mille, deux-mille… ») avant de conclure.' },
        { type: 'attention', texte: 'Une marque ne remplace jamais la carte : elle signale un danger ou un chenal, mais seule la carte dit exactement où se trouvent les roches et les profondeurs.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Certaines marques non lumineuses portent des bandes rétroréfléchissantes qui renvoient la lumière d’un projecteur. Le Shom publie dans son ouvrage 3 (« Signalisation maritime ») le détail de toutes les marques, des feux et des signaux.' }
      ],
      pointsCles: [
        'Cinq familles : latérales, cardinales, danger isolé, eaux saines, spéciales (plus les dangers nouveaux).',
        'On identifie une marque par sa couleur, sa forme, son voyant et, la nuit, son feu.',
        'Un feu se lit par sa couleur, son rythme et sa période.'
      ],
      termes: ['Bouée', 'Balise', 'Voyant', 'Période'],
      themes: ['balisage-cotier'],
      sources: ['buoy', 'port']
    },
    {
      id: 'balisage-laterales',
      titre: 'Entrer dans un chenal : les marques latérales',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Reconnaître les marques bâbord et tribord en région A.',
        'Comprendre le sens conventionnel du balisage.',
        'Savoir de quel côté passer à l’entrée et à la sortie d’un port.'
      ],
      intro: 'Vous rentrez au port après une balade. Devant vous, deux alignements de bouées, des rouges et des vertes, dessinent le chemin. Il suffit de connaître une seule règle pour ne jamais se tromper.',
      blocs: [
        { type: 'texte', titre: 'Le chenal et le sens conventionnel', texte: 'Un [[Chenal]] est un passage navigable, souvent étroit, qui mène par exemple à un port. Ses bords sont jalonnés par des [[Marque latérale|marques latérales]] : des marques bâbord et des marques tribord. Ces noms se comprennent **dans le sens conventionnel de balisage** : c’est le sens que suit un bateau **venant du large** pour entrer dans un port, une rivière ou un estuaire. Là où ce n’est pas évident (le long d’une côte), la carte l’indique par une flèche.' },
        { type: 'visuel', cle: 'bouee/lateral-babord-a', legende: 'Marque bâbord (région A) : rouge, cylindrique ou à voyant cylindrique rouge ; feu rouge.' },
        { type: 'visuel', cle: 'bouee/lateral-tribord-a', legende: 'Marque tribord (région A) : verte, conique ou à voyant conique vert, pointe en haut ; feu vert.' },
        { type: 'texte', titre: 'La règle en région A (Europe, dont la France métropolitaine)', texte: '- La **marque bâbord** est **rouge**, de forme **cylindrique** (ou surmontée d’un cylindre rouge). La nuit, son feu est rouge.\n- La **marque tribord** est **verte**, de forme **conique**, pointe en haut (ou surmontée d’un cône vert). La nuit, son feu est vert.\nEn entrant au port depuis le large, vous laissez donc **les rouges à votre gauche (bâbord)** et **les vertes à votre droite (tribord)**. Les marques sont souvent numérotées : pairs pour bâbord, impairs pour tribord, en croissant depuis le large.' },
        { type: 'visuel', cle: 'scene/chenal-entree', legende: 'Entrée de port vue du large : la flèche indique le sens conventionnel. Les marques rouges bordent le côté bâbord du chenal, les vertes le côté tribord.' },
        { type: 'texte', titre: 'Et quand on sort du port ?', texte: 'En sortant, vous allez **à contre-sens** du sens conventionnel. Les marques ne changent pas de nom : une marque bâbord reste une marque bâbord. Mais, comme vous faites demi-tour, vous la laissez maintenant **sur votre tribord**. En sortant, les rouges sont donc à votre droite et les vertes à votre gauche.' },
        { type: 'interactif', cle: 'balisage-explorateur' },
        { type: 'astuce', texte: 'Pensez « **rentrer au port, rouge à gauche** ». Et pour la forme : le **cône vert pointe vers le ciel** comme un sapin vert ; la boîte de conserve rouge est un cylindre.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Vous quittez le port pour aller pêcher. La première bouée du chenal est un cylindre rouge, juste devant vous.', question: 'De quel côté la laissez-vous ?', reponse: 'Vous allez à contre-sens du balisage. Le cylindre rouge est une marque bâbord : en entrant, on le laisse à gauche ; en sortant, on le laisse donc sur sa droite (tribord).' },
        { type: 'attention', texte: 'Ne coupez jamais entre deux marques d’un même côté, et ne « rasez » pas une marque latérale : elle est souvent posée en bordure d’un haut-fond.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Le feu d’une marque latérale peut avoir n’importe quel rythme, sauf le rythme « 2 + 1 éclats », réservé aux marques de bifurcation (leçon suivante). Les marques latérales peuvent aussi être des balises fixes ou des tourelles peintes aux mêmes couleurs.' }
      ],
      pointsCles: [
        'Sens conventionnel : celui du bateau qui vient du large vers le port.',
        'Région A : bâbord = rouge et cylindrique ; tribord = vert et conique.',
        'En entrant : rouge à gauche, vert à droite. En sortant : l’inverse.',
        'Le nom d’une marque ne change jamais, seul votre sens de marche change.'
      ],
      termes: ['Chenal', 'Marque latérale', 'Sens conventionnel'],
      themes: ['balisage-cotier'],
      sources: ['buoy', 'port']
    },
    {
      id: 'balisage-bifurcation-region-b',
      titre: 'Bifurcations et région B',
      duree: 6,
      niveau: 2,
      objectifs: [
        'Reconnaître une marque de chenal préféré.',
        'Savoir ce qui change en région B.',
        'Toujours vérifier la région et le sens avant de conclure.'
      ],
      intro: 'Un chenal se divise parfois en deux. Une marque de bifurcation indique alors la branche principale. Et si un jour vous louez un bateau aux Antilles, les couleurs seront inversées. Deux cas moins fréquents, mais classiques à l’examen.',
      blocs: [
        { type: 'texte', titre: 'Le chenal préféré', texte: 'Quand un chenal se sépare en deux, une [[Marque de bifurcation]] indique le **chenal préféré**, c’est-à-dire celui à suivre de préférence. Elle porte une **large bande horizontale** de l’autre couleur. La règle : **la couleur principale (en haut) commande**. Une marque surtout rouge se traite comme une marque bâbord ; une marque surtout verte, comme une marque tribord.' },
        { type: 'visuel', cle: 'bouee/bifurcation-tribord-a', legende: 'Rouge avec une bande verte (région A) : se laisse comme une marque bâbord. Le chenal préféré est sur tribord. Feu rouge 2 + 1 éclats.' },
        { type: 'visuel', cle: 'bouee/bifurcation-babord-a', legende: 'Verte avec une bande rouge (région A) : se laisse comme une marque tribord. Le chenal préféré est sur bâbord. Feu vert 2 + 1 éclats.' },
        { type: 'texte', titre: 'Le feu de bifurcation', texte: 'La nuit, la marque de bifurcation montre un feu de la couleur principale au rythme **2 + 1 éclats** : deux éclats groupés, une pause, un éclat. Ce rythme est réservé à ces marques.' },
        { type: 'exemple', titre: 'En pratique', texte: 'En remontant un estuaire, vous voyez une bouée cylindrique rouge avec une large bande verte au milieu. Vous la laissez à bâbord, comme une marque rouge : vous restez ainsi dans le chenal préféré, sur votre tribord. La branche de gauche existe aussi, mais elle est secondaire.' },
        { type: 'texte', titre: 'La région B', texte: 'Le monde est partagé en deux régions de balisage. La **région A** couvre notamment l’Europe, dont la France métropolitaine. La [[Région B]] couvre en particulier le continent américain, le Japon, la Corée et les Philippines. Côté français, sont notamment en région B la **Guadeloupe**, la **Martinique**, Saint-Barthélemy, Saint-Martin, la **Guyane** et **Saint-Pierre-et-Miquelon**. En région B, **seules les couleurs des latérales s’inversent** : la marque bâbord est **verte**, la marque tribord est **rouge**. **Les formes ne changent pas** : bâbord reste cylindrique, tribord reste conique. Les cardinales et les autres marques sont identiques dans les deux régions.' },
        { type: 'visuel', cle: 'bouee/lateral-babord-b', legende: 'Marque bâbord en région B : verte et cylindrique.' },
        { type: 'visuel', cle: 'bouee/lateral-tribord-b', legende: 'Marque tribord en région B : rouge et conique.' },
        { type: 'astuce', texte: 'En région B, l’anglais aide : « **red right returning** », rouge à droite en rentrant. Et en toutes régions, la **forme** dit la vérité : cylindre = bâbord, cône = tribord.' },
        { type: 'attention', texte: 'À l’examen comme en mer, lisez d’abord le contexte : quelle région ? dans quel sens allez-vous ? Une même bouée verte se laisse à droite en entrant en région A, mais à gauche en entrant en région B.' }
      ],
      pointsCles: [
        'Bifurcation : la couleur principale dit comment laisser la marque en suivant le chenal principal ; la couleur de la bande ne sert que si l’on prend le chenal secondaire.',
        'Feu de bifurcation : 2 + 1 éclats, de la couleur principale.',
        'Région B : couleurs latérales inversées, formes identiques.',
        'Cardinales, danger isolé, eaux saines et spéciales sont les mêmes partout.'
      ],
      termes: ['Marque de bifurcation', 'Région B'],
      themes: ['balisage-cotier', 'balisage-region-b'],
      sources: ['buoy', 'port']
    },
    {
      id: 'balisage-cardinales',
      titre: 'Les marques cardinales',
      duree: 8,
      niveau: 1,
      objectifs: [
        'Reconnaître les quatre cardinales de jour, par leurs couleurs et leur voyant.',
        'Les reconnaître de nuit, par leur rythme.',
        'Savoir de quel côté passer.'
      ],
      intro: 'Une cardinale, c’est une bouée jaune et noire qui vous dit : « passez de ce côté-ci de moi ». Elle porte le nom d’un point cardinal (nord, est, sud, ouest), et c’est justement ce côté qui est sûr.',
      blocs: [
        { type: 'texte', titre: 'Le principe', texte: 'Une [[Marque cardinale]] est placée au nord, à l’est, au sud ou à l’ouest d’un danger (roche, haut-fond, épave). Elle indique que **les eaux navigables se trouvent du côté qui porte son nom**. Une cardinale nord se laisse au nord : vous passez au nord de la bouée. Elle peut aussi signaler un coude de chenal ou l’extrémité d’un banc.' },
        { type: 'visuel', cle: 'scene/cardinales-danger', legende: 'Quatre cardinales autour d’un même danger : chacune indique le côté où l’on peut passer.' },
        { type: 'texte', titre: 'De jour : le voyant et les couleurs', texte: 'Le voyant est formé de **deux cônes noirs** superposés. Leur orientation donne la direction :\n- **Nord** : deux pointes **vers le haut**. Bouée **noire en haut, jaune en bas**.\n- **Sud** : deux pointes **vers le bas**. Bouée **jaune en haut, noire en bas**.\n- **Est** : pointes **opposées** (base contre base, en losange). Bouée **noire, jaune, noire**.\n- **Ouest** : pointes **face à face** (en sablier). Bouée **jaune, noire, jaune**.' },
        { type: 'visuel', cle: 'bouee/cardinal-n', legende: 'Cardinale nord : cônes pointes en haut, noir sur jaune.' },
        { type: 'visuel', cle: 'bouee/cardinal-e', legende: 'Cardinale est : cônes base contre base, noir-jaune-noir.' },
        { type: 'visuel', cle: 'bouee/cardinal-s', legende: 'Cardinale sud : cônes pointes en bas, jaune sur noir.' },
        { type: 'visuel', cle: 'bouee/cardinal-o', legende: 'Cardinale ouest : cônes pointe contre pointe, jaune-noir-jaune.' },
        { type: 'astuce', texte: '**Les pointes des cônes montrent où est le noir.** Pointes en haut : noir en haut (nord). Pointes en bas : noir en bas (sud). Pointes vers l’extérieur : noir aux deux bouts (est). Pointes vers le centre : noir au milieu (ouest).' },
        { type: 'texte', titre: 'De nuit : le feu blanc et l’horloge', texte: 'Toutes les cardinales ont un **feu blanc** scintillant (ou scintillant rapide). Le nombre de scintillements suit le cadran d’une montre :\n- **Nord** (midi) : scintillement **continu**.\n- **Est** (3 heures) : **3** scintillements.\n- **Sud** (6 heures) : **6** scintillements **suivis d’un éclat long**.\n- **Ouest** (9 heures) : **9** scintillements.\nL’éclat long du sud permet de ne pas le confondre avec l’est ou l’ouest quand on compte mal.' },
        { type: 'interactif', cle: 'balisage-explorateur' },
        { type: 'situation', titre: 'Mise en situation', texte: 'De nuit, vous voyez un feu blanc qui scintille par groupes. Vous comptez neuf scintillements, puis une pause.', question: 'Quelle marque est-ce, et où passez-vous ?', reponse: 'Neuf scintillements : cardinale ouest. Le danger est à l’est de la bouée ; vous passez à l’ouest, avec une bonne marge, après avoir vérifié sur la carte.' },
        { type: 'attention', texte: 'Une cardinale ne dit pas l’étendue du danger. Gardez de la distance et vérifiez toujours la carte : un plateau rocheux peut s’étendre loin de la bouée.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Les périodes réglementaires : est 10 s (scintillant) ou 5 s (rapide) ; sud 15 s ou 10 s ; ouest 15 s ou 10 s. Les dangers nouveaux sont souvent balisés par des cardinales, dont l’une peut être doublée si le danger est grave.' }
      ],
      pointsCles: [
        'Une cardinale se laisse du côté de son nom.',
        'Les pointes des cônes montrent où est le noir sur la bouée.',
        'Feu blanc : nord continu, est 3, sud 6 + éclat long, ouest 9.',
        'Toujours compléter par la carte et garder une marge.'
      ],
      termes: ['Marque cardinale'],
      themes: ['balisage-cotier'],
      sources: ['buoy', 'port']
    },
    {
      id: 'balisage-autres',
      titre: 'Danger isolé, eaux saines, marques spéciales et dangers nouveaux',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Reconnaître le danger isolé et les eaux saines.',
        'Comprendre le rôle d’une marque spéciale jaune.',
        'Identifier la bouée d’épave en cas d’urgence.'
      ],
      intro: 'Il reste quatre marques à connaître. Chacune a ses couleurs et un voyant qui la résume. Quand vous les aurez retenues, vous saurez lire presque toutes les bouées de nos côtes.',
      blocs: [
        { type: 'visuel', cle: 'bouee/danger-isole', legende: 'Danger isolé : noire avec une ou plusieurs larges bandes rouges horizontales, deux sphères noires, feu blanc à 2 éclats.' },
        { type: 'texte', titre: 'Le danger isolé', texte: 'La [[Marque de danger isolé]] est posée **sur** un danger de petite taille (une roche isolée, une épave), **entouré d’eaux navigables**. Elle est **noire avec une ou plusieurs larges bandes rouges horizontales**, surmontée de **deux sphères noires**. Son feu est **blanc, à 2 éclats groupés**. On peut passer de tous les côtés, mais **pas à proximité immédiate** : le danger est juste dessous.' },
        { type: 'visuel', cle: 'bouee/eaux-saines', legende: 'Eaux saines : bandes verticales rouges et blanches, une sphère rouge, feu blanc isophase, à occultations, à un éclat long toutes les 10 s, ou « A » en morse.' },
        { type: 'texte', titre: 'Les eaux saines', texte: 'La [[Marque d’eaux saines]] indique que **l’eau est navigable tout autour**. Elle marque souvent l’axe ou l’entrée d’un chenal, ou l’atterrissage (l’arrivée depuis le large vers une côte). Elle porte des **bandes verticales rouges et blanches** et **une sphère rouge**. Son feu est **blanc** : isophase, à occultations, à un éclat long toutes les 10 secondes, ou reproduisant la lettre **A** du morse (un point, un trait).' },
        { type: 'visuel', cle: 'bouee/speciale', legende: 'Marque spéciale : jaune, voyant en forme de X jaune pour les marques durables, feu jaune.' },
        { type: 'texte', titre: 'Les marques spéciales', texte: 'Une [[Marque spéciale]] est **jaune**, de forme quelconque ; en France, les marques durables portent un **voyant jaune en forme de X**. Son feu, s’il existe, est **jaune**. Elle ne sert pas d’abord à guider : elle signale **une zone ou un ouvrage particulier**, décrit sur la carte ou dans les documents nautiques : zone de cultures marines, câble sous-marin, zone militaire, zone réservée aux loisirs, bouée de mesures… Les bouées jaunes de plage relèvent de cette logique.' },
        { type: 'texte', titre: 'Les dangers nouveaux', texte: 'Un [[Danger nouveau]] est un obstacle récemment découvert qui ne figure pas encore sur les cartes, comme une épave après un naufrage. On le balise généralement avec des **cardinales ou des latérales**, parfois un danger isolé, avec des feux scintillants. Si le danger est grave, une des marques est **doublée** (deux marques identiques côte à côte). Depuis 2006 existe aussi la **bouée d’épave en cas d’urgence** : **rayures verticales bleues et jaunes**, **croix jaune droite** (en forme de +) au sommet, et un **feu alternant bleu et jaune**.' },
        { type: 'visuel', cle: 'bouee/danger-nouveau', legende: 'Bouée d’épave en cas d’urgence : bandes verticales bleues et jaunes, croix jaune, feu alternativement bleu et jaune.' },
        { type: 'exemple', titre: 'En pratique', texte: 'À l’approche d’une baie, vous apercevez plusieurs petites bouées jaunes alignées. La carte indique une zone de cultures marines : vous la contournez, car des cordages et des pieux peuvent être à fleur d’eau.' },
        { type: 'astuce', texte: '**Deux sphères noires = danger** (comme deux yeux qui vous fixent). **Une sphère rouge = la voie est libre.** **X jaune = zone spéciale, regardez la carte.** **Croix jaune sur bleu et jaune = épave toute récente.**' },
        { type: 'attention', texte: 'Ne vous amarrez jamais à une bouée de balisage : c’est dangereux, cela peut masquer la marque aux autres navigateurs, et c’est interdit (en Méditerranée, l’arrêté du préfet maritime n° 109/2024, art. 9, le dit en toutes lettres).' }
      ],
      pointsCles: [
        'Danger isolé : noir et rouge, deux sphères noires, 2 éclats blancs. Ne pas s’en approcher.',
        'Eaux saines : bandes verticales rouges et blanches, sphère rouge. Eau libre tout autour.',
        'Marque spéciale : jaune, X jaune. Consulter la carte pour savoir ce qu’elle signale.',
        'Épave récente : bleu et jaune, croix jaune, feu bleu et jaune alterné.'
      ],
      termes: ['Marque de danger isolé', 'Marque d’eaux saines', 'Marque spéciale', 'Danger nouveau'],
      themes: ['balisage-cotier'],
      sources: ['buoy', 'port', 'local']
    },
    {
      id: 'balisage-plages',
      titre: 'Le balisage des plages',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Reconnaître la limite de la bande des 300 mètres.',
        'Emprunter correctement un chenal traversier.',
        'Lire les pictogrammes d’autorisation et d’interdiction.'
      ],
      intro: 'L’été, près des plages, des bouées jaunes délimitent des zones pour les baigneurs, les planches à voile et les bateaux. Elles protègent des personnes dans l’eau : c’est le balisage à respecter avec le plus de rigueur.',
      blocs: [
        { type: 'visuel', cle: 'scene/plage-300m', legende: 'Plage balisée : limite des 300 m par des bouées sphériques jaunes, zone réservée aux baigneurs et chenal traversier.' },
        { type: 'texte', titre: 'La bande des 300 mètres', texte: 'Le long du rivage s’étend la [[Bande des 300 mètres]]. Elle se mesure **depuis la limite des eaux au moment considéré** : elle se déplace donc avec la marée. Les arrêtés des trois préfets maritimes de métropole y **limitent la vitesse à 5 nœuds**, même sans balisage, sauf dans les chenaux et zones prévus localement. Sa **limite extérieure** est souvent matérialisée par des **bouées sphériques jaunes**, mouillées environ tous les 200 mètres. Dans cette bande, des zones peuvent être **réservées aux baigneurs**, **interdites aux engins à moteur**, ou dédiées à une activité (planche à voile, par exemple).' },
        { type: 'texte', titre: 'Le chenal traversier', texte: 'Un [[Chenal traversier]] permet aux bateaux et engins de rejoindre le rivage depuis le large, ou de le quitter, **sans traverser les zones de baignade**. Il est interdit aux baigneurs. Ses limites sont des **bouées jaunes** : **cylindriques à bâbord** et **coniques à tribord**, **en venant du large**, comme pour un chenal portuaire. Les deux bouées d’entrée sont plus grosses, et les bouées se rapprochent les unes des autres vers la plage.' },
        { type: 'visuel', cle: 'scene/chenal-traversier', legende: 'Chenal traversier vu du large : bouées jaunes cylindriques à bâbord, coniques à tribord.' },
        { type: 'visuel', cle: 'pictogramme/plage', legende: 'Pictogrammes sur les bouées : figure blanche sur fond bleu = activité autorisée ; figure noire sur fond blanc, bordé et barré de rouge = activité interdite.' },
        { type: 'texte', titre: 'Les pictogrammes', texte: 'Les bouées sphériques jaunes peuvent porter un pictogramme. **Figure blanche sur fond bleu** : l’activité est **autorisée**. **Figure noire sur fond blanc, bordé et barré de rouge** : l’activité est **interdite**. Des panneaux à terre complètent le balisage flottant. Ces zones sont créées par arrêté du préfet maritime ou du maire, souvent pour la saison estivale.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Vous voulez déposer un ami sur une plage. Une ligne de bouées jaunes sphériques longe la plage, avec un chenal balisé un peu plus loin.', question: 'Comment procédez-vous ?', reponse: 'Vous rejoignez l’entrée du chenal traversier, vous l’empruntez à 5 nœuds au plus, en laissant les bouées cylindriques à bâbord et les coniques à tribord, et vous ne coupez pas à travers la zone de baignade.' },
        { type: 'attention', texte: 'Même sans bouées, la limitation de vitesse dans la bande des 300 mètres s’applique : sur les trois façades de métropole, les arrêtés des préfets maritimes la rendent générale et permanente. Des baigneurs ou des nageurs peuvent être loin du bord.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Les règles détaillées (zones, horaires, engins autorisés) figurent dans les arrêtés de balisage de chaque commune. Par exemple, en Méditerranée, l’arrêté du préfet maritime fixe une vitesse de 5 nœuds dans la bande des 300 mètres et interdit de stationner ou de mouiller dans les chenaux d’accès au rivage.' }
      ],
      pointsCles: [
        'Bande des 300 mètres : 5 nœuds maximum, sauf disposition locale contraire.',
        'Limite extérieure et zones : bouées sphériques jaunes.',
        'Chenal traversier : bouées jaunes, cylindres à bâbord et cônes à tribord en venant du large.',
        'Pictogramme bleu = autorisé ; barré de rouge = interdit.'
      ],
      termes: ['Bande des 300 mètres', 'Chenal traversier'],
      themes: ['balisage-plages', 'zones-usage'],
      sources: ['beachLaw', 'port', 'beach', 'local', 'localAtl', 'localManche']
    }
  ],
  questions: [
    // — Latérales et sens conventionnel —
    {
      id: 'balisage-q001', type: 'visuel', lecon: 'balisage-laterales', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'En région A, vous entrez dans un port en venant du large. De quel côté devez-vous laisser cette marque ?',
      visuel: 'bouee/lateral-babord-a?masque',
      options: ['Sur votre bâbord (à gauche)', 'Sur votre tribord (à droite)', 'Indifféremment'],
      correct: [0],
      explication: 'Cette marque rouge et cylindrique est une marque bâbord de la région A. En entrant, dans le sens conventionnel, on la laisse à bâbord. Elle borde le chenal : on ne la laisse pas de n’importe quel côté.',
      sources: ['buoy'], reference: 'Arrêté du 30/11/2017 ; Shom, ouvrage 3, § 1.2.2'
    },
    {
      id: 'balisage-q002', type: 'visuel', lecon: 'balisage-laterales', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'Région A. Quel est le nom de cette marque ?',
      visuel: 'bouee/lateral-tribord-a?masque',
      options: ['Marque bâbord', 'Marque tribord', 'Marque d’eaux saines', 'Marque spéciale'],
      correct: [1],
      explication: 'Verte et conique (pointe en haut) : marque tribord en région A. La marque bâbord est rouge et cylindrique, les eaux saines sont rayées rouge et blanc, la marque spéciale est jaune.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.2 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q003', type: 'choix', lecon: 'balisage-laterales', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'Que signifie « sens conventionnel du balisage » pour un chenal portuaire ?',
      options: ['Le sens d’un bateau qui sort du port vers le large', 'Le sens d’un bateau qui vient du large et entre au port', 'Le sens du courant de marée montante'],
      correct: [1],
      explication: 'Le sens conventionnel est celui que suit un navire venant du large lorsqu’il s’approche d’un port, d’une rivière ou d’un estuaire. Il ne dépend ni de la marée ni du courant.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.1.4'
    },
    {
      id: 'balisage-q004', type: 'choix', lecon: 'balisage-laterales', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'En région A, vous quittez le port pour rejoindre le large. Comment laissez-vous les marques latérales ?',
      options: ['Les rouges à bâbord, les vertes à tribord', 'Les rouges à tribord, les vertes à bâbord', 'Toutes à tribord'],
      correct: [1],
      explication: 'En sortant, vous allez à contre-sens du sens conventionnel. Les marques bâbord (rouges) se retrouvent donc sur votre tribord, et les marques tribord (vertes) sur votre bâbord.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.2 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q005', type: 'choix', lecon: 'balisage-laterales', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'De nuit, en région A, quelle est la couleur du feu d’une marque tribord ?',
      options: ['Rouge', 'Vert', 'Blanc', 'Jaune'],
      correct: [1],
      explication: 'Le feu reprend la couleur de la marque : vert pour la marque tribord, rouge pour la marque bâbord. Le blanc est réservé aux cardinales, au danger isolé et aux eaux saines ; le jaune aux marques spéciales.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.2 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q006', type: 'visuel', lecon: 'balisage-laterales', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'Région A, vous entrez au port. Laquelle de ces marques devez-vous laisser sur votre tribord ?',
      optionsVisuels: ['bouee/lateral-babord-a?masque', 'bouee/lateral-tribord-a?masque', 'bouee/eaux-saines?masque'],
      options: ['Bouée rouge cylindrique', 'Bouée verte conique', 'Bouée à bandes verticales rouges et blanches'],
      correct: [1],
      explication: 'En entrant (sens conventionnel), on laisse à tribord la marque tribord : verte et conique en région A. La rouge cylindrique se laisse à bâbord ; les eaux saines indiquent une eau libre tout autour.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.2 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q007', type: 'visuel', lecon: 'balisage-laterales', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'Sur ce schéma d’entrée de port (région A), la flèche indique le sens d’arrivée depuis le large. Quelles affirmations sont exactes ? Plusieurs réponses possibles.',
      visuel: 'scene/chenal-entree?masque',
      options: ['Les marques rouges bordent le côté bâbord du chenal', 'En entrant, on laisse les marques vertes à tribord', 'En sortant, on laisse les marques rouges à bâbord', 'Il faut passer entre une marque rouge et la côte'],
      correct: [0, 1],
      explication: 'En région A, les rouges bordent le côté bâbord et les vertes le côté tribord, dans le sens d’entrée. En sortant, on laisse donc les rouges à tribord, pas à bâbord. Passer entre une marque et la côte vous ferait sortir du chenal.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.2 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q008', type: 'choix', lecon: 'balisage-laterales', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'Région A. Le long d’une côte, loin de tout port, vous croisez une marque latérale. Comment savoir dans quel sens elle doit être comprise ?',
      options: ['On la lit toujours en allant vers le nord', 'La carte marine indique le sens conventionnel par un symbole (flèche)', 'On la lit dans le sens du vent'],
      correct: [1],
      explication: 'Hors des approches de port, le sens conventionnel est fixé par l’autorité et indiqué dans les documents nautiques et, sur la carte, par une flèche. Ni le nord ni le vent ne servent de référence.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.2 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q009', type: 'choix', lecon: 'balisage-laterales', theme: 'balisage-cotier', difficulte: 3, examen: true,
      enonce: 'Région A, de nuit, vous entrez au port. Vous voyez droit devant un feu rouge à éclats sur votre gauche et un feu vert à éclats sur votre droite, à égale distance. Que faites-vous ?',
      options: ['Vous passez entre les deux feux', 'Vous laissez les deux feux sur votre tribord', 'Vous passez à gauche du feu rouge'],
      correct: [0],
      explication: 'En entrant, le feu rouge (marque bâbord) doit rester à votre gauche et le feu vert (marque tribord) à votre droite : vous passez donc entre les deux, dans le chenal. Passer à gauche du feu rouge vous ferait sortir du chenal, côté danger.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.2 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q010', type: 'association', lecon: 'balisage-laterales', theme: 'balisage-cotier', difficulte: 1, examen: false,
      enonce: 'Région A : associez chaque marque à sa description.',
      paires: [
        ['Marque bâbord', 'Rouge, cylindrique, feu rouge'],
        ['Marque tribord', 'Verte, conique, feu vert'],
        ['Marque d’eaux saines', 'Rayures verticales rouges et blanches, sphère rouge'],
        ['Marque spéciale', 'Jaune, voyant en X jaune'],
        ['Marque de danger isolé', 'Noire à bandes rouges, deux sphères noires']
      ],
      explication: 'La couleur du corps et le voyant suffisent presque toujours à identifier une marque de jour.',
      sources: ['buoy', 'port'], reference: 'Shom, ouvrage 3, § 1.2.2 ; arrêté du 30/11/2017, annexe I'
    },
    // — Bifurcations et région B —
    {
      id: 'balisage-q011', type: 'visuel', lecon: 'balisage-bifurcation-region-b', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'Région A, vous remontez le chenal depuis le large. De quel côté laissez-vous cette marque, pour suivre le chenal préféré ?',
      visuel: 'bouee/bifurcation-tribord-a?masque',
      options: ['À bâbord : le chenal préféré est sur tribord', 'À tribord : le chenal préféré est sur bâbord', 'Elle se contourne par le nord'],
      correct: [0],
      explication: 'Corps rouge avec une large bande verte : la couleur principale est le rouge, la marque se traite comme une marque bâbord et se laisse à bâbord. Le chenal préféré est donc sur tribord. Une marque se contourne par le nord seulement s’il s’agit d’une cardinale nord.',
      sources: ['buoy', 'port'], reference: 'Shom, ouvrage 3, § 1.2.2 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q012', type: 'choix', lecon: 'balisage-bifurcation-region-b', theme: 'balisage-cotier', difficulte: 3, examen: true,
      enonce: 'Région A, de nuit. Une bouée montre un feu vert dont le rythme est 2 éclats, une pause, puis 1 éclat. De quoi s’agit-il ?',
      options: ['D’une marque tribord ordinaire', 'D’une marque de bifurcation à laisser à tribord, chenal préféré sur bâbord', 'D’une marque de bifurcation à laisser à bâbord, chenal préféré sur tribord', 'D’une cardinale est'],
      correct: [1],
      explication: 'Le rythme 2 + 1 éclats est réservé aux marques de bifurcation. Le feu vert indique une marque principalement verte, qui se laisse à tribord : le chenal préféré est alors sur bâbord. Une cardinale a toujours un feu blanc.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.2'
    },
    {
      id: 'balisage-q013', type: 'choix', lecon: 'balisage-bifurcation-region-b', theme: 'balisage-region-b', difficulte: 2, examen: true,
      enonce: 'Région B (par exemple aux Antilles), vous entrez au port en venant du large. De quel côté laissez-vous les marques rouges ?',
      options: ['À bâbord, comme en région A', 'À tribord', 'Indifféremment, elles marquent l’axe du chenal'],
      correct: [1],
      explication: 'En région B, les couleurs des marques latérales sont inversées : la marque tribord est rouge. En entrant, on laisse donc les rouges à tribord. L’axe du chenal est signalé par une marque d’eaux saines, pas par des marques rouges.',
      sources: ['buoy'], reference: 'Arrêté du 30/11/2017, annexe I (régions A et B) ; Shom, ouvrage 3, § 1.2.2'
    },
    {
      id: 'balisage-q014', type: 'choix', lecon: 'balisage-bifurcation-region-b', theme: 'balisage-region-b', difficulte: 2, examen: true,
      enonce: 'Qu’est-ce qui change entre la région A et la région B ?',
      options: ['Les couleurs des marques latérales uniquement', 'Les formes et les couleurs des marques latérales', 'Les couleurs des cardinales', 'Le sens des voyants des cardinales'],
      correct: [0],
      explication: 'Seules les couleurs des latérales s’inversent (rouge et vert). Les formes restent : cylindre pour bâbord, cône pour tribord. Les cardinales, le danger isolé, les eaux saines et les marques spéciales sont identiques dans les deux régions.',
      sources: ['buoy'], reference: 'Arrêté du 30/11/2017, annexe I (régions A et B) ; Shom, ouvrage 3, § 1.2.2'
    },
    {
      id: 'balisage-q015', type: 'visuel', lecon: 'balisage-bifurcation-region-b', theme: 'balisage-region-b', difficulte: 3, examen: true,
      enonce: 'Vous naviguez en région B et entrez au port depuis le large. Cette marque est devant vous. De quel côté la laissez-vous ?',
      visuel: 'bouee/lateral-babord-b?masque',
      options: ['Sur votre bâbord', 'Sur votre tribord', 'Il faut la contourner par l’ouest'],
      correct: [0],
      explication: 'En région B, la marque bâbord est verte et garde sa forme cylindrique. En entrant, on la laisse à bâbord. Le piège est de se fier à la couleur « verte = tribord » de la région A : la forme cylindrique confirme qu’il s’agit d’une marque bâbord.',
      sources: ['buoy'], reference: 'Arrêté du 30/11/2017, annexe I (régions A et B) ; Shom, ouvrage 3, § 1.2.2'
    },
    {
      id: 'balisage-q016', type: 'choix', lecon: 'balisage-bifurcation-region-b', theme: 'balisage-region-b', difficulte: 1, examen: true,
      enonce: 'Dans quelle région de balisage se trouvent les côtes de France métropolitaine ?',
      options: ['Région A', 'Région B', 'Région A en Manche, région B en Méditerranée'],
      correct: [0],
      explication: 'Toute l’Europe, dont la France métropolitaine (Manche, Atlantique et Méditerranée), est en région A. La région B concerne notamment le continent américain ; côté français, notamment la Guadeloupe, la Martinique, Saint-Barthélemy, Saint-Martin, la Guyane et Saint-Pierre-et-Miquelon.',
      sources: ['buoy'], reference: 'Arrêté du 30/11/2017, annexe I (régions A et B) ; Shom, ouvrage 3, § 1.2.2'
    },
    // — Cardinales —
    {
      id: 'balisage-q017', type: 'visuel', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'Quelle est cette marque ?',
      visuel: 'bouee/cardinal-n?masque',
      options: ['Cardinale nord', 'Cardinale sud', 'Cardinale est', 'Cardinale ouest'],
      correct: [0],
      explication: 'Deux cônes pointes en haut, noir en haut et jaune en bas : cardinale nord. Au sud, les pointes sont vers le bas ; à l’est, base contre base ; à l’ouest, pointe contre pointe.',
      sources: ['buoy', 'port'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q018', type: 'visuel', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'De quel côté de cette marque devez-vous passer ?',
      visuel: 'bouee/cardinal-s?masque',
      options: ['Au nord de la marque', 'Au sud de la marque', 'À l’est de la marque'],
      correct: [1],
      explication: 'Pointes vers le bas, jaune sur noir : cardinale sud. Les eaux navigables sont au sud de la marque, on passe donc au sud. Le danger se trouve au nord.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q019', type: 'visuel', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'Quelle est cette marque ?',
      visuel: 'bouee/cardinal-e?masque',
      options: ['Cardinale ouest', 'Cardinale est', 'Marque de danger isolé', 'Cardinale sud'],
      correct: [1],
      explication: 'Cônes base contre base (pointes vers l’extérieur) et corps noir-jaune-noir : cardinale est. L’ouest a les pointes face à face et un corps jaune-noir-jaune. Le danger isolé porte deux sphères, pas des cônes.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q020', type: 'visuel', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'Où se trouve le danger signalé par cette marque ?',
      visuel: 'bouee/cardinal-o?masque',
      options: ['À l’ouest de la marque', 'À l’est de la marque', 'Juste sous la marque'],
      correct: [1],
      explication: 'Cônes pointe contre pointe, corps jaune-noir-jaune : cardinale ouest. On passe à l’ouest, le danger est donc du côté opposé, à l’est. Seule la marque de danger isolé est posée directement sur le danger.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q021', type: 'choix', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'De nuit, quelle est la couleur du feu d’une marque cardinale ?',
      options: ['Blanc', 'Jaune', 'Rouge', 'Vert'],
      correct: [0],
      explication: 'Toutes les cardinales ont un feu blanc, scintillant ou scintillant rapide. C’est le nombre de scintillements qui indique la direction.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q022', type: 'choix', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'De nuit, vous observez un feu blanc : 6 scintillements suivis d’un éclat long, puis une obscurité. Quelle marque est-ce ?',
      options: ['Cardinale est', 'Cardinale sud', 'Cardinale ouest', 'Marque de danger isolé'],
      correct: [1],
      explication: 'Six scintillements plus un éclat long : cardinale sud (6 heures sur le cadran). L’est donne 3 scintillements, l’ouest 9, le danger isolé 2 éclats.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.3'
    },
    {
      id: 'balisage-q023', type: 'choix', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'De nuit, un feu blanc scintille sans interruption. De quelle marque s’agit-il, et de quel côté passer ?',
      options: ['Cardinale nord : passer au nord', 'Cardinale nord : passer au sud', 'Eaux saines : passer de n’importe quel côté'],
      correct: [0],
      explication: 'Un scintillement continu caractérise la cardinale nord, qui se laisse au nord. Les eaux saines ont un feu isophase, à occultations, à éclat long ou en morse A, jamais scintillant.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q024', type: 'choix', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 3, examen: true,
      enonce: 'Vous faites route au 270° (vers l’ouest). Une cardinale est se trouve droit devant. Quelle manœuvre est cohérente ?',
      options: ['Continuer tout droit et la laisser sur l’avant', 'Passer à l’est de la marque, donc ne pas la dépasser vers l’ouest : modifier la route pour contourner le danger selon la carte', 'Passer à l’ouest de la marque en la laissant sur votre bâbord'],
      correct: [1],
      explication: 'Une cardinale est indique des eaux navigables à l’est de la marque ; le danger est à l’ouest. En allant vers l’ouest, poursuivre au-delà de la bouée vous mènerait sur le danger. Il faut rester à l’est et contourner la zone dangereuse en s’aidant de la carte.',
      sources: ['buoy', 'cards'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q025', type: 'choix', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 3, examen: true,
      enonce: 'Feu blanc : 9 scintillements rapides toutes les 10 secondes. Quelle marque et quel côté de passage ?',
      options: ['Cardinale ouest, passer à l’ouest', 'Cardinale est, passer à l’est', 'Cardinale sud, passer au sud'],
      correct: [0],
      explication: 'Neuf scintillements (9 heures) : cardinale ouest, version scintillant rapide de période 10 s. On passe à l’ouest. L’est en compte 3, le sud 6 plus un éclat long.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q026', type: 'association', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 2, examen: false,
      enonce: 'Associez chaque cardinale à son feu de nuit.',
      paires: [
        ['Cardinale nord', 'Scintillement continu'],
        ['Cardinale est', '3 scintillements'],
        ['Cardinale sud', '6 scintillements et un éclat long'],
        ['Cardinale ouest', '9 scintillements']
      ],
      explication: 'Le nombre de scintillements suit le cadran d’une montre : 3 heures à l’est, 6 heures au sud, 9 heures à l’ouest, et « midi » continu au nord.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q027', type: 'visuel', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'Vous voulez passer au sud d’un haut-fond. Quelle marque vous indique que c’est possible ?',
      optionsVisuels: ['bouee/cardinal-n?masque', 'bouee/cardinal-s?masque', 'bouee/cardinal-e?masque', 'bouee/cardinal-o?masque'],
      options: ['Cônes pointes en haut, noir sur jaune', 'Cônes pointes en bas, jaune sur noir', 'Cônes base contre base, noir-jaune-noir', 'Cônes pointe contre pointe, jaune-noir-jaune'],
      correct: [1],
      explication: 'Pour passer au sud, il faut une cardinale sud : cônes pointes en bas, jaune en haut et noir en bas. Les autres sont respectivement nord, est et ouest.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q028', type: 'visuel', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'Sur ce schéma, quatre cardinales entourent un même danger. Quelles affirmations sont exactes ? Plusieurs réponses possibles.',
      visuel: 'scene/cardinales-danger?masque',
      options: ['La cardinale nord se trouve au nord du danger', 'On peut passer au sud de la cardinale sud', 'On doit passer entre la cardinale ouest et le danger', 'Chaque cardinale se laisse du côté de son nom'],
      correct: [0, 1, 3],
      explication: 'Chaque cardinale est placée du côté de son nom par rapport au danger et se laisse de ce côté : la nord au nord, la sud au sud. Passer entre une cardinale et le danger, c’est précisément aller du côté dangereux.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q029', type: 'multi', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'Quelles caractéristiques sont communes à toutes les marques cardinales ? Plusieurs réponses possibles.',
      options: ['Couleurs jaune et noire', 'Voyant formé de deux cônes noirs', 'Feu blanc', 'Feu au rythme 2 + 1 éclats'],
      correct: [0, 1, 2],
      explication: 'Toutes les cardinales sont jaunes et noires, portent deux cônes noirs et un feu blanc scintillant. Le rythme 2 + 1 éclats est celui des marques de bifurcation, avec un feu rouge ou vert.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    // — Autres marques —
    {
      id: 'balisage-q030', type: 'visuel', lecon: 'balisage-autres', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'Que signale cette marque ?',
      visuel: 'bouee/danger-isole?masque',
      options: ['Un danger de petite étendue, entouré d’eaux navigables', 'L’axe d’un chenal', 'Une zone réservée aux loisirs', 'Une épave toute récente non cartographiée, uniquement'],
      correct: [0],
      explication: 'Noire avec bande rouge et deux sphères noires : marque de danger isolé, posée sur un danger de faible étendue autour duquel l’eau est navigable. L’axe d’un chenal est marqué par les eaux saines, une zone de loisirs par des marques jaunes.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.4 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q031', type: 'visuel', lecon: 'balisage-autres', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'Que vous indique cette marque ?',
      visuel: 'bouee/eaux-saines?masque',
      options: ['Que les eaux sont navigables tout autour', 'Qu’il faut la laisser à bâbord', 'Qu’un danger se trouve juste dessous'],
      correct: [0],
      explication: 'Rayures verticales rouges et blanches et sphère rouge : marque d’eaux saines. L’eau est navigable tout autour ; elle signale souvent l’axe ou l’entrée d’un chenal. Ce n’est pas une latérale, ni une marque de danger.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.5 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q032', type: 'choix', lecon: 'balisage-autres', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'De nuit, vous voyez un feu blanc : 2 éclats groupés, puis une longue obscurité. Quelle marque est-ce ?',
      options: ['Marque d’eaux saines', 'Marque de danger isolé', 'Cardinale est', 'Marque spéciale'],
      correct: [1],
      explication: 'Deux éclats blancs groupés : marque de danger isolé (en écho à ses deux sphères noires). La cardinale est a 3 scintillements, les eaux saines un feu isophase, à occultations, à éclat long ou en morse A, et la marque spéciale un feu jaune.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.4 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q033', type: 'visuel', lecon: 'balisage-autres', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'Cette marque jaune se trouve près de votre route. Que faites-vous ?',
      visuel: 'bouee/speciale?masque',
      options: ['Je consulte la carte pour savoir quelle zone ou quel ouvrage elle signale', 'Je la laisse à tribord, comme une marque verte', 'Je passe au plus près : elle marque toujours une eau profonde'],
      correct: [0],
      explication: 'Une marque spéciale (jaune, X jaune) signale une zone ou un ouvrage particulier : cultures marines, câble, zone militaire, zone de loisirs… Sa signification précise se lit sur la carte. Ce n’est ni une latérale ni une marque d’eaux saines.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.6 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q034', type: 'choix', lecon: 'balisage-autres', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'Quel est le voyant d’une marque d’eaux saines ?',
      options: ['Une sphère rouge', 'Deux sphères noires', 'Un X jaune', 'Une croix jaune droite'],
      correct: [0],
      explication: 'Les eaux saines portent une seule sphère rouge. Deux sphères noires : danger isolé. X jaune : marque spéciale. Croix jaune droite : bouée d’épave en cas d’urgence.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.5 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q035', type: 'visuel', lecon: 'balisage-autres', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'Vous apercevez cette bouée qui n’apparaît pas sur votre carte. Que signifie-t-elle ?',
      visuel: 'bouee/danger-nouveau?masque',
      options: ['Une épave récente, signalée en urgence', 'Une zone de baignade', 'Un point de mouillage autorisé', 'Une limite de région de balisage'],
      correct: [0],
      explication: 'Rayures verticales bleues et jaunes et croix jaune : bouée d’épave en cas d’urgence, mise en place avant que l’épave figure sur les cartes. Il faut s’en écarter largement.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.7.3'
    },
    {
      id: 'balisage-q036', type: 'choix', lecon: 'balisage-autres', theme: 'balisage-cotier', difficulte: 3, examen: true,
      enonce: 'De nuit, vous voyez un feu qui alterne une lumière bleue et une lumière jaune. Quelle est la conduite adaptée ?',
      options: ['S’en approcher pour identifier le bateau de police', 'S’en écarter : il signale une épave récente', 'Le laisser à tribord, comme une marque verte'],
      correct: [1],
      explication: 'Le feu alternatif bleu et jaune est celui de la bouée d’épave en cas d’urgence. Il a été choisi pour ne pas être confondu avec les feux bleus des services de secours. On s’en écarte largement.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.7 (bouée d’épave d’urgence)'
    },
    {
      id: 'balisage-q037', type: 'choix', lecon: 'balisage-autres', theme: 'balisage-cotier', difficulte: 3, examen: true,
      enonce: 'Un danger nouveau jugé grave a été balisé par une cardinale. Quel indice vous le signale en plus ?',
      options: ['La cardinale est doublée par une marque identique', 'La cardinale est peinte en rouge', 'Le feu devient vert'],
      correct: [0],
      explication: 'Lorsque le danger nouveau est jugé particulièrement grave, au moins une des marques utilisées est doublée par une marque en tous points identique. Les couleurs et la couleur du feu ne changent pas.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.7.2'
    },
    {
      id: 'balisage-q038', type: 'multi', lecon: 'balisage-autres', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'Que peut signaler une marque spéciale jaune ? Plusieurs réponses possibles.',
      options: ['Une zone de cultures marines', 'Un câble ou une canalisation sous-marine', 'Une zone d’exercices militaires', 'Le côté bâbord d’un chenal portuaire'],
      correct: [0, 1, 2],
      explication: 'Les marques spéciales indiquent des zones ou ouvrages particuliers : cultures marines, câbles, zones militaires, zones de loisirs, bouées de mesures… Le côté bâbord d’un chenal est balisé par des latérales.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.6 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q039', type: 'visuel', lecon: 'balisage-autres', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'Laquelle de ces marques est posée directement sur le danger qu’elle signale ?',
      optionsVisuels: ['bouee/danger-isole?masque', 'bouee/eaux-saines?masque', 'bouee/cardinal-n?masque'],
      options: ['Noire à bande rouge, deux sphères noires', 'Rayures verticales rouges et blanches, sphère rouge', 'Noire sur jaune, cônes pointes en haut'],
      correct: [0],
      explication: 'La marque de danger isolé est posée sur le danger lui-même. Les eaux saines indiquent au contraire une eau libre tout autour, et une cardinale nord est placée au nord du danger.',
      sources: ['buoy'], reference: 'Shom, ouvrage 3, § 1.2.4 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q040', type: 'association', lecon: 'balisage-autres', theme: 'balisage-cotier', difficulte: 2, examen: false,
      enonce: 'Associez chaque voyant à la marque qui le porte.',
      paires: [
        ['Deux sphères noires', 'Danger isolé'],
        ['Une sphère rouge', 'Eaux saines'],
        ['Un X jaune', 'Marque spéciale'],
        ['Une croix jaune droite', 'Bouée d’épave en cas d’urgence'],
        ['Deux cônes pointes en haut', 'Cardinale nord']
      ],
      explication: 'Le voyant se voit souvent avant les couleurs : il permet d’identifier une marque de loin, même à contre-jour.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.2.3 à 1.2.7'
    },
    // — Plages —
    {
      id: 'balisage-q041', type: 'choix', lecon: 'balisage-plages', theme: 'balisage-plages', difficulte: 1, examen: true,
      enonce: 'Comment est généralement matérialisée la limite extérieure de la bande des 300 mètres ?',
      options: ['Par des bouées sphériques jaunes', 'Par des cardinales', 'Par des bouées rouges et vertes'],
      correct: [0],
      explication: 'La limite extérieure de la bande des 300 mètres est balisée par des bouées sphériques jaunes, mouillées environ tous les 200 m. Les cardinales et les latérales rouges et vertes ont d’autres rôles.',
      sources: ['port', 'beach'], reference: 'Arrêté du 27/03/1991, annexe I'
    },
    {
      id: 'balisage-q042', type: 'choix', lecon: 'balisage-plages', theme: 'balisage-plages', difficulte: 1, examen: true,
      enonce: 'Sauf disposition locale contraire, quelle est la vitesse maximale d’un bateau dans la bande des 300 mètres ?',
      options: ['3 nœuds', '5 nœuds', '10 nœuds'],
      correct: [1],
      explication: 'Dans la bande des 300 mètres, la vitesse est limitée à 5 nœuds. Un arrêté local peut prévoir une autre valeur dans certains chenaux ou zones.',
      sources: ['local', 'localAtl', 'localManche'], reference: 'Arrêtés des préfets maritimes : Méditerranée n° 109/2024 art. 2 ; Atlantique n° 2018/090 art. 2 ; Manche n° 41/2018 art. 2'
    },
    {
      id: 'balisage-q043', type: 'visuel', lecon: 'balisage-plages', theme: 'balisage-plages', difficulte: 2, examen: true,
      enonce: 'Vous arrivez du large pour accoster sur une plage, par ce chenal traversier. Comment laissez-vous les bouées jaunes ?',
      visuel: 'scene/chenal-traversier?masque',
      options: ['Les cylindriques à bâbord, les coniques à tribord', 'Les coniques à bâbord, les cylindriques à tribord', 'Toutes à tribord'],
      correct: [0],
      explication: 'Dans un chenal traversier, les bouées jaunes reprennent les formes des latérales : cylindriques à bâbord et coniques à tribord, en venant du large.',
      sources: ['beachLaw', 'port'], reference: 'Arrêté du 27/03/1991, annexe I § 2 ; Shom, ouvrage 3, § 1.4.3'
    },
    {
      id: 'balisage-q044', type: 'visuel', lecon: 'balisage-plages', theme: 'balisage-plages', difficulte: 1, examen: true,
      enonce: 'Une bouée jaune porte ce pictogramme : figure noire sur fond blanc, bordé et barré de rouge. Que signifie-t-il ?',
      visuel: 'pictogramme/plage?masque',
      options: ['L’activité représentée est interdite dans la zone', 'L’activité représentée est autorisée dans la zone', 'La zone est réservée aux bateaux à moteur'],
      correct: [0],
      explication: 'Figure noire sur fond blanc, bordé et barré de rouge : interdiction. Une autorisation est représentée par une figure blanche sur fond bleu.',
      sources: ['port'], reference: 'Arrêté du 27/03/1991, annexe II'
    },
    {
      id: 'balisage-q045', type: 'multi', lecon: 'balisage-plages', theme: 'balisage-plages', difficulte: 2, examen: true,
      enonce: 'À propos du chenal traversier, quelles affirmations sont exactes ? Plusieurs réponses possibles.',
      options: ['Il permet de rejoindre le rivage sans traverser la zone de baignade', 'Il est interdit aux baigneurs', 'Les bouées d’entrée sont plus grosses que les suivantes', 'On peut y mouiller pour profiter de la plage'],
      correct: [0, 1, 2],
      explication: 'Le chenal traversier est un couloir de passage interdit aux baigneurs, dont les deux bouées d’entrée sont plus grosses. On y circule de façon directe : y stationner ou y mouiller est en général interdit par les arrêtés locaux.',
      sources: ['port', 'local'], reference: 'Arrêté du 27/03/1991, annexe I'
    },
    {
      id: 'balisage-q046', type: 'scenario', lecon: 'balisage-laterales', theme: 'balisage-cotier', difficulte: 2, examen: false,
      enonce: 'Retour au port en fin de journée.',
      contexte: 'Région A. Vous rentrez d’une sortie à la journée. Le soleil se couche. Devant l’entrée du port, une bouée à rayures verticales rouges et blanches, puis un chenal balisé. Sur votre gauche, à distance, une bouée jaune et noire.',
      visuel: 'scene/chenal-entree?masque',
      etapes: [
        { enonce: 'La bouée à rayures verticales rouges et blanches est sur votre route. Que vous indique-t-elle ?', options: ['Un danger juste dessous', 'Des eaux navigables tout autour : elle marque l’atterrissage ou l’axe du chenal', 'Qu’il faut la laisser à bâbord'], correct: [1], explication: 'C’est une marque d’eaux saines : l’eau est libre tout autour. Elle aide souvent à trouver l’entrée du chenal.' },
        { enonce: 'Vous entrez dans le chenal. Comment laissez-vous les marques ?', options: ['Rouges à bâbord, vertes à tribord', 'Rouges à tribord, vertes à bâbord', 'Peu importe, le chenal est large'], correct: [0], explication: 'En entrant (sens conventionnel) en région A : rouges à gauche, vertes à droite.' },
        { enonce: 'La bouée jaune et noire sur votre gauche porte deux cônes pointes en bas. Que signifie-t-elle ?', options: ['Cardinale sud : passer au sud de la bouée', 'Cardinale nord : passer au nord', 'Marque spéciale : consulter la carte'], correct: [0], explication: 'Pointes en bas, noir en bas : cardinale sud. Les eaux navigables sont au sud de la marque.' }
      ],
      explication: 'Une entrée de port mobilise plusieurs familles de marques : eaux saines à l’atterrissage, latérales dans le chenal, cardinales autour des dangers.',
      sources: ['buoy', 'port'], reference: 'Shom, ouvrage 3, § 1.2.2 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q047', type: 'scenario', lecon: 'balisage-cardinales', theme: 'balisage-cotier', difficulte: 3, examen: false,
      enonce: 'Retour de nuit le long d’une côte rocheuse.',
      contexte: 'Il fait nuit, la mer est belle. Vous longez la côte vers le port en faisant route au nord. La carte montre un plateau rocheux à l’est de votre route, balisé par une cardinale ouest, et plus loin une roche isolée balisée.',
      etapes: [
        { enonce: 'Quel feu devez-vous chercher pour la cardinale ouest du plateau ?', options: ['Feu blanc, 9 scintillements', 'Feu blanc, 3 scintillements', 'Feu jaune, 9 éclats'], correct: [0], explication: 'Cardinale ouest : feu blanc à 9 scintillements (9 heures sur le cadran).' },
        { enonce: 'Le plateau est à l’est. De quel côté de la cardinale ouest passez-vous ?', options: ['À l’ouest de la bouée, en la laissant sur votre tribord puisque vous allez au nord', 'À l’est de la bouée, entre elle et le plateau', 'Il faut s’arrêter et attendre le jour'], correct: [0], explication: 'On passe à l’ouest d’une cardinale ouest. En faisant route au nord, l’est est sur votre droite : la bouée, à l’est de votre route, reste sur votre tribord.' },
        { enonce: 'Plus loin, vous voyez un feu blanc à 2 éclats. Quelle conduite adoptez-vous ?', options: ['Je passe tout près pour le reconnaître', 'C’est un danger isolé : je peux passer de part et d’autre mais en gardant une large distance', 'C’est une marque d’eaux saines, je passe dessus'], correct: [1], explication: 'Deux éclats blancs : danger isolé, posé sur la roche. L’eau est navigable autour, mais il faut s’en tenir à bonne distance.' }
      ],
      explication: 'De nuit, on identifie chaque marque par son feu, on la situe sur la carte, puis on décide du côté de passage avec une marge.',
      sources: ['buoy', 'port'], reference: 'Shom, ouvrage 3, § 1.2.3 ; arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q048', type: 'choix', lecon: 'balisage-reperes', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'Qu’appelle-t-on le « voyant » d’une bouée ?',
      options: ['La forme posée à son sommet qui aide à l’identifier (cône, cylindre, sphère, croix…)', 'Son feu de nuit', 'Le numéro peint sur son corps'],
      correct: [0],
      explication: 'Le voyant est la forme placée au sommet de la marque. Il complète la couleur pour l’identifier de jour. Le feu est un élément distinct, utile la nuit.',
      sources: ['port'], reference: 'Arrêté du 30/11/2017, annexe I'
    },
    {
      id: 'balisage-q049', type: 'choix', lecon: 'balisage-reperes', theme: 'balisage-cotier', difficulte: 2, examen: true,
      enonce: 'Qu’est-ce qu’un feu « isophase » ?',
      options: ['Un feu dont les durées de lumière et d’obscurité sont égales', 'Un feu qui scintille très vite', 'Un feu qui ne s’éteint jamais'],
      correct: [0],
      explication: 'Isophase signifie « phases égales » : autant de lumière que d’obscurité. Un feu qui ne s’éteint jamais est un feu fixe ; un feu qui scintille très vite est un feu scintillant rapide.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 1.1.2'
    },
    {
      id: 'balisage-q050', type: 'multi', lecon: 'balisage-reperes', theme: 'balisage-cotier', difficulte: 1, examen: true,
      enonce: 'Quels éléments permettent d’identifier une marque de balisage ? Plusieurs réponses possibles.',
      options: ['Sa couleur', 'Son voyant', 'Le rythme et la couleur de son feu', 'La couleur de l’eau autour'],
      correct: [0, 1, 2],
      explication: 'Couleur, forme, voyant et, la nuit, couleur et rythme du feu identifient une marque. La couleur de l’eau ne fait pas partie du système de balisage.',
      sources: ['buoy'], reference: 'Arrêté du 30/11/2017, annexe I ; Shom, ouvrage 3, § 1.1.2'
    }
  ]
};

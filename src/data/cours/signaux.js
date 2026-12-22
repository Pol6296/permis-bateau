// Module 5 · Signaux. Contenu original (Mission 2 · Pédagogie), vérifié le 21/12/2026 sur
// le RIPAM (règles 19, 32 à 37 et annexe IV) et l’ouvrage 3 du Shom (§ 2.1, 2.3, 2.4).
export default {
  id: 'signaux',
  titre: 'Les signaux en mer',
  resume: 'Comprendre les sons du sifflet, naviguer dans la brume, reconnaître une détresse, lire les feux d’entrée de port et les avis de vent fort.',
  lecons: [
    {
      id: 'signaux-sonores',
      titre: 'Les signaux sonores de manœuvre',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Distinguer son bref et son prolongé.',
        'Comprendre 1, 2, 3 et 5 sons brefs.',
        'Savoir quel signal émettre à l’approche d’un coude.'
      ],
      intro: 'En mer, on n’a pas de clignotant. Pour annoncer une manœuvre à un autre bateau qu’on voit, on utilise le sifflet, la corne de brume ou l’avertisseur sonore. Quelques signaux sont à connaître par cœur, car ils servent dans l’urgence.',
      blocs: [
        { type: 'texte', titre: 'Bref et prolongé', texte: 'Le [[RIPAM]] utilise deux durées de son :\n- le [[Son bref]] dure **environ 1 seconde** ;\n- le [[Son prolongé]] dure **de 4 à 6 secondes**.\nUn navire de 12 m ou plus doit avoir un sifflet ; un navire plus petit doit disposer d’un autre moyen de produire un signal sonore efficace (une corne à gaz ou à bouche fait l’affaire).' },
        { type: 'visuel', cle: 'signaux/sonores', legende: 'Les signaux de manœuvre : un trait court = un son bref, un trait long = un son prolongé.' },
        { type: 'texte', titre: 'Les signaux de manœuvre (navires en vue)', texte: 'Un navire à moteur qui manœuvre, en vue d’un autre navire, annonce sa manœuvre :\n- **1 son bref** : « **je viens sur tribord** » ;\n- **2 sons brefs** : « **je viens sur bâbord** » ;\n- **3 sons brefs** : « **je bats en arrière** » (machine en marche arrière ; le bateau peut encore avancer sur son [[Erre]]).\nCes sons peuvent être doublés par des éclats lumineux blancs (1, 2 ou 3 éclats d’environ une seconde).' },
        { type: 'texte', titre: 'Le signal de doute', texte: 'Si vous ne comprenez pas les intentions d’un navire en vue, ou si vous doutez qu’il manœuvre assez pour éviter l’abordage, émettez **au moins 5 sons brefs et rapides**. Ce signal dit : « **Attention ! Que faites-vous ?** » Il peut être complété par au moins 5 éclats lumineux brefs et rapides.' },
        { type: 'texte', titre: 'Le coude masqué', texte: 'À l’approche d’un coude de [[Chenal]] ou d’un obstacle derrière lequel un navire pourrait être caché, émettez **1 son prolongé**. Un navire qui l’entend de l’autre côté répond par **1 son prolongé**.' },
        { type: 'astuce', texte: 'Comptez les coups : **1 = tribord** (la droite), **2 = bâbord**, **3 = en arrière**, **5 ou plus = « attention, que faites-vous ? »**. Et un son prolongé pour « attention, j’arrive derrière le coude ».' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Vous êtes en bateau à moteur. Un chalutier qui rentre au port (sans pêcher) arrive sur votre droite ; sa route croise la vôtre. C’est à vous de vous écarter. Vous décidez de venir sur tribord pour passer derrière lui. Il vous voit.', question: 'Quel signal émettez-vous en venant sur tribord ?', reponse: 'Un son bref : « je viens sur tribord ». Il rend votre intention claire pour le chalutier.' },
        { type: 'attention', texte: 'Ces signaux de manœuvre ne s’emploient qu’entre navires **en vue l’un de l’autre**. Dans la brume, on utilise d’autres signaux (leçon suivante).' },
        { type: 'approfondir', titre: 'Pour aller plus loin : dépasser dans un chenal étroit', texte: 'Dans un chenal étroit, quand le dépassement nécessite que l’autre manœuvre : **2 prolongés + 1 bref** = « je compte vous dépasser par votre tribord » ; **2 prolongés + 2 brefs** = « par votre bâbord ». Le navire rattrapé donne son accord par **prolongé, bref, prolongé, bref** ; s’il doute, il émet au moins 5 brefs rapides.' }
      ],
      pointsCles: [
        'Bref : environ 1 s. Prolongé : 4 à 6 s.',
        '1 bref : je viens sur tribord ; 2 brefs : sur bâbord ; 3 brefs : je bats en arrière.',
        'Au moins 5 brefs rapides : doute sur les intentions de l’autre.',
        'Coude masqué : 1 prolongé.'
      ],
      termes: ['Son bref', 'Son prolongé'],
      themes: ['signaux-manoeuvre'],
      sources: ['ripam']
    },
    {
      id: 'signaux-brume',
      titre: 'Naviguer dans la brume',
      duree: 8,
      niveau: 2,
      objectifs: [
        'Adapter sa conduite par visibilité réduite.',
        'Reconnaître les principaux signaux de brume.',
        'Réagir à un signal entendu sur l’avant.'
      ],
      intro: 'La brume peut tomber en quelques minutes, même par beau temps. On ne voit plus les autres bateaux, ils ne vous voient plus. Il faut alors ralentir, écouter et se faire entendre.',
      blocs: [
        { type: 'texte', titre: 'La conduite à tenir (règle 19)', texte: 'Par [[Visibilité réduite]], quand des navires ne se voient pas :\n- adoptez une **vitesse de sécurité adaptée** à la visibilité ; un navire à moteur garde ses **machines prêtes à manœuvrer immédiatement** ;\n- renforcez la [[Veille]], surtout **auditive** : coupez la musique, postez quelqu’un à l’avant ;\n- **allumez vos feux de navigation**, même de jour ;\n- émettez les **signaux de brume** réglementaires ;\n- faites mettre les gilets.' },
        { type: 'texte', titre: 'Si vous entendez un signal sur l’avant', texte: 'Si vous entendez, apparemment **sur l’avant du [[Travers]]**, le signal de brume d’un navire que vous ne voyez pas, et sauf si vous avez établi qu’il n’y a pas de risque : **réduisez votre vitesse au minimum** qui permet de garder votre cap, et si nécessaire **cassez votre erre** (arrêtez-vous). Puis naviguez avec une extrême prudence jusqu’à ce que le danger soit passé.' },
        { type: 'texte', titre: 'Les signaux de brume (règle 35)', texte: 'Ils se répètent **au moins toutes les 2 minutes** :\n- **navire à moteur faisant route avec de l’erre** : **1 son prolongé** ;\n- **navire à moteur stoppé** (en route mais sans erre) : **2 sons prolongés** séparés d’environ 2 secondes ;\n- **voilier**, navire **non maître**, à **capacité restreinte**, **gêné par son tirant d’eau**, **en pêche**, **remorqueur** : **1 prolongé suivi de 2 brefs** ;\n- **navire remorqué** (s’il a un équipage) : **1 prolongé suivi de 3 brefs**, juste après le signal du remorqueur ;\n- **navire au mouillage** : **cloche** sonnée rapidement pendant environ **5 secondes**, **au moins toutes les minutes** ;\n- **navire échoué** : la cloche du mouillage, précédée et suivie de **3 coups de cloche distincts**.' },
        { type: 'texte', titre: 'Et votre petit bateau ?', texte: 'Un navire de **moins de 12 m** n’est pas tenu d’émettre ces signaux, **mais il doit alors émettre un autre signal sonore efficace au moins toutes les 2 minutes**. Une corne de brume à gaz ou à bouche permet de reproduire les signaux réglementaires : c’est le plus clair pour les autres.' },
        { type: 'exemple', titre: 'En pratique', texte: 'La brume vous surprend à 3 milles du port. Vous réduisez à 5 nœuds, vous allumez les feux, vous faites mettre les gilets, vous postez votre passager à l’avant pour écouter, et vous émettez un son prolongé toutes les deux minutes avec la corne. Soudain, un « long-court-court » retentit devant : vous stoppez et écoutez.' },
        { type: 'astuce', texte: '**1 long : moteur qui avance. 2 longs : bateau à moteur arrêté sur l’eau, sans erre (le moteur peut tourner). Long-court-court : « je manœuvre mal » (voilier, pêcheur, remorqueur…). Cloche : au mouillage.**' },
        { type: 'attention', texte: 'Un son dans la brume trompe sur la direction et la distance. Ne déduisez jamais la position exacte d’un navire d’un signal entendu : ralentissez et restez prêt à stopper.' },
        { type: 'approfondir', titre: 'Pour aller plus loin : avec un radar', texte: 'Si un navire est détecté seulement au radar et qu’un risque existe, la règle 19 demande d’éviter, si possible, de venir sur bâbord pour un navire situé sur l’avant du travers (sauf s’il est rattrapé), et d’éviter de venir vers un navire situé par le travers ou sur l’arrière du travers.' }
      ],
      pointsCles: [
        'Brume : vitesse adaptée, machines prêtes, veille renforcée, feux allumés.',
        'Signal entendu sur l’avant : vitesse minimale, voire stopper.',
        'Moteur avec erre : 1 prolongé ; sans erre : 2 prolongés ; voilier, pêcheur… : 1 prolongé + 2 brefs.',
        'Mouillage : cloche toutes les minutes. Moins de 12 m : autre signal efficace toutes les 2 minutes.'
      ],
      termes: ['Visibilité réduite', 'Erre'],
      themes: ['visibilite-restreinte'],
      sources: ['ripam']
    },
    {
      id: 'signaux-detresse',
      titre: 'Reconnaître et lancer un signal de détresse',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Reconnaître les principaux signaux de détresse.',
        'Les distinguer des signaux ordinaires.',
        'Savoir quoi faire quand on en voit un.'
      ],
      intro: 'Une fusée rouge au loin, une fumée orange, quelqu’un qui agite lentement les bras : en mer, ce sont des appels au secours. Il faut les reconnaître, et savoir s’en servir soi-même.',
      blocs: [
        { type: 'visuel', cle: 'signaux/detresse', legende: 'Quelques signaux de détresse : feu à main rouge, fusée à parachute rouge, fumée orange, bras étendus levés et abaissés lentement, pavillons N et C.' },
        { type: 'texte', titre: 'Les signaux de détresse', texte: 'Le RIPAM (annexe IV) reconnaît notamment :\n- le [[Feu à main]] rouge et la **fusée à parachute rouge** ;\n- un signal [[Fumigène]] **orange** ;\n- les **mouvements lents et répétés des bras étendus** de chaque côté du corps, de haut en bas ;\n- le mot **MAYDAY** à la radio et le signal **SOS** (· · · — — — · · ·) par tout moyen ;\n- l’**alerte de détresse ASN** d’une VHF, les signaux d’une **balise de détresse** ;\n- un **son continu** produit par un appareil de signalisation de brume ;\n- des **flammes** sur le navire, les **pavillons N et C** hissés ensemble.' },
        { type: 'texte', titre: 'Votre matériel', texte: 'En zone côtière (de 2 à moins de 6 milles d’un [[Abri]]), la division 240 impose **trois feux rouges à main**. Rangez-les au sec, à portée de main, et vérifiez leur date de péremption. Un feu à main se tient à bout de bras, **[[Sous le vent]]**, pour que les escarbilles (débris brûlants) ne tombent pas dans le bateau.' },
        { type: 'texte', titre: 'Si vous voyez un signal de détresse', texte: 'Prévenez immédiatement le [[CROSS]] (VHF voie 16, ou le **196** par téléphone), en donnant la position et ce que vous voyez. Portez assistance si vous le pouvez **sans mettre gravement en danger** votre bateau et votre équipage : c’est une obligation légale.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Au retour de pêche, vous voyez à 1 mille une petite fumée orange sur l’eau. Vous appelez le CROSS sur la voie 16, vous indiquez votre position et la direction de la fumée, puis vous vous approchez prudemment en restant en contact radio.' },
        { type: 'astuce', texte: '**Rouge ou orange = au secours.** Un feu blanc ou vert n’est jamais un signal de détresse.' },
        { type: 'attention', texte: 'Il est interdit d’utiliser un signal de détresse hors détresse, et les fusées périmées ne se tirent pas « pour essayer » : demandez à votre revendeur ou à la capitainerie où les déposer.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Pour attirer l’attention sans être en détresse, la règle 36 autorise un signal lumineux ou sonore qui ne puisse pas être confondu avec un signal réglementaire, ou un projecteur dirigé vers le danger, sans gêner les autres navires. Selon l’ouvrage 3 du Shom, une station de sauvetage répond à un signal de détresse par une fumée orange, par un signal lumineux et sonore combiné, ou de nuit par trois fusées à étoiles blanches tirées à une minute d’intervalle.' }
      ],
      pointsCles: [
        'Feux et fusées rouges, fumée orange, bras levés et abaissés lentement : détresse.',
        'MAYDAY, SOS, alerte ASN et balise de détresse sont aussi des signaux de détresse.',
        'Armement côtier : trois feux rouges à main.',
        'Témoin d’une détresse : alerter le CROSS et porter assistance sans se mettre en danger.'
      ],
      termes: ['Feu à main', 'Fumigène', 'CROSS'],
      themes: ['signaux-detresse'],
      sources: ['ripam', 'port', 'safety', 'assistance', 'cross']
    },
    {
      id: 'signaux-port',
      titre: 'Les feux d’entrée de port',
      duree: 5,
      niveau: 1,
      objectifs: [
        'Lire les cinq messages principaux des signaux de trafic portuaire.',
        'Savoir quand on peut entrer ou sortir.'
      ],
      intro: 'À l’entrée des grands ports, un mât porte trois feux superposés, comme un feu tricolore vertical. Ils règlent les entrées et les sorties, surtout quand de gros navires manœuvrent.',
      blocs: [
        { type: 'texte', titre: 'Les cinq messages', texte: 'On lit les [[Signaux de trafic portuaire]] **de haut en bas**, sur trois feux superposés :\n1. **Trois rouges à éclats** : **danger grave**, tous les navires s’arrêtent ou se déroutent selon les instructions.\n2. **Trois rouges fixes** (ou à occultations lentes) : **passage interdit**.\n3. **Trois verts** : passage autorisé, **trafic à sens unique**.\n4. **Vert, vert, blanc** : passage autorisé, **trafic dans les deux sens**.\n5. **Vert, blanc, vert** : passage **seulement avec une autorisation** spéciale.' },
        { type: 'visuel', cle: 'signaux/port-interdit', legende: 'Trois feux rouges fixes : les navires ne doivent pas passer.' },
        { type: 'visuel', cle: 'signaux/port-danger', legende: 'Trois feux rouges à éclats : danger grave, s’arrêter ou se dérouter.' },
        { type: 'visuel', cle: 'signaux/port-sens-unique', legende: 'Trois feux verts : on peut passer, trafic à sens unique.' },
        { type: 'visuel', cle: 'signaux/port-double-sens', legende: 'Vert, vert, blanc : on peut passer, trafic dans les deux sens.' },
        { type: 'visuel', cle: 'signaux/port-autorisation', legende: 'Vert, blanc, vert : passage seulement sur autorisation spéciale.' },
        { type: 'texte', titre: 'Les compléments', texte: 'Un **feu jaune** placé **à gauche du feu du haut** ajoute une exemption : les navires qui peuvent naviguer en sécurité **hors du chenal principal** n’ont pas à respecter le message principal. Des feux blancs ou jaunes à droite du mât peuvent donner d’autres informations locales. Le règlement du port et la capitainerie (souvent sur la VHF 9 pour les ports de plaisance) précisent l’usage.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Vous arrivez devant un port de commerce pour rejoindre le bassin de plaisance. Le mât de signaux montre vert, blanc, vert.', question: 'Pouvez-vous entrer ?', reponse: 'Non, pas sans autorisation : vert-blanc-vert signifie qu’un navire ne peut passer que s’il a reçu des instructions spéciales. Appelez la capitainerie ou attendez un autre signal.' },
        { type: 'astuce', texte: '**Du rouge, on attend. Que du vert, on y va (un seul sens). Du blanc en bas, ça circule dans les deux sens. Du blanc au milieu, il faut demander.**' },
        { type: 'attention', texte: 'Un chenal qui paraît libre ne suffit pas : un navire peut être en train d’appareiller, caché par un quai. Respectez toujours le signal.' }
      ],
      pointsCles: [
        'Trois rouges fixes : passage interdit. Trois rouges à éclats : danger grave.',
        'Trois verts : sens unique. Vert-vert-blanc : double sens.',
        'Vert-blanc-vert : passage sur autorisation seulement.',
        'Feu jaune à gauche du feu du haut : exemption pour qui navigue hors du chenal principal.'
      ],
      termes: ['Signaux de trafic portuaire'],
      themes: ['trafic-portuaire'],
      sources: ['port']
    },
    {
      id: 'signaux-meteo',
      titre: 'Les signaux d’avis de vent fort',
      duree: 6,
      niveau: 2,
      objectifs: [
        'Lire le feu d’avis de vent fort à la sortie d’un port.',
        'Reconnaître les signaux internationaux d’avis de tempête.'
      ],
      intro: 'Avant même d’allumer la radio, certains ports vous préviennent du vent par un feu qui scintille ou par des formes noires hissées en haut d’un mât. Ils ne remplacent pas un bulletin, mais ils doivent vous faire réfléchir avant de sortir.',
      blocs: [
        { type: 'texte', titre: 'Le feu d’avis de vent fort', texte: 'À la sortie de certains ports et plans d’eau, un [[Feu d’avis de vent fort]] blanc informe les plaisanciers. Il ne fonctionne **que de jour** (pour ne pas être confondu avec les feux maritimes) et porte à environ 5 milles :\n- **éteint** : vent local inférieur à force 6, et pas de prévision de force 6 ou plus dans les 6 heures ;\n- **scintillant discontinu** (4 secondes de scintillement, période de 8 secondes) : **vent supérieur à force 6 prévu dans les 6 heures** ;\n- **scintillant continu** : **vent local de force 6 ou plus**, ou **prévu dans les 3 heures**.' },
        { type: 'visuel', cle: 'signaux/vent-fort', legende: 'Feu d’avis de vent fort : éteint, scintillant discontinu (prévision dans les 6 h), scintillant continu (vent présent ou prévu dans les 3 h).' },
        { type: 'texte', titre: 'Les signaux internationaux d’avis de tempête', texte: 'Ces [[Avis de tempête]] sont hissés sur un mât (jour) ou montrés par des feux (nuit) :\n- **Vent fort (force 6 à 7)**, direction quelconque : **boule noire** ; la nuit **blanc au-dessus de vert**.\n- **Coup de vent (force 8 ou plus) débutant au nord-ouest** : **un cône pointe en haut** ; la nuit **rouge au-dessus de rouge**.\n- **… débutant au sud-ouest** : **un cône pointe en bas** ; la nuit **blanc au-dessus de blanc**.\n- **… débutant au nord-est** : **deux cônes pointes en haut** ; la nuit **rouge au-dessus de blanc**.\n- **… débutant au sud-est** : **deux cônes pointes en bas** ; la nuit **blanc au-dessus de rouge**.\n- **Ouragan (force 12)** : une **croix noire** ; la nuit **rouge, vert, rouge**.\nUn pavillon seul annonce une **saute de vent dans le sens des aiguilles d’une montre** ; deux pavillons, dans le **sens inverse**.' },
        { type: 'visuel', cle: 'signaux/meteo-jour', legende: 'Signaux de jour d’avis de tempête : boule, cônes et croix.' },
        { type: 'visuel', cle: 'signaux/meteo-nuit', legende: 'Les mêmes avis la nuit : combinaisons de deux ou trois feux superposés.' },
        { type: 'astuce', texte: 'Pour les cônes : **pointe en haut = nord** (nord-ouest avec un cône, nord-est avec deux) ; **pointe en bas = sud**. **Un cône = ouest, deux cônes = est.**' },
        { type: 'attention', texte: 'Ces signaux ne remplacent pas la lecture du bulletin météo marine de votre zone. Si le feu de vent fort scintille, consultez le bulletin et renoncez à sortir si le vent dépasse vos capacités ou celles du bateau.' }
      ],
      pointsCles: [
        'Feu de vent fort : seulement de jour. Discontinu = force > 6 prévue dans les 6 h ; continu = force 6 ou plus, présente ou prévue dans les 3 h.',
        'Boule noire (blanc sur vert la nuit) : vent fort, force 6 à 7.',
        'Cônes pointe en haut = nord, pointe en bas = sud ; un cône = ouest, deux cônes = est.',
        'Croix (rouge-vert-rouge) : ouragan.'
      ],
      termes: ['Feu d’avis de vent fort', 'Avis de tempête'],
      themes: ['signaux-meteo'],
      sources: ['port']
    }
  ],
  questions: [
    {
      id: 'signaux-q001', type: 'choix', lecon: 'signaux-sonores', theme: 'signaux-manoeuvre', difficulte: 1, examen: true,
      enonce: 'Un navire à moteur, en vue d’un autre, émet un son bref. Que signifie ce signal ?',
      options: ['Je viens sur tribord', 'Je viens sur bâbord', 'Je bats en arrière'],
      correct: [0],
      explication: 'Un son bref : « je viens sur tribord ». Deux brefs : sur bâbord. Trois brefs : je bats en arrière (règle 34 a).',
      sources: ['ripam'], reference: 'RIPAM, règle 34 a)'
    },
    {
      id: 'signaux-q002', type: 'choix', lecon: 'signaux-sonores', theme: 'signaux-manoeuvre', difficulte: 1, examen: true,
      enonce: 'Que signifient deux sons brefs émis par un navire à moteur en vue ?',
      options: ['Je viens sur bâbord', 'Je viens sur tribord', 'Je suis au mouillage'],
      correct: [0],
      explication: 'Deux sons brefs : « je viens sur bâbord ». Un navire au mouillage utilise une cloche, et seulement par visibilité réduite.',
      sources: ['ripam'], reference: 'RIPAM, règle 34 a)'
    },
    {
      id: 'signaux-q003', type: 'choix', lecon: 'signaux-sonores', theme: 'signaux-manoeuvre', difficulte: 1, examen: true,
      enonce: 'Combien de temps dure un son prolongé ?',
      options: ['Environ 1 seconde', 'De 4 à 6 secondes', 'Au moins 10 secondes'],
      correct: [1],
      explication: 'Selon la règle 32, un son prolongé dure de 4 à 6 secondes et un son bref environ 1 seconde.',
      sources: ['ripam'], reference: 'RIPAM, règle 32'
    },
    {
      id: 'signaux-q004', type: 'choix', lecon: 'signaux-sonores', theme: 'signaux-manoeuvre', difficulte: 2, examen: true,
      enonce: 'Un navire émet trois sons brefs. Que pouvez-vous en conclure ?',
      options: ['Sa machine bat en arrière, mais il peut encore avancer sur son erre', 'Il recule déjà forcément', 'Il est en détresse'],
      correct: [0],
      explication: 'Trois sons brefs : « je bats en arrière ». La propulsion est en marche arrière, mais le navire peut encore avancer un moment sur son erre. Ce n’est pas un signal de détresse.',
      sources: ['ripam'], reference: 'RIPAM, règle 34 a) iii)'
    },
    {
      id: 'signaux-q005', type: 'choix', lecon: 'signaux-sonores', theme: 'signaux-manoeuvre', difficulte: 1, examen: true,
      enonce: 'Vous ne comprenez pas la manœuvre d’un navire qui s’approche de vous, en vue. Quel signal émettez-vous ?',
      options: ['Au moins 5 sons brefs et rapides', 'Un son prolongé', 'Trois sons brefs'],
      correct: [0],
      explication: 'Au moins 5 sons brefs et rapides signalent un doute sur les intentions de l’autre ou sur l’efficacité de sa manœuvre (règle 34 d). Le prolongé sert aux coudes masqués ; trois brefs annoncent une marche arrière.',
      sources: ['ripam'], reference: 'RIPAM, règle 34 d)'
    },
    {
      id: 'signaux-q006', type: 'choix', lecon: 'signaux-sonores', theme: 'signaux-manoeuvre', difficulte: 2, examen: true,
      enonce: 'Vous approchez d’un coude de chenal derrière lequel un navire pourrait être caché. Quel signal émettez-vous ?',
      options: ['Un son prolongé', 'Deux sons brefs', 'Cinq sons brefs'],
      correct: [0],
      explication: 'À l’approche d’un coude ou d’une zone où des navires peuvent être masqués, on émet un son prolongé ; un navire qui l’entend de l’autre côté répond par un son prolongé (règle 34 e).',
      sources: ['ripam'], reference: 'RIPAM, règle 34 e)'
    },
    {
      id: 'signaux-q007', type: 'association', lecon: 'signaux-sonores', theme: 'signaux-manoeuvre', difficulte: 1, examen: false,
      enonce: 'Navires en vue : associez chaque signal sonore à sa signification.',
      paires: [
        ['1 son bref', 'Je viens sur tribord'],
        ['2 sons brefs', 'Je viens sur bâbord'],
        ['3 sons brefs', 'Je bats en arrière'],
        ['Au moins 5 sons brefs rapides', 'Je doute de vos intentions'],
        ['1 son prolongé', 'J’approche d’un coude masqué']
      ],
      explication: 'Règles 32 et 34 du RIPAM : ce sont les signaux de manœuvre et d’avertissement entre navires en vue.',
      sources: ['ripam'], reference: 'RIPAM, règles 32 et 34'
    },
    {
      id: 'signaux-q008', type: 'choix', lecon: 'signaux-sonores', theme: 'signaux-manoeuvre', difficulte: 3, examen: true,
      enonce: 'Dans un chenal étroit, le navire que vous voulez dépasser vous adresse : prolongé, bref, prolongé, bref. Que signifie ce signal ?',
      options: ['Il accepte d’être dépassé', 'Il refuse le dépassement', 'Il est en détresse'],
      correct: [0],
      explication: 'Dans un chenal étroit, le navire rattrapé marque son accord par prolongé-bref-prolongé-bref. En cas de doute, il émettrait au moins 5 brefs rapides (règle 34 c).',
      sources: ['ripam'], reference: 'RIPAM, règle 34 c) ii)'
    },
    {
      id: 'signaux-q009', type: 'choix', lecon: 'signaux-sonores', theme: 'signaux-manoeuvre', difficulte: 3, examen: true,
      enonce: 'Dans un chenal étroit, un navire qui vous suit émet 2 sons prolongés suivis de 2 sons brefs. Qu’annonce-t-il ?',
      options: ['Il compte vous dépasser en passant sur votre bâbord', 'Il compte vous dépasser en passant sur votre tribord', 'Il vient sur bâbord'],
      correct: [0],
      explication: 'Règle 34 c) i) : 2 prolongés + 1 bref = « je compte vous dépasser par votre tribord » ; 2 prolongés + 2 brefs = « par votre bâbord ». Deux brefs seuls signifieraient « je viens sur bâbord ».',
      sources: ['ripam'], reference: 'RIPAM, règle 34 c) i)'
    },
    {
      id: 'signaux-q010', type: 'multi', lecon: 'signaux-sonores', theme: 'signaux-manoeuvre', difficulte: 2, examen: true,
      enonce: 'À propos des signaux sonores, quelles affirmations sont exactes ? Plusieurs réponses possibles.',
      options: ['Les signaux de manœuvre (1, 2, 3 brefs) s’emploient entre navires en vue', 'Ils peuvent être complétés par des éclats lumineux', 'Un navire de moins de 12 m doit disposer d’un moyen de produire un signal sonore efficace', 'Ils remplacent les signaux de brume'],
      correct: [0, 1, 2],
      explication: 'Les signaux de manœuvre concernent des navires en vue et peuvent être doublés par des éclats lumineux (règle 34 b). Les navires de moins de 12 m doivent pouvoir émettre un signal sonore efficace (règle 33). Les signaux de brume sont distincts (règle 35).',
      sources: ['ripam'], reference: 'RIPAM, règles 33 et 34'
    },
    {
      id: 'signaux-q011', type: 'choix', lecon: 'signaux-sonores', theme: 'signaux-manoeuvre', difficulte: 3, examen: true,
      enonce: 'Un navire à moteur en vue, qui modifie sa route, vous montre en même temps deux éclats lumineux blancs d’environ une seconde. Que vous annonce-t-il ?',
      options: ['Il vient sur bâbord', 'Il vient sur tribord', 'Il est en détresse'],
      correct: [0],
      explication: 'Les signaux lumineux de la règle 34 b) doublent les signaux sonores : 1 éclat = je viens sur tribord, 2 éclats = sur bâbord, 3 éclats = je bats en arrière. Un feu blanc n’est jamais un signal de détresse.',
      sources: ['ripam'], reference: 'RIPAM, règle 34 b)'
    },
    {
      id: 'signaux-q012', type: 'choix', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 1, examen: true,
      enonce: 'Par visibilité réduite, quel signal émet un navire à moteur qui fait route avec de l’erre ?',
      options: ['Un son prolongé au moins toutes les 2 minutes', 'Deux sons prolongés au moins toutes les 2 minutes', 'Un son bref toutes les minutes'],
      correct: [0],
      explication: 'Navire à moteur faisant route avec de l’erre : un son prolongé à intervalles de 2 minutes au plus (règle 35 a). Deux prolongés : navire à moteur stoppé, sans erre.',
      sources: ['ripam'], reference: 'RIPAM, règle 35 a)'
    },
    {
      id: 'signaux-q013', type: 'choix', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 2, examen: true,
      enonce: 'Dans la brume, vous entendez deux sons prolongés séparés d’environ 2 secondes, répétés toutes les 2 minutes. De quoi s’agit-il ?',
      options: ['D’un navire à moteur en route mais stoppé, sans erre', 'D’un voilier', 'D’un navire au mouillage'],
      correct: [0],
      explication: 'Deux prolongés : navire à moteur en route mais stoppé et n’ayant plus d’erre (règle 35 b). Le voilier émet un prolongé et deux brefs ; le navire au mouillage sonne la cloche.',
      sources: ['ripam'], reference: 'RIPAM, règle 35 b)'
    },
    {
      id: 'signaux-q014', type: 'choix', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 2, examen: true,
      enonce: 'Dans la brume, quel signal émet un voilier faisant route sous voiles ?',
      options: ['Un prolongé suivi de deux brefs, au moins toutes les 2 minutes', 'Un prolongé au moins toutes les 2 minutes', 'Cinq brefs rapides'],
      correct: [0],
      explication: 'Le voilier, comme le navire non maître, à capacité restreinte, en pêche, gêné par son tirant d’eau ou remorqueur, émet un prolongé suivi de deux brefs (règle 35 c).',
      sources: ['ripam'], reference: 'RIPAM, règle 35 c)'
    },
    {
      id: 'signaux-q015', type: 'multi', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 2, examen: true,
      enonce: 'Un prolongé suivi de deux brefs, entendu dans la brume, peut provenir de quels navires ? Plusieurs réponses possibles.',
      options: ['Un voilier', 'Un navire en train de pêcher', 'Un navire non maître de sa manœuvre', 'Un navire à moteur faisant route avec de l’erre'],
      correct: [0, 1, 2],
      explication: 'Le signal prolongé + 2 brefs est commun aux navires dont la manœuvre est limitée : voilier, pêche, non maître, capacité restreinte, tirant d’eau, remorqueur. Le navire à moteur faisant route émet un seul prolongé.',
      sources: ['ripam'], reference: 'RIPAM, règle 35 c)'
    },
    {
      id: 'signaux-q016', type: 'choix', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 1, examen: true,
      enonce: 'Dans la brume, quel signal émet un navire au mouillage ?',
      options: ['Il sonne rapidement la cloche pendant environ 5 secondes, au moins toutes les minutes', 'Un son prolongé toutes les 2 minutes', 'Il n’émet aucun signal'],
      correct: [0],
      explication: 'Un navire au mouillage sonne rapidement la cloche pendant environ 5 secondes à intervalles d’une minute au plus (règle 35 g).',
      sources: ['ripam'], reference: 'RIPAM, règle 35 g)'
    },
    {
      id: 'signaux-q017', type: 'multi', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 1, examen: true,
      enonce: 'La brume tombe pendant votre sortie. Quelles mesures prenez-vous ? Plusieurs réponses possibles.',
      options: ['Réduire la vitesse', 'Allumer les feux de navigation', 'Renforcer la veille, notamment auditive', 'Accélérer pour rentrer avant que ce soit pire'],
      correct: [0, 1, 2],
      explication: 'Par visibilité réduite : vitesse de sécurité adaptée, feux allumés même de jour, veille renforcée et signaux de brume (règles 19, 20 et 35). Accélérer réduit votre capacité à éviter un abordage.',
      sources: ['ripam'], reference: 'RIPAM, règles 19 et 20'
    },
    {
      id: 'signaux-q018', type: 'choix', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 2, examen: true,
      enonce: 'Dans la brume, sans voir aucun navire, vous entendez un signal apparemment sur votre avant. Le risque n’a pas été écarté. Que faites-vous ?',
      options: ['Je réduis à la vitesse minimale qui me permet de garder mon cap, et si nécessaire je casse mon erre', 'Je viens franchement sur bâbord à pleine vitesse', 'Je garde ma vitesse pour sortir vite de la zone'],
      correct: [0],
      explication: 'Règle 19 e) : réduire la vitesse au minimum de manœuvrabilité, et si nécessaire casser son erre, puis naviguer avec une extrême prudence jusqu’à ce que le danger soit passé.',
      sources: ['ripam'], reference: 'RIPAM, règle 19 e)'
    },
    {
      id: 'signaux-q019', type: 'choix', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 2, examen: true,
      enonce: 'Votre bateau mesure 7 m. Dans la brume, quelle est votre obligation en matière de signaux sonores ?',
      options: ['Émettre les signaux réglementaires ou, à défaut, un autre signal sonore efficace au moins toutes les 2 minutes', 'Aucune, les moins de 12 m sont dispensés de tout signal', 'Sonner la cloche toutes les minutes'],
      correct: [0],
      explication: 'Un navire de moins de 12 m n’est pas tenu d’émettre les signaux de la règle 35, mais il doit alors émettre un autre signal sonore efficace à intervalles de 2 minutes au plus. La cloche est le signal du mouillage.',
      sources: ['ripam'], reference: 'RIPAM, règle 35'
    },
    {
      id: 'signaux-q020', type: 'association', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 2, examen: false,
      enonce: 'Dans la brume : associez chaque signal au navire qui l’émet.',
      paires: [
        ['1 prolongé', 'Navire à moteur faisant route avec de l’erre'],
        ['2 prolongés', 'Navire à moteur stoppé, sans erre'],
        ['1 prolongé et 2 brefs', 'Voilier sous voiles'],
        ['1 prolongé et 3 brefs', 'Navire remorqué avec un équipage'],
        ['Cloche rapide pendant 5 s', 'Navire au mouillage']
      ],
      explication: 'Règle 35 du RIPAM. Les signaux se répètent au moins toutes les 2 minutes, la cloche du mouillage au moins toutes les minutes.',
      sources: ['ripam'], reference: 'RIPAM, règle 35'
    },
    {
      id: 'signaux-q021', type: 'choix', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 3, examen: true,
      enonce: 'Dans la brume, vous entendez une cloche sonnée rapidement, précédée et suivie de trois coups distincts. De quoi s’agit-il ?',
      options: ['D’un navire échoué', 'D’un navire au mouillage de moins de 100 m', 'D’un bateau-pilote'],
      correct: [0],
      explication: 'Le navire échoué sonne la cloche comme au mouillage, mais l’encadre de trois coups séparés et distincts avant et après (règle 35 h). Il y a donc peu d’eau à cet endroit : prudence.',
      sources: ['ripam'], reference: 'RIPAM, règle 35 h)'
    },
    {
      id: 'signaux-q022', type: 'choix', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 3, examen: true,
      enonce: 'Dans la brume, vous entendez un prolongé suivi de deux brefs, puis aussitôt après un prolongé suivi de trois brefs. Quelle est la situation ?',
      options: ['Un remorqueur suivi du navire qu’il remorque', 'Deux voiliers côte à côte', 'Un navire au mouillage et un navire échoué'],
      correct: [0],
      explication: 'Le remorqueur émet un prolongé et deux brefs ; le navire remorqué, s’il a un équipage, émet juste après un prolongé et trois brefs (règle 35 e). Il y a donc une remorque entre les deux : ne passez pas entre eux.',
      sources: ['ripam'], reference: 'RIPAM, règle 35 c) et e)'
    },
    {
      id: 'signaux-q023', type: 'choix', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 3, examen: true,
      enonce: 'Par visibilité réduite, votre radar détecte un navire sur votre avant tribord, qui se rapproche à relèvement constant ; vous ne le voyez pas. Vous n’êtes pas en train de le rattraper. Quelle manœuvre la règle 19 demande-t-elle d’éviter si possible ?',
      options: ['Venir sur bâbord', 'Ralentir', 'Venir sur tribord'],
      correct: [0],
      explication: 'Règle 19 d) i) : éviter, dans la mesure du possible, une manœuvre vers bâbord pour un navire situé sur l’avant du travers, sauf s’il est rattrapé. Ralentir est toujours possible et souvent judicieux.',
      sources: ['ripam'], reference: 'RIPAM, règle 19 d)'
    },
    {
      id: 'signaux-q024', type: 'multi', lecon: 'signaux-detresse', theme: 'signaux-detresse', difficulte: 1, examen: true,
      enonce: 'Parmi ces signaux, lesquels signalent une détresse ? Plusieurs réponses possibles.',
      
      options: ['Un feu à main rouge', 'Une fumée orange', 'Des bras étendus levés et abaissés lentement et de façon répétée', 'Un feu blanc fixe en tête de mât'],
      correct: [0, 1, 2],
      explication: 'Feu à main rouge, fumée orange et mouvements lents et répétés des bras étendus sont des signaux de détresse (annexe IV). Un feu blanc fixe n’en est pas un : il peut s’agir d’un feu de mouillage.',
      sources: ['ripam', 'port'], reference: 'RIPAM, annexe IV'
    },
    {
      id: 'signaux-q025', type: 'choix', lecon: 'signaux-detresse', theme: 'signaux-detresse', difficulte: 1, examen: true,
      enonce: 'Combien de feux rouges à main l’armement côtier (de 2 à moins de 6 milles d’un abri) impose-t-il ?',
      options: ['Un', 'Trois', 'Six'],
      correct: [1],
      explication: 'L’article 240-2.04 de la division 240 impose trois feux rouges à main pour l’armement côtier.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.04, 4°'
    },
    {
      id: 'signaux-q026', type: 'choix', lecon: 'signaux-detresse', theme: 'signaux-detresse', difficulte: 2, examen: true,
      enonce: 'Vous apercevez au loin une fusée rouge qui descend lentement sous un parachute. Que faites-vous ?',
      options: ['J’alerte le CROSS en donnant ma position et la direction observée, puis je porte assistance si je le peux sans danger grave', 'Je continue ma route : c’est sûrement un feu d’artifice', 'Je réponds avec une fusée rouge'],
      correct: [0],
      explication: 'Une fusée à parachute rouge est un signal de détresse. Il faut alerter le CROSS (VHF 16 ou 196) et porter assistance dans la mesure où cela ne met pas gravement en danger votre navire et votre équipage. Répondre par une fusée rouge lancerait une fausse alerte.',
      sources: ['ripam', 'assistanceGuide', 'cross'], reference: 'RIPAM, annexe IV ; ministère chargé de la Mer, fiche « Sauvetage, remorquage et assistance en mer » (mars 2024)'
    },
    {
      id: 'signaux-q027', type: 'multi', lecon: 'signaux-detresse', theme: 'signaux-detresse', difficulte: 2, examen: true,
      enonce: 'Quels moyens sont reconnus comme signaux de détresse ? Plusieurs réponses possibles.',
      options: ['Le mot MAYDAY prononcé à la radio', 'Le signal SOS par n’importe quel moyen', 'Un son continu produit par un appareil de signalisation de brume', 'Trois sons brefs au sifflet'],
      correct: [0, 1, 2],
      explication: 'MAYDAY, SOS et le son continu d’un appareil de brume figurent à l’annexe IV. Trois sons brefs annoncent une marche arrière.',
      sources: ['ripam'], reference: 'RIPAM, annexe IV'
    },
    {
      id: 'signaux-q028', type: 'choix', lecon: 'signaux-detresse', theme: 'signaux-detresse', difficulte: 2, examen: true,
      enonce: 'Comment tient-on un feu à main allumé à bord d’un petit bateau ?',
      options: ['À bout de bras, du côté sous le vent', 'Au-dessus de sa tête, du côté au vent', 'Posé sur le pont du cockpit'],
      correct: [0],
      explication: 'Les feux à main projettent des escarbilles brûlantes : on les tient à bout de bras, sous le vent, pour que le vent les emporte loin du bateau et de l’équipage. Au vent, elles reviendraient sur vous ; posé sur le pont, le feu brûlerait le bateau.',
      sources: ['rescue', 'snsm'], reference: 'Bonne pratique d’utilisation des feux à main (pages sécurité du ministère et de la SNSM), sans texte réglementaire'
    },
    {
      id: 'signaux-q029', type: 'choix', lecon: 'signaux-detresse', theme: 'signaux-detresse', difficulte: 3, examen: true,
      enonce: 'Deux pavillons du code international sont hissés l’un au-dessus de l’autre : N au-dessus de C. Que signifient-ils ?',
      options: ['Un signal de détresse', 'Un plongeur en immersion', 'Un navire au mouillage'],
      correct: [0],
      explication: 'Les pavillons N et C du code international hissés ensemble constituent un signal de détresse (annexe IV). Le plongeur se signale par le pavillon A ; le mouillage par une boule noire.',
      sources: ['ripam', 'port'], reference: 'RIPAM, annexe IV'
    },
    {
      id: 'signaux-q030', type: 'choix', lecon: 'signaux-detresse', theme: 'signaux-detresse', difficulte: 3, examen: true,
      enonce: 'De nuit, après avoir tiré une fusée de détresse, vous voyez trois fusées à étoiles blanches, tirées depuis la côte à une minute d’intervalle. Que signifie cette réponse ?',
      options: ['« Nous vous voyons, secours vous sera porté dès que possible »', '« Danger, éloignez-vous de la côte »', '« Fausse alerte, signal annulé »'],
      correct: [0],
      explication: 'Selon l’ouvrage 3 du Shom (§ 2.4), une station de sauvetage répond de nuit à un signal de détresse par trois fusées à étoiles blanches tirées à une minute d’intervalle, qui signifient « nous vous voyons, secours vous sera porté dès que possible ». Restez visible et gardez la veille radio.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.4'
    },
    {
      id: 'signaux-q031', type: 'visuel', lecon: 'signaux-port', theme: 'trafic-portuaire', difficulte: 1, examen: true,
      enonce: 'À l’entrée du port, le mât de signaux montre ces trois feux. Que faites-vous ?',
      visuel: 'signaux/port-interdit?masque',
      options: ['J’attends : le passage est interdit', 'J’entre : le passage est libre dans un seul sens', 'J’entre en restant sur la droite'],
      correct: [0],
      explication: 'Trois feux rouges fixes (ou à occultations lentes) superposés : les navires ne doivent pas passer. On attend un signal autorisant le passage.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.1, message 2'
    },
    {
      id: 'signaux-q032', type: 'visuel', lecon: 'signaux-port', theme: 'trafic-portuaire', difficulte: 1, examen: true,
      enonce: 'Que signifient ces trois feux superposés à l’entrée du port ?',
      visuel: 'signaux/port-sens-unique?masque',
      options: ['On peut passer, trafic à sens unique', 'On peut passer, trafic à double sens', 'Passage seulement sur autorisation'],
      correct: [0],
      explication: 'Trois feux verts : les navires peuvent passer, trafic à sens unique. Le double sens se signale par vert-vert-blanc, l’autorisation spéciale par vert-blanc-vert.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.1, message 3'
    },
    {
      id: 'signaux-q033', type: 'visuel', lecon: 'signaux-port', theme: 'trafic-portuaire', difficulte: 2, examen: true,
      enonce: 'Le mât de signaux montre ces feux. Que signifient-ils ?',
      visuel: 'signaux/port-autorisation?masque',
      options: ['Un navire ne peut passer que s’il a reçu une autorisation spéciale', 'On peut passer dans les deux sens', 'Danger grave, tous les navires s’arrêtent'],
      correct: [0],
      explication: 'Vert, blanc, vert : passage seulement avec instructions spéciales. Vert-vert-blanc : double sens ; trois rouges à éclats : danger grave.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.1, message 5'
    },
    {
      id: 'signaux-q034', type: 'visuel', lecon: 'signaux-port', theme: 'trafic-portuaire', difficulte: 2, examen: true,
      enonce: 'Quel signal autorise le passage avec un trafic dans les deux sens ?',
      optionsVisuels: ['signaux/port-double-sens?masque', 'signaux/port-sens-unique?masque', 'signaux/port-autorisation?masque'],
      options: ['Vert, vert, blanc', 'Vert, vert, vert', 'Vert, blanc, vert'],
      correct: [0],
      explication: 'Vert-vert-blanc (de haut en bas) : trafic autorisé dans les deux sens. Trois verts : sens unique ; vert-blanc-vert : autorisation spéciale.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.1, message 4'
    },
    {
      id: 'signaux-q035', type: 'visuel', lecon: 'signaux-port', theme: 'trafic-portuaire', difficulte: 2, examen: true,
      enonce: 'Ces trois feux rouges à éclats superposés s’allument au mât de signaux. Que devez-vous faire ?',
      visuel: 'signaux/port-danger?masque',
      options: ['M’arrêter ou me dérouter selon les instructions : danger grave', 'Entrer rapidement avant la fermeture', 'Rien de particulier : ce signal ne concerne que les navires qui sortent'],
      correct: [0],
      explication: 'Trois rouges à éclats : danger grave, tous les navires doivent s’arrêter ou se dérouter en fonction des instructions reçues (écoutez la VHF de la capitainerie).',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.1, message 1'
    },
    {
      id: 'signaux-q036', type: 'choix', lecon: 'signaux-port', theme: 'trafic-portuaire', difficulte: 3, examen: true,
      enonce: 'Le mât montre trois feux rouges fixes, avec un feu jaune à gauche du feu du haut. Votre petit bateau peut naviguer en sécurité hors du chenal principal, par un passage balisé pour les petites unités. Que signifie ce signal pour vous ?',
      options: ['Le passage est interdit dans le chenal principal, mais les navires naviguant hors de ce chenal n’ont pas à respecter ce message', 'Le port est fermé à tous', 'Vous devez attendre une autorisation spéciale'],
      correct: [0],
      explication: 'Le feu jaune à gauche du feu supérieur est un message d’exemption : les navires qui naviguent en sécurité hors du chenal principal n’ont pas à respecter le message principal. Restez toutefois vigilant et respectez le règlement local.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.1, messages d’exemption'
    },
    {
      id: 'signaux-q037', type: 'association', lecon: 'signaux-port', theme: 'trafic-portuaire', difficulte: 2, examen: false,
      enonce: 'Associez chaque signal de trafic portuaire (de haut en bas) à son message.',
      paires: [
        ['Rouge, rouge, rouge à éclats', 'Danger grave : s’arrêter ou se dérouter'],
        ['Rouge, rouge, rouge fixes', 'Les navires ne doivent pas passer'],
        ['Vert, vert, vert', 'Passage autorisé, sens unique'],
        ['Vert, vert, blanc', 'Passage autorisé, double sens'],
        ['Vert, blanc, vert', 'Passage sur autorisation spéciale']
      ],
      explication: 'Shom, ouvrage 3, § 2.1 : les cinq messages principaux des signaux de trafic portuaire.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.1'
    },
    {
      id: 'signaux-q038', type: 'choix', lecon: 'signaux-meteo', theme: 'signaux-meteo', difficulte: 1, examen: true,
      enonce: 'En sortant du port en début d’après-midi, vous voyez le feu d’avis de vent fort scintiller en continu. Que signifie-t-il ?',
      options: ['Vent local de force 6 ou plus, ou vent supérieur à force 6 prévu dans les 3 heures', 'Mer calme toute la journée', 'Marée haute'],
      correct: [0],
      explication: 'Scintillement continu : vent local de force 6 ou plus, ou vents supérieurs à force 6 prévus dans les 3 heures. Le scintillement discontinu annoncerait une prévision dans les 6 heures. Consultez le bulletin avant de sortir.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.3.1'
    },
    {
      id: 'signaux-q039', type: 'choix', lecon: 'signaux-meteo', theme: 'signaux-meteo', difficulte: 2, examen: true,
      enonce: 'Le feu d’avis de vent fort scintille 4 secondes puis s’éteint 4 secondes, et ainsi de suite. Que signifie-t-il ?',
      options: ['Vents supérieurs à force 6 prévus dans les 6 heures', 'Vent de force 6 ou plus déjà présent', 'Aucune prévision particulière'],
      correct: [0],
      explication: 'Le scintillement discontinu (période 8 s, dont 4 s de scintillement) annonce une prévision de vents supérieurs à force 6 dans les 6 heures. Le scintillement continu indique un vent présent ou prévu dans les 3 heures.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.3.1'
    },
    {
      id: 'signaux-q040', type: 'choix', lecon: 'signaux-meteo', theme: 'signaux-meteo', difficulte: 3, examen: true,
      enonce: 'De nuit, en partant du port, vous constatez que le feu d’avis de vent fort est éteint. Qu’en concluez-vous ?',
      options: ['Rien : ce feu ne fonctionne que de jour, il faut consulter le bulletin', 'Le vent restera faible toute la nuit', 'Le port est fermé'],
      correct: [0],
      explication: 'Les feux d’avis de vent fort ne fonctionnent que de jour, pour ne pas être confondus avec les feux maritimes. La nuit, un feu éteint ne renseigne pas : seul le bulletin météo fait foi.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.3.1'
    },
    {
      id: 'signaux-q041', type: 'visuel', lecon: 'signaux-meteo', theme: 'signaux-meteo', difficulte: 2, examen: true,
      enonce: 'De jour, une boule noire est hissée au mât de signaux météo du port. Qu’annonce-t-elle ?',
      visuel: 'signaux/meteo-jour?masque',
      options: ['Vent fort, force 6 à 7, de direction quelconque', 'Coup de vent de nord-ouest', 'Ouragan'],
      correct: [0],
      explication: 'Dans les signaux internationaux d’avis de tempête, la boule noire (blanc au-dessus de vert la nuit) annonce un vent fort de force 6 à 7, de direction quelconque. Le coup de vent de nord-ouest se signale par un cône pointe en haut, l’ouragan par une croix.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.3.2'
    },
    {
      id: 'signaux-q042', type: 'choix', lecon: 'signaux-meteo', theme: 'signaux-meteo', difficulte: 3, examen: true,
      enonce: 'De jour, deux cônes noirs pointes en bas sont hissés au mât de signaux météo d’un port. Qu’annoncent-ils ?',
      options: ['Un coup de vent (force 8 ou plus) débutant dans le quadrant sud-est', 'Un coup de vent débutant au sud-ouest', 'Un vent fort de force 6 à 7'],
      correct: [0],
      explication: 'Pointes en bas = sud ; deux cônes = est : coup de vent débutant au sud-est (la nuit, blanc au-dessus de rouge). Un seul cône pointe en bas indiquerait le sud-ouest ; le vent fort 6-7 se signale par une boule.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.3.2'
    },
    {
      id: 'signaux-q043', type: 'visuel', lecon: 'signaux-meteo', theme: 'signaux-meteo', difficulte: 3, examen: true,
      enonce: 'De nuit, au mât de signaux météo du port : un feu rouge au-dessus d’un autre feu rouge. Qu’annonce ce signal d’avis de tempête ?',
      visuel: 'signaux/meteo-nuit?masque',
      options: ['Coup de vent débutant au nord-ouest', 'Coup de vent débutant au sud-ouest', 'Vent fort de force 6 à 7'],
      correct: [0],
      explication: 'Rouge sur rouge correspond, de jour, au cône pointe en haut : coup de vent (force 8 ou plus) débutant dans le quadrant nord-ouest. Sud-ouest : blanc sur blanc ; vent fort 6-7 : blanc sur vert.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.3.2'
    },
    {
      id: 'signaux-q044', type: 'association', lecon: 'signaux-meteo', theme: 'signaux-meteo', difficulte: 3, examen: false,
      enonce: 'Associez chaque signal de jour d’avis de tempête à sa signification.',
      paires: [
        ['Boule noire', 'Vent fort, force 6 à 7'],
        ['Un cône pointe en haut', 'Coup de vent débutant au nord-ouest'],
        ['Un cône pointe en bas', 'Coup de vent débutant au sud-ouest'],
        ['Deux cônes pointes en haut', 'Coup de vent débutant au nord-est'],
        ['Croix', 'Ouragan, force 12']
      ],
      explication: 'Shom, ouvrage 3, § 2.3.2. Pointe en haut = nord, pointe en bas = sud ; un cône = ouest, deux cônes = est.',
      sources: ['port'], reference: 'Shom, ouvrage 3, § 2.3.2'
    },
    {
      id: 'signaux-q045', type: 'scenario', lecon: 'signaux-brume', theme: 'visibilite-restreinte', difficulte: 3, examen: false,
      enonce: 'Pris par la brume au retour.',
      contexte: 'Vous rentrez au port avec votre bateau à moteur de 7 m, à 15 nœuds. À 2 milles de l’entrée, la brume tombe : vous ne voyez plus qu’à 100 mètres. Votre bateau a une corne de brume.',
      etapes: [
        { enonce: 'Quelle est votre première décision ?', options: ['Réduire nettement la vitesse, allumer les feux et faire mettre les gilets', 'Garder 15 nœuds pour sortir vite de la brume', 'Couper le moteur et attendre sans rien faire'], correct: [0], explication: 'Règle 19 : vitesse de sécurité adaptée, machines prêtes. On allume les feux (règle 20) et on prépare l’équipage.' },
        { enonce: 'Quel signal émettez-vous en avançant lentement ?', options: ['Un son prolongé au moins toutes les 2 minutes', 'Cinq sons brefs toutes les minutes', 'Aucun, car le bateau fait moins de 12 m'], correct: [0], explication: 'Le signal du navire à moteur faisant route avec de l’erre est un prolongé toutes les 2 minutes au plus. Un bateau de moins de 12 m peut utiliser un autre signal efficace, mais doit en émettre un.' },
        { enonce: 'Vous entendez sur l’avant une cloche sonnée rapidement, à chaque minute. Qu’en déduisez-vous ?', options: ['Un navire au mouillage est devant : je ralentis encore et le contourne avec prudence', 'Un navire vient vers moi à grande vitesse', 'C’est la cloche de l’église du port'], correct: [0], explication: 'La cloche rapide toutes les minutes est le signal du navire au mouillage (règle 35 g). Signal entendu sur l’avant : vitesse minimale, voire stopper (règle 19 e).' }
      ],
      explication: 'Dans la brume : ralentir, voir et être vu (feux), entendre et être entendu (signaux), et interpréter chaque son avec prudence.',
      sources: ['ripam'], reference: 'RIPAM, règles 19, 20 et 35'
    },
    {
      id: 'signaux-q046', type: 'scenario', lecon: 'signaux-detresse', theme: 'signaux-detresse', difficulte: 2, examen: false,
      enonce: 'Panne moteur et dérive vers les rochers.',
      contexte: 'Votre moteur s’arrête définitivement à 3 milles de la côte. Le vent pousse lentement le bateau vers une côte rocheuse. Vous avez à bord une VHF fixe, un téléphone et trois feux rouges à main.',
      etapes: [
        { enonce: 'Quel moyen d’alerte privilégiez-vous à bord ?', options: ['La VHF, voie 16', 'Un SMS à un ami', 'Le 17'], correct: [0], explication: 'La VHF 16 est le moyen privilégié en mer : le CROSS et les navires proches vous entendent directement. Le 196 permet de joindre le CROSS par téléphone.' },
        { enonce: 'Un bateau passe au loin sans vous voir. Que faites-vous pour attirer son attention en signalant la détresse ?', options: ['J’allume un feu à main rouge, tenu à bout de bras sous le vent', 'Je fais un signe amical de la main', 'J’allume mes feux de navigation'], correct: [0], explication: 'Le feu à main rouge est un signal de détresse reconnu ; on le tient à bout de bras, sous le vent. Un signe de la main ordinaire ou des feux de navigation ne signalent pas une détresse.' }
      ],
      explication: 'En détresse : alerter d’abord (VHF 16 ou 196), puis se faire voir avec les signaux pyrotechniques au bon moment.',
      sources: ['ripam', 'vhf', 'cross', 'safety'], reference: 'RIPAM, annexe IV ; division 240, art. 240-2.04 (trois feux rouges à main) ; Manuel CRR (ANFR), communications de détresse'
    }
  ]
};

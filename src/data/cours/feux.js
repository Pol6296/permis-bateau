// Module 4 · Feux et marques des navires. Contenu original (Mission 2 · Pédagogie),
// vérifié le 21/12/2026 sur le RIPAM / COLREG 1972 (source `ripam`), règles 20 à 31.
export default {
  id: 'feux',
  titre: 'Les feux et les marques',
  resume: 'Lire la nuit les lumières d’un navire pour savoir ce qu’il est, ce qu’il fait et dans quel sens il va ; lire le jour ses marques noires.',
  lecons: [
    {
      id: 'feux-bases',
      titre: 'Les feux de route : couleurs et secteurs',
      duree: 8,
      niveau: 1,
      objectifs: [
        'Connaître les feux de côté, de tête de mât et de poupe.',
        'Retenir leurs secteurs de visibilité.',
        'Déduire de quel côté on voit un navire et dans quel sens il va.'
      ],
      intro: 'La nuit, un bateau n’est plus qu’un groupe de petites lumières. Bonne nouvelle : ces lumières sont normalisées. En voyant lesquelles sont allumées, vous savez par quel côté vous regardez l’autre bateau, donc où il va.',
      blocs: [
        { type: 'texte', titre: 'Quand les allumer ?', texte: 'Les feux prescrits par le RIPAM s’allument **du coucher au lever du soleil**, et aussi **de jour par visibilité réduite** (brume, forte pluie). Le jour, certains navires montrent à la place des **marques** : des formes noires (boule, cône, cylindre…) hissées dans la mâture.' },
        { type: 'visuel', cle: 'feux/secteurs', legende: 'Vue de dessus : le feu de tête de mât blanc éclaire vers l’avant sur 225°, les feux de côté sur 112,5° chacun (rouge à bâbord, vert à tribord), le feu de poupe blanc sur 135° vers l’arrière.' },
        { type: 'texte', titre: 'Les quatre feux à connaître', texte: '- **Feu de tête de mât** : blanc, visible sur **225°**, de l’avant jusqu’à 22,5° sur l’arrière du travers, de chaque côté. Il signale un navire **à moteur** faisant route.\n- **Feux de côté** : **rouge à bâbord, vert à tribord**, chacun sur **112,5°**, de l’avant jusqu’à 22,5° sur l’arrière du travers.\n- **Feu de poupe** : blanc, sur **135°** vers l’arrière (67,5° de chaque côté de l’axe).\n- **Feu visible sur tout l’horizon** : sur **360°** (utilisé pour le mouillage et de nombreux signaux).\nRemarquez que 112,5 + 112,5 + 135 = 360 : les feux de côté et de poupe se partagent tout l’horizon. Les 225° du feu de tête de mât correspondent aux deux feux de côté réunis.' },
        { type: 'interactif', cle: 'feux-tour-horizon' },
        { type: 'texte', titre: 'Ce que vous voyez selon votre position', texte: 'Pour un bateau à moteur faisant route :\n- vous êtes **devant** lui : vous voyez le blanc de tête de mât, le **rouge et le vert** ensemble ;\n- vous êtes sur **son côté tribord** : blanc de tête de mât + **vert** ;\n- vous êtes sur **son côté bâbord** : blanc de tête de mât + **rouge** ;\n- vous êtes **derrière** lui : seulement le **feu de poupe blanc**.' },
        { type: 'visuel', cle: 'feux/moteur-avant', legende: 'Navire à moteur vu de face : feu blanc au-dessus, rouge et vert visibles ensemble. Il vient vers vous.' },
        { type: 'visuel', cle: 'feux/moteur-tribord', legende: 'Navire à moteur vu par son tribord : feu blanc de tête de mât et feu vert. Il va de gauche à droite.' },
        { type: 'visuel', cle: 'feux/moteur-babord', legende: 'Navire à moteur vu par son bâbord : feu blanc de tête de mât et feu rouge. Il va de droite à gauche.' },
        { type: 'visuel', cle: 'feux/moteur-arriere', legende: 'Navire vu de l’arrière : un seul feu blanc, le feu de poupe. Il s’éloigne de vous.' },
        { type: 'astuce', texte: 'Retenez **« rouge à gauche »** (bâbord). Et quand vous voyez **du rouge**, l’autre vous montre son flanc gauche : il se déplace **vers votre gauche**.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Vous êtes en bateau à moteur. De nuit, sur votre avant gauche, vous voyez un feu blanc au-dessus d’un feu vert.', question: 'Que fait ce bateau ?', reponse: 'Un blanc de tête de mât et un vert : c’est un navire à moteur que vous voyez par son côté tribord. Il se déplace de votre gauche vers votre droite et va passer devant vous. Entre navires à moteur, comme vous êtes sur son tribord, c’est à lui de s’écarter s’il y a risque d’abordage ; vous gardez cap et vitesse en le surveillant.' },
        { type: 'attention', texte: 'Les feux d’un petit bateau sont peu puissants : un feu de côté peut n’être visible qu’à 1 mille. Une lumière qui paraît faible n’est pas forcément lointaine.' }
      ],
      pointsCles: [
        'Feux allumés du coucher au lever du soleil et par visibilité réduite.',
        'Tête de mât blanc 225°, côtés 112,5° (rouge bâbord, vert tribord), poupe blanc 135°.',
        'Rouge + vert ensemble : le navire vient vers vous.',
        'Seul un feu blanc bas : vous voyez sa poupe, il s’éloigne ou vous le rattrapez.'
      ],
      termes: ['Feu de tête de mât', 'Feux de côté', 'Feu de poupe', 'Feu visible sur tout l’horizon'],
      themes: ['feux-marques'],
      sources: ['ripam']
    },
    {
      id: 'feux-moteur-voile',
      titre: 'Bateaux à moteur et voiliers',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Distinguer un navire à moteur d’un voilier la nuit.',
        'Connaître les simplifications autorisées pour les petits bateaux.',
        'Reconnaître un grand navire à ses deux feux de tête de mât.'
      ],
      intro: 'La présence ou l’absence d’un feu blanc de tête de mât fait toute la différence : avec, c’est un bateau à moteur ; sans, c’est un voilier sous voiles. Les petits bateaux ont droit à quelques simplifications.',
      blocs: [
        { type: 'texte', titre: 'Le navire à moteur faisant route', texte: 'Il montre un **feu de tête de mât**, ses **feux de côté** et son **feu de poupe**. Un navire de **50 m ou plus** doit montrer **deux feux de tête de mât**, celui de l’arrière plus haut que celui de l’avant ; les navires plus petits peuvent le faire. Ces deux feux blancs indiquent la direction du navire : s’ils sont alignés l’un au-dessus de l’autre, il vient droit sur vous.' },
        { type: 'visuel', cle: 'feux/moteur-grand-avant', legende: 'Grand navire (50 m ou plus) vu de face : deux feux de tête de mât alignés, rouge et vert. Il vient droit sur vous.' },
        { type: 'texte', titre: 'Les petits bateaux à moteur', texte: '- Moins de **12 m** : un **feu blanc visible sur tout l’horizon** peut remplacer le feu de tête de mât et le feu de poupe, avec les feux de côté (souvent réunis dans une seule lanterne bicolore, appelée fanal, à l’avant).\n- Moins de **7 m** et vitesse maximale ne dépassant pas **7 nœuds** : un feu blanc visible sur tout l’horizon suffit, avec si possible les feux de côté.' },
        { type: 'visuel', cle: 'feux/moteur-petit', legende: 'Petit bateau à moteur : un feu blanc visible sur tout l’horizon (et si possible un fanal rouge et vert).' },
        { type: 'texte', titre: 'Le voilier sous voiles', texte: 'Un [[Navire à voile]] faisant route montre ses **feux de côté** et son **feu de poupe**, **sans feu de tête de mât**. Un voilier de moins de **20 m** peut regrouper ces trois feux dans un seul fanal **tricolore** en haut du mât. Il peut aussi montrer, en haut du mât, **un feu rouge au-dessus d’un feu vert** visibles sur tout l’horizon (jamais en même temps que le tricolore).' },
        { type: 'visuel', cle: 'feux/voilier-avant', legende: 'Voilier vu de face : rouge et vert, aucun feu blanc. Il vient vers vous.' },
        { type: 'visuel', cle: 'feux/voilier-tricolore', legende: 'Voilier de moins de 20 m avec feu tricolore en tête de mât : selon l’angle, on voit le rouge, le vert ou le blanc, très haut au-dessus de l’eau.' },
        { type: 'texte', titre: 'Les tout petits et l’aviron', texte: 'Un voilier de moins de 7 m, ou une embarcation à l’aviron, montre si possible les mêmes feux ; sinon, il doit avoir **une lampe électrique ou un fanal à lumière blanche** prêt à être montré à temps pour éviter un abordage.' },
        { type: 'texte', titre: 'Et le voilier au moteur ?', texte: 'Dès que le moteur propulse le voilier, c’est un navire à moteur : la nuit, il allume son feu de tête de mât (en plus des feux de côté et de poupe, jamais le tricolore). Le jour, il hisse un **cône pointe en bas** à l’avant.' },
        { type: 'visuel', cle: 'marques/voilier-au-moteur', legende: 'Marque de jour du voilier qui avance au moteur : un cône noir pointe en bas.' },
        { type: 'astuce', texte: '**Un blanc en hauteur au-dessus du rouge ou du vert = moteur. Pas de blanc au-dessus = voilier.** Et deux blancs alignés en hauteur = grand navire qui vient droit sur vous.' },
        { type: 'attention', texte: 'Un voilier qui navigue au moteur la nuit avec son feu tricolore allumé donne une fausse information : il paraît sous voiles et privilégié. Si vous êtes à la barre d’un voilier, pensez à changer vos feux en même temps que vous démarrez le moteur.' }
      ],
      pointsCles: [
        'Moteur : feu de tête de mât blanc + feux de côté + feu de poupe.',
        '50 m et plus : deux feux de tête de mât, l’arrière plus haut.',
        'Moins de 12 m : un feu blanc sur tout l’horizon peut remplacer tête de mât et poupe.',
        'Voilier sous voiles : feux de côté et de poupe, sans feu de tête de mât (tricolore possible sous 20 m).'
      ],
      termes: ['Feu tricolore'],
      themes: ['feux-marques'],
      sources: ['ripam']
    },
    {
      id: 'feux-mouillage-echoue',
      titre: 'Au mouillage et échoué',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Reconnaître un navire au mouillage de jour et de nuit.',
        'Reconnaître un navire échoué.',
        'Connaître les exceptions des petits bateaux.'
      ],
      intro: 'Un navire immobile est un obstacle. S’il est au mouillage, il ne bougera pas ; s’il est échoué, c’est qu’il y a trop peu d’eau à cet endroit, une information précieuse pour vous.',
      blocs: [
        { type: 'texte', titre: 'Le mouillage', texte: 'Un navire au [[Mouillage]] montre **de jour une boule noire** à l’avant. **La nuit**, il montre **un feu blanc visible sur tout l’horizon à l’avant** et un second feu blanc, **plus bas, à l’arrière**. Un navire de **moins de 50 m** peut se contenter d’**un seul feu blanc visible sur tout l’horizon**, placé là où il se voit le mieux. Un navire de moins de 7 m mouillé loin d’un chenal, d’une zone de mouillage et des routes habituelles n’est pas obligé de montrer ces feux et marques.' },
        { type: 'visuel', cle: 'marques/mouillage', legende: 'De jour : une boule noire à l’avant indique un navire au mouillage.' },
        { type: 'visuel', cle: 'feux/mouillage', legende: 'De nuit, navire de moins de 50 m : un feu blanc visible sur tout l’horizon, à l’avant (au-delà de 50 m, un second plus bas à l’arrière).' },
        { type: 'texte', titre: 'L’échouement', texte: 'Un navire **échoué** montre les **feux de mouillage** et, en plus, **deux feux rouges superposés visibles sur tout l’horizon**. **De jour**, il montre **trois boules noires** superposées. Un navire de moins de 12 m n’est pas tenu de montrer ces feux et marques d’échouement.' },
        { type: 'visuel', cle: 'marques/echoue', legende: 'De jour : trois boules noires superposées, navire échoué.' },
        { type: 'visuel', cle: 'feux/echoue', legende: 'De nuit : deux feux rouges superposés visibles sur tout l’horizon, en plus du feu blanc de mouillage.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Vous entrez dans une baie de nuit. Un feu blanc fixe isolé, bas sur l’eau, ne bouge pas : un voilier au mouillage. Vous le contournez largement, en pensant à sa chaîne qui part vers l’avant, et à son mouvement d’évitage (il tourne autour de son ancre avec le vent).' },
        { type: 'astuce', texte: '**1 boule = au mouillage. 3 boules = échoué** (« trois boules, il a touché le fond »). Les deux rouges de l’échoué sont les mêmes que ceux du navire non maître de sa manœuvre : la différence, ce sont les feux blancs de mouillage qui les accompagnent.' },
        { type: 'attention', texte: 'Un navire au mouillage n’a pas de feux de côté : vous ne pouvez pas savoir de quel côté il est orienté. Laissez-lui de l’espace de tous les côtés.' }
      ],
      pointsCles: [
        'Mouillage : boule noire le jour ; feu(x) blanc(s) visible(s) sur tout l’horizon la nuit.',
        'Moins de 50 m : un seul feu blanc de mouillage suffit.',
        'Échoué : feux de mouillage + deux rouges superposés ; trois boules le jour.',
        'Petits bateaux : exceptions sous 7 m (mouillage hors zones fréquentées) et sous 12 m (échouement).'
      ],
      termes: ['Mouillage', 'Échouement', 'Marque de jour'],
      themes: ['feux-marques'],
      sources: ['ripam']
    },
    {
      id: 'feux-peche-manoeuvre',
      titre: 'Pêcheurs et navires qui manœuvrent mal',
      duree: 8,
      niveau: 2,
      objectifs: [
        'Reconnaître un chalutier et un autre navire en pêche.',
        'Reconnaître un navire non maître de sa manœuvre et un navire à capacité restreinte.',
        'Identifier le navire gêné par son tirant d’eau et le bateau-pilote.'
      ],
      intro: 'Les navires qui travaillent ajoutent des feux visibles sur tout l’horizon, superposés au-dessus des feux de route. Il suffit de lire ces colonnes de couleurs de haut en bas.',
      blocs: [
        { type: 'texte', titre: 'Les navires en pêche', texte: '- Le **chalutier** (qui traîne un filet, le chalut) montre **vert au-dessus de blanc**, visibles sur tout l’horizon.\n- **Les autres navires en pêche** (filets, lignes) montrent **rouge au-dessus de blanc**. Si leur engin s’étend à plus de 150 m, un feu blanc (ou de jour un cône pointe en haut) indique la direction de l’engin.\n- **De jour**, tous deux montrent **deux cônes réunis par la pointe**.\n- Quand ils avancent dans l’eau, ils ajoutent **feux de côté et feu de poupe**.' },
        { type: 'visuel', cle: 'feux/chalutier', legende: 'Chalutier : vert au-dessus de blanc, visibles sur tout l’horizon.' },
        { type: 'visuel', cle: 'feux/pecheur', legende: 'Navire en pêche autre qu’au chalut : rouge au-dessus de blanc.' },
        { type: 'visuel', cle: 'marques/peche', legende: 'De jour : deux cônes noirs réunis par la pointe.' },
        { type: 'texte', titre: 'Le navire non maître de sa manœuvre', texte: 'Il montre **deux feux rouges superposés** visibles sur tout l’horizon ; **de jour, deux boules noires**. S’il avance encore sur son erre, il ajoute feux de côté et feu de poupe (mais pas de feu de tête de mât).' },
        { type: 'visuel', cle: 'feux/non-maitre', legende: 'Navire non maître de sa manœuvre : deux feux rouges superposés.' },
        { type: 'visuel', cle: 'marques/non-maitre', legende: 'De jour : deux boules noires superposées.' },
        { type: 'texte', titre: 'Le navire à capacité de manœuvre restreinte', texte: 'Il montre **rouge, blanc, rouge** superposés ; **de jour, boule, losange, boule**. S’il fait route, il ajoute ses feux de route (tête de mât, côtés, poupe). Exemples : dragueur, câblier, navire qui ravitaille en mer, navire en opération de plongée. Un petit navire qui soutient des plongeurs peut montrer à la place une **réplique rigide du pavillon A** (« Alpha ») d’au moins 1 m de haut.' },
        { type: 'visuel', cle: 'feux/capacite-restreinte', legende: 'Capacité de manœuvre restreinte : rouge, blanc, rouge superposés.' },
        { type: 'visuel', cle: 'marques/capacite-restreinte', legende: 'De jour : boule, losange, boule.' },
        { type: 'texte', titre: 'Le tirant d’eau et le pilote', texte: '- **Navire gêné par son tirant d’eau** : **trois feux rouges superposés** ; de jour, **un cylindre noir**.\n- **Bateau-pilote en service** : **blanc au-dessus de rouge**, plus ses feux de route s’il fait route.' },
        { type: 'visuel', cle: 'feux/tirant-eau', legende: 'Navire gêné par son tirant d’eau : trois feux rouges superposés.' },
        { type: 'visuel', cle: 'feux/pilote', legende: 'Bateau-pilote en service : blanc au-dessus de rouge.' },
        { type: 'astuce', texte: '**Vert sur blanc : il chalute. Rouge sur blanc : il pêche autrement. Blanc sur rouge : le pilote.** Et pour les rouges : **2 rouges = non maître ; 3 rouges = tirant d’eau ; rouge-blanc-rouge = capacité restreinte.**' },
        { type: 'attention', texte: 'Un chalut peut traîner à plusieurs centaines de mètres derrière le chalutier. Ne coupez jamais juste derrière sa poupe.' }
      ],
      pointsCles: [
        'Chalutier : vert sur blanc. Autre pêcheur : rouge sur blanc. De jour : deux cônes pointes réunies.',
        'Non maître : deux rouges, deux boules.',
        'Capacité restreinte : rouge-blanc-rouge, boule-losange-boule.',
        'Tirant d’eau : trois rouges, cylindre. Pilote : blanc sur rouge.'
      ],
      termes: ['Chalutier', 'Navire non maître de sa manœuvre', 'Navire à capacité de manœuvre restreinte', 'Pavillon Alpha'],
      themes: ['feux-marques', 'navires-professionnels'],
      sources: ['ripam']
    },
    {
      id: 'feux-remorquage-lecture',
      titre: 'Remorquages et lectures combinées',
      duree: 7,
      niveau: 3,
      objectifs: [
        'Reconnaître un remorquage de nuit et de jour.',
        'Combiner feux de travail et feux de route pour savoir où va un navire.',
        'Décider de la conduite à tenir.'
      ],
      intro: 'À l’examen comme en mer, les situations se compliquent : un chalutier qui fait route vous montre à la fois ses feux de pêche et un feu de côté. La méthode : lire d’abord la colonne du haut (ce qu’il fait), puis les feux de côté (où il va).',
      blocs: [
        { type: 'texte', titre: 'Le remorquage', texte: 'Un navire à moteur qui en remorque un autre derrière lui montre **deux feux de tête de mât superposés** (trois si la remorque, mesurée de l’arrière du remorqueur à l’arrière de la remorque, dépasse **200 m**), ses feux de côté, son feu de poupe et, au-dessus du feu de poupe, un **feu jaune de remorquage** sur le même secteur de 135°. Le navire remorqué montre ses feux de côté et un feu de poupe. **De jour**, si la remorque dépasse 200 m, le remorqueur et le remorqué montrent chacun **un losange noir**.' },
        { type: 'visuel', cle: 'feux/remorquage', legende: 'Remorqueur vu par son côté : deux feux blancs de tête de mât superposés, feu de côté ; derrière, le navire remorqué et ses propres feux.' },
        { type: 'visuel', cle: 'marques/remorquage', legende: 'De jour, remorque de plus de 200 m : un losange noir sur le remorqueur et sur le remorqué.' },
        { type: 'texte', titre: 'La méthode de lecture', texte: '1. **La colonne de feux visibles sur tout l’horizon** dit **ce que fait** le navire (pêche, non maître, capacité restreinte, mouillage…).\n2. **Les feux de côté** disent **par où vous le voyez** : rouge = son bâbord, vert = son tribord, les deux = de face.\n3. **Le feu de tête de mât** dit s’il est **à moteur** et, s’il y en a deux, sa direction.\n4. **Aucun feu de côté** alors qu’il porte une colonne de travail : il ne fait pas route dans l’eau (ou vous le voyez par l’arrière, avec un feu de poupe).' },
        { type: 'exemple', titre: 'Exemple 1', texte: 'Vous voyez rouge au-dessus de blanc, et plus bas un feu vert. C’est un navire en pêche (autre qu’au chalut) qui fait route, vu par son tribord : il va de votre gauche vers votre droite. Comme vous êtes en bateau à moteur, vous vous écartez.' },
        { type: 'exemple', titre: 'Exemple 2', texte: 'Vous voyez deux rouges superposés, et plus bas le rouge et le vert. C’est un navire non maître de sa manœuvre qui avance encore sur son erre, droit vers vous. Vous vous écartez franchement.' },
        { type: 'astuce', texte: 'Le feu jaune n’apparaît que vu de l’arrière, au-dessus du feu de poupe : « **jaune derrière, il tire quelque chose** ». Ne passez jamais entre un remorqueur et ce qu’il remorque.' },
        { type: 'attention', texte: 'Un remorquage la nuit peut s’étendre sur plusieurs centaines de mètres, avec une remorque invisible entre les deux navires. Si vous voyez deux groupes de feux qui avancent ensemble, contournez l’ensemble.' }
      ],
      pointsCles: [
        'Remorqueur : 2 feux de tête de mât superposés (3 si remorque > 200 m), feu jaune au-dessus du feu de poupe.',
        'Losange de jour si la remorque dépasse 200 m.',
        'Lire d’abord ce que fait le navire (colonne), puis où il va (feux de côté).',
        'Ne jamais passer entre un remorqueur et sa remorque.'
      ],
      termes: ['Feu de remorquage'],
      themes: ['feux-marques', 'navires-professionnels'],
      sources: ['ripam']
    }
  ],
  questions: [
    {
      id: 'feux-q001', type: 'choix', lecon: 'feux-bases', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'De quelle couleur est le feu de côté bâbord ?',
      options: ['Vert', 'Rouge', 'Blanc'],
      correct: [1],
      explication: 'Le feu de bâbord (côté gauche) est rouge, celui de tribord vert. Les feux blancs sont la tête de mât, la poupe et les feux visibles sur tout l’horizon.',
      sources: ['ripam'], reference: 'RIPAM, règle 21 b)'
    },
    {
      id: 'feux-q002', type: 'choix', lecon: 'feux-bases', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'Sur quel secteur un feu de poupe est-il visible ?',
      options: ['135° vers l’arrière', '225° vers l’avant', '112,5° sur le côté', '360°'],
      correct: [0],
      explication: 'Le feu de poupe blanc couvre 135° vers l’arrière, 67,5° de chaque côté de l’axe. 225° est le secteur du feu de tête de mât, 112,5° celui de chaque feu de côté.',
      sources: ['ripam'], reference: 'RIPAM, règle 21 c)'
    },
    {
      id: 'feux-q003', type: 'choix', lecon: 'feux-bases', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'Quel est le secteur de visibilité du feu blanc de tête de mât ?',
      options: ['112,5°', '135°', '225°', '360°'],
      correct: [2],
      explication: 'Le feu de tête de mât éclaire sur 225°, de l’avant jusqu’à 22,5° sur l’arrière du travers de chaque bord : c’est le secteur des deux feux de côté réunis.',
      sources: ['ripam'], reference: 'RIPAM, règle 21 a)'
    },
    {
      id: 'feux-q004', type: 'multi', lecon: 'feux-bases', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'Quand les feux de navigation doivent-ils être allumés ? Plusieurs réponses possibles.',
      options: ['Du coucher au lever du soleil', 'De jour par visibilité réduite', 'Uniquement en cas de contrôle', 'Dans toutes les autres circonstances où on le juge nécessaire'],
      correct: [0, 1, 3],
      explication: 'La règle 20 prescrit les feux du coucher au lever du soleil, de jour par visibilité réduite, et permet de les montrer dans toutes les autres circonstances où cela est jugé nécessaire. Un contrôle n’a rien à voir.',
      sources: ['ripam'], reference: 'RIPAM, règle 20'
    },
    {
      id: 'feux-q005', type: 'visuel', lecon: 'feux-bases', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'De nuit, vous voyez ces feux. Que fait ce navire ?',
      visuel: 'feux/moteur-avant?masque',
      options: ['C’est un navire à moteur qui vient vers vous', 'C’est un voilier qui s’éloigne', 'C’est un navire au mouillage'],
      correct: [0],
      explication: 'Un feu blanc au-dessus d’un rouge et d’un vert visibles ensemble : navire à moteur vu de face. Un voilier n’a pas de feu de tête de mât ; un navire au mouillage n’a pas de feux de côté.',
      sources: ['ripam'], reference: 'RIPAM, règles 21 et 23 a)'
    },
    {
      id: 'feux-q006', type: 'visuel', lecon: 'feux-bases', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'Par quel côté voyez-vous ce navire à moteur ?',
      visuel: 'feux/moteur-tribord?masque',
      options: ['Par son côté tribord', 'Par son côté bâbord', 'Par son arrière'],
      correct: [0],
      explication: 'Le feu vert est le feu de tribord : vous voyez le navire par son côté droit. Vu par son bâbord, il montrerait du rouge ; par son arrière, seulement son feu de poupe.',
      sources: ['ripam'], reference: 'RIPAM, règles 21 b) et 23 a)'
    },
    {
      id: 'feux-q007', type: 'visuel', lecon: 'feux-bases', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'Vous faites route au nord et voyez ce navire à moteur droit devant vous, sur une route qui coupe la vôtre. Dans quel sens se déplace-t-il par rapport à vous ?',
      visuel: 'feux/moteur-babord?masque',
      options: ['De votre droite vers votre gauche', 'De votre gauche vers votre droite', 'Il vient droit sur vous'],
      correct: [0],
      explication: 'Vous voyez son feu rouge, donc son côté bâbord : son avant est tourné vers votre gauche. Il se déplace de votre droite vers votre gauche. S’il venait droit sur vous, vous verriez rouge et vert ensemble.',
      sources: ['ripam'], reference: 'RIPAM, règles 21 b) et 23 a)'
    },
    {
      id: 'feux-q008', type: 'visuel', lecon: 'feux-bases', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'Vous voyez uniquement ce feu blanc, sur un navire qui fait route. Quelle est votre position par rapport à lui ?',
      visuel: 'feux/moteur-arriere?masque',
      options: ['Vous êtes derrière lui : vous voyez son feu de poupe', 'Vous êtes devant lui : vous voyez son feu de tête de mât', 'Il est au mouillage'],
      correct: [0],
      explication: 'Un navire faisant route vu de l’arrière ne montre que son feu de poupe. Vu de l’avant, on verrait aussi les feux de côté. Le feu de mouillage est visible sur tout l’horizon, mais le navire est alors immobile : ici, l’énoncé précise qu’il fait route.',
      sources: ['ripam'], reference: 'RIPAM, règle 21 c)'
    },
    {
      id: 'feux-q009', type: 'association', lecon: 'feux-bases', theme: 'feux-marques', difficulte: 1, examen: false,
      enonce: 'Associez chaque feu à son secteur de visibilité.',
      paires: [
        ['Feu de tête de mât', '225° vers l’avant'],
        ['Feu de côté', '112,5° de l’avant vers le travers'],
        ['Feu de poupe', '135° vers l’arrière'],
        ['Feu de mouillage', '360°, tout l’horizon']
      ],
      explication: 'Les secteurs sont fixés par la règle 21 : 112,5 + 112,5 + 135 = 360°, et 225° = les deux feux de côté réunis.',
      sources: ['ripam'], reference: 'RIPAM, règle 21'
    },
    {
      id: 'feux-q010', type: 'choix', lecon: 'feux-bases', theme: 'feux-marques', difficulte: 3, examen: true,
      enonce: 'Vous êtes exactement à 10° sur l’arrière du travers tribord d’un navire à moteur faisant route. Quels feux voyez-vous ?',
      options: ['Le feu de tête de mât et le feu vert', 'Le feu de poupe seulement', 'Le feu de poupe et le feu vert', 'Le feu vert seulement'],
      correct: [0],
      explication: 'Le feu de côté vert et le feu de tête de mât sont visibles jusqu’à 22,5° sur l’arrière du travers. À 10° sur l’arrière du travers, vous êtes encore dans leurs secteurs, mais pas dans celui du feu de poupe, qui commence à 22,5° sur l’arrière du travers.',
      sources: ['ripam'], reference: 'RIPAM, règle 21'
    },
    {
      id: 'feux-q011', type: 'choix', lecon: 'feux-bases', theme: 'feux-marques', difficulte: 3, examen: true,
      enonce: 'De nuit, un feu vert et un feu blanc élevé sont sur votre avant gauche, et leur relèvement ne change pas. Vous êtes en bateau à moteur. Qui doit s’écarter ?',
      options: ['L’autre navire : il vous voit sur son tribord', 'Vous : il est sur votre gauche', 'Personne : vous allez dans le même sens'],
      correct: [0],
      explication: 'Vous voyez son feu vert, donc son tribord : vous êtes sur son côté droit. En croisement entre navires à moteur, c’est lui qui a l’autre (vous) sur son tribord : il doit s’écarter. Vous gardez cap et vitesse en surveillant (règle 17).',
      sources: ['ripam'], reference: 'RIPAM, règles 15 et 17'
    },
    // moteur et voile
    {
      id: 'feux-q012', type: 'visuel', lecon: 'feux-moteur-voile', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'De nuit, vous voyez ces feux droit devant. De quel type de navire s’agit-il ?',
      visuel: 'feux/voilier-avant?masque',
      options: ['Un voilier sous voiles qui vient vers vous', 'Un navire à moteur qui vient vers vous', 'Un navire au mouillage'],
      correct: [0],
      explication: 'Rouge et vert ensemble, sans feu blanc de tête de mât : voilier faisant route sous voiles, vu de face. Un navire à moteur montrerait aussi un feu blanc au-dessus.',
      sources: ['ripam'], reference: 'RIPAM, règle 25'
    },
    {
      id: 'feux-q013', type: 'visuel', lecon: 'feux-moteur-voile', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'Ce voilier vous montre ce seul feu. Par quel côté le voyez-vous ?',
      visuel: 'feux/voilier-babord?masque',
      options: ['Par son bâbord', 'Par son tribord', 'Par son arrière'],
      correct: [0],
      explication: 'Un feu rouge seul, sans feu blanc au-dessus : voilier vu par son côté bâbord. Par son tribord, on verrait le vert ; par l’arrière, le feu de poupe blanc.',
      sources: ['ripam'], reference: 'RIPAM, règles 21 b) et 25 a)'
    },
    {
      id: 'feux-q014', type: 'visuel', lecon: 'feux-moteur-voile', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'Que vous indiquent ces deux feux blancs de tête de mât alignés verticalement, avec rouge et vert visibles ?',
      visuel: 'feux/moteur-grand-avant?masque',
      options: ['Un grand navire à moteur qui vient droit sur vous', 'Un remorqueur vu par l’arrière', 'Un navire au mouillage de plus de 50 m'],
      correct: [0],
      explication: 'Deux feux de tête de mât alignés et les deux feux de côté : grand navire (50 m ou plus) vu exactement de face. Un remorqueur vu par l’arrière montrerait un feu de poupe et un feu jaune ; un navire au mouillage n’a pas de feux de côté.',
      sources: ['ripam'], reference: 'RIPAM, règle 23 a)'
    },
    {
      id: 'feux-q015', type: 'choix', lecon: 'feux-moteur-voile', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'Votre bateau à moteur mesure 6,50 m et sa vitesse maximale dépasse 20 nœuds. Quels feux pouvez-vous montrer la nuit en faisant route ?',
      options: ['Un feu blanc visible sur tout l’horizon et les feux de côté', 'Un feu blanc visible sur tout l’horizon seul, sans feux de côté', 'Aucun feu, car il mesure moins de 7 m'],
      correct: [0],
      explication: 'Moins de 12 m : un feu blanc visible sur tout l’horizon peut remplacer tête de mât et poupe, avec les feux de côté. La simplification « feu blanc seul » est réservée aux moins de 7 m dont la vitesse maximale ne dépasse pas 7 nœuds, ce qui n’est pas le cas ici.',
      sources: ['ripam'], reference: 'RIPAM, règle 23 d)'
    },
    {
      id: 'feux-q016', type: 'choix', lecon: 'feux-moteur-voile', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'Quelle simplification de feux est permise à un voilier de moins de 20 m sous voiles ?',
      options: ['Réunir feux de côté et feu de poupe dans un fanal tricolore en tête de mât', 'Ne montrer aucun feu', 'Montrer seulement un feu de tête de mât blanc'],
      correct: [0],
      explication: 'La règle 25 b) autorise les voiliers de moins de 20 m à réunir les feux de côté et de poupe dans un fanal tricolore en haut du mât. Un feu de tête de mât indiquerait au contraire un navire à moteur.',
      sources: ['ripam'], reference: 'RIPAM, règle 25 b)'
    },
    {
      id: 'feux-q017', type: 'visuel', lecon: 'feux-moteur-voile', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'De jour, un voilier montre ce signe à l’avant. Que signifie-t-il ?',
      visuel: 'marques/voilier-au-moteur?masque',
      options: ['Il avance à l’aide de son moteur : c’est un navire à moteur', 'Il est au mouillage', 'Il est en train de pêcher'],
      correct: [0],
      explication: 'Un cône pointe en bas signale un voilier qui avance au moteur (règle 25 e). Il suit alors les règles des navires à moteur. Le mouillage se signale par une boule, la pêche par deux cônes pointes réunies.',
      sources: ['ripam'], reference: 'RIPAM, règle 25 e)'
    },
    {
      id: 'feux-q018', type: 'choix', lecon: 'feux-moteur-voile', theme: 'feux-marques', difficulte: 3, examen: true,
      enonce: 'De nuit, en haut d’un mât, vous voyez un feu rouge au-dessus d’un feu vert, et plus bas un feu vert. Qu’en déduisez-vous ?',
      options: ['Un voilier sous voiles vu par son tribord', 'Un chalutier vu par son tribord', 'Un navire non maître de sa manœuvre'],
      correct: [0],
      explication: 'Rouge au-dessus de vert visibles sur tout l’horizon, en tête de mât : feux facultatifs d’un voilier faisant route à la voile (règle 25 c). Le vert plus bas est son feu de côté tribord. Le chalutier montre vert au-dessus de blanc ; le non maître, deux rouges.',
      sources: ['ripam'], reference: 'RIPAM, règle 25 c)'
    },
    {
      id: 'feux-q019', type: 'choix', lecon: 'feux-moteur-voile', theme: 'feux-marques', difficulte: 3, examen: true,
      enonce: 'De nuit, vous voyez deux feux blancs de tête de mât : le plus bas est nettement à gauche du plus haut. Vous voyez aussi un feu rouge. Où va ce grand navire à moteur ?',
      options: ['De votre droite vers votre gauche', 'De votre gauche vers votre droite', 'Il vient droit sur vous'],
      correct: [0],
      explication: 'Le feu de tête de mât avant est plus bas que l’arrière : le feu bas, à gauche, marque l’avant du navire, tourné vers votre gauche. Le feu rouge (bâbord) le confirme : il vous présente son flanc gauche. S’il venait droit sur vous, les deux feux blancs seraient alignés verticalement et vous verriez rouge et vert.',
      sources: ['ripam'], reference: 'RIPAM, règles 21 et 23 a)'
    },
    {
      id: 'feux-q020', type: 'choix', lecon: 'feux-moteur-voile', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'Vous êtes à l’aviron dans une petite annexe, de nuit. Quelle est l’obligation minimale ?',
      options: ['Avoir prête une lampe électrique ou un fanal à lumière blanche à montrer à temps pour éviter un abordage', 'Montrer un feu de tête de mât', 'Aucune obligation'],
      correct: [0],
      explication: 'Une embarcation à l’aviron peut montrer les feux d’un voilier ; à défaut, elle doit avoir prête une lampe ou un fanal blanc à montrer suffisamment tôt (règle 25 d). Un feu de tête de mât indiquerait un navire à moteur.',
      sources: ['ripam'], reference: 'RIPAM, règle 25 d)'
    },
    // mouillage et échouement
    {
      id: 'feux-q021', type: 'visuel', lecon: 'feux-mouillage-echoue', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'De jour, un navire montre cette marque. Que signifie-t-elle ?',
      visuel: 'marques/mouillage?masque',
      options: ['Navire au mouillage', 'Navire échoué', 'Navire non maître de sa manœuvre'],
      correct: [0],
      explication: 'Une boule noire : navire au mouillage. Échoué : trois boules. Non maître de sa manœuvre : deux boules.',
      sources: ['ripam'], reference: 'RIPAM, règle 30 a)'
    },
    {
      id: 'feux-q022', type: 'visuel', lecon: 'feux-mouillage-echoue', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'De jour, que signifie ce signal ?',
      visuel: 'marques/echoue?masque',
      options: ['Navire échoué', 'Navire au mouillage', 'Navire gêné par son tirant d’eau'],
      correct: [0],
      explication: 'Trois boules noires superposées : navire échoué. Le mouillage se signale par une boule, le tirant d’eau par un cylindre.',
      sources: ['ripam'], reference: 'RIPAM, règle 30 d)'
    },
    {
      id: 'feux-q023', type: 'visuel', lecon: 'feux-mouillage-echoue', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'De nuit, vous voyez ces feux, par le travers du navire. Que fait-il ?',
      visuel: 'feux/echoue?masque',
      options: ['Il est échoué', 'Il est non maître de sa manœuvre et fait route', 'Il pêche'],
      correct: [0],
      explication: 'Deux rouges superposés accompagnés des feux blancs de mouillage : navire échoué. Le navire non maître de sa manœuvre qui fait route montrerait ses feux de côté et, vu de l’arrière, un feu de poupe blanc bas, à l’aplomb de ses deux rouges ; ici, le feu blanc est à l’avant, à l’écart de la colonne : c’est le feu de mouillage. Un pêcheur montre rouge sur blanc ou vert sur blanc.',
      sources: ['ripam'], reference: 'RIPAM, règle 30 d)'
    },
    {
      id: 'feux-q024', type: 'choix', lecon: 'feux-mouillage-echoue', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'Votre voilier de 11 m est au mouillage dans une baie fréquentée, de nuit. Quel feu montrez-vous au minimum ?',
      options: ['Un feu blanc visible sur tout l’horizon, là où il se voit le mieux', 'Les feux de côté', 'Un feu rouge en tête de mât'],
      correct: [0],
      explication: 'Un navire de moins de 50 m au mouillage peut montrer un seul feu blanc visible sur tout l’horizon. L’exemption ne vaut que pour les moins de 7 m mouillés hors des chenaux, zones de mouillage et routes fréquentées. Les feux de côté sont des feux de route.',
      sources: ['ripam'], reference: 'RIPAM, règle 30 b) et e)'
    },
    {
      id: 'feux-q025', type: 'choix', lecon: 'feux-mouillage-echoue', theme: 'feux-marques', difficulte: 3, examen: true,
      enonce: 'Votre semi-rigide de 6 m est mouillé de nuit dans une crique isolée, loin de tout chenal, zone de mouillage ou route fréquentée. Êtes-vous obligé de montrer un feu de mouillage ?',
      options: ['Non, un navire de moins de 7 m dans ces conditions en est dispensé', 'Oui, toujours', 'Oui, mais seulement s’il est à moteur'],
      correct: [0],
      explication: 'La règle 30 e) dispense les navires de moins de 7 m au mouillage, s’ils ne sont pas dans ou près d’un chenal étroit, d’une voie d’accès, d’un mouillage ou de routes habituellement fréquentées. Allumer un feu reste toutefois prudent.',
      sources: ['ripam'], reference: 'RIPAM, règle 30 e)'
    },
    {
      id: 'feux-q026', type: 'choix', lecon: 'feux-mouillage-echoue', theme: 'feux-marques', difficulte: 3, examen: true,
      enonce: 'De nuit, deux feux blancs visibles sur tout l’horizon, celui de l’avant plus haut que celui de l’arrière, et aucun feu de côté. Que pouvez-vous en déduire ?',
      options: ['Un navire au mouillage, probablement de 50 m ou plus', 'Un grand navire à moteur faisant route', 'Un remorqueur'],
      correct: [0],
      explication: 'Deux feux blancs sur tout l’horizon, l’avant plus haut que l’arrière, sans feux de côté : feux de mouillage d’un navire qui n’utilise pas la simplification à un seul feu (les deux feux sont obligatoires à partir de 50 m). Un navire faisant route aurait des feux de côté et un feu de tête de mât arrière plus haut que l’avant.',
      sources: ['ripam'], reference: 'RIPAM, règle 30 a)'
    },
    // pêche et manœuvre
    {
      id: 'feux-q027', type: 'visuel', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'De nuit, ces feux visibles sur tout l’horizon signalent :',
      visuel: 'feux/chalutier?masque',
      options: ['Un navire en train de chaluter', 'Un pilote en service', 'Un navire non maître de sa manœuvre'],
      correct: [0],
      explication: 'Vert au-dessus de blanc : navire en train de chaluter. Le pilote montre blanc au-dessus de rouge ; le non maître, deux rouges.',
      sources: ['ripam'], reference: 'RIPAM, règle 26 b)'
    },
    {
      id: 'feux-q028', type: 'visuel', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'De nuit, ces feux visibles sur tout l’horizon signalent :',
      visuel: 'feux/pecheur?masque',
      options: ['Un navire en pêche autre qu’au chalut', 'Un chalutier', 'Un pilote en service'],
      correct: [0],
      explication: 'Rouge au-dessus de blanc : navire en train de pêcher autrement qu’au chalut (filets, lignes). Le chalutier montre vert sur blanc, le pilote blanc sur rouge : attention à l’ordre.',
      sources: ['ripam'], reference: 'RIPAM, règle 26 c)'
    },
    {
      id: 'feux-q029', type: 'visuel', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'De jour, un navire montre cette marque. Que fait-il ?',
      visuel: 'marques/peche?masque',
      options: ['Il est en train de pêcher', 'Il avance au moteur', 'Il est échoué'],
      correct: [0],
      explication: 'Deux cônes réunis par la pointe : navire en train de pêcher (chalut ou autre). Un seul cône pointe en bas signale un voilier au moteur ; trois boules, un navire échoué.',
      sources: ['ripam'], reference: 'RIPAM, règle 26'
    },
    {
      id: 'feux-q030', type: 'visuel', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 1, examen: true,
      enonce: 'De nuit, ces feux visibles sur tout l’horizon signalent :',
      visuel: 'feux/non-maitre?masque',
      options: ['Un navire non maître de sa manœuvre', 'Un navire gêné par son tirant d’eau', 'Un navire à capacité de manœuvre restreinte'],
      correct: [0],
      explication: 'Deux feux rouges superposés : navire non maître de sa manœuvre. Trois rouges : tirant d’eau. Rouge-blanc-rouge : capacité restreinte.',
      sources: ['ripam'], reference: 'RIPAM, règle 27 a)'
    },
    {
      id: 'feux-q031', type: 'visuel', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'De jour, que signale cette marque ?',
      visuel: 'marques/capacite-restreinte?masque',
      options: ['Un navire à capacité de manœuvre restreinte', 'Un navire non maître de sa manœuvre', 'Un navire au mouillage'],
      correct: [0],
      explication: 'Boule, losange, boule : capacité de manœuvre restreinte (dragueur, câblier…). Deux boules : non maître ; une boule : mouillage.',
      sources: ['ripam'], reference: 'RIPAM, règle 27 b)'
    },
    {
      id: 'feux-q032', type: 'visuel', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'De nuit, ces trois feux visibles sur tout l’horizon signalent :',
      visuel: 'feux/capacite-restreinte?masque',
      options: ['Un navire à capacité de manœuvre restreinte', 'Un bateau-pilote', 'Un navire échoué'],
      correct: [0],
      explication: 'Rouge, blanc, rouge superposés : capacité de manœuvre restreinte. Le pilote montre blanc sur rouge (deux feux) ; l’échoué, deux rouges et ses feux de mouillage.',
      sources: ['ripam'], reference: 'RIPAM, règle 27 b)'
    },
    {
      id: 'feux-q033', type: 'visuel', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'Quelle marque de jour correspond à un navire non maître de sa manœuvre ?',
      optionsVisuels: ['marques/non-maitre?masque', 'marques/mouillage?masque', 'marques/echoue?masque', 'marques/capacite-restreinte?masque'],
      options: ['Deux boules noires superposées', 'Une boule noire', 'Trois boules noires superposées', 'Boule, losange, boule'],
      correct: [0],
      explication: 'Deux boules : non maître. Une boule : mouillage. Trois boules : échoué. Boule-losange-boule : capacité restreinte.',
      sources: ['ripam'], reference: 'RIPAM, règle 27 a)'
    },
    {
      id: 'feux-q034', type: 'choix', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'De nuit, trois feux rouges superposés visibles sur tout l’horizon signalent :',
      visuel: 'feux/tirant-eau?masque',
      options: ['Un navire gêné par son tirant d’eau', 'Un navire non maître de sa manœuvre', 'Un navire échoué'],
      correct: [0],
      explication: 'Trois rouges : navire gêné par son tirant d’eau (règle 28) ; de jour, un cylindre. Deux rouges seuls : non maître. Deux rouges avec feux de mouillage : échoué.',
      sources: ['ripam'], reference: 'RIPAM, règle 28'
    },
    {
      id: 'feux-q035', type: 'visuel', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'De nuit, ces feux en tête de mât signalent :',
      visuel: 'feux/pilote?masque',
      options: ['Un bateau-pilote en service', 'Un navire en pêche autre qu’au chalut', 'Un chalutier'],
      correct: [0],
      explication: 'Blanc au-dessus de rouge : bateau-pilote en service (règle 29). L’inverse, rouge au-dessus de blanc, est un navire en pêche autre qu’au chalut.',
      sources: ['ripam'], reference: 'RIPAM, règle 29'
    },
    {
      id: 'feux-q036', type: 'association', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 2, examen: false,
      enonce: 'Associez chaque colonne de feux visibles sur tout l’horizon (de haut en bas) à sa signification.',
      paires: [
        ['Vert, blanc', 'Chalutier en pêche'],
        ['Rouge, blanc', 'Navire en pêche autre qu’au chalut'],
        ['Blanc, rouge', 'Bateau-pilote en service'],
        ['Rouge, rouge', 'Navire non maître de sa manœuvre'],
        ['Rouge, blanc, rouge', 'Capacité de manœuvre restreinte']
      ],
      explication: 'Règles 26 à 29 du RIPAM. Lisez toujours de haut en bas.',
      sources: ['ripam'], reference: 'RIPAM, règles 26 à 29'
    },
    {
      id: 'feux-q037', type: 'association', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 2, examen: false,
      enonce: 'Associez chaque marque de jour à sa signification.',
      paires: [
        ['Une boule', 'Au mouillage'],
        ['Deux boules', 'Non maître de sa manœuvre'],
        ['Trois boules', 'Échoué'],
        ['Deux cônes pointes réunies', 'En train de pêcher'],
        ['Un cylindre', 'Gêné par son tirant d’eau']
      ],
      explication: 'Règles 26 à 30 du RIPAM : les marques de jour sont noires et se lisent de haut en bas.',
      sources: ['ripam'], reference: 'RIPAM, règles 26 à 30'
    },
    {
      id: 'feux-q038', type: 'choix', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 3, examen: true,
      enonce: 'De nuit, vous voyez vert au-dessus de blanc visibles sur tout l’horizon, et plus bas un feu rouge. Que faites-vous avec votre bateau à moteur ?',
      options: ['Je m’écarte : c’est un chalutier en pêche qui fait route, vu par son bâbord', 'Je garde ma route : il vient de ma droite', 'Je passe juste derrière sa poupe'],
      correct: [0],
      explication: 'Vert sur blanc : chalutier en pêche ; le feu rouge montre qu’il fait route et que vous voyez son bâbord. Un navire à moteur s’écarte d’un navire en pêche (règle 18). Passer juste derrière un chalutier est dangereux : son chalut traîne loin derrière.',
      sources: ['ripam'], reference: 'RIPAM, règles 18 et 26'
    },
    {
      id: 'feux-q039', type: 'choix', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 3, examen: true,
      enonce: 'De nuit, rouge-blanc-rouge superposés, un feu blanc de tête de mât au-dessus et à l’avant, et un feu vert. Que fait ce navire ?',
      options: ['Navire à capacité de manœuvre restreinte qui fait route, vu par son tribord', 'Bateau-pilote au mouillage', 'Navire non maître de sa manœuvre stoppé'],
      correct: [0],
      explication: 'Rouge-blanc-rouge : capacité de manœuvre restreinte. Le feu de tête de mât et le feu vert indiquent qu’il fait route et que vous voyez son tribord (règle 27 b) ii). Un non maître stoppé ne montrerait que deux rouges.',
      sources: ['ripam'], reference: 'RIPAM, règle 27 b) ii)'
    },
    {
      id: 'feux-q040', type: 'choix', lecon: 'feux-peche-manoeuvre', theme: 'feux-marques', difficulte: 3, examen: true,
      enonce: 'De nuit, deux feux rouges superposés et, plus bas, un feu rouge et un feu vert visibles ensemble. Aucun feu blanc. Quelle est la situation ?',
      options: ['Un navire non maître de sa manœuvre qui avance encore sur son erre, droit vers vous', 'Un navire échoué', 'Un voilier sous voiles avec feux facultatifs'],
      correct: [0],
      explication: 'Deux rouges : non maître de sa manœuvre. Les feux de côté indiquent qu’il fait encore route dans l’eau ; les voir ensemble signifie qu’il vient vers vous (règle 27 a) iii). L’échoué montre des feux blancs de mouillage ; le voilier montre rouge sur vert en tête de mât, pas deux rouges.',
      sources: ['ripam'], reference: 'RIPAM, règle 27 a)'
    },
    {
      id: 'feux-q041', type: 'choix', lecon: 'feux-peche-manoeuvre', theme: 'plongee', difficulte: 2, examen: true,
      enonce: 'Un petit bateau soutient des plongeurs et ne peut pas montrer tous les feux et marques prévus. Quel signal peut-il montrer ?',
      
      options: ['Une réplique rigide du pavillon A d’au moins 1 m de haut', 'Un cône pointe en bas', 'Une boule noire'],
      correct: [0],
      explication: 'La règle 27 e) permet à un navire trop petit pour montrer les feux et marques d’un navire à capacité restreinte de montrer une réplique rigide du pavillon A du code international, d’au moins 1 m. Le cône pointe en bas signale un voilier au moteur, la boule un mouillage.',
      sources: ['ripam'], reference: 'RIPAM, règle 27 e)'
    },
    // remorquage et lectures combinées
    {
      id: 'feux-q042', type: 'visuel', lecon: 'feux-remorquage-lecture', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'De nuit, vous voyez ces feux. De quoi s’agit-il ?',
      visuel: 'feux/remorquage?masque',
      options: ['Un remorquage', 'Deux navires au mouillage', 'Un navire à capacité restreinte'],
      correct: [0],
      explication: 'Deux feux blancs de tête de mât superposés sur un navire, suivi d’un second navire avec ses feux de côté : remorquage. Ne passez jamais entre les deux.',
      sources: ['ripam'], reference: 'RIPAM, règle 24'
    },
    {
      id: 'feux-q043', type: 'choix', lecon: 'feux-remorquage-lecture', theme: 'feux-marques', difficulte: 3, examen: true,
      enonce: 'Un remorqueur montre trois feux blancs de tête de mât superposés. Qu’indiquent-ils ?',
      options: ['Que la longueur de la remorque dépasse 200 m', 'Qu’il remorque trois navires', 'Qu’il est gêné par son tirant d’eau'],
      correct: [0],
      explication: 'Deux feux de tête de mât superposés signalent un remorquage ; un troisième indique que la remorque, de l’arrière du remorqueur à l’arrière de la remorque, dépasse 200 m (règle 24 a). Le nombre de navires remorqués n’est pas indiqué ainsi.',
      sources: ['ripam'], reference: 'RIPAM, règle 24 a) i)'
    },
    {
      id: 'feux-q044', type: 'choix', lecon: 'feux-remorquage-lecture', theme: 'feux-marques', difficulte: 3, examen: true,
      enonce: 'De nuit, vous voyez un feu blanc et, juste au-dessus, un feu jaune, sur le même secteur arrière. Qu’est-ce que c’est ?',
      options: ['L’arrière d’un remorqueur : feu de poupe surmonté du feu de remorquage', 'Un aéroglisseur', 'Un navire au mouillage'],
      correct: [0],
      explication: 'Le feu jaune de remorquage a les mêmes caractéristiques que le feu de poupe et se place au-dessus de lui (règle 24 a) iv). L’aéroglisseur montre un feu jaune à éclats visible sur tout l’horizon, ce qui est différent.',
      sources: ['ripam'], reference: 'RIPAM, règles 21 d) et 24'
    },
    {
      id: 'feux-q045', type: 'visuel', lecon: 'feux-remorquage-lecture', theme: 'feux-marques', difficulte: 2, examen: true,
      enonce: 'De jour, un remorqueur et le navire qu’il tire montrent chacun ce losange noir. Que signifie-t-il ?',
      visuel: 'marques/remorquage?masque',
      options: ['La remorque dépasse 200 m', 'Le remorqueur est en panne', 'Le navire remorqué est échoué'],
      correct: [0],
      explication: 'Un losange de jour sur le remorqueur et sur le navire remorqué indique que la longueur de remorque dépasse 200 m (règle 24 a) v) et e) iii).',
      sources: ['ripam'], reference: 'RIPAM, règle 24'
    },
    {
      id: 'feux-q046', type: 'scenario', lecon: 'feux-remorquage-lecture', theme: 'feux-marques', difficulte: 3, examen: false,
      enonce: 'Retour de nuit le long de la côte.',
      contexte: 'Vous rentrez au port de nuit, avec votre bateau à moteur de 7,50 m, par mer calme et bonne visibilité. Plusieurs lumières apparaissent successivement.',
      visuel: 'feux/chalutier-tribord?masque',
      etapes: [
        { enonce: 'Sur votre avant droit : vert au-dessus de blanc, et plus bas un feu vert. Qu’est-ce que c’est ?', options: ['Un chalutier qui fait route, vu par son tribord', 'Un bateau-pilote', 'Un voilier sous voiles'], correct: [0], explication: 'Vert sur blanc : chalutier en pêche ; le feu vert indique qu’il fait route et que vous voyez son tribord.' },
        { enonce: 'Que faites-vous vis-à-vis de lui ?', options: ['Je m’écarte en lui laissant beaucoup de place, sans couper derrière sa poupe', 'Je garde ma route, il vient de ma droite donc il doit s’arrêter', 'Je passe entre lui et son filet'], correct: [0], explication: 'Un navire à moteur s’écarte d’un navire en pêche. Le chalut traîne loin derrière : on ne coupe pas à proximité de l’arrière.' },
        { enonce: 'Plus loin, un seul feu blanc immobile, bas sur l’eau, à l’entrée d’une baie. Que pensez-vous ?', options: ['Probablement un bateau au mouillage : je le contourne largement', 'Un navire qui vient vers moi', 'Une cardinale nord'], correct: [0], explication: 'Un feu blanc fixe visible sur tout l’horizon et immobile évoque un navire de moins de 50 m au mouillage. Une cardinale nord a un feu blanc scintillant, pas fixe.' }
      ],
      explication: 'De nuit : identifier, situer (par quel côté je le vois), décider (qui s’écarte), puis vérifier.',
      sources: ['ripam'], reference: 'RIPAM, règles 18, 21, 26 et 30'
    },
    {
      id: 'feux-q047', type: 'scenario', lecon: 'feux-moteur-voile', theme: 'feux-marques', difficulte: 2, examen: false,
      enonce: 'Lire les feux d’un croisement de nuit.',
      contexte: 'Vous faites route au sud en bateau à moteur de 8 m, de nuit. Sur votre avant gauche, à environ un mille, vous voyez un feu rouge et un feu vert très hauts, au sommet d’un mât, puis peu après seulement le feu vert de ce même fanal.',
      visuel: 'feux/voilier-tricolore?masque',
      etapes: [
        { enonce: 'Quel type de navire est-ce ?', options: ['Un voilier de moins de 20 m avec feu tricolore', 'Un navire à moteur', 'Un navire au mouillage'], correct: [0], explication: 'Des feux de côté regroupés très haut, sans feu de tête de mât : fanal tricolore de voilier.' },
        { enonce: 'Le voilier vous montre maintenant son feu vert et son relèvement ne change pas. Qui doit s’écarter ?', options: ['Vous, bateau à moteur', 'Le voilier, car il est sur votre gauche', 'Personne'], correct: [0], explication: 'Un navire à moteur s’écarte d’un navire à voile, quel que soit le côté (règle 18). Le relèvement constant confirme le risque.' }
      ],
      explication: 'Un feu tricolore très haut trahit un voilier sous voiles. La règle 18 s’applique alors, pas la priorité à droite.',
      sources: ['ripam'], reference: 'RIPAM, règles 18, 21, 23 et 25'
    }
  ]
};

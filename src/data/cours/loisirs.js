// Module 10 · Partager le littoral. Contenu original (Mission 2b · Pédagogie), vérifié le 21/12/2026
// sur les arrêtés des préfets maritimes : Méditerranée n° 109/2024 (local, art. 2, 3, 4, 6, 9), Manche–mer du Nord
// n° 41/2018 (localManche, art. 1 à 5, texte lu le 21/12/2026), Atlantique n° 2018/090 (localAtl, art. 3-3 et 3-4 recoupés par la revue réglementaire du 22/12/2026) ;
// RIPAM (ripam) ; division 240 (safety). Écluses : guide « Loisirs nautiques en eau douce » du ministère de la Mer,
// éd. 2021, p. 13 (eauDouce), et notice VNF (lockNotice). Les règles locales varient : on le dit.
export default {
  id: 'loisirs',
  titre: 'Partager le littoral',
  resume: 'Naviguer près des plages, des plongeurs, des skieurs et des zones réglementées, et franchir une écluse sans stress.',
  lecons: [
    {
      id: 'loisirs-bande-300',
      titre: 'La bande des 300 mètres et la vitesse',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Savoir d’où vient la limitation à 5 nœuds et où elle s’applique.',
        'Connaître les exceptions prévues localement.',
        'Adapter sa conduite près des plages et des baigneurs.'
      ],
      intro: 'L’été, la mer près des plages est partagée entre baigneurs, kayaks, paddles et bateaux. Une règle simple protège tout le monde : on y va doucement. Le balisage des plages a été vu dans le module « balisage » ; ici, on s’intéresse aux règles de conduite.',
      blocs: [
        { type: 'texte', titre: 'Une limite qui suit la marée', texte: 'La [[Bande des 300 mètres]] est la bande littorale qui s’étend sur 300 m **à partir de la limite des eaux au moment considéré**. Elle avance et recule avec la marée. En Méditerranée, l’arrêté précise qu’elle se mesure aussi depuis les îlots, les rochers émergés et les ouvrages extérieurs des ports.' },
        { type: 'texte', titre: '5 nœuds : qui le décide ?', texte: 'La vitesse y est **limitée à 5 nœuds**. Ce n’est pas une loi nationale : ce sont les **arrêtés des trois préfets maritimes** de métropole (Manche–mer du Nord, Atlantique, Méditerranée) qui la fixent, de manière identique. Cette limitation est **générale et permanente** : elle s’applique **même sans bouées** de balisage, et en toute saison.' },
        { type: 'texte', titre: 'Les exceptions', texte: 'La limite ne s’applique pas dans les **chenaux réservés aux sports nautiques de vitesse**, ni dans les zones créées spécialement par arrêté. Ces chenaux sont balisés et décrits dans le plan de balisage de la commune. Un [[Chenal traversier]] ordinaire, qui sert à rejoindre ou quitter le rivage, n’est pas un chenal de vitesse : on y reste à 5 nœuds au plus. Les arrêtés locaux peuvent aussi fixer d’autres limites, plus basses ou plus hautes : renseignez-vous.' },
        { type: 'visuel', cle: 'scene/plage-300m', legende: 'Plage balisée : la bande des 300 m, sa limite matérialisée par des bouées jaunes, la zone de baignade et le chenal traversier.' },
        { type: 'texte', titre: 'Scooters des mers et petites embarcations', texte: 'Les [[VNM]] (véhicules nautiques à moteur, ou scooters des mers) ne traversent la bande des 300 m que par les chenaux qui leur sont ouverts ou, s’il n’y en a pas, au plus près de la perpendiculaire au rivage, à 5 nœuds au plus. Ils n’entrent jamais dans les zones de baignade. Une [[Annexe]] ne doit pas s’éloigner de plus de **300 m d’un abri** ; le bateau porteur peut tenir lieu d’abri.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Fin de journée, la plage est presque déserte et aucune bouée ne délimite la bande des 300 m. Vous voulez rejoindre votre mouillage, à 150 m du bord.', question: 'À quelle vitesse y allez-vous ?', reponse: 'À 5 nœuds au plus. La limitation est permanente et ne dépend ni du balisage ni du nombre de baigneurs. Un nageur ou un plongeur en apnée peut être difficile à voir.' },
        { type: 'astuce', texte: '5 nœuds, c’est environ 9 km/h : à peu près la vitesse d’un petit footing. Si votre bateau fait une vague, c’est que vous allez trop vite.' },
        { type: 'attention', texte: 'Il est interdit de s’amarrer aux bouées de balisage des plages. Dans les chenaux d’accès au rivage, on circule : on n’y stationne pas et on n’y mouille pas.' }
      ],
      pointsCles: [
        'Bande des 300 m : mesurée depuis la limite des eaux au moment considéré.',
        '5 nœuds au plus, fixés par les arrêtés des trois préfets maritimes, même sans balisage.',
        'Exceptions : chenaux réservés aux sports de vitesse et zones prévues par arrêté.',
        'Annexe : 300 m d’un abri au plus.'
      ],
      termes: ['VNM'],
      themes: ['zones-usage'],
      sources: ['local', 'localAtl', 'localManche', 'safety']
    },
    {
      id: 'loisirs-plongee',
      titre: 'Plongeurs : signaux et distance',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Reconnaître le pavillon Alpha et le pavillon de plongée rouge à diagonale blanche.',
        'Connaître la distance de sécurité à respecter.',
        'Savoir comment passer près d’un site de plongée.'
      ],
      intro: 'Sous la surface, un plongeur n’entend pas toujours votre moteur et ne peut pas vous éviter. C’est à vous de le repérer et de vous tenir loin. Deux signaux vous préviennent.',
      blocs: [
        { type: 'texte', titre: 'Le bateau de plongée : pavillon Alpha', texte: 'Un bateau qui soutient des plongeurs arbore les marques prévues par le RIPAM : le [[Pavillon Alpha]] du code international des signaux, **blanc côté mât et bleu à queue d’aronde**. Il signifie : « j’ai un plongeur en immersion, tenez-vous à distance et réduisez votre vitesse ». Le RIPAM demande qu’il soit présenté sous forme d’une réplique rigide d’au moins 1 m de haut.' },
        { type: 'visuel', cle: 'pavillon/alpha', legende: 'Pavillon Alpha : moitié blanche côté mât, moitié bleue à queue d’aronde.' },
        { type: 'texte', titre: 'Le plongeur lui-même : pavillon rouge à diagonale blanche', texte: 'Les arrêtés des préfets maritimes demandent aussi de signaler les plongeurs par un [[Pavillon de plongée]] **rouge à diagonale blanche** ; c’est notamment le signal du plongeur isolé, sans bateau. En Manche et en Atlantique, un pavillon rouge à croix blanche de Saint-André est aussi admis. Dans la Manche, ce pavillon est hissé sur une **bouée**, même si un bateau arbore le pavillon Alpha.' },
        { type: 'visuel', cle: 'pavillon/plongee', legende: 'Pavillon de plongée rouge à diagonale blanche, hissé sur une bouée au-dessus des plongeurs.' },
        { type: 'texte', titre: 'La distance de 100 mètres', texte: 'Autour d’une marque signalant des plongeurs, retenez **100 mètres**. Les détails varient selon la façade : dans la Manche et en Atlantique, la navigation y est **interdite** aux bateaux qui ne participent pas à la plongée ; en Méditerranée, la vitesse doit y être **réduite autant que possible, et au plus 5 nœuds**. La conduite simple et sûre partout : **passer à plus de 100 m, à vitesse réduite**.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Au large d’une pointe rocheuse, vous voyez un bateau au mouillage avec un pavillon blanc et bleu, et à 50 m de lui une petite bouée surmontée d’un pavillon rouge barré de blanc.', question: 'Que faites-vous ?', reponse: 'Des plongeurs sont sous l’eau, probablement entre le bateau et la bouée, et peut-être au-delà. Vous réduisez votre vitesse, vous faites un large détour, à plus de 100 m du bateau et de la bouée, et vous redoublez de veille pour repérer des bulles ou une tête qui remonte.' },
        { type: 'astuce', texte: '**Bleu et blanc sur le bateau, rouge et blanc sur la bouée : des plongeurs sont dessous.** Ralentissez et contournez largement.' },
        { type: 'attention', texte: 'Un plongeur peut remonter loin de sa bouée ou de son bateau. Et un chasseur sous-marin en apnée se déplace beaucoup : sa bouée n’indique qu’une zone approximative.' }
      ],
      pointsCles: [
        'Pavillon Alpha (blanc et bleu) : sur le bateau qui soutient des plongeurs.',
        'Pavillon rouge à diagonale blanche sur une bouée : signal du plongeur, exigé par les préfets maritimes.',
        'Restez à plus de 100 m d’une marque de plongée, à vitesse réduite.',
        'Les détails (interdiction ou 5 nœuds dans les 100 m) dépendent de la façade.'
      ],
      termes: ['Pavillon de plongée'],
      themes: ['plongee'],
      sources: ['ripam', 'port', 'local', 'localAtl', 'localManche']
    },
    {
      id: 'loisirs-tractes',
      titre: 'Ski nautique et engins tractés',
      duree: 5,
      niveau: 2,
      objectifs: [
        'Connaître les conditions de pratique du ski nautique et des bouées tractées.',
        'Savoir qui doit être à bord du bateau tracteur et pourquoi.',
        'Savoir où et quand tracter.'
      ],
      intro: 'Tracter une bouée avec des enfants ou un skieur, c’est un grand plaisir, mais aussi une activité encadrée. Les arrêtés des préfets maritimes posent des règles très concrètes.',
      blocs: [
        { type: 'texte', titre: 'Où et quand', texte: 'Le ski nautique et les [[Engin tracté|engins tractés]] se pratiquent **uniquement de jour** et **au-delà de la bande des 300 mètres**. Pour quitter ou rejoindre le rivage, on emprunte les chenaux prévus à cet effet (en Méditerranée, un chenal réservé aux sports nautiques de vitesse).' },
        { type: 'texte', titre: 'Deux personnes à bord', texte: 'Le bateau tracteur porte **au moins deux personnes** : l’une **conduit**, l’autre **surveille** les personnes tractées et peut **larguer la remorque**. Pour une pratique de loisir, l’arrêté de Méditerranée exige que cet observateur ait **au moins 16 ans** ; ceux de la Manche et de l’Atlantique, qu’il soit en âge de passer le permis (16 ans aussi). Seuls certains moniteurs diplômés peuvent être seuls à bord, avec un rétroviseur.' },
        { type: 'texte', titre: 'L’équipement', texte: '- Les personnes tractées portent un **équipement individuel de flottabilité** ([[EIF]]).\n- Le bateau tracteur doit pouvoir **embarquer toutes les personnes tractées** en plus de son équipage.\n- La remorque et l’engin sont de **couleur vive** ; le bateau dispose d’un **système de largage rapide**.\n- Sur les trois façades, le bateau tracteur arbore une **flamme orange fluorescente de 2 m**, bien visible.\n- En Atlantique, ces activités se pratiquent aussi à moins de 2 milles de la côte.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Votre petit-fils voudrait faire de la bouée tractée cet après-midi. Vous êtes seul avec lui sur votre bateau de 5 m, qui ne peut prendre que trois personnes.', question: 'Pouvez-vous le tracter ?', reponse: 'Non. Il faut une deuxième personne à bord pour le surveiller et larguer la remorque. Et le bateau doit pouvoir embarquer toutes les personnes tractées en plus de l’équipage : vérifiez la capacité sur la plaque constructeur. Partez avec un adulte de plus, au-delà de la bande des 300 m.' },
        { type: 'attention', texte: 'Quand une personne tractée tombe, revenez vers elle doucement, moteur au point mort à l’approche : l’hélice est le principal danger pour une personne dans l’eau.' }
      ],
      pointsCles: [
        'De jour seulement, au-delà de la bande des 300 m.',
        'Deux personnes à bord : un pilote et un observateur (16 ans au moins pour un loisir).',
        'EIF pour les personnes tractées ; place à bord pour toutes.',
        'Flamme orange fluorescente de 2 m sur les trois façades.'
      ],
      termes: ['Engin tracté'],
      themes: ['engins-tractes'],
      sources: ['local', 'localAtl', 'localManche']
    },
    {
      id: 'loisirs-zones',
      titre: 'Zones réglementées et partage du plan d’eau',
      duree: 5,
      niveau: 2,
      objectifs: [
        'Repérer les zones interdites ou réglementées.',
        'Savoir comment se comporter près des cultures marines et des chenaux de port.',
        'Savoir où se renseigner sur les règles locales.'
      ],
      intro: 'La mer n’est pas un espace sans règles. Certaines zones sont interdites, d’autres réservées à une activité, d’autres encore abritent des cultures marines. Ces règles sont locales : il faut les chercher avant de partir.',
      blocs: [
        { type: 'texte', titre: 'Zones interdites ou réservées', texte: 'Les préfets maritimes et les maires peuvent créer des zones **interdites** ou **réservées** : abords de sites militaires, zones de baignade, zones réservées à la planche à voile, aires marines protégées, zones de travaux. Elles figurent souvent sur la carte (en magenta) et dans les arrêtés. Elles peuvent être balisées par des [[Marque spéciale|marques spéciales]] jaunes.' },
        { type: 'texte', titre: 'Les cultures marines', texte: 'La [[Conchyliculture]] (élevage d’huîtres, de moules) occupe de vastes zones de l’estran et des baies : tables, pieux, filières, cordages. Ces structures peuvent affleurer ou être juste sous la surface. Contournez ces zones, souvent balisées par des marques jaunes, et lisez la carte.' },
        { type: 'texte', titre: 'Les chenaux des ports de commerce', texte: 'Dans les chenaux d’accès aux grands ports, de très gros navires ne peuvent pas manœuvrer. Votre bateau de plaisance ne doit pas les gêner : serrez la limite tribord du chenal, ou naviguez en dehors. Dans la Manche, l’arrêté interdit d’y pratiquer la nage, la plongée, la planche, le kitesurf, le scooter des mers ou les engins tractés.' },
        { type: 'exemple', titre: 'Où se renseigner', texte: 'Avant de naviguer dans une région que vous ne connaissez pas : le site de la **préfecture maritime** (arrêtés en vigueur), la **[[Capitainerie]]** du port, la **mairie** pour le plan de balisage des plages, et la **carte marine** à jour avec ses avertissements.' },
        { type: 'attention', texte: 'Les règles changent d’une façade et d’une commune à l’autre. Ce qui est permis dans votre port d’attache ne l’est pas forcément dans la baie voisine.' }
      ],
      pointsCles: [
        'Zones interdites ou réservées : créées par le préfet maritime ou le maire, souvent signalées par des marques jaunes.',
        'Cultures marines : structures parfois invisibles, à contourner.',
        'Chenal d’un port de commerce : ne pas gêner les grands navires.',
        'Se renseigner localement : préfecture maritime, capitainerie, mairie, carte.'
      ],
      termes: ['Conchyliculture'],
      themes: ['zones-usage'],
      sources: ['local', 'localManche', 'premarAtl', 'ripam', 'program']
    },
    {
      id: 'loisirs-ecluses',
      titre: 'Ports, écluses et bassins à flot',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Comprendre à quoi sert une écluse et ce qu’est un bassin à flot.',
        'Connaître les règles générales de passage d’une écluse gardée ou automatique.',
        'S’amarrer correctement dans le sas.'
      ],
      intro: 'Dans les ports à forte marée, certains bassins gardent leur eau grâce à une écluse ; sur les canaux et les rivières, les écluses permettent de monter ou de descendre d’un niveau à l’autre. Le programme du permis côtier demande d’en connaître les règles d’utilisation générales.',
      blocs: [
        { type: 'texte', titre: 'À quoi sert une écluse ?', texte: 'Une [[Écluse]] permet aux bateaux de franchir une différence de niveau d’eau. Elle comprend un [[Sas]], bassin fermé par deux portes, dont on fait monter ou descendre l’eau. Sur un canal, elle relie deux [[Bief|biefs]], les portions de voie d’eau entre deux ouvrages. Dans un port à marée, elle donne accès à un [[Bassin à flot]], qui garde son eau à marée basse : on ne peut alors entrer ou sortir qu’à certaines heures, autour de la pleine mer, affichées à la capitainerie.' },
        { type: 'visuel', cle: 'ecluse/sas', legende: 'Une écluse : le sas entre deux portes, le bateau amarré aux bollards, avant et arrière, avec des amarres assez longues.' },
        { type: 'texte', titre: 'Écluse gardée ou automatique', texte: 'Une écluse **gardée** est manœuvrée par un [[Éclusier]] : on suit ses consignes, données de vive voix, par signaux ou par VHF. Une écluse **automatique** se déclenche seule, par exemple par une perche à tourner, une télécommande ou une détection électronique. Le mode d’éclusage est toujours signalé, avec des consignes écrites. En écluse automatique : ne stationnez pas sous la détection électronique, ne vous accrochez pas à la perche de déclenchement, et ne touchez au dispositif d’arrêt d’urgence qu’en cas de réel danger.' },
        { type: 'texte', titre: 'Le passage, étape par étape', texte: '1. **À l’approche** : si les portes sont fermées, attendez à bonne distance pour éviter les remous. Respectez les feux : en règle générale, **rouge = entrée interdite**, **vert = entrée autorisée**.\n2. **Laissez sortir** les bateaux qui quittent le sas, puis attendez que les portes soient **totalement ouvertes** et l’autorisation donnée pour avancer, lentement.\n3. **Dans le sas** : amarrez-vous à un [[Bollard]] avec des [[Amarre|amarres]] avant et arrière **assez longues**. Réglez-les depuis le bateau pendant que l’eau monte ou descend : reprenez le mou à la montée, filez à la descente. Ne vous amarrez pas à une péniche. **N’utilisez pas votre moteur** pendant l’éclusage.\n4. **À la sortie** : attendez la **fin du cycle** pour larguer les amarres, puis sortez dans l’ordre, selon la place des bateaux.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Vous arrivez devant l’écluse d’un bassin à flot. Les portes sont fermées et un feu rouge est allumé. Un autre bateau attend déjà.', question: 'Que faites-vous ?', reponse: 'Vous attendez à distance, derrière le bateau arrivé avant vous, hors des remous. Vous préparez amarres et [[Pare-battage|pare-battages]] des deux bords. Quand les portes sont grandes ouvertes, que les bateaux sont sortis et que l’autorisation est donnée (feu vert ou consigne de l’éclusier), vous entrez lentement.' },
        { type: 'astuce', texte: 'Préparez tout **avant** d’arriver : pare-battages sortis, deux amarres longues lovées à l’avant et à l’arrière, équipiers avec leur gilet. Dans le sas, chacun sait ce qu’il a à faire.' },
        { type: 'attention', texte: 'Une écluse est souvent voisine d’un barrage. Ne vous en approchez jamais : restez du côté de l’écluse. Le courant près d’un barrage peut être mortel.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Les règles détaillées de chaque écluse (horaires, signaux, canal VHF, priorités) figurent dans le règlement du port ou de la voie d’eau. Sur les voies navigables intérieures, le passage obéit au règlement général de police de la navigation intérieure et aux règlements particuliers ; il relève surtout de l’option « eaux intérieures » du permis.' }
      ],
      pointsCles: [
        'Une écluse fait franchir une différence de niveau ; un bassin à flot garde son eau à marée basse.',
        'Écluse gardée : suivre l’éclusier. Écluse automatique : suivre les consignes affichées.',
        'Attendre à distance, laisser sortir, entrer lentement une fois les portes ouvertes et l’autorisation donnée.',
        'Amarres avant et arrière longues, réglées pendant l’éclusage ; moteur non utilisé ; larguer à la fin du cycle.'
      ],
      termes: ['Écluse', 'Sas', 'Bief', 'Bassin à flot', 'Éclusier', 'Bollard'],
      themes: ['ecluses'],
      sources: ['eauDouce', 'lockNotice', 'program']
    }
  ],
  questions: [
    // — Bande des 300 m et vitesse —
    {
      id: 'loisirs-q001', type: 'choix', lecon: 'loisirs-bande-300', theme: 'zones-usage', difficulte: 1, examen: true,
      enonce: 'Sur les côtes de France métropolitaine, quelle est la vitesse maximale dans la bande des 300 mètres ?',
      options: ['3 nœuds', '5 nœuds', '10 nœuds', 'Pas de limite si la bande n’est pas balisée'],
      correct: [1],
      explication: 'Les arrêtés des trois préfets maritimes limitent la vitesse à 5 nœuds dans la bande des 300 m. Cette limitation est permanente et ne dépend pas du balisage.',
      sources: ['local', 'localAtl', 'localManche'], reference: 'Arrêtés Premar Manche 41/2018 art. 2 ; Atlantique 2018/090 art. 2 ; Méditerranée 109/2024 art. 2'
    },
    {
      id: 'loisirs-q002', type: 'choix', lecon: 'loisirs-bande-300', theme: 'zones-usage', difficulte: 2, examen: true,
      enonce: 'Quel texte fixe la limitation de vitesse dans la bande des 300 mètres ?',
      options: ['Les arrêtés des préfets maritimes, sur chaque façade', 'Une loi nationale du code des transports', 'Le RIPAM'],
      correct: [0],
      explication: 'La limite de 5 nœuds est posée par l’arrêté de chaque préfet maritime (Manche–mer du Nord, Atlantique, Méditerranée), identique sur les trois façades. Ce n’est pas une loi nationale, et le RIPAM ne fixe aucune vitesse chiffrée.',
      sources: ['local', 'localAtl', 'localManche'], reference: 'Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018 ; Atlantique 2018/090'
    },
    {
      id: 'loisirs-q003', type: 'choix', lecon: 'loisirs-bande-300', theme: 'zones-usage', difficulte: 3, examen: true,
      enonce: 'À partir d’où se mesure la bande des 300 mètres ?',
      options: ['De la limite des eaux au moment considéré', 'De la laisse des plus hautes mers', 'Du zéro des cartes'],
      correct: [0],
      explication: 'Les arrêtés des préfets maritimes la mesurent depuis la limite des eaux à l’instant considéré : elle se déplace avec la marée. Ni la laisse des plus hautes mers ni le zéro des cartes ne servent de référence.',
      sources: ['localAtl', 'localManche'], reference: 'Arrêtés des préfets maritimes : Manche 41/2018 ; Atlantique 2018/090'
    },
    {
      id: 'loisirs-q004', type: 'choix', lecon: 'loisirs-bande-300', theme: 'zones-usage', difficulte: 1, examen: true,
      enonce: 'Aucune bouée ne délimite la bande des 300 mètres devant cette plage. Quelle vitesse respectez-vous près du rivage ?',
      options: ['5 nœuds au plus, car la limitation s’applique même sans balisage', 'Aucune limite, faute de balisage', '10 nœuds, la limite des plages non surveillées'],
      correct: [0],
      explication: 'Les arrêtés précisent que cette limitation générale et permanente n’est pas subordonnée au balisage. Il n’existe pas de limite à 10 nœuds pour les plages non surveillées.',
      sources: ['local', 'localManche'], reference: 'Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018'
    },
    {
      id: 'loisirs-q005', type: 'visuel', lecon: 'loisirs-bande-300', theme: 'zones-usage', difficulte: 1, examen: true,
      enonce: 'Vous rejoignez la plage par le chenal traversier de ce schéma. À quelle vitesse maximale naviguez-vous ?',
      visuel: 'scene/plage-300m?masque',
      options: ['5 nœuds', '10 nœuds', 'Pas de limite dans un chenal'],
      correct: [0],
      explication: 'Le chenal traversier se trouve dans la bande des 300 m : la limite de 5 nœuds s’y applique. Seuls les chenaux spécialement réservés aux sports nautiques de vitesse en sont exemptés.',
      sources: ['local', 'localManche'], reference: 'Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018'
    },
    {
      id: 'loisirs-q006', type: 'choix', lecon: 'loisirs-bande-300', theme: 'zones-usage', difficulte: 3, examen: true,
      enonce: 'Dans quel cas la limitation à 5 nœuds de la bande des 300 mètres ne s’applique-t-elle pas ?',
      options: ['Dans un chenal réservé aux sports nautiques de vitesse, créé par le plan de balisage', 'Quand la plage est déserte', 'Pour les bateaux de moins de 5 mètres'],
      correct: [0],
      explication: 'Les arrêtés prévoient des chenaux ou zones où la limite ne s’applique pas, notamment les chenaux réservés aux sports nautiques de vitesse. Ni l’absence de baigneurs ni la taille du bateau ne lèvent la limite.',
      sources: ['local', 'localManche'], reference: 'Premar Méditerranée 109/2024, art. 2.1 ; Manche 41/2018, art. 2'
    },
    {
      id: 'loisirs-q007', type: 'multi', lecon: 'loisirs-bande-300', theme: 'zones-usage', difficulte: 3, examen: true,
      enonce: 'Vous pilotez un scooter des mers (VNM) près d’une plage. Quelles règles respectez-vous dans la bande des 300 mètres ? Plusieurs réponses possibles.',
      options: ['Ne pas dépasser 5 nœuds', 'Emprunter les chenaux autorisés ou, à défaut, une trajectoire perpendiculaire au rivage', 'Ne jamais entrer dans une zone de baignade', 'Tourner autour des baigneurs pour les surveiller'],
      correct: [0, 1, 2],
      explication: 'Les arrêtés imposent 5 nœuds, un passage par les chenaux autorisés ou au plus près de la perpendiculaire au rivage, et interdisent les zones de baignade. Évoluer autour des baigneurs est précisément ce qu’ils interdisent.',
      sources: ['local', 'localManche'], reference: 'Méditerranée 109/2024, art. 3 ; Manche 41/2018, art. 3.3'
    },
    {
      id: 'loisirs-q008', type: 'choix', lecon: 'loisirs-bande-300', theme: 'zones-usage', difficulte: 2, examen: true,
      enonce: 'Jusqu’à quelle distance d’un abri une annexe peut-elle naviguer ?',
      options: ['300 mètres', '2 milles', '6 milles'],
      correct: [0],
      explication: 'La division 240 limite la navigation d’une annexe à 300 m d’un abri ; son bateau porteur peut tenir lieu d’abri. 2 et 6 milles sont les limites des zones basique et côtière pour les autres navires.',
      sources: ['safety', 'localManche'], reference: 'Division 240, art. 240-2.01 § 8'
    },
    {
      id: 'loisirs-q009', type: 'visuel', lecon: 'loisirs-bande-300', theme: 'zones-usage', difficulte: 2, examen: true,
      enonce: 'Dans ce chenal qui relie le large au rivage, que pouvez-vous faire avec votre bateau ?',
      visuel: 'scene/chenal-traversier?masque',
      options: ['Le parcourir à vitesse réduite pour rejoindre ou quitter le rivage', 'Y mouiller pour profiter de la plage', 'Y faire du ski nautique'],
      correct: [0],
      explication: 'Le chenal traversier sert au transit entre le large et le rivage, à 5 nœuds au plus. Les arrêtés interdisent d’y stationner ou d’y mouiller, et le ski nautique se pratique au-delà de la bande des 300 m.',
      sources: ['local', 'beachLaw'], reference: 'Arrêté du 27 mars 1991 (balisage de la bande des 300 m) ; Arrêtés des préfets maritimes : Méditerranée 109/2024'
    },
    {
      id: 'loisirs-q010', type: 'choix', lecon: 'loisirs-bande-300', theme: 'zones-usage', difficulte: 1, examen: true,
      enonce: 'Pouvez-vous vous amarrer à une bouée jaune qui délimite une zone de baignade ?',
      options: ['Non, il est interdit de s’amarrer aux bouées de balisage', 'Oui, si vous restez moins d’une heure', 'Oui, si la plage est déserte'],
      correct: [0],
      explication: 'S’amarrer aux bouées de balisage est interdit : cela les déplace ou les masque. Ni la durée ni l’absence de baigneurs ne changent cette règle.',
      sources: ['local'], reference: 'Premar Méditerranée 109/2024, art. 9.4'
    },
    // — Plongée —
    {
      id: 'loisirs-q011', type: 'visuel', lecon: 'loisirs-plongee', theme: 'plongee', difficulte: 1, examen: true,
      enonce: 'Un bateau arbore ce pavillon. Que signifie-t-il ?',
      visuel: 'pavillon/alpha?masque',
      options: ['J’ai un plongeur en immersion : tenez-vous à distance et réduisez votre vitesse', 'Je suis en panne de moteur', 'Je demande un pilote'],
      correct: [0],
      explication: 'Blanc côté mât et bleu à queue d’aronde : c’est le pavillon Alpha du code international, qui annonce un plongeur en immersion. Il ne signale ni une panne ni une demande de pilote.',
      sources: ['port', 'ripam'], reference: 'Code international des signaux ; RIPAM, règle 27 e'
    },
    {
      id: 'loisirs-q012', type: 'visuel', lecon: 'loisirs-plongee', theme: 'plongee', difficulte: 2, examen: true,
      enonce: 'Ce pavillon rouge à diagonale blanche flotte sur une petite bouée. Que signale-t-il ?',
      visuel: 'pavillon/plongee?masque',
      options: ['La présence d’un plongeur sous l’eau', 'La limite d’une zone de baignade', 'Un danger isolé'],
      correct: [0],
      explication: 'Les arrêtés des préfets maritimes exigent ce pavillon, hissé sur une bouée, pour signaler des plongeurs, notamment un plongeur isolé. Les zones de baignade sont balisées par des bouées jaunes ; un danger isolé par une marque noire à bande rouge.',
      sources: ['local', 'localManche', 'localAtl'], reference: 'Manche 41/2018, art. 4 ; Méditerranée 109/2024, art. 6'
    },
    {
      id: 'loisirs-q013', type: 'choix', lecon: 'loisirs-plongee', theme: 'plongee', difficulte: 1, examen: true,
      enonce: 'À quelle distance minimale devez-vous vous tenir d’une marque signalant des plongeurs ?',
      options: ['25 mètres', '100 mètres', '300 mètres'],
      correct: [1],
      explication: 'Les arrêtés des trois préfets maritimes retiennent un rayon de 100 m autour de la marque. 300 m est la largeur de la bande littorale, sans rapport avec la plongée ; 25 m serait bien trop près.',
      sources: ['local', 'localAtl', 'localManche'], reference: 'Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018 ; Atlantique 2018/090'
    },
    {
      id: 'loisirs-q014', type: 'choix', lecon: 'loisirs-plongee', theme: 'plongee', difficulte: 2, examen: true,
      enonce: 'Un bateau de plongée avec le pavillon Alpha est au mouillage sur votre route. Que faites-vous ?',
      options: ['Je ralentis et je le contourne largement, à plus de 100 m de lui et de toute bouée de plongée', 'Je passe près de lui pour regarder les plongeurs', 'Je donne un coup d’avertisseur et je garde ma route'],
      correct: [0],
      explication: 'Des plongeurs peuvent être n’importe où autour du bateau. On réduit la vitesse et on passe au large, à plus de 100 m. Un signal sonore ne protège pas un plongeur sous l’eau.',
      sources: ['ripam', 'local', 'localManche'], reference: 'RIPAM ; Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018'
    },
    {
      id: 'loisirs-q015', type: 'visuel', lecon: 'loisirs-plongee', theme: 'plongee', difficulte: 2, examen: true,
      enonce: 'Quel signal le RIPAM prévoit-il pour un navire engagé dans des opérations de plongée ?',
      optionsVisuels: ['pavillon/alpha?masque', 'pavillon/plongee?masque', 'bouee/speciale?masque'],
      options: ['Pavillon blanc et bleu à queue d’aronde', 'Pavillon rouge à diagonale blanche', 'Bouée jaune à voyant en X'],
      correct: [0],
      explication: 'Le RIPAM prévoit pour le navire une réplique rigide du pavillon A (Alpha), blanc et bleu. Le pavillon rouge à diagonale blanche, sur une bouée, est exigé par les arrêtés des préfets maritimes pour signaler les plongeurs eux-mêmes. La bouée jaune à X est une marque spéciale.',
      sources: ['ripam', 'localManche'], reference: 'RIPAM, règle 27 e'
    },
    {
      id: 'loisirs-q016', type: 'multi', lecon: 'loisirs-plongee', theme: 'plongee', difficulte: 3, examen: true,
      enonce: 'Quelles affirmations sur la signalisation des plongeurs en France sont exactes ? Plusieurs réponses possibles.',
      options: ['Le bateau qui soutient les plongeurs arbore le pavillon Alpha', 'Les plongeurs sont signalés par un pavillon rouge à diagonale blanche hissé sur une bouée', 'Il faut se tenir à au moins 100 m d’une marque de plongée', 'Le pavillon rouge à diagonale blanche n’a aucune valeur en France'],
      correct: [0, 1, 2],
      explication: 'Le RIPAM prévoit le pavillon Alpha pour le navire ; les arrêtés des préfets maritimes exigent le pavillon rouge à diagonale blanche sur une bouée et fixent le rayon de 100 m. Ce pavillon rouge a donc bien une valeur réglementaire en France.',
      sources: ['ripam', 'local', 'localAtl', 'localManche'], reference: 'RIPAM ; Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018 ; Atlantique 2018/090'
    },
    {
      id: 'loisirs-q017', type: 'association', lecon: 'loisirs-plongee', theme: 'plongee', difficulte: 2, examen: false,
      enonce: 'Associez chaque élément à ce qu’il signale ou impose.',
      paires: [
        ['Pavillon Alpha', 'Navire soutenant des plongeurs'],
        ['Pavillon rouge à diagonale blanche', 'Plongeur sous l’eau, sur une bouée'],
        ['100 mètres', 'Distance autour d’une marque de plongée'],
        ['5 nœuds', 'Vitesse maximale dans la bande des 300 m']
      ],
      explication: 'Deux pavillons, deux chiffres : retenez-les ensemble, ils reviennent souvent quand on navigue près des côtes.',
      sources: ['ripam', 'local', 'localManche'], reference: 'RIPAM ; Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018'
    },
    // — Engins tractés —
    {
      id: 'loisirs-q018', type: 'choix', lecon: 'loisirs-tractes', theme: 'engins-tractes', difficulte: 1, examen: true,
      enonce: 'Combien de personnes au minimum doivent se trouver à bord d’un bateau qui tracte un skieur nautique ?',
      options: ['Une', 'Deux', 'Trois'],
      correct: [1],
      explication: 'Il faut deux personnes : l’une conduit, l’autre surveille le skieur et peut larguer la remorque. Seul un moniteur diplômé, avec un rétroviseur, peut faire exception ; trois personnes ne sont pas exigées.',
      sources: ['local', 'localAtl', 'localManche'], reference: 'Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018 ; Atlantique 2018/090'
    },
    {
      id: 'loisirs-q019', type: 'multi', lecon: 'loisirs-tractes', theme: 'engins-tractes', difficulte: 2, examen: true,
      enonce: 'Quelles règles s’appliquent au ski nautique et aux bouées tractées ? Plusieurs réponses possibles.',
      options: ['Pratique uniquement de jour', 'Pratique au-delà de la bande des 300 m, en la traversant par les chenaux prévus', 'Les personnes tractées portent un équipement individuel de flottabilité', 'Pratique de nuit possible avec les feux de navigation'],
      correct: [0, 1, 2],
      explication: 'Les arrêtés imposent la pratique de jour, hors de la bande des 300 m, avec un EIF pour les personnes tractées. La pratique de nuit n’est pas autorisée, même avec des feux.',
      sources: ['local', 'localAtl', 'localManche'], reference: 'Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018 ; Atlantique 2018/090'
    },
    {
      id: 'loisirs-q020', type: 'choix', lecon: 'loisirs-tractes', theme: 'engins-tractes', difficulte: 2, examen: true,
      enonce: 'Le bateau qui tracte une bouée doit pouvoir…',
      options: ['Embarquer toutes les personnes tractées en plus de son équipage', 'Dépasser 30 nœuds', 'Disposer d’une cabine fermée'],
      correct: [0],
      explication: 'En cas de chute ou de problème, toutes les personnes tractées doivent pouvoir monter à bord : le bateau doit en avoir la capacité, en plus de son équipage. Ni la vitesse ni la cabine ne sont exigées.',
      sources: ['local', 'localManche'], reference: 'Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018'
    },
    {
      id: 'loisirs-q021', type: 'choix', lecon: 'loisirs-tractes', theme: 'engins-tractes', difficulte: 3, examen: true,
      enonce: 'Selon les arrêtés des préfets maritimes, quelle marque arbore un bateau qui tracte un skieur ?',
      options: ['Une flamme orange fluorescente de 2 m', 'Le pavillon Alpha', 'Une boule noire'],
      correct: [0],
      explication: 'Ces arrêtés imposent une flamme orange fluorescente de 2 m, placée assez haut pour être vue. Le pavillon Alpha concerne la plongée ; la boule noire signale un navire au mouillage.',
      sources: ['local', 'localManche', 'localAtl'], reference: 'Méditerranée 109/2024, art. 4 ; Manche 41/2018, art. 3.7 ; Atlantique 2018/090, art. 3-3'
    },
    {
      id: 'loisirs-q022', type: 'choix', lecon: 'loisirs-tractes', theme: 'engins-tractes', difficulte: 2, examen: true,
      enonce: 'À bord du bateau tracteur, quel est le rôle de la seconde personne ?',
      options: ['Surveiller les personnes tractées et larguer la remorque si nécessaire', 'Régler la radio', 'Prendre la barre à tour de rôle avec le pilote'],
      correct: [0],
      explication: 'Le pilote regarde devant lui ; l’observateur se consacre aux personnes tractées et au largage de la remorque. Il ne s’agit pas d’alterner à la barre.',
      sources: ['local', 'localManche'], reference: 'Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018'
    },
    {
      id: 'loisirs-q023', type: 'choix', lecon: 'loisirs-tractes', theme: 'engins-tractes', difficulte: 3, examen: true,
      enonce: 'Pour un ski nautique de loisir entre particuliers, quel âge minimal doit avoir l’observateur à bord du bateau tracteur ?',
      options: ['12 ans', '16 ans', '18 ans'],
      correct: [1],
      explication: 'L’arrêté de Méditerranée exige 16 ans, l’âge requis pour passer le permis plaisance ; ceux de la Manche et de l’Atlantique renvoient aussi à l’âge du permis. 12 ans est trop jeune ; 18 ans n’est pas exigé.',
      sources: ['local', 'localManche', 'localAtl'], reference: 'Méditerranée 109/2024, art. 4 ; Manche 41/2018, art. 3.7 ; Atlantique 2018/090, art. 3-3'
    },
    {
      id: 'loisirs-q024', type: 'scenario', lecon: 'loisirs-tractes', theme: 'engins-tractes', difficulte: 2, examen: false,
      enonce: 'Un après-midi de bouée tractée.',
      contexte: 'En Méditerranée, vous partez avec votre fille et deux petits-enfants faire de la bouée tractée. Votre bateau peut embarquer six personnes. La plage d’où vous partez dispose d’un chenal réservé aux sports nautiques de vitesse.',
      visuel: 'scene/plage-300m?masque',
      etapes: [
        { enonce: 'Où commencez-vous à tracter la bouée ?', options: ['Au-delà de la bande des 300 m, après avoir emprunté le chenal prévu', 'Dès le bord, dans la zone de baignade', 'Le long de la plage, à 100 m du rivage'], correct: [0], explication: 'Les engins tractés se pratiquent au-delà de la bande des 300 m ; on rejoint le large par le chenal prévu.' },
        { enonce: 'Qui fait quoi à bord ?', options: ['Vous pilotez, votre fille surveille les enfants et peut larguer la remorque', 'Vous pilotez et surveillez en même temps, votre fille se repose', 'Les enfants se surveillent entre eux'], correct: [0], explication: 'Deux personnes sont nécessaires : un pilote et un observateur d’au moins 16 ans, qui peut larguer la remorque.' },
        { enonce: 'Le soleil se couche. Que faites-vous ?', options: ['J’arrête : la pratique n’est autorisée que de jour', 'Je continue avec les feux de navigation', 'Je continue mais à vitesse réduite'], correct: [0], explication: 'Les engins tractés ne se pratiquent que de jour, quelles que soient la vitesse et les feux.' }
      ],
      explication: 'Hors de la bande des 300 m, de jour, avec un observateur et des EIF : ce sont les quatre réflexes du tractage.',
      sources: ['local'], reference: 'Arrêtés des préfets maritimes : Méditerranée 109/2024'
    },
    // — Zones réglementées —
    {
      id: 'loisirs-q025', type: 'choix', lecon: 'loisirs-zones', theme: 'zones-usage', difficulte: 1, examen: true,
      enonce: 'Vous approchez d’une zone de cultures marines balisée par des bouées jaunes. Que faites-vous ?',
      options: ['Je la contourne : des structures peuvent affleurer sous la surface', 'Je la traverse rapidement', 'J’y mouille, l’eau y est calme'],
      correct: [0],
      explication: 'Tables, pieux et cordages des cultures marines peuvent être juste sous la surface : on les contourne. Les traverser ou y mouiller risque d’endommager le bateau et les installations.',
      sources: ['program', 'port'], reference: 'Arrêté du 28 septembre 2007 (programme de l’option côtière) ; Shom, ouvrage 3 « Signalisation maritime »'
    },
    {
      id: 'loisirs-q026', type: 'multi', lecon: 'loisirs-zones', theme: 'zones-usage', difficulte: 2, examen: true,
      enonce: 'Où vous renseignez-vous sur les zones réglementées d’une région que vous ne connaissez pas ? Plusieurs réponses possibles.',
      options: ['Les arrêtés de la préfecture maritime', 'La capitainerie du port ou la mairie', 'La carte marine à jour et ses avertissements', 'Les habitudes des autres plaisanciers du ponton'],
      correct: [0, 1, 2],
      explication: 'Les règles sont fixées par arrêté (préfecture maritime, mairie) et reportées sur la carte ; la capitainerie les connaît. Les habitudes des autres ne garantissent pas qu’une règle est respectée.',
      sources: ['premarAtl', 'local', 'localManche'], reference: 'Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018'
    },
    {
      id: 'loisirs-q027', type: 'choix', lecon: 'loisirs-zones', theme: 'zones-usage', difficulte: 3, examen: true,
      enonce: 'Vous empruntez le chenal d’accès d’un port de commerce avec votre bateau de plaisance. Comment naviguez-vous ?',
      options: ['Sans gêner les navires qui ne peuvent naviguer que dans le chenal, près de sa limite tribord', 'Au milieu du chenal, où l’eau est la plus profonde', 'En m’y arrêtant pour pêcher'],
      correct: [0],
      explication: 'Le RIPAM demande de serrer la limite tribord d’un chenal étroit, et aux petits bateaux de ne pas gêner les navires contraints de le suivre. Le milieu leur est réservé, et y stationner est dangereux.',
      sources: ['ripam', 'localManche'], reference: 'RIPAM, règle 9'
    },
    {
      id: 'loisirs-q028', type: 'choix', lecon: 'loisirs-zones', theme: 'zones-usage', difficulte: 1, examen: true,
      enonce: 'La carte et un arrêté signalent une zone interdite à la navigation devant un site militaire. Que faites-vous ?',
      options: ['Je ne la traverse pas et je la contourne', 'Je la traverse si personne n’est en vue', 'Je la traverse à 5 nœuds'],
      correct: [0],
      explication: 'Une zone interdite l’est pour tous, en permanence ou selon les horaires de l’arrêté. L’absence de surveillance visible ou une vitesse réduite ne lèvent pas l’interdiction.',
      sources: ['local', 'localManche'], reference: 'Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018'
    },
    {
      id: 'loisirs-q029', type: 'association', lecon: 'loisirs-zones', theme: 'zones-usage', difficulte: 2, examen: false,
      enonce: 'Associez chaque activité à la règle qui s’y applique.',
      paires: [
        ['Ski nautique', 'De jour, au-delà de la bande des 300 m'],
        ['Site de plongée', 'Se tenir à plus de 100 m'],
        ['Bande des 300 m', '5 nœuds au plus'],
        ['Annexe', '300 m d’un abri au plus']
      ],
      explication: 'Ces règles viennent des arrêtés des préfets maritimes et de la division 240 ; les détails peuvent varier localement.',
      sources: ['local', 'localManche', 'safety'], reference: 'Division 240 ; Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018'
    },
    {
      id: 'loisirs-q030', type: 'scenario', lecon: 'loisirs-bande-300', theme: 'zones-usage', difficulte: 2, examen: false,
      enonce: 'Déposer un ami sur une plage.',
      contexte: 'Juillet, en Atlantique. Vous voulez déposer un ami sur une plage fréquentée. Une ligne de bouées jaunes sphériques longe la plage à 300 m ; un chenal traversier est balisé un peu plus loin ; à gauche du chenal, une bouée porte un pictogramme de bateau à moteur barré de rouge.',
      visuel: 'scene/plage-300m?masque',
      etapes: [
        { enonce: 'Par où rejoignez-vous le rivage ?', options: ['Par le chenal traversier', 'Au plus court, à travers la zone de baignade', 'Par la zone au pictogramme barré, qui est plus calme'], correct: [0], explication: 'Le chenal traversier permet de rejoindre le rivage sans traverser les baigneurs. Le pictogramme barré de rouge interdit la zone aux bateaux à moteur.' },
        { enonce: 'À quelle vitesse ?', options: ['5 nœuds au plus', 'La vitesse de croisière, le chenal est fait pour ça', '10 nœuds jusqu’à la dernière bouée'], correct: [0], explication: 'Le chenal traversier est dans la bande des 300 m : 5 nœuds au plus.' },
        { enonce: 'Votre ami est débarqué. Pouvez-vous attendre son retour mouillé dans le chenal ?', options: ['Non : on ne stationne pas et on ne mouille pas dans un chenal d’accès au rivage', 'Oui, si je laisse passer les autres', 'Oui, au milieu du chenal'], correct: [0], explication: 'Le chenal doit rester libre pour le passage ; vous ressortez et attendez hors de la bande, ou dans une zone autorisée.' }
      ],
      explication: 'Près des plages : chenal traversier, 5 nœuds, pas de stationnement dans le chenal, et respect des pictogrammes.',
      sources: ['localAtl', 'beachLaw', 'local'], reference: 'Arrêté du 27 mars 1991 (balisage de la bande des 300 m) ; Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Atlantique 2018/090'
    },
    // — Écluses et bassins à flot —
    {
      id: 'loisirs-q031', type: 'choix', lecon: 'loisirs-ecluses', theme: 'ecluses', difficulte: 1, examen: true,
      enonce: 'À quoi sert une écluse ?',
      options: ['À faire franchir aux bateaux une différence de niveau d’eau', 'À mesurer la hauteur de la marée', 'À ravitailler les bateaux en carburant'],
      correct: [0],
      explication: 'L’écluse permet de passer d’un niveau d’eau à un autre : entre deux biefs d’un canal, ou entre la mer et un bassin à flot. Elle ne mesure pas la marée et n’est pas un poste de carburant.',
      sources: ['lockNotice', 'eauDouce'], reference: 'VNF, notice « Fonctionnement d’une écluse automatique » ; Guide « Loisirs nautiques en eau douce », 2021, p. 13'
    },
    {
      id: 'loisirs-q032', type: 'choix', lecon: 'loisirs-ecluses', theme: 'ecluses', difficulte: 1, examen: true,
      enonce: 'Vous arrivez devant une écluse dont les portes sont fermées. Que faites-vous ?',
      options: ['J’attends à bonne distance, hors des remous, et je laisserai sortir les bateaux', 'Je m’approche tout contre les portes pour entrer le premier', 'Je donne un coup d’avertisseur pour qu’on ouvre'],
      correct: [0],
      explication: 'On attend à distance pour éviter les remous de l’éclusage, et on laisse sortir les bateaux du sas avant d’entrer. Se coller aux portes est dangereux ; l’avertisseur ne commande pas l’écluse.',
      sources: ['eauDouce'], reference: 'Ministère de la Mer, guide « Loisirs nautiques en eau douce », éd. 2021, p. 13'
    },
    {
      id: 'loisirs-q033', type: 'choix', lecon: 'loisirs-ecluses', theme: 'ecluses', difficulte: 1, examen: true,
      enonce: 'À l’entrée d’une écluse, un feu rouge vous fait face. Que faites-vous ?',
      options: ['J’attends : l’entrée n’est pas autorisée', 'J’entre lentement, le rouge signifie « prudence »', 'J’entre : le feu ne concerne que les péniches'],
      correct: [0],
      explication: 'En règle générale, un feu rouge interdit d’entrer : on attend le feu vert ou la consigne de l’éclusier (signaux d’écluse usuels ; la signalisation exacte figure dans le règlement de chaque écluse). Ce n’est pas un simple appel à la prudence, et il vaut pour tous les bateaux.',
      sources: ['eauDouce', 'lockNotice'], reference: 'Guide « Loisirs nautiques en eau douce », 2021, p. 13 ; VNF, notice « Fonctionnement d’une écluse automatique »'
    },
    {
      id: 'loisirs-q034', type: 'multi', lecon: 'loisirs-ecluses', theme: 'ecluses', difficulte: 2, examen: true,
      enonce: 'Que faites-vous une fois dans le sas d’une écluse ? Plusieurs réponses possibles.',
      options: ['Je m’amarre à un bollard, avant et arrière', 'Je règle mes amarres depuis le bateau pendant que l’eau monte ou descend', 'Je ne m’amarre pas à une péniche', 'Je garde le moteur embrayé en avant pour rester en place'],
      correct: [0, 1, 2],
      explication: 'Le guide du ministère demande de s’amarrer aux bollards, de régler les amarres pendant l’éclusage et de ne pas s’amarrer à une péniche. Il demande aussi de ne pas utiliser le moteur : le garder embrayé crée des remous et un risque de choc.',
      sources: ['eauDouce'], reference: 'Guide « Loisirs nautiques en eau douce », 2021, p. 13'
    },
    {
      id: 'loisirs-q035', type: 'choix', lecon: 'loisirs-ecluses', theme: 'ecluses', difficulte: 2, examen: true,
      enonce: 'Quand larguez-vous les amarres pour quitter le sas ?',
      options: ['À la fin du cycle, portes ouvertes, en sortant dans l’ordre', 'Dès que l’eau commence à bouger', 'Quand je le souhaite, pour sortir le premier'],
      correct: [0],
      explication: 'On attend la fin de l’éclusage pour larguer, puis on sort dans l’ordre selon la place des bateaux. Larguer pendant que l’eau bouge fait dériver le bateau contre les murs ou les autres.',
      sources: ['eauDouce'], reference: 'Guide « Loisirs nautiques en eau douce », 2021, p. 13'
    },
    {
      id: 'loisirs-q036', type: 'choix', lecon: 'loisirs-ecluses', theme: 'ecluses', difficulte: 3, examen: true,
      enonce: 'Dans une écluse automatique, quelle consigne devez-vous respecter ?',
      options: ['Ne pas stationner sous la détection électronique et ne pas s’accrocher à la perche de déclenchement', 'Appeler systématiquement l’éclusier, qui manœuvre l’écluse', 'Entrer avant l’ouverture complète des portes pour gagner du temps'],
      correct: [0],
      explication: 'Une écluse automatique se déclenche seule : stationner sous la détection ou s’accrocher à la perche dérègle le cycle. Il n’y a pas d’éclusier qui manœuvre, et on n’entre jamais avant l’ouverture complète.',
      sources: ['eauDouce'], reference: 'Guide « Loisirs nautiques en eau douce », 2021, p. 13'
    },
    {
      id: 'loisirs-q037', type: 'choix', lecon: 'loisirs-ecluses', theme: 'ecluses', difficulte: 3, examen: true,
      enonce: 'L’écluse est voisine d’un barrage. Comment vous en approchez-vous ?',
      options: ['En restant du côté de l’écluse, sans jamais m’approcher du barrage', 'Par le barrage, où le courant aide à avancer', 'Indifféremment, le barrage est sans danger pour un bateau à moteur'],
      correct: [0],
      explication: 'Le courant et les remous près d’un barrage peuvent être mortels : on reste du côté de l’écluse. Si l’on dérive vers le barrage, on fait demi-tour pour remonter le courant.',
      sources: ['eauDouce'], reference: 'Guide « Loisirs nautiques en eau douce », 2021, p. 13'
    },
    {
      id: 'loisirs-q038', type: 'choix', lecon: 'loisirs-ecluses', theme: 'ecluses', difficulte: 2, examen: true,
      enonce: 'Pourquoi prévoir des amarres longues pour passer une écluse ?',
      options: ['Pour suivre la variation du niveau d’eau dans le sas', 'Pour remorquer un autre bateau', 'Pour pouvoir s’amarrer à une péniche voisine'],
      correct: [0],
      explication: 'Le niveau varie parfois de plusieurs mètres pendant l’éclusage : des amarres trop courtes se tendent ou suspendent le bateau. On ne s’amarre pas à une péniche, et le remorquage n’a rien à voir.',
      sources: ['eauDouce'], reference: 'Guide « Loisirs nautiques en eau douce », 2021, p. 13'
    },
    {
      id: 'loisirs-q039', type: 'choix', lecon: 'loisirs-ecluses', theme: 'ecluses', difficulte: 1, examen: true,
      enonce: 'Dans une écluse gardée, qui décide du moment où vous pouvez entrer ?',
      options: ['L’éclusier, dont on suit les consignes', 'Le premier bateau arrivé', 'Le plus gros bateau présent'],
      correct: [0],
      explication: 'Une écluse gardée est manœuvrée par un éclusier : ses consignes, verbales, par signaux ou par VHF, s’imposent à tous. L’ordre d’arrivée ou la taille ne donnent aucun droit d’entrer seul.',
      sources: ['eauDouce'], reference: 'Guide « Loisirs nautiques en eau douce », 2021, p. 13'
    },
    {
      id: 'loisirs-q040', type: 'choix', lecon: 'loisirs-ecluses', theme: 'ecluses', difficulte: 2, examen: true,
      enonce: 'Qu’est-ce qu’un bassin à flot dans un port à marée ?',
      options: ['Un bassin fermé par une écluse ou des portes, qui garde son eau à marée basse', 'Une zone du port qui assèche à chaque marée', 'Une zone de mouillage au large du port'],
      correct: [0],
      explication: 'Le bassin à flot conserve son eau grâce à une écluse ou à des portes : les bateaux y restent à flot à basse mer, mais on n’y entre et n’en sort qu’à certaines heures. Il n’assèche pas et n’est pas au large.',
      sources: ['eauDouce', 'program'], reference: 'Guide « Loisirs nautiques en eau douce », 2021, p. 13 ; Arrêté du 28 septembre 2007 (programme de l’option côtière)'
    },
    {
      id: 'loisirs-q041', type: 'choix', lecon: 'loisirs-ecluses', theme: 'ecluses', difficulte: 2, examen: true,
      enonce: 'Dans le sas d’une écluse, comment un bateau doit-il être amarré ?',
      
      options: ['Avant et arrière à des bollards, avec des amarres assez longues réglées pendant l’éclusage', 'Par une seule amarre très courte et bloquée', 'À la porte de l’écluse'],
      correct: [0],
      explication: 'Deux amarres, avant et arrière, tenues depuis le bord et réglées au fil de la montée ou de la descente, maintiennent le bateau contre le mur. Une amarre courte bloquée se tend ou suspend le bateau ; on ne s’amarre jamais aux portes.',
      sources: ['eauDouce'], reference: 'Guide « Loisirs nautiques en eau douce », 2021, p. 13'
    },
    {
      id: 'loisirs-q042', type: 'scenario', lecon: 'loisirs-ecluses', theme: 'ecluses', difficulte: 2, examen: false,
      enonce: 'Entrer dans un bassin à flot.',
      contexte: 'Vous rentrez dans un port à forte marée, dont les pontons visiteurs sont dans un bassin à flot. L’écluse est gardée et ouvre autour de la pleine mer. Vous arrivez 30 minutes avant l’ouverture prévue ; un voilier attend déjà.',
      visuel: 'ecluse/sas?masque',
      etapes: [
        { enonce: 'En attendant l’ouverture, que préparez-vous ?', options: ['Pare-battages des deux bords, deux amarres longues à l’avant et à l’arrière, gilets portés', 'Rien, je préparerai une fois dans le sas', 'Une seule amarre courte à l’avant'], correct: [0], explication: 'Dans le sas, tout va vite : on prépare amarres et pare-battages avant d’entrer.' },
        { enonce: 'Les portes s’ouvrent, des bateaux sortent. Quand entrez-vous ?', options: ['Après la sortie des bateaux, portes totalement ouvertes, quand l’éclusier ou le feu vert l’autorise, derrière le voilier', 'Tout de suite, en profitant de l’ouverture pour passer avant le voilier', 'Dès que la porte est entrouverte'], correct: [0], explication: 'On laisse sortir, on attend l’ouverture complète et l’autorisation, puis on entre lentement dans l’ordre.' },
        { enonce: 'Pendant l’éclusage, l’eau monte. Que faites-vous de vos amarres ?', options: ['Je reprends le mou au fur et à mesure, depuis le bateau', 'Je les laisse filer pour que le bateau soit libre', 'Je les bloque courtes dès le début'], correct: [0], explication: 'À la montée, on reprend le mou pour rester plaqué au mur ; à la descente, on file. Bloquées, elles se détendraient puis donneraient du jeu au bateau.' }
      ],
      explication: 'Préparer avant, laisser sortir, entrer sur autorisation, régler les amarres pendant l’éclusage et larguer à la fin du cycle.',
      sources: ['eauDouce', 'program'], reference: 'Guide « Loisirs nautiques en eau douce », 2021, p. 13 ; Arrêté du 28 septembre 2007 (programme de l’option côtière)'
    }
  ]
};

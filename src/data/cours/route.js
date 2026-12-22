// Module 3 · Règles de barre et de route. Contenu original (Mission 2 · Pédagogie),
// vérifié le 21/12/2026 sur le RIPAM / COLREG 1972 (source `ripam`), règles 5 à 19 et 28.
export default {
  id: 'route',
  titre: 'Les règles de route',
  resume: 'Veiller, garder une vitesse sûre, savoir qui s’écarte quand deux bateaux se rencontrent, et naviguer près des professionnels.',
  lecons: [
    {
      id: 'route-veille',
      titre: 'Observer avant d’agir',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Savoir ce qu’est le RIPAM et à qui il s’applique.',
        'Assurer une veille permanente et garder une vitesse de sécurité.',
        'Détecter un risque d’abordage et manœuvrer correctement.'
      ],
      intro: 'Sur la route, les feux tricolores décident pour vous. En mer, il n’y en a pas : chaque conducteur observe, anticipe et applique quelques règles communes à tous les navires du monde. Elles commencent par une évidence : regarder autour de soi, tout le temps.',
      blocs: [
        { type: 'texte', titre: 'Le code de la route des mers', texte: 'Le [[RIPAM]] (Règlement international pour prévenir les abordages en mer, appelé COLREG en anglais) s’applique à tous les navires, du cargo au petit bateau de plaisance. Un [[Abordage]] est une collision entre deux navires. Le RIPAM ne donne jamais le « droit » d’entrer en collision : même le bateau qui n’a pas à s’écarter doit tout faire pour éviter un accident.' },
        { type: 'texte', titre: 'La veille permanente (règle 5)', texte: 'Tout navire doit assurer en permanence une [[Veille]] **visuelle et auditive**, en utilisant aussi tous les moyens disponibles (radar, VHF et, si vous en avez, [[AIS]], le système d’identification automatique des navires). Concrètement : regarder tout autour, y compris derrière, à intervalles réguliers ; ne pas laisser une capote ou une voile masquer un secteur ; couper la musique pour entendre un signal sonore.' },
        { type: 'texte', titre: 'La vitesse de sécurité (règle 6)', texte: 'Votre vitesse doit vous permettre d’**agir efficacement pour éviter un abordage** et de **vous arrêter sur une distance adaptée**. Il n’y a pas de chiffre unique : on tient compte de la visibilité, du nombre de bateaux autour, de la capacité du bateau à s’arrêter et à tourner, des lumières de la côte la nuit, du vent, de la mer et des courants, de la proximité des dangers et de la profondeur sous la coque.' },
        { type: 'visuel', cle: 'bateau/cap-relevement', legende: 'Le relèvement : la direction, mesurée depuis le nord, dans laquelle vous voyez un objet (ici un phare, ce pourrait être un autre bateau). Si le relèvement d’un bateau qui se rapproche ne change pas, il y a risque d’abordage.' },
        { type: 'texte', titre: 'Le risque d’abordage (règle 7)', texte: 'Le signe le plus sûr : un bateau qui se rapproche **en restant dans la même direction** par rapport à vous. On dit que son [[Relèvement]] ne change pas. Repérez-le par rapport à un point fixe de votre bateau (un montant de la rambarde, un câble qui tient le mât) ou au compas : s’il reste aligné en grossissant, la collision est possible. **En cas de doute, on considère que le risque existe.** Attention : même si le relèvement change un peu, le risque peut exister avec un très grand navire ou à courte distance.' },
        { type: 'texte', titre: 'Bien manœuvrer (règle 8)', texte: 'Quand vous devez éviter un autre bateau, votre manœuvre doit être **franche, faite tôt et assez ample** pour que l’autre la voie immédiatement. Une série de petites corrections de cap est à proscrire : elle rend vos intentions illisibles. Réduire nettement la vitesse, voire **casser son [[Erre]]** (arrêter son mouvement), est aussi une manœuvre. Ensuite, vérifiez qu’elle fonctionne jusqu’à ce que l’autre soit passé et bien dégagé.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Un voilier apparaît sur votre avant droit. Vous le placez dans l’alignement du balcon avant. Deux minutes plus tard, il est toujours aligné et plus gros : risque d’abordage. Vous décidez tôt, vous venez nettement sur la droite et vous ralentissez ; quelques secondes suffisent pour voir son relèvement changer.' },
        { type: 'astuce', texte: '« **Même direction, plus gros : danger.** » Si le bateau glisse vers l’avant de votre étrave, il passera devant ; s’il glisse vers l’arrière, il passera derrière.' },
        { type: 'attention', texte: 'Le téléphone, la pêche à la traîne ou une conversation animée sont les ennemis de la veille. Désignez quelqu’un pour regarder pendant que vous faites autre chose, ou ralentissez.' }
      ],
      pointsCles: [
        'Le RIPAM s’applique à tous les navires ; il ne donne jamais le droit de heurter.',
        'Veille visuelle et auditive permanente, tout autour du bateau.',
        'Vitesse de sécurité : pouvoir éviter et s’arrêter à temps.',
        'Relèvement constant et distance qui diminue : risque d’abordage.',
        'Manœuvre franche, précoce et ample, puis vérifiée.'
      ],
      termes: ['RIPAM', 'Abordage', 'Veille', 'Relèvement', 'Erre'],
      themes: ['barre-route'],
      sources: ['ripam']
    },
    {
      id: 'route-moteurs',
      titre: 'Rencontres entre bateaux à moteur',
      duree: 8,
      niveau: 1,
      objectifs: [
        'Appliquer la règle du face-à-face.',
        'Savoir qui s’écarte lors d’un croisement.',
        'Reconnaître une situation de rattrapage.',
        'Comprendre les devoirs du bateau qui ne s’écarte pas.'
      ],
      intro: 'Trois situations reviennent sans cesse : deux bateaux qui arrivent l’un vers l’autre, deux bateaux dont les routes se croisent, et un bateau qui en rattrape un autre. Pour chacune, la règle est simple et se retient avec une image.',
      blocs: [
        { type: 'interactif', cle: 'rencontres' },
        { type: 'visuel', cle: 'rencontre/face-a-face', legende: 'Face-à-face : chacun vient sur tribord et les bateaux se croisent bâbord contre bâbord.' },
        { type: 'texte', titre: 'Face-à-face (règle 14)', texte: 'Deux navires à moteur font des routes **opposées ou presque**, avec risque d’abordage. **Chacun vient sur sa droite (tribord)**. Ils se croisent alors en se présentant leur côté bâbord, comme deux voitures sur une route. La nuit, vous reconnaissez cette situation quand vous voyez **les deux feux de côté** (rouge et vert) de l’autre, ou ses feux blancs de tête de mât alignés. **En cas de doute, considérez que c’est un face-à-face.**' },
        { type: 'visuel', cle: 'rencontre/croisement-tribord', legende: 'Croisement : l’autre bateau arrive par votre tribord. C’est à vous de vous écarter, de préférence en passant derrière lui.' },
        { type: 'texte', titre: 'Croisement (règle 15)', texte: 'Deux navires à moteur ont des routes qui se croisent, avec risque d’abordage. **Celui qui voit l’autre sur son tribord doit s’écarter.** Il évite de passer devant l’autre : il ralentit, ou vient sur tribord pour passer derrière. C’est la « **priorité à droite** » de la mer. La nuit, si vous voyez le **feu rouge** (bâbord) de l’autre, il vous présente son côté gauche : c’est lui qui est sur votre droite, c’est à vous de manœuvrer.' },
        { type: 'visuel', cle: 'rencontre/rattrapage', legende: 'Rattrapage : on arrive de plus de 22,5° sur l’arrière du travers de l’autre. Le bateau qui rattrape s’écarte, quel qu’il soit.' },
        { type: 'texte', titre: 'Rattrapage (règle 13)', texte: 'Vous **rattrapez** un navire lorsque vous arrivez sur lui depuis un secteur situé **à plus de 22,5° sur l’arrière de son travers**. La nuit, vous ne verriez alors que son **feu de poupe** blanc, aucun de ses feux de côté. **Le navire qui rattrape s’écarte**, jusqu’à ce qu’il ait dépassé l’autre et soit bien dégagé. Cette règle prime sur les autres règles de barre et de route, y compris l’ordre de priorité de la règle 18 : un voilier qui rattrape un bateau à moteur doit lui aussi s’écarter. En cas de doute, considérez que vous rattrapez.' },
        { type: 'texte', titre: 'Celui qui s’écarte, celui qui reste (règles 16 et 17)', texte: 'Le navire qui doit s’écarter (on dit aussi « non privilégié ») agit **tôt et franchement**. L’autre, le [[Navire privilégié]], **garde son cap et sa vitesse** pour rester prévisible. Mais il continue de surveiller : si l’autre ne manœuvre pas, il peut agir lui-même, et il **doit** agir quand l’abordage ne peut plus être évité par la seule manœuvre de l’autre. Dans un croisement, il évite alors de venir sur bâbord vers un navire qui est sur son bâbord.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'De nuit, vous faites route vers le port. Sur votre avant droit, vous voyez un feu blanc élevé et un feu rouge, dont la direction ne change pas.', question: 'Qui doit s’écarter ?', reponse: 'Vous voyez le feu rouge, donc le côté bâbord de l’autre : il croise votre route en venant de votre droite. Vous devez vous écarter, par exemple en ralentissant et en venant sur tribord pour passer derrière lui.' },
        { type: 'astuce', texte: 'La nuit, entre bateaux à moteur : si je vois le **feu rouge** d’un bateau sur ma **droite** et que sa direction ne change pas, **c’est à moi de m’écarter** : je ralentis ou je viens sur tribord pour passer derrière lui.' },
        { type: 'attention', texte: 'Le bateau privilégié n’a pas de « priorité absolue » : s’il voit que l’autre ne réagit pas, il doit agir pour éviter la collision, en prévenant par un signal sonore (module Signaux).' }
      ],
      pointsCles: [
        'Face-à-face entre moteurs : chacun vient sur tribord.',
        'Croisement : celui qui a l’autre sur son tribord s’écarte.',
        'Rattrapage : celui qui rattrape s’écarte, même un voilier.',
        'Le privilégié garde cap et vitesse, mais agit si la collision devient inévitable.'
      ],
      termes: ['Navire privilégié'],
      themes: ['barre-route'],
      sources: ['ripam']
    },
    {
      id: 'route-priorites',
      titre: 'Voiliers et navires à manœuvre limitée',
      duree: 8,
      niveau: 2,
      objectifs: [
        'Connaître l’ordre des responsabilités entre catégories de navires.',
        'Appliquer les règles entre deux voiliers.',
        'Savoir qu’un voilier au moteur est un navire à moteur.'
      ],
      intro: 'Un bateau à moteur manœuvre facilement : il peut ralentir, accélérer, tourner. Un voilier dépend du vent ; un chalutier traîne un filet ; un câblier pose un câble. Le RIPAM demande donc au plus manœuvrant de s’écarter du moins manœuvrant.',
      blocs: [
        { type: 'texte', titre: 'L’échelle des responsabilités (règle 18)', texte: 'Sauf rattrapage, chenal étroit ou dispositif de séparation du trafic, un navire s’écarte de ceux qui sont plus haut que lui dans cette liste :\n1. le [[Navire non maître de sa manœuvre]] (avarie de barre ou de moteur, par exemple) ;\n2. le [[Navire à capacité de manœuvre restreinte]] (dragueur, câblier, navire en opération de plongée, de ravitaillement…) ;\n3. (le navire gêné par son [[Tirant d’eau]], qu’on ne doit pas gêner) ;\n4. le [[Navire en train de pêcher]] avec un engin qui limite sa manœuvre (chalut, filets, palangres…), à l’exclusion des lignes de traîne ;\n5. le [[Navire à voile]] ;\n6. le [[Navire à propulsion mécanique]], c’est-à-dire à moteur.\nVotre bateau à moteur est donc tout en bas : il s’écarte de tous les autres.' },
        { type: 'visuel', cle: 'rencontre/moteur-voilier', legende: 'Un bateau à moteur croise un voilier sous voiles : le bateau à moteur s’écarte, de quelque côté que vienne le voilier.' },
        { type: 'texte', titre: 'Un voilier au moteur est un bateau à moteur', texte: 'Le RIPAM appelle « navire à voile » un navire **marchant à la voile seule**. Un voilier dont le moteur fait avancer le bateau, même avec les voiles hissées, est un **navire à propulsion mécanique**. De jour, il doit le signaler par un **cône pointe en bas** à l’avant. Il suit alors les règles des bateaux à moteur.' },
        { type: 'texte', titre: 'Pêcheur « en action » ou non', texte: 'Le privilège du pêcheur n’existe que s’il pêche **avec un engin qui restreint sa manœuvre** (chalut, filets…) ; il doit alors le signaler par ses feux ou marques. Un plaisancier qui pêche à la traîne, ou un chalutier qui rentre au port sans pêcher, n’en bénéficient pas.' },
        { type: 'visuel', cle: 'rencontre/voiliers-amures', legende: 'Deux voiliers : celui qui reçoit le vent par bâbord (bâbord amures) s’écarte de celui qui le reçoit par tribord.' },
        { type: 'texte', titre: 'Entre deux voiliers (règle 12)', texte: 'On dit qu’un voilier est **tribord amures** quand il reçoit le vent par tribord, **bâbord amures** quand il le reçoit par bâbord. Pour savoir de quel côté vient le vent, regardez de quel côté **n’est pas** la grand-voile.\n- Vents reçus de **côtés différents** : le voilier **bâbord amures s’écarte**.\n- Vent reçu du **même côté** : le voilier **au vent** (le plus proche de l’origine du vent) s’écarte de celui qui est **sous le vent**.\n- Si un voilier bâbord amures ne peut pas savoir comment l’autre, au vent, reçoit le vent, il s’écarte.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Vous êtes en vedette à moteur. Un voilier sous voiles arrive par votre gauche, un chalutier en pêche (deux cônes noirs réunis par la pointe) travaille sur votre droite. Vous vous écartez des deux : le voilier est au-dessus de vous dans l’échelle, le chalutier en pêche aussi. Le voilier, lui, doit s’écarter du chalutier.' },
        { type: 'astuce', texte: 'Pour l’ordre, retenez « **Non, Capitaine, Tirez Pas Vos Moteurs !** » : Non maître, Capacité restreinte, Tirant d’eau, Pêche, Voile, Moteur.' },
        { type: 'attention', texte: 'Un kayak, un paddle ou un nageur n’ont pas de « rang » dans cette liste, mais ils sont fragiles et peu visibles : ralentissez et donnez-leur une large place.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Les hydravions et les engins à effet de surface (règle 18 e et f) s’écartent en général de tous les navires. Un navire « gêné par son tirant d’eau » montre trois feux rouges superposés ou un cylindre noir (règle 28) : tout navire, sauf non maître ou à capacité restreinte, évite de le gêner.' }
      ],
      pointsCles: [
        'Ordre : non maître, capacité restreinte, tirant d’eau, pêche, voile, moteur.',
        'Le bateau à moteur s’écarte de tous les autres, sauf s’il est rattrapé.',
        'Un voilier au moteur est un navire à moteur (cône pointe en bas le jour).',
        'Entre voiliers : bâbord amures s’écarte ; mêmes amures, celui au vent s’écarte.'
      ],
      termes: ['Navire non maître de sa manœuvre', 'Navire à capacité de manœuvre restreinte', 'Navire en train de pêcher', 'Navire à voile', 'Navire à propulsion mécanique', 'Amures'],
      themes: ['barre-route', 'navires-professionnels'],
      sources: ['ripam']
    },
    {
      id: 'route-chenaux',
      titre: 'Chenaux étroits et rails de navigation',
      duree: 7,
      niveau: 2,
      objectifs: [
        'Se placer correctement dans un chenal étroit.',
        'Ne pas gêner un grand navire tenu de suivre le chenal.',
        'Traverser un dispositif de séparation du trafic dans les règles.'
      ],
      intro: 'À l’entrée d’un grand port, les cargos, les ferries et les bateaux de pêche empruntent le même passage étroit que vous. Ils ne peuvent ni s’arrêter vite ni sortir du chenal. C’est donc à vous de leur laisser la place.',
      blocs: [
        { type: 'visuel', cle: 'rencontre/chenal-etroit', legende: 'Dans un chenal étroit, chacun tient sa droite. Le petit bateau serre le bord tribord et laisse le passage au grand navire, qui ne peut naviguer que dans la partie profonde.' },
        { type: 'texte', titre: 'Le chenal étroit (règle 9)', texte: 'Dans un chenal étroit, naviguez **le plus près possible du bord tribord** (de votre droite), tant que c’est sans danger. Surtout :\n- un navire de **moins de 20 mètres** ou un **voilier** ne doit **pas gêner** le passage d’un navire qui ne peut naviguer en sécurité qu’à l’intérieur du chenal ;\n- un navire en train de pêcher ne doit pas non plus le gêner ;\n- on ne **traverse** pas un chenal si cela gêne un navire qui doit y rester ;\n- on évite d’y **mouiller**.\nÀ l’approche d’un coude qui cache la vue, on émet **un son prolongé** (module Signaux).' },
        { type: 'texte', titre: 'Les dispositifs de séparation du trafic (règle 10)', texte: 'Au large des caps très fréquentés (Ouessant, Pas-de-Calais, Casquets…), le trafic est organisé en « autoroutes » : des **voies de circulation** à sens unique séparées par une **zone de séparation**. C’est un [[Dispositif de séparation du trafic]] (DST). Un plaisancier n’a généralement rien à y faire, mais s’il doit en **traverser** une voie, il le fait **avec un cap aussi proche que possible de la perpendiculaire** à la direction du trafic, pour la quitter au plus vite. Les navires de moins de 20 mètres et les voiliers ne doivent pas gêner les navires à moteur qui suivent la voie. Les petits bateaux peuvent utiliser la **zone de navigation côtière** qui borde le dispositif.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Dans la passe d’un grand port, un porte-conteneurs sort. Vous êtes en vedette de 7 mètres. Même si vous arrivez sur sa droite, vous vous serrez sur le bord tribord du chenal, voire en dehors si la profondeur le permet, et vous le laissez passer. Sa distance d’arrêt se compte en milles.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Vous voulez rejoindre la côte en face, ce qui oblige à couper une voie d’un DST. Le courant vous déporte légèrement.', question: 'Quel cap choisir ?', reponse: 'Un cap aussi proche que possible de la perpendiculaire à la voie. La règle porte sur le cap (l’orientation du bateau), pas sur la route réellement suivie avec le courant : l’objectif est de rester le moins longtemps possible dans la voie et de présenter une silhouette claire aux autres.' },
        { type: 'astuce', texte: 'Dans un chenal, pensez « **à droite et petit** » : tenir sa droite, et ne jamais gêner celui qui ne peut pas sortir du chenal.' },
        { type: 'attention', texte: 'Un grand navire a des angles morts de plusieurs centaines de mètres devant son étrave : il peut ne pas vous voir du tout. Ne passez jamais juste devant lui.' }
      ],
      pointsCles: [
        'Chenal étroit : tenir le bord tribord.',
        'Moins de 20 m ou voilier : ne pas gêner le navire qui doit rester dans le chenal.',
        'Coude masqué : un son prolongé.',
        'DST : traverser avec un cap proche de la perpendiculaire, sans gêner le trafic.'
      ],
      termes: ['Chenal', 'Dispositif de séparation du trafic'],
      themes: ['navires-professionnels', 'barre-route'],
      sources: ['ripam']
    }
  ],
  questions: [
    {
      id: 'route-q001', type: 'choix', lecon: 'route-veille', theme: 'barre-route', difficulte: 1, examen: true,
      enonce: 'Quel signe indique le plus sûrement un risque d’abordage avec un autre bateau ?',
      options: ['Il se rapproche et sa direction par rapport à vous ne change pas', 'Il est plus rapide que vous', 'Il navigue sur une route parallèle à la vôtre, à bonne distance'],
      correct: [0],
      explication: 'Un relèvement constant alors que la distance diminue signale un risque d’abordage (règle 7). La vitesse seule ne dit rien du risque, et une route parallèle à bonne distance ne converge pas.',
      sources: ['ripam'], reference: 'RIPAM, règle 7'
    },
    {
      id: 'route-q002', type: 'multi', lecon: 'route-veille', theme: 'barre-route', difficulte: 1, examen: true,
      enonce: 'Comment doit s’exercer la veille prévue par le RIPAM ? Plusieurs réponses possibles.',
      options: ['Par la vue', 'Par l’ouïe', 'Par tous les moyens disponibles adaptés aux circonstances', 'Seulement la nuit'],
      correct: [0, 1, 2],
      explication: 'La règle 5 impose une veille visuelle et auditive permanente, complétée par tous les moyens disponibles (radar, VHF…). Elle s’applique de jour comme de nuit.',
      sources: ['ripam'], reference: 'RIPAM, règle 5'
    },
    {
      id: 'route-q003', type: 'choix', lecon: 'route-veille', theme: 'barre-route', difficulte: 1, examen: true,
      enonce: 'Qu’est-ce que la « vitesse de sécurité » ?',
      options: ['Une vitesse maximale de 5 nœuds partout en mer', 'Une vitesse qui permet d’éviter un abordage et de s’arrêter sur une distance adaptée aux circonstances', 'La vitesse maximale indiquée par le constructeur'],
      correct: [1],
      explication: 'La règle 6 ne fixe pas de chiffre : la vitesse doit permettre de manœuvrer efficacement et de s’arrêter à temps compte tenu de la visibilité, du trafic, de la mer, etc. La limite de 5 nœuds concerne la bande des 300 m.',
      sources: ['ripam'], reference: 'RIPAM, règle 6'
    },
    {
      id: 'route-q004', type: 'choix', lecon: 'route-veille', theme: 'barre-route', difficulte: 2, examen: true,
      enonce: 'Vous devez vous écarter d’un autre bateau. Quelle manœuvre est conforme au RIPAM ?',
      options: ['Plusieurs petites corrections de cap successives', 'Une manœuvre franche, faite tôt et assez ample pour être vue par l’autre', 'Attendre le dernier moment pour être sûr de ses intentions'],
      correct: [1],
      explication: 'La règle 8 demande une manœuvre précoce, franche et suffisamment ample pour être immédiatement perçue. Les petites corrections successives rendent vos intentions illisibles ; attendre le dernier moment supprime toute marge.',
      sources: ['ripam'], reference: 'RIPAM, règle 8'
    },
    {
      id: 'route-q005', type: 'multi', lecon: 'route-veille', theme: 'barre-route', difficulte: 2, examen: true,
      enonce: 'Pour choisir une vitesse de sécurité, de quoi devez-vous tenir compte ? Plusieurs réponses possibles.',
      options: ['La visibilité', 'La densité du trafic', 'La proximité des dangers et la profondeur disponible', 'L’heure de fermeture de la station-service du port'],
      correct: [0, 1, 2],
      explication: 'La règle 6 énumère notamment la visibilité, le trafic, la manœuvrabilité du bateau, les lumières de la côte la nuit, le vent, la mer, les courants, la proximité des dangers et le tirant d’eau par rapport à la profondeur. L’horaire d’une station-service n’en fait pas partie.',
      sources: ['ripam'], reference: 'RIPAM, règle 6'
    },
    {
      id: 'route-q006', type: 'choix', lecon: 'route-veille', theme: 'barre-route', difficulte: 3, examen: true,
      enonce: 'Un très grand navire approche. Son relèvement change légèrement, mais la distance diminue vite. Que retenir ?',
      options: ['Le risque est écarté puisque le relèvement change', 'Le risque d’abordage peut quand même exister avec un très grand navire ou à courte distance', 'Il suffit de maintenir son cap et sa vitesse dans tous les cas'],
      correct: [1],
      explication: 'La règle 7 précise qu’un risque peut exister même lorsque le relèvement varie sensiblement, notamment à l’approche d’un très grand navire, d’un remorquage ou à courte distance. En cas de doute, on considère que le risque existe.',
      sources: ['ripam'], reference: 'RIPAM, règle 7 d) ii)'
    },
    {
      id: 'route-q007', type: 'choix', lecon: 'route-veille', theme: 'barre-route', difficulte: 2, examen: true,
      enonce: 'Pour éviter un abordage, réduire fortement votre vitesse ou stopper est-il une manœuvre acceptable ?',
      options: ['Oui, ralentir ou casser son erre peut être la meilleure manœuvre', 'Non, seul un changement de cap est autorisé', 'Seulement pour les voiliers'],
      correct: [0],
      explication: 'La règle 8 prévoit expressément qu’un navire peut réduire sa vitesse ou casser son erre en stoppant ou en battant en arrière pour éviter un abordage ou se donner du temps.',
      sources: ['ripam'], reference: 'RIPAM, règle 8 e)'
    },
    // rencontres entre moteurs
    {
      id: 'route-q008', type: 'visuel', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 1, examen: true,
      enonce: 'Deux bateaux à moteur font route l’un vers l’autre, avec risque d’abordage. Que doit faire chacun ?',
      visuel: 'rencontre/face-a-face?masque',
      options: ['Venir sur tribord', 'Venir sur bâbord', 'Le plus petit s’arrête, l’autre continue'],
      correct: [0],
      explication: 'En face-à-face, chaque navire à moteur vient sur tribord ; ils se croisent bâbord contre bâbord (règle 14). La taille ne crée aucune priorité dans cette situation.',
      sources: ['ripam'], reference: 'RIPAM, règle 14'
    },
    {
      id: 'route-q009', type: 'visuel', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 1, examen: true,
      enonce: 'Vous êtes le bateau à moteur du bas. L’autre bateau à moteur arrive par votre tribord, avec risque d’abordage. Qui doit s’écarter ?',
      visuel: 'rencontre/croisement-tribord?masque',
      options: ['Vous', 'L’autre bateau', 'Le plus rapide des deux'],
      correct: [0],
      explication: 'Dans un croisement entre navires à moteur, celui qui voit l’autre sur son tribord s’écarte (règle 15). Ici, c’est vous. La vitesse n’entre pas en compte.',
      sources: ['ripam'], reference: 'RIPAM, règle 15'
    },
    {
      id: 'route-q010', type: 'visuel', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 1, examen: true,
      enonce: 'Vous êtes le bateau à moteur du bas. L’autre bateau à moteur arrive par votre bâbord, avec risque d’abordage. Que faites-vous ?',
      visuel: 'rencontre/croisement-babord?masque',
      options: ['Je garde mon cap et ma vitesse en surveillant l’autre', 'Je viens franchement sur bâbord pour passer devant lui', 'Je m’arrête immédiatement'],
      correct: [0],
      explication: 'L’autre vous voit sur son tribord : c’est lui qui doit s’écarter. Vous êtes privilégié et gardez cap et vitesse (règle 17), tout en surveillant. Venir sur bâbord vers lui est précisément ce que la règle 17 c) demande d’éviter.',
      sources: ['ripam'], reference: 'RIPAM, règles 15 et 17'
    },
    {
      id: 'route-q011', type: 'visuel', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 1, examen: true,
      enonce: 'Votre vedette rattrape un bateau plus lent, par son arrière. Qui doit s’écarter ?',
      visuel: 'rencontre/rattrapage?masque',
      options: ['Votre vedette, qui rattrape', 'Le bateau rattrapé', 'Celui qui est à gauche'],
      correct: [0],
      explication: 'Le navire qui en rattrape un autre doit s’écarter jusqu’à ce qu’il soit franchement dépassé et dégagé (règle 13).',
      sources: ['ripam'], reference: 'RIPAM, règle 13'
    },
    {
      id: 'route-q012', type: 'choix', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 2, examen: true,
      enonce: 'À partir de quand un navire est-il considéré comme « rattrapant » ?',
      options: ['Lorsqu’il arrive d’une direction située à plus de 22,5° sur l’arrière du travers de l’autre', 'Lorsqu’il va plus vite que l’autre, quelle que soit sa position', 'Lorsqu’il arrive exactement dans l’axe arrière de l’autre'],
      correct: [0],
      explication: 'La règle 13 définit le rattrapage par la position : arriver d’un secteur situé à plus de 22,5° sur l’arrière du travers. De nuit, on ne voit alors que le feu de poupe. Être plus rapide ne suffit pas, et l’axe arrière exact n’est qu’un cas particulier.',
      sources: ['ripam'], reference: 'RIPAM, règle 13 b)'
    },
    {
      id: 'route-q013', type: 'choix', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 2, examen: true,
      enonce: 'Vous êtes privilégié dans un croisement. L’autre bateau ne manœuvre pas et la collision devient imminente. Que faites-vous ?',
      options: ['Je garde mon cap : c’est à lui de s’écarter', 'Je manœuvre pour éviter l’abordage', 'J’accélère pour passer devant lui'],
      correct: [1],
      explication: 'La règle 17 b) impose au navire privilégié d’agir lorsque l’abordage ne peut plus être évité par la seule manœuvre de l’autre. Accélérer pour passer devant augmente le danger.',
      sources: ['ripam'], reference: 'RIPAM, règle 17 b)'
    },
    {
      id: 'route-q014', type: 'choix', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 2, examen: true,
      enonce: 'De nuit, droit devant vous, vous voyez le feu rouge et le feu vert d’un bateau à moteur, ainsi que son feu blanc de tête de mât. Que faites-vous ?',
      options: ['Je viens sur tribord : c’est un face-à-face', 'Je garde mon cap : il doit s’écarter', 'Je viens sur bâbord pour passer à sa droite'],
      correct: [0],
      explication: 'Voir les deux feux de côté d’un navire à moteur droit devant, c’est le voir de face : situation de face-à-face, chacun vient sur tribord (règle 14 b).',
      sources: ['ripam'], reference: 'RIPAM, règle 14 b)'
    },
    {
      id: 'route-q015', type: 'choix', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 3, examen: true,
      enonce: 'Vous rattrapez un voilier par son arrière avec votre bateau à moteur. Une fois à sa hauteur, le voilier se trouve sur votre bâbord et vos routes convergent. Qui doit s’écarter ?',
      options: ['Vous : le rattrapant reste tenu de s’écarter jusqu’à être dégagé', 'Le voilier : il vous voit maintenant sur son tribord', 'Plus personne : c’est devenu un croisement'],
      correct: [0],
      explication: 'Selon la règle 13 d), un changement ultérieur de relèvement ne transforme pas le rattrapant en navire croisant : il reste tenu de s’écarter jusqu’à ce qu’il soit franchement dépassé et dégagé. De plus, un bateau à moteur s’écarte d’un voilier.',
      sources: ['ripam'], reference: 'RIPAM, règle 13 d)'
    },
    {
      id: 'route-q016', type: 'choix', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 3, examen: true,
      enonce: 'De nuit, vous voyez seulement un feu blanc bas sur votre avant, qui se rapproche lentement en restant dans le même relèvement. Il s’agit d’un navire faisant route. Quelle est la situation la plus probable ?',
      options: ['Vous rattrapez ce navire : vous voyez son feu de poupe et c’est à vous de vous écarter', 'Vous êtes face à face', 'Ce navire vous croise par tribord'],
      correct: [0],
      explication: 'Un seul feu blanc, sans feux de côté, sur un navire faisant route : c’est son feu de poupe (secteur arrière de 135°). Vous êtes en position de rattrapant et devez vous écarter (règle 13). En face-à-face, vous verriez les deux feux de côté ; en croisement, un feu de côté.',
      sources: ['ripam'], reference: 'RIPAM, règles 13 et 21'
    },
    {
      id: 'route-q017', type: 'choix', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 3, examen: true,
      enonce: 'Dans un croisement, vous êtes le navire à moteur privilégié ; l’autre arrive sur votre bâbord et ne manœuvre pas. Vous décidez d’agir. Quelle manœuvre la règle 17 vous demande-t-elle d’éviter si possible ?',
      options: ['Venir sur bâbord', 'Venir sur tribord', 'Réduire votre vitesse'],
      correct: [0],
      explication: 'La règle 17 c) : un navire à moteur privilégié qui manœuvre dans un croisement évite, si possible, de venir sur bâbord pour un navire situé sur son propre bâbord. Ce serait aller vers lui. Venir sur tribord ou ralentir restent possibles.',
      sources: ['ripam'], reference: 'RIPAM, règle 17 c)'
    },
    {
      id: 'route-q018', type: 'association', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 1, examen: false,
      enonce: 'Entre deux bateaux à moteur, associez chaque situation à la conduite prévue.',
      paires: [
        ['Face-à-face', 'Chacun vient sur tribord'],
        ['Croisement, l’autre est sur votre tribord', 'Vous vous écartez'],
        ['Croisement, l’autre est sur votre bâbord', 'Vous gardez cap et vitesse en surveillant'],
        ['Vous rattrapez l’autre', 'Vous vous écartez jusqu’à être dégagé']
      ],
      explication: 'Règles 13, 14, 15 et 17 du RIPAM. En cas de doute sur la situation, on retient la plus contraignante pour soi.',
      sources: ['ripam'], reference: 'RIPAM, règles 13, 14, 15 et 17'
    },
    // priorités et voiliers
    {
      id: 'route-q019', type: 'visuel', lecon: 'route-priorites', theme: 'barre-route', difficulte: 1, examen: true,
      enonce: 'Votre bateau à moteur croise la route d’un voilier marchant à la voile seule, avec risque d’abordage, en dehors de tout chenal. Qui s’écarte ?',
      visuel: 'rencontre/moteur-voilier?masque',
      options: ['Le bateau à moteur', 'Le voilier', 'Celui qui voit l’autre sur sa droite'],
      correct: [0],
      explication: 'Un navire à propulsion mécanique s’écarte d’un navire à voile (règle 18), sauf rattrapage ou règles de chenal et de DST. La règle « de droite » ne vaut qu’entre deux navires à moteur.',
      sources: ['ripam'], reference: 'RIPAM, règle 18 a)'
    },
    {
      id: 'route-q020', type: 'choix', lecon: 'route-priorites', theme: 'barre-route', difficulte: 2, examen: true,
      enonce: 'Un voilier avance voiles hissées, mais son moteur tourne et le propulse. Pour les règles de route, comment est-il considéré ?',
      options: ['Comme un navire à voile', 'Comme un navire à propulsion mécanique', 'Comme un navire non maître de sa manœuvre'],
      correct: [1],
      explication: 'Le RIPAM qualifie de navire à voile un navire marchant à la voile seule. Dès que le moteur participe à la propulsion, c’est un navire à propulsion mécanique ; de jour, il le signale par un cône pointe en bas.',
      sources: ['ripam'], reference: 'RIPAM, règles 3 et 25 e)'
    },
    {
      id: 'route-q021', type: 'visuel', lecon: 'route-priorites', theme: 'barre-route', difficulte: 2, examen: true,
      enonce: 'Deux voiliers se rapprochent, avec risque d’abordage. Le premier reçoit le vent par bâbord, le second par tribord. Lequel s’écarte ?',
      visuel: 'rencontre/voiliers-amures?masque',
      options: ['Celui qui reçoit le vent par bâbord', 'Celui qui reçoit le vent par tribord', 'Le plus petit'],
      correct: [0],
      explication: 'Quand deux voiliers reçoivent le vent de côtés différents, celui qui le reçoit par bâbord (bâbord amures) s’écarte (règle 12 a) i).',
      sources: ['ripam'], reference: 'RIPAM, règle 12'
    },
    {
      id: 'route-q022', type: 'choix', lecon: 'route-priorites', theme: 'barre-route', difficulte: 2, examen: true,
      enonce: 'Deux voiliers reçoivent le vent du même côté, avec risque d’abordage. Lequel doit s’écarter ?',
      options: ['Celui qui est au vent', 'Celui qui est sous le vent', 'Le plus rapide'],
      correct: [0],
      explication: 'Avec le vent du même bord, le voilier au vent s’écarte de celui qui est sous le vent (règle 12 a) ii). Celui sous le vent est plus gêné pour manœuvrer, car le vent lui arrive après être passé par l’autre.',
      sources: ['ripam'], reference: 'RIPAM, règle 12 a) ii)'
    },
    {
      id: 'route-q023', type: 'visuel', lecon: 'route-priorites', theme: 'navires-professionnels', difficulte: 1, examen: true,
      enonce: 'Votre bateau à moteur approche d’un chalutier en train de pêcher. Qui s’écarte ?',
      visuel: 'rencontre/navire-peche?masque',
      options: ['Vous', 'Le chalutier', 'Celui qui a l’autre sur son tribord'],
      correct: [0],
      explication: 'Un navire à moteur s’écarte d’un navire en train de pêcher avec un engin qui restreint sa manœuvre (règle 18 a) iii). La règle du tribord ne joue qu’entre navires à moteur de même rang.',
      sources: ['ripam'], reference: 'RIPAM, règle 18'
    },
    {
      id: 'route-q024', type: 'multi', lecon: 'route-priorites', theme: 'navires-professionnels', difficulte: 2, examen: true,
      enonce: 'Votre bateau est un navire à moteur faisant route en dehors de tout chenal. De quels navires devez-vous vous écarter ? Plusieurs réponses possibles.',
      options: ['Un navire non maître de sa manœuvre', 'Un navire à capacité de manœuvre restreinte', 'Un voilier marchant à la voile seule', 'Un navire à moteur que vous voyez sur votre bâbord dans un croisement'],
      correct: [0, 1, 2],
      explication: 'Un navire à moteur s’écarte des navires non maîtres de leur manœuvre, à capacité de manœuvre restreinte, en train de pêcher et à voile (règle 18). Un navire à moteur sur votre bâbord, en croisement, doit au contraire s’écarter de vous.',
      sources: ['ripam'], reference: 'RIPAM, règle 18 a)'
    },
    {
      id: 'route-q025', type: 'choix', lecon: 'route-priorites', theme: 'navires-professionnels', difficulte: 2, examen: true,
      enonce: 'Un voilier marchant à la voile seule rencontre un navire non maître de sa manœuvre. Qui s’écarte ?',
      options: ['Le voilier', 'Le navire non maître de sa manœuvre', 'Celui qui a l’autre sur son tribord'],
      correct: [0],
      explication: 'Le navire non maître de sa manœuvre est en haut de l’échelle : tous les autres, dont les voiliers, s’en écartent (règle 18 b). Il ne peut, par définition, pas manœuvrer comme prévu.',
      sources: ['ripam'], reference: 'RIPAM, règle 18 b)'
    },
    {
      id: 'route-q026', type: 'choix', lecon: 'route-priorites', theme: 'navires-professionnels', difficulte: 3, examen: true,
      enonce: 'Un voilier marchant à la voile seule croise un navire en train de chaluter, qui montre ses marques de pêche. Qui doit s’écarter ?',
      options: ['Le voilier', 'Le chalutier', 'Le plus grand des deux'],
      correct: [0],
      explication: 'Dans l’échelle de la règle 18, le navire en train de pêcher est au-dessus du navire à voile : le voilier s’écarte. Le chalutier, lui, s’écarte seulement des navires non maîtres et à capacité restreinte.',
      sources: ['ripam'], reference: 'RIPAM, règle 18 b) iii)'
    },
    {
      id: 'route-q027', type: 'choix', lecon: 'route-priorites', theme: 'navires-professionnels', difficulte: 3, examen: true,
      enonce: 'Un voilier marchant à la voile seule rattrape lentement un navire à moteur. Qui doit s’écarter ?',
      options: ['Le voilier, car la règle du rattrapage prime', 'Le navire à moteur, car il doit toujours s’écarter d’un voilier', 'Aucun, ils vont dans le même sens'],
      correct: [0],
      explication: 'La règle 13 s’applique « nonobstant » (c’est-à-dire malgré) les règles de priorité entre catégories : le rattrapant s’écarte, même s’il s’agit d’un voilier rattrapant un navire à moteur. La règle 18 s’applique « sauf dispositions contraires des règles 9, 10 et 13 ».',
      sources: ['ripam'], reference: 'RIPAM, règles 13 a) et 18'
    },
    {
      id: 'route-q028', type: 'choix', lecon: 'route-priorites', theme: 'barre-route', difficulte: 3, examen: true,
      enonce: 'Vous êtes en voilier, voile seule, vent reçu par bâbord. Un autre voilier est au vent de vous, et vous ne pouvez pas déterminer de quel côté il reçoit le vent. Que faites-vous ?',
      options: ['Vous vous écartez', 'Vous gardez votre route : c’est à lui de s’écarter puisqu’il est au vent', 'Vous attendez qu’il manœuvre'],
      correct: [0],
      explication: 'Règle 12 a) iii) : un voilier bâbord amures qui voit un voilier au vent sans pouvoir déterminer ses amures doit s’écarter. En cas d’incertitude, c’est la solution prudente qui est imposée.',
      sources: ['ripam'], reference: 'RIPAM, règle 12 a) iii)'
    },
    {
      id: 'route-q029', type: 'choix', lecon: 'route-priorites', theme: 'navires-professionnels', difficulte: 2, examen: true,
      enonce: 'Un plaisancier pêche à la traîne avec deux lignes depuis son bateau à moteur. Bénéficie-t-il des règles prévues pour les « navires en train de pêcher » ?',
      options: ['Oui, dès qu’une ligne est à l’eau', 'Non : seule une pêche avec un engin qui restreint la manœuvre (chalut, filets…) donne ce statut', 'Oui, s’il le signale par VHF'],
      correct: [1],
      explication: 'Le RIPAM définit le navire en train de pêcher comme utilisant des filets, lignes, chaluts ou autres engins qui restreignent sa capacité de manœuvre, à l’exclusion des lignes de traîne, qui ne la restreignent pas. Le pêcheur à la traîne reste un navire à moteur ordinaire.',
      sources: ['ripam'], reference: 'RIPAM, règle 3 d)'
    },
    {
      id: 'route-q030', type: 'association', lecon: 'route-priorites', theme: 'navires-professionnels', difficulte: 2, examen: false,
      enonce: 'Associez chaque navire à la raison pour laquelle les autres s’en écartent.',
      paires: [
        ['Navire non maître de sa manœuvre', 'Une circonstance exceptionnelle l’empêche de manœuvrer'],
        ['Navire à capacité de manœuvre restreinte', 'Son travail limite sa manœuvre (dragage, pose de câble…)'],
        ['Navire en train de pêcher', 'Son engin de pêche limite sa manœuvre'],
        ['Navire à voile', 'Il dépend du vent pour manœuvrer']
      ],
      explication: 'La règle 18 hiérarchise les navires selon leur capacité réelle à manœuvrer : le plus manœuvrant s’écarte du moins manœuvrant.',
      sources: ['ripam'], reference: 'RIPAM, règle 18'
    },
    // chenaux et DST
    {
      id: 'route-q031', type: 'visuel', lecon: 'route-chenaux', theme: 'navires-professionnels', difficulte: 1, examen: true,
      enonce: 'Dans un chenal étroit, de quel côté devez-vous naviguer ?',
      visuel: 'rencontre/chenal-etroit?masque',
      options: ['Le plus près possible du bord tribord du chenal', 'Au milieu du chenal', 'Le plus près possible du bord bâbord'],
      correct: [0],
      explication: 'La règle 9 a) demande de se tenir aussi près que possible de la limite extérieure du chenal située sur tribord, tant que c’est sans danger.',
      sources: ['ripam'], reference: 'RIPAM, règle 9 a)'
    },
    {
      id: 'route-q032', type: 'choix', lecon: 'route-chenaux', theme: 'navires-professionnels', difficulte: 2, examen: true,
      enonce: 'Votre vedette de 8 m entre dans un chenal étroit pendant qu’un ferry, qui ne peut naviguer en sécurité que dans ce chenal, en sort. Quelle est votre obligation ?',
      options: ['Ne pas gêner le passage du ferry', 'Le ferry doit s’écarter car il est plus manœuvrant', 'Appliquer la priorité à droite'],
      correct: [0],
      explication: 'Règle 9 b) : un navire de moins de 20 m ou un voilier ne doit pas gêner le passage d’un navire qui ne peut naviguer en sécurité qu’à l’intérieur d’un chenal étroit. La priorité à droite entre navires à moteur ne s’applique pas pour autant contre cette obligation.',
      sources: ['ripam'], reference: 'RIPAM, règle 9 b)'
    },
    {
      id: 'route-q033', type: 'choix', lecon: 'route-chenaux', theme: 'navires-professionnels', difficulte: 2, examen: true,
      enonce: 'Vous devez traverser une voie de circulation d’un dispositif de séparation du trafic. Quel cap choisissez-vous ?',
      options: ['Un cap aussi proche que possible de la perpendiculaire à la direction du trafic', 'Un cap oblique pour suivre le trafic un moment', 'Un cap à contre-sens du trafic'],
      correct: [0],
      explication: 'La règle 10 c) impose, si l’on doit traverser une voie, de le faire avec un cap aussi proche que possible de la perpendiculaire à la direction générale du trafic. Naviguer à contre-sens dans une voie est interdit.',
      sources: ['ripam'], reference: 'RIPAM, règle 10 c)'
    },
    {
      id: 'route-q034', type: 'multi', lecon: 'route-chenaux', theme: 'navires-professionnels', difficulte: 2, examen: true,
      enonce: 'Dans un chenal étroit, quels comportements sont conformes au RIPAM ? Plusieurs réponses possibles.',
      options: ['Éviter d’y mouiller', 'Émettre un son prolongé à l’approche d’un coude masquant la vue', 'Ne pas traverser le chenal si cela gêne un navire qui doit y rester', 'Naviguer au milieu pour rester loin des bords'],
      correct: [0, 1, 2],
      explication: 'La règle 9 demande d’éviter de mouiller dans un chenal étroit, d’émettre un son prolongé à l’approche d’un coude, et de ne pas le traverser en gênant un navire qui doit y rester. On se tient près du bord tribord, pas au milieu.',
      sources: ['ripam'], reference: 'RIPAM, règle 9'
    },
    {
      id: 'route-q035', type: 'choix', lecon: 'route-chenaux', theme: 'navires-professionnels', difficulte: 3, examen: true,
      enonce: 'Dans la voie d’un dispositif de séparation du trafic, un voilier de 11 m marchant à la voile seule croise un cargo qui suit la voie. Qui doit faire en sorte de ne pas gêner l’autre ?',
      options: ['Le voilier, qui ne doit pas gêner le cargo suivant la voie', 'Le cargo, qui doit toujours s’écarter d’un voilier', 'Aucun des deux'],
      correct: [0],
      explication: 'Règle 10 j) : un navire de moins de 20 m ou un voilier ne doit pas gêner le passage d’un navire à propulsion mécanique qui suit une voie de circulation. La règle 18 s’applique sous réserve des règles 9, 10 et 13.',
      sources: ['ripam'], reference: 'RIPAM, règle 10 j)'
    },
    {
      id: 'route-q036', type: 'choix', lecon: 'route-chenaux', theme: 'navires-professionnels', difficulte: 3, examen: true,
      enonce: 'Vous traversez une voie de DST avec un courant traversier qui vous déporte. La règle de traversée « à angle droit » porte sur :',
      options: ['Le cap du bateau (l’orientation de son étrave)', 'La route réellement suivie sur le fond', 'La direction du vent'],
      correct: [0],
      explication: 'La règle 10 c) parle de cap : le bateau doit présenter un cap aussi proche que possible de la perpendiculaire. L’objectif est d’offrir une silhouette claire aux autres navires et de traverser rapidement, même si le courant décale la route réellement suivie sur le fond.',
      sources: ['ripam'], reference: 'RIPAM, règle 10 c)'
    },
    {
      id: 'route-q037', type: 'choix', lecon: 'route-chenaux', theme: 'navires-professionnels', difficulte: 2, examen: true,
      enonce: 'Que peuvent utiliser les navires de moins de 20 m pour longer la côte près d’un dispositif de séparation du trafic, plutôt que la voie de circulation ?',
      options: ['La zone de séparation centrale', 'La zone de navigation côtière', 'La voie de circulation à contre-sens'],
      correct: [1],
      explication: 'Les navires de moins de 20 m, les voiliers et les navires en pêche peuvent utiliser la zone de navigation côtière (règle 10 d). La zone de séparation n’est pas une voie de passage ; naviguer à contre-sens dans une voie est interdit.',
      sources: ['ripam'], reference: 'RIPAM, règle 10 d)'
    },
    {
      id: 'route-q038', type: 'choix', lecon: 'route-priorites', theme: 'navires-professionnels', difficulte: 3, examen: true,
      enonce: 'De jour, un grand navire montre un cylindre noir. Que signifie ce signal et quelle conduite adopter ?',
      options: ['Navire gêné par son tirant d’eau : éviter de gêner son passage', 'Navire au mouillage : passer au large', 'Navire en pêche : il s’écarte de vous'],
      correct: [0],
      explication: 'Le cylindre est la marque du navire gêné par son tirant d’eau (règle 28). Tout navire, sauf non maître ou à capacité restreinte, doit éviter de gêner son passage (règle 18 d). Le navire au mouillage montre une boule, le navire en pêche deux cônes pointes réunies.',
      sources: ['ripam'], reference: 'RIPAM, règles 18 d) et 28'
    },
    {
      id: 'route-q039', type: 'choix', lecon: 'route-veille', theme: 'barre-route', difficulte: 1, examen: true,
      enonce: 'Quel texte fixe les règles de barre et de route entre navires en mer ?',
      options: ['Le RIPAM (Règlement international pour prévenir les abordages en mer)', 'Le Code de la route', 'Le règlement du port de plaisance'],
      correct: [0],
      explication: 'Le RIPAM (COLREG en anglais) s’applique à tous les navires en haute mer et dans les eaux qui y sont reliées. Les règlements de port complètent localement, sans le remplacer.',
      sources: ['ripam', 'safety'], reference: 'Division 240, art. 240-2.07'
    },
    {
      id: 'route-q040', type: 'choix', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 2, examen: true,
      enonce: 'Vous devez vous écarter d’un navire qui croise votre route par tribord. Quelle manœuvre est préférable ?',
      options: ['Ralentir ou venir sur tribord pour passer derrière lui', 'Accélérer pour passer devant lui', 'Venir sur bâbord en restant à la même vitesse'],
      correct: [0],
      explication: 'Le navire qui s’écarte évite, si les circonstances le permettent, de couper la route de l’autre sur l’avant (règle 15). Ralentir ou venir sur tribord vous fait passer derrière lui. Venir sur bâbord risque de vous mettre face à lui.',
      sources: ['ripam'], reference: 'RIPAM, règle 15'
    },
    {
      id: 'route-q041', type: 'scenario', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 2, examen: false,
      enonce: 'Croisements dans la baie un dimanche après-midi.',
      contexte: 'Vous traversez une baie très fréquentée avec votre bateau à moteur de 6 m, à 12 nœuds. Le temps est beau, la visibilité excellente.',
      visuel: 'rencontre/croisement-tribord?masque',
      etapes: [
        { enonce: 'Une vedette arrive sur votre avant droit ; son relèvement ne change pas. Qui doit s’écarter ?', options: ['Vous', 'La vedette', 'Personne, la baie est large'], correct: [0], explication: 'Croisement entre navires à moteur : celui qui a l’autre sur son tribord s’écarte. Relèvement constant : il y a risque.' },
        { enonce: 'Comment manœuvrez-vous ?', options: ['Je réduis nettement ma vitesse et viens sur tribord pour passer derrière elle', 'Je fais de petites corrections de cap à gauche', 'J’accélère pour passer devant'], correct: [0], explication: 'Une manœuvre franche et précoce, qui évite de couper l’avant de l’autre (règles 8 et 15).' },
        { enonce: 'Plus tard, un voilier marchant à la voile seule arrive sur votre gauche, sur une route convergente. Que faites-vous ?', options: ['Je garde mon cap : il vient de ma gauche', 'Je m’écarte : un bateau à moteur s’écarte d’un voilier', 'Je lui fais signe de s’écarter'], correct: [1], explication: 'La règle de tribord ne vaut qu’entre deux navires à moteur. Face à un voilier marchant à la voile seule, le navire à moteur s’écarte (règle 18).' }
      ],
      explication: 'Identifiez d’abord la catégorie de chaque navire, puis la situation (croisement, face-à-face, rattrapage), puis manœuvrez tôt et franchement.',
      sources: ['ripam'], reference: 'RIPAM, règles 13 à 18'
    },
    {
      id: 'route-q042', type: 'scenario', lecon: 'route-chenaux', theme: 'navires-professionnels', difficulte: 3, examen: false,
      enonce: 'Sortie d’un grand port de commerce.',
      contexte: 'Vous quittez un grand port avec votre vedette de 9 m. Le chenal d’accès est étroit et dragué ; de part et d’autre, la profondeur suffit pour vous mais pas pour les grands navires. Un pétrolier remonte le chenal en sens inverse.',
      visuel: 'rencontre/chenal-etroit?masque',
      etapes: [
        { enonce: 'Où vous placez-vous dans le chenal ?', options: ['Près du bord tribord du chenal, voire juste à l’extérieur si la profondeur le permet', 'Au milieu, pour garder de la marge des deux côtés', 'Sur le bord bâbord pour bien voir le pétrolier'], correct: [0], explication: 'Règle 9 : tenir le bord tribord. Comme vous mesurez moins de 20 m, vous ne devez pas gêner un navire qui ne peut naviguer que dans le chenal.' },
        { enonce: 'Le pétrolier montre trois feux rouges superposés. Que signifient-ils ?', options: ['Il est gêné par son tirant d’eau', 'Il est au mouillage', 'Il est en train de pêcher'], correct: [0], explication: 'Trois feux rouges superposés : navire gêné par son tirant d’eau (règle 28). Il ne peut pas sortir du chenal : vous ne devez pas le gêner.' },
        { enonce: 'Le chenal fait un coude derrière une digue qui masque la vue. Quel signal émettez-vous en approchant ?', options: ['Un son prolongé', 'Cinq sons brefs', 'Trois sons brefs'], correct: [0], explication: 'Règles 9 f) et 34 e) : un son prolongé à l’approche d’un coude ou d’une zone où d’autres navires peuvent être masqués.' }
      ],
      explication: 'Dans un chenal, le petit bateau anticipe : il tient sa droite, laisse la place aux grands navires et signale son approche des coudes.',
      sources: ['ripam'], reference: 'RIPAM, règles 9, 28 et 34 e)'
    },
    {
      id: 'route-q043', type: 'choix', lecon: 'route-veille', theme: 'barre-route', difficulte: 2, examen: true,
      enonce: 'Après avoir manœuvré pour éviter un autre bateau, que devez-vous faire ?',
      options: ['Vérifier l’efficacité de la manœuvre jusqu’à ce que l’autre soit passé et dégagé', 'Reprendre immédiatement votre cap initial', 'Couper le moteur'],
      correct: [0],
      explication: 'La règle 8 d) demande de contrôler soigneusement l’efficacité de la manœuvre jusqu’à ce que l’autre navire soit définitivement paré et dégagé. Reprendre trop tôt sa route peut recréer le risque.',
      sources: ['ripam'], reference: 'RIPAM, règle 8 d)'
    },
    {
      id: 'route-q044', type: 'choix', lecon: 'route-moteurs', theme: 'barre-route', difficulte: 1, examen: true,
      enonce: 'Vous ne savez pas si vous êtes en situation de face-à-face ou de croisement avec un autre bateau à moteur. Que retenir ?',
      options: ['Considérer que c’est un face-à-face et venir sur tribord', 'Considérer que c’est à l’autre de manœuvrer', 'Garder son cap tant que la situation n’est pas claire'],
      correct: [0],
      explication: 'Règle 14 c) : en cas de doute, un navire doit considérer qu’il se trouve en situation de face-à-face et agir en conséquence, c’est-à-dire venir sur tribord.',
      sources: ['ripam'], reference: 'RIPAM, règle 14 c)'
    },
    {
      id: 'route-q045', type: 'multi', lecon: 'route-priorites', theme: 'navires-professionnels', difficulte: 3, examen: true,
      enonce: 'Classez mentalement ces navires. Lesquels doivent s’écarter d’un navire en train de pêcher qui montre ses marques ? Plusieurs réponses possibles.',
      options: ['Un navire à moteur faisant route', 'Un voilier marchant à la voile seule', 'Un navire à capacité de manœuvre restreinte', 'Un voilier qui avance au moteur'],
      correct: [0, 1, 3],
      explication: 'Le navire en train de pêcher est au-dessus des voiliers et des navires à moteur (un voilier au moteur est un navire à moteur). En revanche, il doit lui-même s’écarter d’un navire à capacité de manœuvre restreinte.',
      sources: ['ripam'], reference: 'RIPAM, règle 18'
    },
    {
      id: 'route-q046', type: 'choix', lecon: 'route-chenaux', theme: 'navires-professionnels', difficulte: 1, examen: true,
      enonce: 'Dans un chenal étroit, un navire en train de pêcher peut-il gêner un grand navire qui suit le chenal ?',
      options: ['Non, il ne doit pas gêner le passage d’un navire qui navigue dans le chenal', 'Oui, la pêche est toujours prioritaire', 'Oui, s’il est plus petit'],
      correct: [0],
      explication: 'Règle 9 c) : les navires en train de pêcher ne doivent pas gêner le passage des autres navires naviguant à l’intérieur d’un chenal étroit. Le privilège de la pêche (règle 18) cède devant les règles du chenal.',
      sources: ['ripam'], reference: 'RIPAM, règle 9 c)'
    }
  ]
};

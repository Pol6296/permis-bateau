// Module 6 · Sécurité. Contenu original (Mission 2 · Pédagogie), vérifié le 21/12/2026 sur la
// division 240 (édition JORF du 08/06/2026), les exigences de conception (directive 2013/53/UE)
// et le Code des transports (assistance). La « règle du tiers » est présentée comme un usage.
// Aucun seuil d'alcoolémie n'est donné (faits-cles.md, K1-K2).
export default {
  id: 'securite',
  titre: 'Sécurité à bord',
  resume: 'Le rôle du chef de bord, le matériel obligatoire selon la distance d’un abri, les gilets, le carburant et les bons réflexes en cas d’urgence.',
  lecons: [
    {
      id: 'securite-chef-bord',
      titre: 'Le chef de bord et son bateau',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Comprendre les responsabilités du chef de bord.',
        'Lire la plaque constructeur et la catégorie de conception.',
        'Savoir quels documents garder à bord.'
      ],
      intro: 'Sur un bateau, une personne décide et répond de la sécurité de tous : le chef de bord. Quand vous aurez votre permis et que vous prendrez la barre, ce sera vous. Ce rôle commence à terre, avant même de larguer les amarres.',
      blocs: [
        { type: 'texte', titre: 'Le chef de bord', texte: 'Le [[Chef de bord]] est la personne responsable de la conduite du bateau, du respect des règlements et de la sécurité des personnes embarquées. La division 240 lui demande de veiller à ce que **la navigation soit adaptée au bateau** (distance d’un [[Abri]], météo), et que **le matériel de sécurité soit présent, en bon état, adapté et prêt à servir**. Il doit aussi savoir le mettre en œuvre.' },
        { type: 'texte', titre: 'La plaque constructeur', texte: 'Près du poste de conduite, la [[Plaque constructeur]] indique notamment la **catégorie de conception**, le **nombre maximal de personnes** et la **charge maximale**. Ces limites **ne doivent jamais être dépassées**. Les enfants de moins d’un an ne comptent pas dans le nombre de personnes.' },
        { type: 'texte', titre: 'Les catégories de conception', texte: 'Chaque bateau de plaisance mis sur le marché dans l’Union européenne reçoit une [[Catégorie de conception]] qui dit pour quelles conditions il a été conçu :\n- **A** « en haute mer » : vent au-delà de force 8 et vagues significatives de plus de 4 m ;\n- **B** « au large » : jusqu’à **force 8** et **4 m** de vagues ;\n- **C** « à proximité de la côte » : jusqu’à **force 6** et **2 m** de vagues ;\n- **D** « en eaux protégées » : jusqu’à **force 4** et **0,3 m** de vagues (vagues occasionnelles de 0,5 m).\nLa catégorie ne dit pas jusqu’où vous pouvez aller : elle dit quel temps le bateau supporte. La distance dépend du matériel embarqué et de votre permis.' },
        { type: 'texte', titre: 'Les papiers à bord', texte: 'Ayez à bord : votre **permis** (document du conducteur), le **titre de navigation** du bateau délivré lors de son enregistrement, et, si le bateau a une VHF, la **licence de station** radio. Les règles d’enregistrement dépendent de la taille et de la puissance du bateau : votre vendeur ou les services des affaires maritimes vous indiquent les démarches.' },
        { type: 'texte', titre: 'Les comportements responsables', texte: 'L’alcool et les stupéfiants allongent le temps de réaction, troublent la vue et l’équilibre, et favorisent les chutes à l’eau : **pas d’alcool pour qui conduit le bateau**. Ces comportements sont sanctionnés, et le chef de bord reste responsable de son équipage. Il a aussi une **obligation d’assistance** : il doit porter secours à toute personne en danger en mer, dans la mesure où il peut le faire sans danger grave pour son bateau et les personnes à bord.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Votre semi-rigide de 5,50 m est en catégorie C, prévu pour 7 personnes. Vous êtes déjà 5 adultes à bord, cet ami compris. Il vous propose de faire monter « juste pour 10 minutes » ses trois enfants de 4, 8 et 12 ans. Cela ferait 8 personnes : vous refusez, la plaque est une limite, pas un conseil.' },
        { type: 'attention', texte: 'Une catégorie C ne protège pas d’un coup de vent : si la météo annonce un vent supérieur à force 6, un bateau C sort de ses limites de conception. Renoncer fait partie du rôle de chef de bord.' }
      ],
      pointsCles: [
        'Le chef de bord répond de la conduite, du respect des règles et de la sécurité de tous.',
        'Nombre de personnes et charge de la plaque constructeur : jamais dépassés.',
        'Catégories : A au-delà de force 8, B jusqu’à 8, C jusqu’à 6, D jusqu’à 4.',
        'À bord : permis, titre de navigation, licence radio si VHF.',
        'Obligation d’assistance à toute personne en danger en mer.'
      ],
      termes: ['Chef de bord', 'Plaque constructeur', 'Catégorie de conception'],
      themes: ['responsabilite', 'categories-ce', 'documents'],
      sources: ['safety', 'design', 'designMer', 'register', 'assistanceGuide', 'license']
    },
    {
      id: 'securite-armement',
      titre: 'Le matériel obligatoire : basique et côtier',
      duree: 8,
      niveau: 1,
      objectifs: [
        'Situer les zones d’armement selon la distance d’un abri.',
        'Connaître le matériel basique et le matériel côtier.',
        'Savoir où et comment ranger ce matériel.'
      ],
      intro: 'Plus on s’éloigne d’un abri, plus il faut de matériel. La règle, c’est la division 240 : elle fixe la liste du matériel selon la distance à laquelle vous naviguez. Avec le permis côtier, vous aurez besoin des deux premières listes.',
      blocs: [
        { type: 'texte', titre: 'Les zones', texte: 'On compte la distance à partir d’un [[Abri]] (un endroit où l’on peut se mettre en sécurité et repartir sans aide) :\n- **basique** : moins de **2 milles** ;\n- **côtier** : de **2 à moins de 6 milles** ;\n- **semi-hauturier** : de 6 à moins de 60 milles (au-delà du permis côtier) ;\n- **hauturier** : 60 milles et plus.' },
        { type: 'visuel', cle: 'securite/armement', legende: 'Exemples d’équipements de sécurité ; la liste obligatoire selon la distance d’un abri est dans le texte de la leçon.' },
        { type: 'texte', titre: 'L’armement basique (moins de 2 milles)', texte: '- un équipement individuel de flottabilité ([[EIF]], c’est-à-dire un gilet) d’au moins **50 newtons** par personne, ou une combinaison portée ;\n- un **moyen lumineux étanche** d’au moins **6 heures** d’autonomie (une lampe torche étanche, par exemple) ;\n- un ou plusieurs **extincteurs** adaptés au bateau ;\n- un **moyen d’assèchement** manuel (écope, seau, pompe) si le bateau n’est pas [[Autovideur]] ou s’il a un espace habitable ;\n- un **dispositif de remorquage** : un point d’attache et un bout ;\n- une [[Ligne de mouillage]] adaptée (sauf très petites embarcations et VNM, les véhicules nautiques à moteur comme les scooters des mers) ;\n- un moyen de connaître les **heures et coefficients de marée** (sauf en Méditerranée) ;\n- le **pavillon national** si l’on sort des eaux territoriales.' },
        { type: 'texte', titre: 'L’armement côtier (de 2 à moins de 6 milles)', texte: 'On reprend le matériel basique et on ajoute :\n- un gilet d’au moins **100 newtons** par personne (une personne qui sait nager peut garder un gilet de 50 N qu’elle porte effectivement) ;\n- une **bouée couronne ou fer à cheval** ;\n- **trois feux rouges à main** ;\n- un [[Compas]] magnétique étanche, visible du poste de barre ;\n- les **cartes marines officielles à jour** de la zone (papier ou électroniques) ;\n- le [[RIPAM]] ou son résumé, et un **document décrivant le balisage** de la zone.' },
        { type: 'texte', titre: 'Ranger le matériel', texte: 'Le matériel doit être **prêt à servir** : gilets accessibles (pas sous les bagages), extincteurs à portée de main, feux à main au sec. **Aucun matériel de sécurité ne se range dans le compartiment moteur** : en cas d’incendie, il serait perdu.' },
        { type: 'astuce', texte: 'Pour retenir le côtier, pensez à ce qui sert si l’on s’éloigne : **se repérer** (compas, cartes, balisage, RIPAM), **se faire voir** (3 feux à main), **récupérer quelqu’un** (bouée) et **mieux flotter** (gilet 100 N).' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Vous préparez une sortie vers un îlot situé à 5 milles de votre port. Sur la route, aucun autre abri.', question: 'De quel armement avez-vous besoin ?', reponse: 'Au plus loin, vous serez à 5 milles de l’abri : c’est la zone côtière (de 2 à moins de 6 milles). Il faut l’armement côtier, et votre permis côtier vous couvre.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Au-delà de 6 milles d’un abri (semi-hauturier), la liste s’allonge : gilets de 150 N, VHF fixe, radeau de survie, matériel pour faire le point, journal de bord, trousse de secours… Ce n’est plus le domaine du permis côtier.' }
      ],
      pointsCles: [
        'Basique : moins de 2 milles d’un abri. Côtier : de 2 à moins de 6 milles.',
        'Basique : gilets 50 N, lampe étanche 6 h, extincteur, écope, remorquage, mouillage, infos de marée.',
        'Côtier : + gilets 100 N, bouée, 3 feux rouges à main, compas, cartes à jour, RIPAM et balisage.',
        'Matériel prêt à servir, jamais rangé dans le compartiment moteur.'
      ],
      termes: ['EIF', 'Autovideur', 'Ligne de mouillage', 'Armement'],
      themes: ['armement'],
      sources: ['safety']
    },
    {
      id: 'securite-equipage',
      titre: 'Gilets, enfants et coupe-circuit',
      duree: 6,
      niveau: 2,
      objectifs: [
        'Choisir le bon gilet pour chacun.',
        'Utiliser correctement le coupe-circuit.',
        'Préparer l’équipage avant le départ.'
      ],
      intro: 'Beaucoup d’accidents graves en petit bateau commencent par une chute à l’eau. Un gilet porté et un moteur qui s’arrête tout seul changent tout. Ce sont deux réflexes simples.',
      blocs: [
        { type: 'texte', titre: 'Les niveaux de gilet', texte: 'Le chiffre, exprimé en newtons (N, voir [[Newton]]), indique la flottabilité de l’[[EIF]] :\n- **50 N** : aide une personne consciente qui sait nager à flotter ; minimum en zone basique ;\n- **100 N** : minimum en zone côtière (sauf nageur portant effectivement un 50 N) ;\n- **150 N** : prévu au-delà de 6 milles d’un abri.' },
        { type: 'texte', titre: 'Les enfants', texte: 'Un enfant de **30 kg ou moins** doit avoir un gilet d’au moins **100 N**, **quelle que soit la distance** d’un abri, et à sa taille. Les enfants de moins d’un an ne comptent pas dans le nombre maximal de personnes, mais ils ont besoin d’un gilet adapté.' },
        { type: 'texte', titre: 'Le coupe-circuit', texte: 'Sur un bateau à moteur hors-bord, qu’il soit conduit à la barre franche (la poignée du moteur) ou à distance (volant, console), ou sur un scooter des mers, quand il en est équipé, le [[Coupe-circuit]] est un cordon qui arrête le moteur si le conducteur est éjecté. La division 240 demande :\n- de le **relier** au poignet, à la jambe ou au gilet du conducteur **dès que le moteur tourne** ;\n- de **ne pas le rallonger ni le déplacer** ;\n- de ne se déplacer qu’**après avoir arrêté le moteur ou s’être assuré qu’il est au [[Point mort]]** ;\n- d’avoir en navigation **un second coupe-circuit** facilement accessible, dont tout le monde connaît l’emplacement, pour pouvoir redémarrer et aller chercher la personne tombée à l’eau.\nAvec un coupe-circuit sans fil, quand plusieurs personnes sont à bord, l’une d’elles reste en permanence au poste de pilotage.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Avant de partir, présentez le bateau à vos invités en deux minutes : où sont les gilets et comment on les ferme, où sont les feux à main et l’extincteur, où est le second coupe-circuit, comment on arrête le moteur et comment on appelle à la VHF. Si vous tombez à l’eau, ce sont eux qui devront agir.' },
        { type: 'attention', texte: 'Le gilet ne sert que s’il est porté. Par mer formée, de nuit, dans la brume, pour un enfant ou un passager qui ne sait pas nager : on le met **avant** de partir.' },
        { type: 'astuce', texte: 'Gilet autogonflant : vérifiez de temps en temps la cartouche de gaz et le témoin qui montre si le gilet s’est déjà déclenché. Un gilet déjà déclenché et non rechargé ne vous portera pas.' }
      ],
      pointsCles: [
        '50 N en basique, 100 N en côtier (sauf nageur portant un 50 N).',
        'Enfant de 30 kg ou moins : gilet 100 N partout.',
        'Coupe-circuit attaché dès que le moteur tourne, jamais rallongé, et un second à bord.',
        'Présenter le matériel de sécurité à l’équipage avant de partir.'
      ],
      termes: ['EIF', 'Coupe-circuit', 'Newton', 'Point mort'],
      themes: ['armement', 'responsabilite'],
      sources: ['safety', 'rescue']
    },
    {
      id: 'securite-carburant',
      titre: 'Carburant et autonomie',
      duree: 6,
      niveau: 2,
      objectifs: [
        'Estimer la consommation d’une sortie.',
        'Garder une réserve suffisante.',
        'Faire le plein en sécurité.'
      ],
      intro: 'La panne sèche est une cause fréquente d’appel aux sauveteurs. Elle s’évite avec un petit calcul avant de partir, et un peu de marge.',
      blocs: [
        { type: 'texte', titre: 'Le calcul de base', texte: 'Deux formules suffisent :\n- **durée (h) = distance (milles) ÷ vitesse (nœuds)** ;\n- **carburant (litres) = consommation (L/h) × durée (h)**.\nExemple : 12 milles à 20 nœuds, cela fait 0,6 h (36 minutes). À 25 L/h, il faut 0,6 × 25 = **15 litres**. C’est votre [[Autonomie]] qu’il faut comparer à ce besoin.' },
        { type: 'interactif', cle: 'autonomie-carburant' },
        { type: 'texte', titre: 'Garder de la marge', texte: 'La consommation augmente avec la mer formée, le vent de face, la charge et une coque sale. Aucune règle officielle ne fixe la réserve. Les formateurs enseignent souvent la [[Règle du tiers]] : **un tiers du carburant pour l’aller, un tiers pour le retour, un tiers en réserve**. C’est un usage de prudence, pas une obligation, mais c’est une bonne habitude.' },
        { type: 'texte', titre: 'Le plein en sécurité', texte: 'Moteur **arrêté**, personne ne fume, passagers à terre si possible. Fermez les capots et les hublots pour que les vapeurs d’essence n’entrent pas à l’intérieur, et **aérez** le compartiment moteur avant de redémarrer (ventilateur s’il existe). Essuyez tout débordement : l’essence sur l’eau pollue et peut s’enflammer.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Votre réservoir contient 60 litres. Votre bateau consomme 20 L/h à 18 nœuds. Vous voulez aller à une crique située à 18 milles.', question: 'La règle du tiers est-elle respectée ?', reponse: 'Aller : 18 ÷ 18 = 1 h, soit 20 litres. Retour : 20 litres. Il reste 20 litres, exactement un tiers : c’est juste. Un vent de face au retour suffirait à entamer la réserve. Partez avec le plein et surveillez la jauge.' },
        { type: 'attention', texte: 'Une jauge de bateau est souvent imprécise. Notez vos pleins et vos heures moteur pour connaître votre consommation réelle.' }
      ],
      pointsCles: [
        'Durée = distance ÷ vitesse ; carburant = consommation × durée.',
        'Règle du tiers (usage) : un tiers aller, un tiers retour, un tiers de réserve.',
        'La mer, le vent, la charge augmentent la consommation.',
        'Plein moteur arrêté, sans flamme, puis aérer avant de redémarrer.'
      ],
      termes: ['Autonomie', 'Règle du tiers'],
      themes: ['carburant'],
      sources: ['rescue', 'snsm']
    },
    {
      id: 'securite-urgences',
      titre: 'Homme à la mer, incendie, voie d’eau',
      duree: 8,
      niveau: 2,
      objectifs: [
        'Connaître les gestes en cas de chute à l’eau.',
        'Réagir à un début d’incendie ou à une voie d’eau.',
        'Savoir quand donner l’alerte.'
      ],
      intro: 'Les urgences sont rares, mais elles vont vite. Celui qui a répété les gestes dans sa tête agit en quelques secondes ; les autres perdent un temps précieux. Voici les trois situations à préparer.',
      blocs: [
        { type: 'texte', titre: 'Un homme à la mer', texte: '1. **Crier** « Un [[Homme à la mer|homme à la mer]] ! » et désigner une personne qui **montre du doigt** la victime sans la quitter des yeux.\n2. **Lancer la bouée** (et tout ce qui flotte) vers la personne ; marquer la position (touche MOB du GPS si vous en avez une).\n3. **Mettre au point mort** pour éloigner l’hélice de la victime, puis revenir vers elle **lentement**, en se présentant de préférence face au vent ou au courant pour bien contrôler le bateau.\n4. **Moteur au point mort ou arrêté** à l’approche ; récupérer la personne **loin de l’hélice**, par le côté.\n5. Si vous ne la voyez plus ou ne pouvez pas la remonter : **alerte immédiate** au [[CROSS]] (MAYDAY sur la voie 16, ou le 196).' },
        { type: 'visuel', cle: 'securite/homme-a-la-mer', legende: 'Récupérer une personne tombée à l’eau : un équipier la montre du doigt, on lance la bouée, on revient lentement, hélice débrayée.' },
        { type: 'texte', titre: 'Un début d’incendie', texte: 'Le feu se propage très vite sur un bateau. **Coupez le moteur et l’arrivée de carburant**, faites mettre les gilets, utilisez l’**extincteur à la base des flammes**. Si possible, placez le bateau pour que le feu soit **sous le vent** de l’équipage. Si le feu n’est pas maîtrisé tout de suite : MAYDAY, et préparez l’évacuation.' },
        { type: 'texte', titre: 'Une voie d’eau', texte: 'Cherchez d’où vient l’eau (passe-coque, choc sur la coque), **colmatez** avec ce que vous avez (bouchon conique, chiffon), **écopez ou pompez**, et rapprochez-vous d’un abri. Si l’eau monte malgré tout : MAYDAY.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Votre beau-frère glisse en remontant l’ancre et tombe à l’eau. Votre épouse crie et le montre du doigt. Vous lancez la bouée fer à cheval, vous débrayez, vous faites un large tour lent pour revenir face au vent, et vous coupez le moteur à deux mètres de lui. Vous l’aidez à remonter par l’échelle de bain, moteur arrêté.' },
        { type: 'attention', texte: 'L’hélice est le danger principal près d’une personne dans l’eau : jamais de marche arrière vers quelqu’un qui nage.' },
        { type: 'approfondir', titre: 'Pour aller plus loin : détresse ou urgence ?', texte: 'Une panne sans danger immédiat (moteur arrêté par beau temps, loin des rochers) relève de l’urgence (PAN PAN), pas de la détresse. Le module VHF détaille les messages.' }
      ],
      pointsCles: [
        'Homme à la mer : crier, montrer du doigt, lancer la bouée, débrayer, revenir lentement.',
        'Récupérer loin de l’hélice, moteur au point mort ou arrêté.',
        'Incendie : couper moteur et carburant, extincteur à la base des flammes.',
        'Voie d’eau : trouver, colmater, pomper, se rapprocher d’un abri.',
        'Danger grave et imminent : MAYDAY sur le 16, ou le 196.'
      ],
      termes: ['Homme à la mer', 'Voie d’eau', 'Point mort'],
      themes: ['responsabilite', 'detresse-urgence'],
      sources: ['practice', 'rescue', 'snsm', 'vhf', 'cross']
    }
  ],
  questions: [
    {
      id: 'securite-q001', type: 'choix', lecon: 'securite-chef-bord', theme: 'responsabilite', difficulte: 1, examen: true,
      enonce: 'Qui est responsable de la présence et du bon état du matériel de sécurité à bord ?',
      options: ['Le chef de bord', 'Le vendeur du bateau', 'Le port d’attache'],
      correct: [0],
      explication: 'Selon l’article 240-1.03 de la division 240, le chef de bord veille à la présence, au bon état, à la validité et à l’adaptation du matériel, ainsi qu’à sa mise en œuvre. Ni le vendeur ni le port n’en sont responsables pendant la navigation.',
      sources: ['safety'], reference: 'Division 240, art. 240-1.03'
    },
    {
      id: 'securite-q002', type: 'choix', lecon: 'securite-chef-bord', theme: 'categories-ce', difficulte: 1, examen: true,
      enonce: 'Où trouvez-vous le nombre maximal de personnes autorisé sur votre bateau ?',
      options: ['Sur la plaque constructeur', 'Sur le permis du conducteur', 'Sur la carte marine'],
      correct: [0],
      explication: 'La plaque constructeur, fixée près du poste de conduite, indique la catégorie de conception, le nombre maximal de personnes et la charge maximale. Le permis concerne le conducteur, la carte concerne la zone.',
      sources: ['design', 'safety'], reference: 'Division 240, art. 240-2.01'
    },
    {
      id: 'securite-q003', type: 'choix', lecon: 'securite-chef-bord', theme: 'categories-ce', difficulte: 2, examen: true,
      enonce: 'Votre bateau est prévu pour 6 personnes. Vous embarquez 5 adultes et un bébé de 8 mois. Êtes-vous en règle ?',
      options: ['Oui : les enfants de moins d’un an ne sont pas comptés', 'Non : vous êtes 6 personnes plus le chef de bord, la limite est dépassée', 'Oui, à condition de rester à moins de 300 m'],
      correct: [0],
      explication: 'La division 240 précise que les enfants de moins d’un an ne sont pas comptés dans le nombre de personnes. Vous êtes donc 5 au sens de la plaque, sous la limite de 6. Le bébé a bien sûr besoin d’un gilet adapté.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.01'
    },
    {
      id: 'securite-q004', type: 'choix', lecon: 'securite-chef-bord', theme: 'categories-ce', difficulte: 1, examen: true,
      enonce: 'Un bateau de catégorie de conception C est conçu pour naviguer dans quelles conditions maximales ?',
      options: ['Vent jusqu’à force 6 et vagues jusqu’à 2 m', 'Vent jusqu’à force 8 et vagues jusqu’à 4 m', 'Vent jusqu’à force 4 et vagues jusqu’à 0,3 m'],
      correct: [0],
      explication: 'Catégorie C « à proximité de la côte » : jusqu’à force 6 et 2 m de vagues significatives. Force 8 et 4 m correspondent à la catégorie B, force 4 et 0,3 m à la catégorie D.',
      sources: ['design'], reference: 'Directive 2013/53/UE, annexe I, A.1'
    },
    {
      id: 'securite-q005', type: 'association', lecon: 'securite-chef-bord', theme: 'categories-ce', difficulte: 2, examen: false,
      enonce: 'Associez chaque catégorie de conception aux conditions pour lesquelles le bateau est conçu.',
      paires: [
        ['A', 'Vent au-delà de force 8, vagues de plus de 4 m'],
        ['B', 'Jusqu’à force 8 et 4 m de vagues'],
        ['C', 'Jusqu’à force 6 et 2 m de vagues'],
        ['D', 'Jusqu’à force 4 et 0,3 m de vagues']
      ],
      explication: 'Exigences essentielles de la directive 2013/53/UE : A « en haute mer », B « au large », C « à proximité de la côte », D « en eaux protégées ».',
      sources: ['design'], reference: 'Directive 2013/53/UE, annexe I, A.1'
    },
    {
      id: 'securite-q006', type: 'choix', lecon: 'securite-chef-bord', theme: 'categories-ce', difficulte: 2, examen: true,
      enonce: 'Que vous indique la catégorie de conception de votre bateau ?',
      options: ['Les conditions de vent et de mer pour lesquelles il a été conçu', 'La distance maximale à laquelle vous pouvez vous éloigner d’un abri', 'Le permis nécessaire pour le conduire'],
      correct: [0],
      explication: 'La catégorie de conception renseigne sur le vent et la hauteur de vagues que le bateau est conçu pour affronter. La distance d’éloignement dépend de l’armement embarqué (division 240) et du permis.',
      sources: ['design', 'safety'], reference: 'Directive 2013/53/UE, annexe I, A.1'
    },
    {
      id: 'securite-q007', type: 'multi', lecon: 'securite-chef-bord', theme: 'documents', difficulte: 1, examen: true,
      enonce: 'Votre bateau à moteur a une VHF fixe. Quels documents gardez-vous à bord ? Plusieurs réponses possibles.',
      options: ['Votre permis plaisance', 'Le titre de navigation du bateau', 'La licence de station radio', 'Votre carnet de santé'],
      correct: [0, 1, 2],
      explication: 'Le conducteur doit pouvoir présenter son permis ; le bateau a son titre de navigation ; une VHF exige une licence de station de navire. Le carnet de santé n’est pas un document de bord.',
      sources: ['register', 'license', 'reg'], reference: 'Décret n° 2007-1167 (permis) ; Manuel CRR (ANFR), § 2.1 (licence de station) ; page ministérielle « Acheter, vendre, enregistrer des navires de plaisance »'
    },
    {
      id: 'securite-q008', type: 'choix', lecon: 'securite-chef-bord', theme: 'responsabilite', difficulte: 2, examen: true,
      enonce: 'Vous voyez un kayakiste en difficulté loin de la côte. La mer est calme. Que prévoit la loi ?',
      options: ['Vous devez lui porter assistance, dans la mesure où cela ne met pas gravement en danger votre bateau et les personnes à bord', 'Vous pouvez passer votre chemin si vous n’êtes pas professionnel', 'Vous devez seulement prévenir la capitainerie à votre retour'],
      correct: [0],
      explication: 'Le Code des transports, rappelé par la fiche du ministère, impose de porter secours à toute personne en danger en mer, dans la mesure où on peut le faire sans danger grave pour son navire et les personnes à bord. Cette obligation vaut aussi pour les plaisanciers. Prévenez aussi le CROSS.',
      sources: ['assistanceGuide'], reference: 'Ministère chargé de la Mer, fiche « Sauvetage, remorquage et assistance en mer » (mars 2024) ; Code des transports'
    },
    {
      id: 'securite-q009', type: 'multi', lecon: 'securite-chef-bord', theme: 'responsabilite', difficulte: 1, examen: true,
      enonce: 'Avant de partir, quelles vérifications relèvent du chef de bord ? Plusieurs réponses possibles.',
      options: ['Consulter la météo de la zone', 'Vérifier que le matériel de sécurité est à bord et en état', 'S’assurer que l’équipage sait où se trouvent les gilets', 'Laisser le choix de l’itinéraire au passager le plus expérimenté'],
      correct: [0, 1, 2],
      explication: 'Le chef de bord adapte la navigation au bateau et aux conditions, vérifie le matériel et s’assure qu’il peut être mis en œuvre. Il ne délègue pas sa responsabilité.',
      sources: ['safety'], reference: 'Division 240, art. 240-1.03'
    },
    {
      id: 'securite-q010', type: 'choix', lecon: 'securite-chef-bord', theme: 'responsabilite', difficulte: 1, examen: true,
      enonce: 'Pourquoi l’alcool est-il particulièrement dangereux à la barre d’un bateau ?',
      options: ['Il ralentit les réflexes, trouble l’équilibre et favorise les chutes à l’eau', 'Il n’a d’effet qu’à terre', 'Il n’est dangereux que la nuit'],
      correct: [0],
      explication: 'L’alcool allonge le temps de réaction, perturbe la vision et l’équilibre ; sur un bateau qui bouge, il augmente nettement le risque de chute à l’eau. Son effet est le même de jour comme de nuit. Pas d’alcool pour qui conduit le bateau.',
      sources: ['rescue', 'reform2027'], reference: 'Ministère chargé de la Mer, communiqué du 26/11/2026 (thème « alcool et stupéfiants » renforcé) ; message de prudence, sans seuil chiffré'
    },
    {
      id: 'securite-q011', type: 'choix', lecon: 'securite-chef-bord', theme: 'categories-ce', difficulte: 3, examen: true,
      enonce: 'Votre bateau est de catégorie D. Le bulletin annonce force 5 et une mer peu agitée sur votre plan d’eau. Que concluez-vous ?',
      options: ['Les conditions dépassent celles pour lesquelles le bateau est conçu : je ne sors pas', 'Je peux sortir puisque je reste à moins de 2 milles', 'Je peux sortir si tout le monde porte un gilet'],
      correct: [0],
      explication: 'La catégorie D est conçue pour un vent jusqu’à force 4 et des vagues de 0,3 m (0,5 m occasionnellement). Force 5 dépasse cette limite, quelle que soit la distance et même avec des gilets.',
      sources: ['design'], reference: 'Directive 2013/53/UE, annexe I, A.1'
    },
    {
      id: 'securite-q012', type: 'choix', lecon: 'securite-armement', theme: 'armement', difficulte: 1, examen: true,
      enonce: 'Jusqu’à quelle distance d’un abri l’armement basique suffit-il ?',
      options: ['Moins de 2 milles', 'Moins de 6 milles', '300 mètres'],
      correct: [0],
      explication: 'Division 240 : zone basique à moins de 2 milles d’un abri ; zone côtière de 2 à moins de 6 milles. 300 m est la limite des annexes.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.01'
    },
    {
      id: 'securite-q013', type: 'choix', lecon: 'securite-armement', theme: 'armement', difficulte: 1, examen: true,
      enonce: 'Vous naviguez entre 2 et 6 milles d’un abri. Quel armement devez-vous avoir ?',
      options: ['L’armement côtier', 'L’armement basique seulement', 'L’armement semi-hauturier'],
      correct: [0],
      explication: 'De 2 à moins de 6 milles d’un abri, il faut l’armement côtier (le basique complété). Le semi-hauturier commence à 6 milles.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.04'
    },
    {
      id: 'securite-q014', type: 'multi', lecon: 'securite-armement', theme: 'armement', difficulte: 2, examen: true,
      enonce: 'Quels équipements font partie de l’armement basique (moins de 2 milles d’un abri) ? Plusieurs réponses possibles.',
      options: ['Un moyen lumineux étanche d’au moins 6 heures d’autonomie', 'Un dispositif de remorquage', 'Un extincteur adapté', 'Trois feux rouges à main'],
      correct: [0, 1, 2],
      explication: 'L’armement basique comprend notamment un moyen lumineux étanche de 6 h, un dispositif de remorquage et un ou des extincteurs. Les trois feux rouges à main n’apparaissent qu’avec l’armement côtier.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.03'
    },
    {
      id: 'securite-q015', type: 'multi', lecon: 'securite-armement', theme: 'armement', difficulte: 2, examen: true,
      enonce: 'Que faut-il ajouter au matériel basique pour naviguer en zone côtière ? Plusieurs réponses possibles.',
      options: ['Un compas magnétique étanche', 'Les cartes marines officielles à jour de la zone', 'Une bouée couronne ou fer à cheval', 'Un radeau de survie'],
      correct: [0, 1, 2],
      explication: 'L’armement côtier ajoute notamment compas, cartes officielles à jour, bouée, trois feux rouges à main, RIPAM et document sur le balisage. Le radeau de survie n’est exigé qu’au-delà de 6 milles.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.04'
    },
    {
      id: 'securite-q016', type: 'choix', lecon: 'securite-armement', theme: 'armement', difficulte: 1, examen: true,
      enonce: 'Quelle autonomie minimale doit avoir le moyen lumineux étanche de l’armement basique ?',
      options: ['6 heures', '1 heure', '24 heures'],
      correct: [0],
      explication: 'La division 240 demande un moyen lumineux étanche d’une autonomie d’au moins 6 heures, collectif (lampe) ou individuel (fixé au gilet).',
      sources: ['safety'], reference: 'Division 240, art. 240-2.03, 2°'
    },
    {
      id: 'securite-q017', type: 'choix', lecon: 'securite-armement', theme: 'armement', difficulte: 2, examen: true,
      enonce: 'Où ne faut-il jamais ranger le matériel de sécurité ?',
      options: ['Dans le compartiment moteur', 'Dans un coffre du cockpit', 'Près du poste de barre'],
      correct: [0],
      explication: 'La division 240 interdit de stocker le matériel de sécurité dans le local des machines : en cas d’incendie, il serait inaccessible ou détruit. Coffre du cockpit et poste de barre sont des emplacements accessibles.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.01'
    },
    {
      id: 'securite-q018', type: 'choix', lecon: 'securite-armement', theme: 'armement', difficulte: 2, examen: true,
      enonce: 'Vous naviguez en Méditerranée, à moins de 2 milles d’un abri. Devez-vous avoir un moyen de connaître les heures et coefficients de marée ?',
      options: ['Non, cette obligation ne s’applique pas en Méditerranée', 'Oui, partout en mer', 'Oui, mais seulement au-delà de 2 milles'],
      correct: [0],
      explication: 'La division 240 exige un moyen de connaître heures et coefficients de marée, sauf en Méditerranée où la marée est très faible.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.03, 7°'
    },
    {
      id: 'securite-q019', type: 'visuel', lecon: 'securite-armement', theme: 'armement', difficulte: 1, examen: true,
      enonce: 'Ce matériel est rassemblé avant une sortie. Lequel de ces équipements n’est exigé qu’à partir de l’armement côtier ?',
      visuel: 'securite/armement?masque',
      options: ['Les trois feux rouges à main', 'La lampe torche étanche', 'L’écope'],
      correct: [0],
      explication: 'Les trois feux rouges à main font partie de l’armement côtier. La lampe étanche et le moyen d’assèchement figurent déjà dans l’armement basique.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.03 et 240-2.04'
    },
    {
      id: 'securite-q020', type: 'choix', lecon: 'securite-armement', theme: 'armement', difficulte: 3, examen: true,
      enonce: 'Votre bateau est autovideur et n’a pas d’espace habitable. Vous naviguez à 1 mille d’un abri. Devez-vous avoir un moyen d’assèchement manuel ?',
      options: ['Non, il n’est exigé que si le bateau n’est pas autovideur ou s’il a un espace habitable', 'Oui, toujours', 'Seulement en zone côtière'],
      correct: [0],
      explication: 'L’armement basique demande un dispositif d’assèchement manuel pour les navires non autovideurs ou ceux qui ont un espace habitable. Un bateau autovideur sans espace habitable en est dispensé ; garder une écope reste prudent.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.03, 4°'
    },
    {
      id: 'securite-q021', type: 'choix', lecon: 'securite-armement', theme: 'armement', difficulte: 3, examen: true,
      enonce: 'Vous longez la côte à 4 milles du rivage. Tout le long de votre route, un port abri se trouve à moins de 5 milles. Quel armement minimum vous faut-il ?',
      options: ['L’armement côtier', 'L’armement basique', 'L’armement semi-hauturier'],
      correct: [0],
      explication: 'La distance qui compte est celle de l’abri le plus proche, pas celle du rivage ni du port de départ. À moins de 5 milles d’un abri, mais à plus de 2 milles, vous êtes en zone côtière.',
      sources: ['safety'], reference: 'Division 240, art. 240-1.02 et 240-2.01'
    },
    {
      id: 'securite-q022', type: 'choix', lecon: 'securite-armement', theme: 'armement', difficulte: 2, examen: true,
      enonce: 'Qu’est-ce qu’un abri, au sens de la division 240 ?',
      options: ['Un endroit de la côte où l’on peut se mettre en sécurité et repartir sans assistance, compte tenu de la météo et du bateau', 'N’importe quelle plage', 'Tout port, quel que soit le temps'],
      correct: [0],
      explication: 'La division 240 définit l’abri comme un lieu où le navire peut se mettre en sécurité (en mouillant, atterrissant ou accostant) et repartir sans assistance, en tenant compte des conditions du moment et des caractéristiques du navire. Un port dont l’entrée est dangereuse par gros temps n’est plus un abri.',
      sources: ['safety'], reference: 'Division 240, art. 240-1.02, IV, 2'
    },
    {
      id: 'securite-q023', type: 'association', lecon: 'securite-armement', theme: 'armement', difficulte: 2, examen: false,
      enonce: 'Associez chaque distance d’un abri à la zone d’armement correspondante.',
      paires: [
        ['Moins de 2 milles', 'Basique'],
        ['De 2 à moins de 6 milles', 'Côtier'],
        ['De 6 à moins de 60 milles', 'Semi-hauturier'],
        ['60 milles et plus', 'Hauturier']
      ],
      explication: 'Division 240, art. 240-2.01 : les zones d’armement sont définies par la distance d’un abri. Le permis côtier couvre jusqu’à 6 milles d’un abri.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.01, 8 (tableau des zones selon la distance d’un abri)'
    },
    {
      id: 'securite-q024', type: 'choix', lecon: 'securite-armement', theme: 'armement', difficulte: 3, examen: true,
      enonce: 'En zone côtière, quel document décrivant les règles de route l’armement exige-t-il ?',
      options: ['Le RIPAM ou son résumé', 'Le Code de la route', 'Le règlement du port de départ'],
      correct: [0],
      explication: 'L’armement côtier comprend le RIPAM (Règlement international pour prévenir les abordages en mer) ou un résumé, ainsi qu’un document décrivant le balisage de la zone.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.04'
    },
    {
      id: 'securite-q025', type: 'choix', lecon: 'securite-equipage', theme: 'armement', difficulte: 1, examen: true,
      enonce: 'En zone côtière, quel niveau minimal de gilet (EIF) faut-il pour une personne qui ne sait pas nager ?',
      options: ['100 newtons', '50 newtons', '150 newtons'],
      correct: [0],
      explication: 'En zone côtière, chaque personne doit avoir un EIF d’au moins 100 N. L’exception du gilet de 50 N porté ne vaut que pour une personne qui sait nager. Le 150 N est exigé au-delà de 6 milles.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.04'
    },
    {
      id: 'securite-q026', type: 'choix', lecon: 'securite-equipage', theme: 'armement', difficulte: 2, examen: true,
      enonce: 'Votre petit-fils pèse 25 kg. Vous restez à 1 mille d’un abri. Quel gilet doit-il avoir ?',
      options: ['Un gilet d’au moins 100 N, adapté à sa taille', 'Un gilet de 50 N suffit en zone basique', 'Aucun gilet n’est exigé à moins de 2 milles'],
      correct: [0],
      explication: 'Les enfants de 30 kg ou moins doivent disposer d’un EIF d’au moins 100 N, quelle que soit la distance d’un abri. Le gilet doit être à la bonne taille.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.01'
    },
    {
      id: 'securite-q027', type: 'multi', lecon: 'securite-equipage', theme: 'armement', difficulte: 2, examen: true,
      enonce: 'Votre hors-bord est équipé d’un coupe-circuit. Quelles règles respectez-vous ? Plusieurs réponses possibles.',
      options: ['Je le relie à mon poignet, ma jambe ou mon gilet dès que le moteur tourne', 'J’ai un second coupe-circuit à bord, dont l’emplacement est connu de tous', 'Je mets au point mort ou j’arrête le moteur avant de me déplacer', 'Je le rallonge pour circuler librement dans le bateau'],
      correct: [0, 1, 2],
      explication: 'La division 240 demande de relier le coupe-circuit dès que le moteur est allumé, de ne pas le rallonger, de ne se déplacer qu’au point mort ou moteur arrêté, et d’avoir un second coupe-circuit accessible.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.01, 7'
    },
    {
      id: 'securite-q028', type: 'choix', lecon: 'securite-equipage', theme: 'armement', difficulte: 2, examen: true,
      enonce: 'Pourquoi faut-il un second coupe-circuit à bord ?',
      options: ['Pour que l’équipage puisse redémarrer et aller chercher le conducteur tombé à l’eau', 'Pour pouvoir utiliser deux moteurs', 'Pour le prêter à un autre bateau'],
      correct: [0],
      explication: 'Si le conducteur est éjecté, le coupe-circuit part avec lui et le moteur s’arrête. Sans second coupe-circuit, l’équipage resté à bord ne pourrait pas redémarrer pour le récupérer.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.01, 7'
    },
    {
      id: 'securite-q029', type: 'choix', lecon: 'securite-equipage', theme: 'armement', difficulte: 3, examen: true,
      enonce: 'En zone côtière, une passagère sait nager et porte en permanence un gilet de 50 N. Est-elle en règle ?',
      options: ['Oui : une personne sachant nager peut porter un EIF de 50 N au lieu de disposer d’un 100 N', 'Non : 100 N pour tout le monde en zone côtière, sans exception', 'Oui, mais seulement de jour'],
      correct: [0],
      explication: 'L’article 240-2.04 prévoit un EIF de 100 N par personne, sauf pour une personne qui sait nager et porte effectivement un EIF d’au moins 50 N (ou une combinaison adaptée). Le jour ou la nuit n’y change rien.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.04'
    },
    {
      id: 'securite-q030', type: 'choix', lecon: 'securite-equipage', theme: 'armement', difficulte: 3, examen: true,
      enonce: 'Jusqu’à quelle distance d’un abri l’annexe d’un bateau peut-elle naviguer ?',
      options: ['300 mètres', '2 milles', '1 mille'],
      correct: [0],
      explication: 'La division 240 limite la navigation des annexes à 300 mètres d’un abri. 2 milles est la limite de la zone basique pour les autres embarcations.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.01, 8'
    },
    {
      id: 'securite-q031', type: 'choix', lecon: 'securite-equipage', theme: 'responsabilite', difficulte: 1, examen: true,
      enonce: 'Quand faut-il présenter le matériel de sécurité à vos passagers ?',
      options: ['Avant de quitter le quai', 'Seulement en cas de problème', 'Au retour, pour la prochaine fois'],
      correct: [0],
      explication: 'Si le chef de bord tombe à l’eau ou se blesse, ce sont les passagers qui devront agir. Ils doivent savoir avant de partir où sont les gilets, les feux à main, l’extincteur, le second coupe-circuit et comment utiliser la VHF.',
      sources: ['safety', 'snsm'], reference: 'Division 240, art. 240-1.03'
    },
    {
      id: 'securite-q032', type: 'choix', lecon: 'securite-equipage', theme: 'armement', difficulte: 3, examen: true,
      enonce: 'Votre bateau a un coupe-circuit sans fil. Vous êtes trois à bord. Que demande la division 240 ?',
      options: ['Qu’une personne reste en permanence au poste de pilotage', 'Rien : le sans-fil dispense de toute précaution', 'Que le bateau ne dépasse pas 5 nœuds'],
      correct: [0],
      explication: 'Les règles du coupe-circuit s’appliquent aussi aux modèles sans fil ; quand plusieurs personnes sont à bord, l’une d’elles doit rester en permanence au poste de pilotage pour éviter une mise en route intempestive de l’hélice.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.01, 7'
    },
    {
      id: 'securite-q033', type: 'choix', lecon: 'securite-carburant', theme: 'carburant', difficulte: 1, examen: true,
      enonce: 'Que dit la règle du tiers, souvent enseignée pour le carburant ?',
      options: ['Un tiers pour l’aller, un tiers pour le retour, un tiers en réserve', 'Remplir le réservoir au tiers seulement', 'Faire le plein tous les trois jours'],
      correct: [0],
      explication: 'La règle du tiers est un usage de prudence (pas une obligation réglementaire) : on prévoit un tiers du carburant pour l’aller, un tiers pour le retour et on garde un tiers en réserve.',
      sources: ['rescue', 'program'], reference: 'Arrêté du 28/09/2007, art. 1.2 (programme : notions d’autonomie en carburant) ; règle du tiers : usage pédagogique, sans texte réglementaire'
    },
    {
      id: 'securite-q034', type: 'choix', lecon: 'securite-carburant', theme: 'carburant', difficulte: 2, examen: true,
      enonce: 'Votre bateau consomme 30 L/h à 20 nœuds. Combien de carburant faut-il pour parcourir 10 milles à cette vitesse ?',
      options: ['15 litres', '30 litres', '6 litres'],
      correct: [0],
      explication: 'Durée : 10 ÷ 20 = 0,5 h. Carburant : 30 L/h × 0,5 h = 15 litres. 30 litres correspondraient à une heure de route. Il faut ensuite ajouter le retour et une réserve.',
      sources: ['rescue', 'program'], reference: 'Arrêté du 28/09/2007, art. 1.2 (programme : notions d’autonomie en carburant) ; durée = distance ÷ vitesse'
    },
    {
      id: 'securite-q035', type: 'choix', lecon: 'securite-carburant', theme: 'carburant', difficulte: 3, examen: true,
      enonce: 'Votre réservoir contient 90 litres. Votre bateau consomme 24 L/h à 16 nœuds. En appliquant la règle du tiers, quelle distance maximale pouvez-vous parcourir à l’aller ?',
      options: ['20 milles', '30 milles', '60 milles'],
      correct: [0],
      explication: 'Un tiers pour l’aller : 30 litres. À 24 L/h, 30 litres durent 1,25 h. À 16 nœuds : 1,25 × 16 = 20 milles. 60 milles correspondraient à tout le réservoir, sans retour ni réserve.',
      sources: ['rescue', 'program'], reference: 'Arrêté du 28/09/2007, art. 1.2 (programme : notions d’autonomie en carburant) ; règle du tiers : usage pédagogique, sans texte réglementaire'
    },
    {
      id: 'securite-q036', type: 'multi', lecon: 'securite-carburant', theme: 'carburant', difficulte: 2, examen: true,
      enonce: 'Qu’est-ce qui augmente la consommation de carburant pendant une sortie ? Plusieurs réponses possibles.',
      options: ['Une mer formée et un vent de face', 'Un bateau très chargé', 'Une coque sale', 'Une mer plate'],
      correct: [0, 1, 2],
      explication: 'La mer et le vent de face, la charge et les salissures de la coque augmentent la résistance à l’avancement, donc la consommation. Une mer plate est au contraire favorable.',
      sources: ['rescue', 'snsm', 'program'], reference: 'Arrêté du 28/09/2007, art. 1.2 (programme : notions d’autonomie en carburant) ; facteurs de consommation : bonne pratique, sans texte réglementaire'
    },
    {
      id: 'securite-q037', type: 'multi', lecon: 'securite-carburant', theme: 'carburant', difficulte: 1, examen: true,
      enonce: 'Vous faites le plein d’essence au ponton. Quelles précautions prenez-vous ? Plusieurs réponses possibles.',
      options: ['J’arrête le moteur', 'Personne ne fume à bord ni à proximité', 'J’aère le compartiment moteur avant de redémarrer', 'Je laisse tourner le moteur pour gagner du temps'],
      correct: [0, 1, 2],
      explication: 'Les vapeurs d’essence sont lourdes et inflammables : moteur arrêté, aucune flamme, capots fermés pendant le plein, puis aération avant de redémarrer.',
      sources: ['rescue', 'snsm'], reference: 'Bonne pratique de sécurité pour l’avitaillement en carburant, sans texte réglementaire'
    },
    {
      id: 'securite-q038', type: 'choix', lecon: 'securite-carburant', theme: 'carburant', difficulte: 3, examen: true,
      enonce: 'À 18 nœuds, votre bateau consomme 27 L/h. Il vous reste 18 litres et le port est à 15 milles. Pouvez-vous rentrer à cette vitesse ?',
      options: ['Non : il faut environ 22,5 litres, plus que ce qu’il reste', 'Oui : il faut 15 litres', 'Oui : il faut 10 litres'],
      correct: [0],
      explication: 'Durée : 15 ÷ 18 ≈ 0,83 h. Carburant : 27 × 0,83 ≈ 22,5 litres. Avec 18 litres, vous ne pouvez pas rentrer à cette vitesse. Réduire l’allure diminue souvent la consommation au mille : renseignez-vous sur votre moteur, et demandez de l’aide à temps si besoin.',
      sources: ['rescue', 'program'], reference: 'Arrêté du 28/09/2007, art. 1.2 (programme : notions d’autonomie en carburant) ; durée = distance ÷ vitesse'
    },
    {
      id: 'securite-q039', type: 'choix', lecon: 'securite-urgences', theme: 'responsabilite', difficulte: 1, examen: true,
      enonce: 'Un passager tombe à l’eau. Quel est le premier réflexe ?',
      options: ['Crier « un homme à la mer » et désigner quelqu’un qui le montre du doigt sans le quitter des yeux', 'Faire immédiatement marche arrière vers lui', 'Accélérer pour faire demi-tour au plus vite'],
      correct: [0],
      explication: 'Alerter l’équipage et garder la victime en vue sont les premiers gestes : on la perd très vite de vue dans les vagues. La marche arrière vers une personne dans l’eau est dangereuse à cause de l’hélice.',
      sources: ['practice', 'snsm'], reference: 'Arrêté du 28/09/2007, art. 3 (formation pratique : récupérer une personne tombée à l’eau) ; gestes : bonne pratique de formation, sans ordre fixé par un texte'
    },
    {
      id: 'securite-q040', type: 'visuel', lecon: 'securite-urgences', theme: 'responsabilite', difficulte: 2, examen: true,
      enonce: 'Vous revenez vers une personne tombée à l’eau, comme sur ce schéma. Que faites-vous à l’approche ?',
      visuel: 'securite/homme-a-la-mer?masque',
      options: ['Je me présente lentement, moteur au point mort ou arrêté, et je la récupère loin de l’hélice', 'J’arrive vite et je freine en marche arrière près d’elle', 'Je la récupère par l’arrière, près du moteur'],
      correct: [0],
      explication: 'L’hélice est le principal danger : on approche lentement, on débraye ou on coupe le moteur à proximité, et on récupère la personne par le côté, loin du moteur.',
      sources: ['practice', 'snsm'], reference: 'Arrêté du 28/09/2007, art. 3 (formation pratique : récupérer une personne tombée à l’eau) ; gestes : bonne pratique de formation, sans ordre fixé par un texte'
    },
    {
      id: 'securite-q041', type: 'multi', lecon: 'securite-urgences', theme: 'responsabilite', difficulte: 2, examen: true,
      enonce: 'Un début d’incendie se déclare dans le compartiment moteur. Que faites-vous ? Plusieurs réponses possibles.',
      options: ['Couper le moteur et l’arrivée de carburant', 'Utiliser l’extincteur en visant la base des flammes', 'Faire mettre les gilets', 'Accélérer pour que le vent éteigne le feu'],
      correct: [0, 1, 2],
      explication: 'On supprime l’alimentation du feu (moteur, carburant), on vise la base des flammes avec l’extincteur et on prépare l’équipage. Accélérer attise le feu. Si le feu n’est pas maîtrisé : MAYDAY.',
      sources: ['snsm', 'vhf'], reference: 'Manuel CRR (ANFR) : l’incendie est une situation de détresse (MAYDAY) ; gestes : bonne pratique de formation, sans texte réglementaire'
    },
    {
      id: 'securite-q042', type: 'choix', lecon: 'securite-urgences', theme: 'detresse-urgence', difficulte: 3, examen: true,
      enonce: 'Vous avez une voie d’eau. Après avoir colmaté au mieux, l’eau continue de monter malgré la pompe. Quel message radio est adapté ?',
      options: ['MAYDAY', 'PAN PAN', 'SÉCURITÉ'],
      correct: [0],
      explication: 'Une voie d’eau importante qui n’est pas maîtrisée menace le bateau et les personnes d’un danger grave et imminent : c’est une détresse (MAYDAY). PAN PAN sert à l’urgence sans danger imminent ; SÉCURITÉ aux avis de navigation et de météo.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), communications de détresse'
    },
    {
      id: 'securite-q043', type: 'association', lecon: 'securite-urgences', theme: 'responsabilite', difficulte: 1, examen: false,
      enonce: 'Associez chaque situation au premier geste adapté.',
      paires: [
        ['Homme à la mer', 'Montrer la victime du doigt et lancer la bouée'],
        ['Incendie au moteur', 'Couper le moteur et l’arrivée de carburant'],
        ['Voie d’eau', 'Trouver l’entrée d’eau et colmater'],
        ['Plein d’essence', 'Arrêter le moteur et interdire toute flamme']
      ],
      explication: 'Ces gestes visent à garder le contrôle : ne pas perdre la victime de vue, supprimer l’alimentation du feu, limiter l’entrée d’eau, éviter l’inflammation des vapeurs.',
      sources: ['snsm', 'rescue'], reference: 'Bonnes pratiques de formation (homme à la mer, incendie, voie d’eau, avitaillement), sans ordre fixé par un texte'
    },
    {
      id: 'securite-q044', type: 'scenario', lecon: 'securite-urgences', theme: 'responsabilite', difficulte: 3, examen: false,
      enonce: 'Homme à la mer au mouillage.',
      contexte: 'Vous êtes au mouillage à 1 mille d’un port, moteur arrêté, avec deux amis. En relevant l’ancre, l’un d’eux glisse et tombe à l’eau. Le courant l’éloigne. Il porte son gilet.',
      etapes: [
        { enonce: 'Que faites-vous en premier ?', options: ['Je crie « homme à la mer », mon autre ami le montre du doigt, je lance la bouée', 'Je démarre et je fonce vers lui', 'J’appelle d’abord mon assurance'], correct: [0], explication: 'Alerter, garder la victime en vue et lui envoyer de quoi flotter : ce sont les premiers gestes, avant toute manœuvre.' },
        { enonce: 'L’ancre est presque à bord. Vous démarrez. Comment revenez-vous vers lui ?', options: ['Lentement, en me présentant face au courant ou au vent, au point mort à l’approche', 'En marche arrière rapide, c’est plus court', 'À pleine vitesse, puis je coupe le moteur au dernier moment'], correct: [0], explication: 'Une approche lente, face au courant ou au vent, permet de contrôler le bateau. Au point mort près de la personne, l’hélice ne la blesse pas.' },
        { enonce: 'Vous n’arrivez pas à le remonter à bord, il s’épuise. Que faites-vous ?', options: ['J’appelle le CROSS (MAYDAY sur le 16, ou le 196) en le maintenant contre le bord', 'Je le laisse et je rentre au port chercher de l’aide', 'J’attends qu’il reprenne des forces'], correct: [0], explication: 'Une personne qu’on ne peut pas remonter est en danger grave : on alerte immédiatement le CROSS tout en la gardant au contact du bateau, avec la bouée ou un bout.' }
      ],
      explication: 'Homme à la mer : alerter, garder en vue, faire flotter, revenir lentement hélice débrayée, et donner l’alerte sans attendre si la récupération échoue.',
      sources: ['practice', 'snsm', 'vhf', 'cross'], reference: 'Arrêté du 28/09/2007, art. 3 (récupérer une personne tombée à l’eau) ; Manuel CRR (ANFR) : l’homme à la mer est une situation de détresse'
    },
    {
      id: 'securite-q045', type: 'scenario', lecon: 'securite-armement', theme: 'armement', difficulte: 2, examen: false,
      enonce: 'Préparer une sortie à 4 milles.',
      contexte: 'Vous emmenez votre épouse et votre petite-fille de 7 ans (24 kg) voir un phare à 4 milles du port, seul abri du secteur. Votre bateau à moteur de 5 m est autovideur.',
      etapes: [
        { enonce: 'Quel armement prévoyez-vous ?', options: ['L’armement côtier', 'L’armement basique', 'Aucun matériel particulier pour une sortie d’une heure'], correct: [0], explication: 'À 4 milles de l’abri, vous êtes en zone côtière (de 2 à moins de 6 milles).' },
        { enonce: 'Quel gilet pour votre petite-fille ?', options: ['Un gilet d’au moins 100 N à sa taille', 'Un gilet de 50 N', 'Un gilet adulte de 150 N'], correct: [0], explication: 'Enfant de 30 kg ou moins : 100 N minimum, et un gilet à la bonne taille pour qu’il ne glisse pas.' },
        { enonce: 'Lequel de ces équipements devez-vous ajouter au basique ?', options: ['Trois feux rouges à main et un compas', 'Un radeau de survie', 'Une VHF fixe'], correct: [0], explication: 'L’armement côtier ajoute notamment trois feux rouges à main, un compas, des cartes à jour, une bouée, le RIPAM et un document sur le balisage. Radeau et VHF fixe sont exigés au-delà de 6 milles.' }
      ],
      explication: 'On choisit l’armement selon la distance du plus proche abri, et les gilets selon chaque personne.',
      sources: ['safety'], reference: 'Division 240, art. 240-2.01 (enfants de 30 kg au plus : EIF 100), 240-2.03 et 240-2.04'
    },
    {
      id: 'securite-q046', type: 'multi', lecon: 'securite-chef-bord', theme: 'categories-ce', difficulte: 2, examen: true,
      enonce: 'Quelles informations trouve-t-on sur la plaque constructeur d’un bateau de plaisance récent ? Plusieurs réponses possibles.',
      options: ['La catégorie de conception', 'Le nombre maximal de personnes', 'La charge maximale recommandée', 'Le nom du chef de bord'],
      correct: [0, 1, 2],
      explication: 'La plaque constructeur indique notamment la catégorie de conception, le nombre maximal de personnes et la charge maximale. Le chef de bord change à chaque sortie : il n’y figure pas.',
      sources: ['design', 'safety'], reference: 'Directive 2013/53/UE, annexe I ; division 240, art. 240-2.01'
    },
    {
      id: 'securite-q047', type: 'choix', lecon: 'securite-urgences', theme: 'responsabilite', difficulte: 3, examen: true,
      enonce: 'Votre moteur tombe en panne par beau temps, à 3 milles d’une côte, sans risque d’échouement à court terme. Personne n’est blessé. Quel type de message radio convient le mieux pour demander de l’aide ?',
      options: ['Un message d’urgence PAN PAN', 'Un message de détresse MAYDAY', 'Aucun : il faut attendre la nuit'],
      correct: [0],
      explication: 'Une avarie sans danger grave et imminent relève de l’urgence (PAN PAN), par exemple pour demander un remorquage. MAYDAY est réservé au danger grave et imminent. Si la situation se dégrade (dérive vers des rochers), on passe en détresse.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), communications d’urgence'
    },
    {
      id: 'securite-q048', type: 'choix', lecon: 'securite-chef-bord', theme: 'documents', difficulte: 2, examen: true,
      enonce: 'Votre petit bateau à moteur n’a aucune radio VHF à bord. Devez-vous détenir une licence de station de navire ?',
      options: ['Non : la licence de station n’est exigée que pour un bateau équipé d’une radio', 'Oui, pour tout bateau à moteur', 'Oui, dès que le bateau dépasse 4,5 kW'],
      correct: [0],
      explication: 'La licence de station de navire, délivrée par l’ANFR (Agence nationale des fréquences), concerne les équipements radio du bord : sans VHF ni autre émetteur, elle n’est pas nécessaire. Le seuil de 4,5 kW concerne le permis, pas la licence.',
      sources: ['license', 'vhf'], reference: 'Manuel CRR (ANFR), § 2.1'
    },
    {
      id: 'securite-q049', type: 'association', lecon: 'securite-chef-bord', theme: 'documents', difficulte: 1, examen: false,
      enonce: 'Associez chaque document à ce qu’il concerne.',
      paires: [
        ['Permis plaisance', 'Le conducteur'],
        ['Titre de navigation', 'Le bateau'],
        ['Licence de station', 'La radio VHF du bord']
      ],
      explication: 'Le permis est un titre personnel du conducteur ; le titre de navigation est délivré au bateau lors de son enregistrement ; la licence de station autorise la radio du bord et lui attribue un MMSI.',
      sources: ['register', 'license', 'reg'], reference: 'Décret n° 2007-1167 (permis) ; Manuel CRR (ANFR), § 2.1 (licence de station) ; page ministérielle « Acheter, vendre, enregistrer des navires de plaisance »'
    }
  ]
};

// Module 8 · Météo marine. Contenu original (Mission 2b · Pédagogie), vérifié le 21/12/2026
// sur le Guide marine de Météo-France, éd. octobre 2022 (weatherGuide), tableaux Beaufort, état de la mer
// et visibilité ; division 240 et directive 2013/53/UE pour les catégories de conception (safety, design).
export default {
  id: 'meteo',
  titre: 'La météo marine',
  resume: 'Trouver les bonnes prévisions, comprendre le vent et la mer, et décider sereinement de sortir ou de rester au port.',
  lecons: [
    {
      id: 'meteo-sources',
      titre: 'Où trouver la météo marine',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Savoir quels bulletins concernent la navigation côtière.',
        'Reconnaître un bulletin météorologique spécial (BMS) et ce qu’il annonce.',
        'Connaître les moyens de recevoir la météo à terre et en mer.'
      ],
      intro: 'Avant de larguer les amarres, la première question n’est pas « où va-t-on ? » mais « quel temps va-t-il faire ? ». Les prévisions marines sont gratuites, faciles à obtenir, et elles sont rédigées dans un vocabulaire précis qu’il suffit d’apprendre une fois.',
      blocs: [
        { type: 'texte', titre: 'Le bulletin côte', texte: 'Météo-France publie chaque jour des bulletins pour les plaisanciers. Le [[Bulletin côte]] couvre la bande littorale **jusqu’à 20 milles des côtes** : c’est celui qui vous concerne, puisque le permis côtier autorise à s’éloigner jusqu’à 6 [[Mille marin|milles]] d’un [[Abri]]. Il est découpé en zones le long du littoral. Pour chaque zone, il donne la **direction et la force du vent**, les **rafales**, l’**état de la mer**, la **houle**, le temps prévu et la **visibilité**, avec la tendance pour les heures et les jours suivants.' },
        { type: 'texte', titre: 'Le bulletin météorologique spécial (BMS)', texte: 'Quand le vent devient dangereux, Météo-France émet un [[BMS]], un bulletin météorologique spécial. Le **BMS côte** est émis dès que le vent, **observé ou prévu**, atteint la **force 7** de l’échelle de Beaufort : on parle d’[[Avis de grand frais]]. Le **BMS large**, destiné à la haute mer, commence à la **force 8** (coup de vent). Un BMS en cours sur votre zone est un signal clair : un plaisancier débutant reste au port.' },
        { type: 'exemple', titre: 'Lire un bulletin', texte: 'Exemple fictif : « Sud-ouest 4, fraîchissant 5 à 6 l’après-midi. Rafales 30 nœuds. Mer peu agitée, devenant agitée. Houle d’ouest 1 m. Visibilité bonne. »\nTraduction : le matin, une jolie brise (force 4) ; elle se renforce l’après-midi jusqu’au vent frais (force 6), avec des rafales à 30 [[Nœud|nœuds]]. Les vagues passent de moins de 1,25 m à plus de 1,25 m. Bilan pour un débutant : une sortie courte le matin, retour avant le renforcement, ou report.' },
        { type: 'texte', titre: 'Où trouver les prévisions', texte: '- **À terre** : le site et l’application de Météo-France (rubrique « météo marine »), et le bulletin souvent affiché à la capitainerie du port.\n- **En mer** : les [[CROSS]] diffusent les bulletins et les BMS à la VHF. Ils l’annoncent d’abord sur la **voie 16**, puis indiquent la voie sur laquelle ils vont lire le bulletin.\n- **À l’entrée de certains ports** : un [[Feu d’avis de vent fort]] prévient les plaisanciers (voir la leçon sur les signaux météo).' },
        { type: 'astuce', texte: 'Prenez l’habitude de regarder la météo **la veille** (pour la tendance), puis **le matin même** (pour la décision). Notez l’heure du bulletin : une prévision de la veille au soir peut avoir changé.' },
        { type: 'attention', texte: 'Les horaires et les voies de diffusion à la VHF changent d’une zone à l’autre et au fil des ans. Ne les apprenez pas par cœur : vérifiez-les dans le guide marine de Météo-France à jour ou à la capitainerie.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Le guide marine de Météo-France rassemble les zones des bulletins, le vocabulaire employé et les échelles. Deux mots reviennent souvent : le vent « **fraîchit** » quand il se renforce, et il « **mollit** » quand il faiblit. Au-delà de 20 milles, ce sont les bulletins « large » qui s’appliquent ; ils ne concernent pas la navigation côtière.' }
      ],
      pointsCles: [
        'Le bulletin côte couvre jusqu’à 20 milles du rivage : c’est le vôtre.',
        'BMS côte = vent de force 7 ou plus, observé ou prévu (avis de grand frais).',
        'Météo à terre : Météo-France, capitainerie. En mer : CROSS à la VHF, annonce sur la voie 16.',
        'Regarder la tendance la veille, décider le matin.'
      ],
      termes: ['Bulletin côte', 'BMS', 'Avis de grand frais'],
      themes: ['meteo'],
      sources: ['weatherGuide', 'weather', 'vhf']
    },
    {
      id: 'meteo-beaufort',
      titre: 'Le vent : direction, force et rafales',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Comprendre comment on désigne la direction du vent.',
        'Utiliser l’échelle de Beaufort et ses noms.',
        'Distinguer vent moyen et rafales.'
      ],
      intro: 'Le vent fait la mer, il fait dériver le bateau et il décide souvent du confort et de la sécurité d’une sortie. Les marins le décrivent avec deux informations : d’où il vient, et quelle est sa force sur une échelle de 0 à 12.',
      blocs: [
        { type: 'texte', titre: 'D’où vient le vent ?', texte: 'La direction du vent est **celle d’où il vient**. Un vent de nord-ouest souffle **du** nord-ouest **vers** le sud-est. C’est l’inverse du courant marin, que l’on désigne par la direction vers laquelle il va.' },
        { type: 'texte', titre: 'L’échelle de Beaufort', texte: 'L’[[Échelle de Beaufort]] classe le vent en **13 forces, de 0 à 12**, d’après sa vitesse moyenne en nœuds. Les noms à retenir :\n- **force 4**, jolie brise : 11 à 16 nœuds ;\n- **force 5**, bonne brise : 17 à 21 nœuds ;\n- **force 6**, **vent frais** : 22 à 27 nœuds ;\n- **force 7**, **grand frais** : 28 à 33 nœuds ;\n- **force 8**, **coup de vent** : 34 à 40 nœuds ;\n- **force 10**, **tempête** : 48 à 55 nœuds ;\n- **force 12**, **ouragan** : 64 nœuds et plus.\nUn nœud vaut 1,852 km/h : 20 nœuds font environ 37 km/h.' },
        { type: 'visuel', cle: 'meteo/beaufort', legende: 'L’échelle de Beaufort : chaque force correspond à une plage de vitesse moyenne du vent et à un aspect de la mer au large.' },
        { type: 'interactif', cle: 'beaufort' },
        { type: 'texte', titre: 'Vent moyen et rafales', texte: 'Les forces Beaufort décrivent le [[Vent moyen]], mesuré sur une dizaine de minutes. Le vent n’est jamais régulier : il connaît des pointes brèves, les [[Rafale|rafales]]. D’après Météo-France, **les rafales peuvent être 40 à 50 % plus fortes que le vent moyen**. Un vent moyen de 20 nœuds peut donc donner des rafales de 28 à 30 nœuds. C’est souvent la rafale qui surprend : un chapeau qui s’envole, une [[Amarre]] qui se tend d’un coup, un bateau qui gîte.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Le bulletin annonce « ouest 5, rafales 30 nœuds ». Votre beau-frère vous dit : « Force 5, ça fait 21 nœuds au plus, aucun problème. »', question: 'Qu’en pensez-vous ?', reponse: 'Force 5 désigne un vent moyen de 17 à 21 nœuds. Les rafales annoncées sont des pointes de 30 nœuds : c’est la vitesse d’un vent moyen de force 7. L’échelle de Beaufort décrit le vent moyen, mais il faut aussi tenir compte des rafales, surtout sur un petit bateau.' },
        { type: 'astuce', texte: 'Repère utile : votre bateau porte une **catégorie de conception** CE. Un bateau de catégorie **D** est conçu pour un vent jusqu’à **force 4**, un bateau de catégorie **C** jusqu’à **force 6**. Ce sont des limites de conception, pas des objectifs.' },
        { type: 'attention', texte: 'Le vent annoncé est un vent moyen sur la zone. Près d’un cap, dans un goulet ou sous un nuage noir, il peut être nettement plus fort que prévu.' }
      ],
      pointsCles: [
        'Le vent se désigne par la direction d’où il vient.',
        'Beaufort : 6 vent frais, 7 grand frais, 8 coup de vent, 10 tempête, 12 ouragan.',
        'Les forces Beaufort sont des vents moyens ; les rafales peuvent être 40 à 50 % plus fortes.',
        'Catégorie D : jusqu’à force 4 ; catégorie C : jusqu’à force 6.'
      ],
      termes: ['Échelle de Beaufort', 'Vent moyen', 'Rafale'],
      themes: ['meteo'],
      sources: ['weatherGuide', 'beaufort', 'design']
    },
    {
      id: 'meteo-mer-visibilite',
      titre: 'L’état de la mer et la visibilité',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Lire l’état de la mer annoncé dans un bulletin.',
        'Distinguer la houle et la mer du vent.',
        'Comprendre les termes de visibilité et leurs conséquences.'
      ],
      intro: 'Avec un même vent, la mer peut être plate dans une baie abritée et très creuse au large d’une pointe. Le bulletin décrit l’état de la mer avec des mots précis, et il dit aussi jusqu’où vous verrez.',
      blocs: [
        { type: 'texte', titre: 'L’état de la mer', texte: 'L’[[État de la mer]] décrit la hauteur des vagues. Météo-France utilise une échelle de 0 à 9 (dite échelle de Douglas). Les termes les plus utiles :\n- **ridée** : jusqu’à 0,1 m ;\n- **belle** : 0,1 à 0,5 m ;\n- **peu agitée** : 0,5 à 1,25 m ;\n- **agitée** : 1,25 à 2,5 m ;\n- **forte** : 2,5 à 4 m ;\n- **très forte** : 4 à 6 m ; **grosse** : 6 à 9 m.' },
        { type: 'texte', titre: 'Houle et mer du vent', texte: 'La [[Mer du vent]] est formée par le vent qui souffle sur place : des vagues courtes, souvent désordonnées. La [[Houle]] vient d’un vent qui a soufflé **ailleurs ou plus tôt** : des ondulations longues et régulières, qui peuvent arriver par temps calme. Les deux s’additionnent. Une houle même modérée devient dangereuse près des côtes, sur les hauts-fonds et à l’entrée des ports, où elle peut déferler.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Quand le courant de marée va **contre** le vent, la mer devient plus courte et plus creuse, même par vent modéré. C’est fréquent près des pointes et dans les passages entre une île et la côte. À l’inverse, quand courant et vent vont dans le même sens, la mer s’allonge.' },
        { type: 'texte', titre: 'La visibilité', texte: 'Le bulletin la qualifie ainsi :\n- **bonne** : plus de 5 milles ;\n- **moyenne** : de 2 à 5 milles ;\n- **mauvaise** : de 0,5 à 2 milles ;\n- **très mauvaise** (brume, brouillard) : moins de 0,5 mille.\nPar [[Visibilité réduite]], vous voyez moins les autres et ils vous voient moins : vitesse réduite, feux de navigation allumés et signaux sonores de brume s’imposent.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Le bulletin du matin annonce : « Mer belle à peu agitée, visibilité moyenne, devenant mauvaise dans la soirée sous bruine. »', question: 'Comment organisez-vous votre sortie ?', reponse: 'Mer maniable, mais visibilité qui se dégrade : vous restez près de votre port, vous prévoyez de rentrer bien avant la soirée, et vous vérifiez que vos feux et votre moyen de signal sonore fonctionnent.' },
        { type: 'astuce', texte: 'La catégorie de conception parle aussi de vagues : catégorie **C** jusqu’à 2 m de hauteur significative, catégorie **D** jusqu’à 0,3 m (vagues occasionnelles de 0,5 m). Une mer « agitée » dépasse déjà ce que permet un bateau de catégorie D.' },
        { type: 'attention', texte: 'La brume peut se lever très vite, même par beau temps. Avant qu’elle ne vous enveloppe, notez votre position et le cap pour rentrer.' }
      ],
      pointsCles: [
        'Peu agitée : 0,5 à 1,25 m ; agitée : 1,25 à 2,5 m ; forte : 2,5 à 4 m.',
        'Mer du vent = vent local ; houle = vent lointain ou passé.',
        'Courant contre le vent : mer courte et creuse.',
        'Visibilité mauvaise = 0,5 à 2 milles ; très mauvaise = moins de 0,5 mille.'
      ],
      termes: ['État de la mer', 'Mer du vent', 'Houle'],
      themes: ['meteo', 'visibilite-restreinte'],
      sources: ['weatherGuide', 'design', 'ripam']
    },
    {
      id: 'meteo-phenomenes',
      titre: 'Brises, dépressions et fronts',
      duree: 7,
      niveau: 2,
      objectifs: [
        'Comprendre les brises de mer et de terre.',
        'Savoir comment le vent tourne autour d’une dépression et d’un anticyclone.',
        'Reconnaître l’approche d’un front ou d’un grain.'
      ],
      intro: 'Sans devenir météorologue, quelques mécanismes simples aident à comprendre pourquoi le vent se lève l’après-midi, pourquoi il tourne, et pourquoi le ciel qui noircit doit vous faire rentrer.',
      blocs: [
        { type: 'texte', titre: 'Les brises thermiques', texte: 'Par beau temps, le soleil chauffe la terre plus vite que la mer. L’air chaud monte au-dessus de la terre et l’air plus frais de la mer vient le remplacer : c’est la [[Brise de mer]], qui souffle **de la mer vers la terre**, surtout l’après-midi. La nuit, la terre se refroidit plus vite que la mer et le mouvement s’inverse : la [[Brise de terre]], plus faible, souffle **de la terre vers la mer**, la nuit et au petit matin.' },
        { type: 'visuel', cle: 'meteo/brises', legende: 'Le jour, la brise de mer souffle vers la terre ; la nuit, la brise de terre souffle vers la mer.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Matin calme d’été : vous partez sur une mer d’huile. Vers 14 h, la brise de mer s’établit et peut atteindre force 4 ou 5 près de certaines côtes. Le retour face au vent sera plus long et plus mouillé que l’aller : prévoyez-le.' },
        { type: 'texte', titre: 'Dépressions et anticyclones', texte: 'Une [[Dépression]] est une zone de basse pression ; un [[Anticyclone]] une zone de haute pression. Sur les cartes météo, des lignes relient les points de même pression : les [[Isobare|isobares]]. **Plus elles sont serrées, plus le vent est fort.** Dans l’hémisphère nord, le vent tourne autour d’une dépression **dans le sens inverse des aiguilles d’une montre**, et autour d’un anticyclone **dans le sens des aiguilles d’une montre**. Les dépressions apportent souvent vent, nuages et pluie ; les anticyclones un temps plus stable.' },
        { type: 'visuel', cle: 'meteo/depression', legende: 'Hémisphère nord : rotation du vent autour d’une dépression (D) et d’un anticyclone (A).' },
        { type: 'texte', titre: 'Fronts et grains', texte: 'Une dépression entraîne des [[Front|fronts]], limites entre masses d’air différentes. Au passage d’un front, et surtout d’un **front froid**, on observe souvent un ciel qui s’assombrit, une hausse brutale du vent, des averses ou des grains, puis une **rotation du vent**. Un **grain** est un renforcement soudain et bref du vent, souvent sous un gros nuage sombre, parfois accompagné de pluie.' },
        { type: 'attention', texte: 'Un nuage noir qui grossit sur l’horizon, un baromètre qui baisse vite, un vent qui forcit : n’attendez pas, rejoignez un abri. Un grain peut multiplier la force du vent en quelques minutes.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Règle de Buys-Ballot : dans l’hémisphère nord, si vous tournez le dos au vent, la dépression se trouve sur votre gauche (un peu en avant). Le baromètre est un bon témoin : une baisse rapide de la pression annonce en général une dégradation.' }
      ],
      pointsCles: [
        'Brise de mer : de la mer vers la terre, l’après-midi. Brise de terre : l’inverse, la nuit.',
        'Isobares serrées = vent fort.',
        'Hémisphère nord : vent dans le sens inverse des aiguilles d’une montre autour d’une dépression.',
        'Front froid : vent qui forcit, grains, puis rotation du vent.'
      ],
      termes: ['Brise de mer', 'Brise de terre', 'Dépression', 'Anticyclone', 'Isobare', 'Front'],
      themes: ['meteo'],
      sources: ['weatherGuide', 'weatherSea']
    },
    {
      id: 'meteo-decision',
      titre: 'Décider de sortir, ou pas',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Comparer la météo prévue avec le bateau, l’équipage et la sortie envisagée.',
        'Repérer les situations pièges (vent de terre, dégradation l’après-midi).',
        'Savoir réagir quand le temps se dégrade en mer.'
      ],
      intro: 'La décision de sortir appartient au chef de bord. Elle n’a rien d’un pari : c’est une comparaison honnête entre ce qui est annoncé, ce que le bateau supporte et ce que l’équipage sait faire. Dans le doute, on reste au port, et c’est une bonne décision.',
      blocs: [
        { type: 'texte', titre: 'Trois questions à se poser', texte: '1. **Que dit la météo**, pour toute la durée de la sortie, retour compris : vent moyen, **rafales**, état de la mer, visibilité, évolution ?\n2. **Le bateau est-il fait pour ça ?** Sa catégorie de conception, sa taille, son moteur, son armement.\n3. **L’équipage est-il prêt ?** Votre expérience, celle des personnes à bord, leur forme du jour.\nSi l’une des réponses est « non » ou « je ne sais pas », raccourcissez la sortie ou reportez-la.' },
        { type: 'texte', titre: 'Les pièges classiques', texte: '- **Le vent de terre** : il souffle de la terre vers la mer. Près de la plage, la mer est plate et tout semble facile. Mais au large, la mer se creuse, et en cas de panne le vent vous éloigne de la côte.\n- **La dégradation annoncée l’après-midi** : on part sous le soleil et on rentre face à un vent qui a forci.\n- **Le courant contre le vent** près d’une pointe : la mer se lève brusquement.\n- **L’horaire** : une sortie qui s’éternise vous fait rentrer de nuit ou à marée basse.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Samedi, bulletin côte : « Est 3 à 4, fraîchissant 6 en fin de journée. Mer peu agitée devenant agitée. » Votre bateau de 5,50 m est de catégorie C. Vous voulez aller pique-niquer dans une île à 4 milles.', question: 'Que décidez-vous ?', reponse: 'Le matin est maniable, mais le vent frais annoncé en fin de journée atteint la limite de conception de votre bateau. Partez tôt, prévoyez un retour en début d’après-midi, ou choisissez un but plus proche. Si le bulletin du matin avance la dégradation, restez au port.' },
        { type: 'texte', titre: 'Si le temps se dégrade en mer', texte: 'Réduisez la vitesse pour ménager le bateau et l’équipage. Faites porter les gilets à tous. Rejoignez **l’abri le plus proche** que vous pouvez atteindre en sécurité, pas forcément votre port de départ. Écoutez la VHF pour avoir le dernier bulletin. En cas de difficulté sérieuse, n’hésitez pas à appeler le CROSS.' },
        { type: 'astuce', texte: 'Avant chaque sortie, laissez à un proche à terre votre destination et votre heure de retour prévue. S’il ne vous voit pas revenir, il saura qui prévenir et où vous chercher.' },
        { type: 'attention', texte: 'Le « on verra bien sur place » est la première cause des sorties qui tournent mal. La météo se consulte avant de partir, et se surveille pendant toute la sortie.' }
      ],
      pointsCles: [
        'Comparer météo, bateau et équipage, pour toute la durée de la sortie.',
        'Raisonner avec les rafales et l’évolution annoncée, pas seulement avec la météo du moment.',
        'Vent de terre : mer plate près du bord, mais danger au large.',
        'Temps qui se dégrade : gilets, vitesse réduite, abri le plus proche, VHF.'
      ],
      termes: [],
      themes: ['meteo'],
      sources: ['weatherGuide', 'design', 'safety', 'rescue']
    }
  ],
  questions: [
    // — Sources de la météo —
    {
      id: 'meteo-q001', type: 'choix', lecon: 'meteo-sources', theme: 'meteo', difficulte: 1, examen: true,
      enonce: 'Jusqu’à quelle distance des côtes s’applique le bulletin météo « côte » de Météo-France ?',
      options: ['6 milles', '20 milles', '60 milles', '200 milles'],
      correct: [1],
      explication: 'Le bulletin côte couvre la bande littorale jusqu’à 20 milles. Les 6 milles correspondent à la limite du permis côtier, pas à celle du bulletin ; au-delà de 20 milles, on consulte les bulletins large.',
      sources: ['weatherGuide'], reference: 'Météo-France, Guide marine (oct. 2022)'
    },
    {
      id: 'meteo-q002', type: 'choix', lecon: 'meteo-sources', theme: 'meteo', difficulte: 1, examen: true,
      enonce: 'Que désigne le sigle BMS dans la météo marine ?',
      options: ['Un bulletin météorologique spécial, émis quand un vent fort est observé ou prévu', 'Une balise météo de sauvetage', 'Le bulletin mensuel de synthèse des marées'],
      correct: [0],
      explication: 'Le BMS est un bulletin météorologique spécial : il avertit d’un vent fort observé ou prévu. Ce n’est ni une balise ni un document sur les marées.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q003', type: 'choix', lecon: 'meteo-sources', theme: 'meteo', difficulte: 2, examen: true,
      enonce: 'À partir de quelle force de vent, observée ou prévue, Météo-France émet-il un BMS côte (avis de grand frais) ?',
      options: ['Force 5', 'Force 6', 'Force 7', 'Force 9'],
      correct: [2],
      explication: 'Le BMS côte est émis dès que le vent atteint la force 7 (grand frais), qu’il soit observé ou prévu. Les forces 5 et 6 ne déclenchent pas de BMS ; la force 9 est bien au-delà du seuil.',
      sources: ['weatherGuide'], reference: 'Guide marine, bulletins de sécurité'
    },
    {
      id: 'meteo-q004', type: 'multi', lecon: 'meteo-sources', theme: 'meteo', difficulte: 1, examen: true,
      enonce: 'Où pouvez-vous obtenir les prévisions météo marines pour votre sortie ? Plusieurs réponses possibles.',
      options: ['Sur le site ou l’application de Météo-France', 'Au bulletin affiché à la capitainerie', 'En mer, par les bulletins que les CROSS diffusent à la VHF', 'En regardant le ciel au départ, ce qui suffit'],
      correct: [0, 1, 2],
      explication: 'Météo-France, l’affichage de la capitainerie et les bulletins diffusés par les CROSS à la VHF sont des sources fiables. Regarder le ciel est utile, mais ne remplace jamais une prévision : le temps peut changer dans la journée.',
      sources: ['weatherGuide', 'weather'], reference: 'Météo-France, guide de la météo marine ; Météo-France, météo marine (bulletins côte, large, BMS)'
    },
    {
      id: 'meteo-q005', type: 'choix', lecon: 'meteo-sources', theme: 'meteo', difficulte: 2, examen: true,
      enonce: 'En mer, vous entendez sur le canal 16 l’annonce d’un bulletin météo par le CROSS. Que faites-vous pour l’écouter ?',
      options: ['Je passe sur le canal annoncé, où le bulletin va être lu', 'Je reste sur le canal 16, où il est lu en entier', 'J’appelle le CROSS pour qu’il me le lise personnellement'],
      correct: [0],
      explication: 'Le canal 16 sert à l’annonce ; le bulletin est lu ensuite sur un autre canal, indiqué dans l’annonce. Le canal 16 doit rester libre pour la détresse et les appels, et le CROSS n’a pas à lire la météo à chacun.',
      sources: ['weatherGuide', 'vhf'], reference: 'Météo-France, guide de la météo marine ; ANFR, manuel de préparation du CRR'
    },
    {
      id: 'meteo-q006', type: 'choix', lecon: 'meteo-sources', theme: 'meteo', difficulte: 3, examen: true,
      enonce: 'À partir de quelle force de vent Météo-France émet-il un BMS pour le large ?',
      options: ['Force 6', 'Force 7', 'Force 8', 'Force 10'],
      correct: [2],
      explication: 'Le BMS large commence à la force 8 (coup de vent). La force 7 est le seuil du BMS côte. Les forces 6 et 10 ne correspondent à aucun de ces seuils.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q007', type: 'choix', lecon: 'meteo-sources', theme: 'meteo', difficulte: 1, examen: true,
      enonce: 'Vous préparez une balade à 3 milles de la côte. Quel bulletin consultez-vous en priorité ?',
      options: ['Le bulletin côte', 'Le bulletin large', 'La météo nationale de la télévision'],
      correct: [0],
      explication: 'À 3 milles, vous êtes dans la zone du bulletin côte (jusqu’à 20 milles). Le bulletin large concerne la haute mer ; la météo grand public ne donne ni l’état de la mer ni les rafales par zone.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    // — Le vent et Beaufort —
    {
      id: 'meteo-q008', type: 'visuel', lecon: 'meteo-beaufort', theme: 'meteo', difficulte: 1, examen: true,
      enonce: 'Que mesure le chiffre de 0 à 12 de cette échelle utilisée dans les bulletins marins ?',
      visuel: 'meteo/beaufort?masque',
      options: ['La force du vent moyen', 'La hauteur des vagues en mètres', 'La pression atmosphérique'],
      correct: [0],
      explication: 'C’est l’échelle de Beaufort : 13 forces de vent, de 0 (calme) à 12 (ouragan), selon la vitesse moyenne du vent. La hauteur des vagues se décrit avec l’échelle de l’état de la mer ; la pression se mesure en hectopascals.',
      sources: ['weatherGuide', 'beaufort'], reference: 'Météo-France, guide de la météo marine ; Météo-France, glossaire (échelle de Beaufort)'
    },
    {
      id: 'meteo-q009', type: 'choix', lecon: 'meteo-beaufort', theme: 'meteo', difficulte: 1, examen: true,
      enonce: 'Sur l’échelle de Beaufort, quelle force correspond à un « coup de vent » ?',
      options: ['Force 6', 'Force 7', 'Force 8', 'Force 10'],
      correct: [2],
      explication: 'Le coup de vent est la force 8 (34 à 40 nœuds). Force 6 = vent frais, force 7 = grand frais, force 10 = tempête.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q010', type: 'choix', lecon: 'meteo-beaufort', theme: 'meteo', difficulte: 2, examen: true,
      enonce: 'Un vent moyen de 25 nœuds correspond à quelle force Beaufort ?',
      options: ['Force 4', 'Force 5', 'Force 6', 'Force 7'],
      correct: [2],
      explication: 'La force 6 (vent frais) couvre 22 à 27 nœuds. La force 5 s’arrête à 21 nœuds ; la force 7 commence à 28 nœuds.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q011', type: 'association', lecon: 'meteo-beaufort', theme: 'meteo', difficulte: 2, examen: false,
      enonce: 'Associez chaque force Beaufort à son nom.',
      paires: [
        ['Force 4', 'Jolie brise'],
        ['Force 6', 'Vent frais'],
        ['Force 7', 'Grand frais'],
        ['Force 8', 'Coup de vent'],
        ['Force 12', 'Ouragan']
      ],
      explication: 'Ces noms figurent dans les bulletins : retenir que « frais » commence à 6 et « coup de vent » à 8 permet de juger d’un coup d’œil.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q012', type: 'choix', lecon: 'meteo-beaufort', theme: 'meteo', difficulte: 1, examen: true,
      enonce: 'Le bulletin annonce un vent de nord-ouest. Que cela signifie-t-il ?',
      options: ['Le vent vient du nord-ouest', 'Le vent souffle vers le nord-ouest', 'Le vent tourne autour du nord-ouest sans direction fixe'],
      correct: [0],
      explication: 'Par convention, on désigne le vent par la direction d’où il vient. Un vent de nord-ouest souffle donc vers le sud-est.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q013', type: 'choix', lecon: 'meteo-beaufort', theme: 'meteo', difficulte: 2, examen: true,
      enonce: 'Le bulletin annonce « force 5, rafales ». Comment le comprenez-vous ?',
      options: ['Le vent moyen est de force 5, et des pointes plus fortes sont à prévoir', 'Le vent ne dépassera jamais 21 nœuds', 'Les rafales seront plus faibles que le vent moyen'],
      correct: [0],
      explication: 'Les forces Beaufort sont des vents moyens. Les rafales sont des pointes plus fortes, qui peuvent dépasser nettement la valeur moyenne ; elles ne sont jamais plus faibles que le vent moyen.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q014', type: 'choix', lecon: 'meteo-beaufort', theme: 'meteo', difficulte: 3, examen: true,
      enonce: 'Le vent moyen prévu est de 20 nœuds. D’après Météo-France, quelle valeur peuvent atteindre les rafales ?',
      options: ['Environ 20 nœuds, pas plus', 'Environ 28 à 30 nœuds', 'Environ 60 nœuds'],
      correct: [1],
      explication: 'Les rafales peuvent être 40 à 50 % plus fortes que le vent moyen : 20 nœuds × 1,4 à 1,5 donnent 28 à 30 nœuds. Rester à 20 nœuds ignore les rafales ; 60 nœuds serait un triplement, sans rapport avec la règle.',
      sources: ['weatherGuide'], reference: 'Guide marine, note du tableau Beaufort'
    },
    {
      id: 'meteo-q015', type: 'visuel', lecon: 'meteo-beaufort', theme: 'meteo', difficulte: 2, examen: true,
      enonce: 'Sur l’échelle de Beaufort, à partir de quelle force parle-t-on de « tempête » ?',
      visuel: 'meteo/beaufort?masque',
      options: ['Force 8', 'Force 10', 'Force 12'],
      correct: [1],
      explication: 'La tempête correspond à la force 10 (48 à 55 nœuds). La force 8 est un coup de vent ; la force 12, un ouragan.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q016', type: 'multi', lecon: 'meteo-beaufort', theme: 'meteo', difficulte: 2, examen: true,
      enonce: 'Quelles affirmations sur l’échelle de Beaufort sont exactes ? Plusieurs réponses possibles.',
      options: ['Elle va de la force 0 à la force 12', 'Elle repose sur la vitesse moyenne du vent', 'La force 6 s’appelle « vent frais »', 'La force 3 est déjà un coup de vent'],
      correct: [0, 1, 2],
      explication: 'L’échelle compte 13 forces, de 0 à 12, fondées sur le vent moyen ; la force 6 est le vent frais. La force 3 est une petite brise (7 à 10 nœuds) : le coup de vent commence à la force 8.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    // — État de la mer et visibilité —
    {
      id: 'meteo-q017', type: 'choix', lecon: 'meteo-mer-visibilite', theme: 'meteo', difficulte: 1, examen: true,
      enonce: 'Dans un bulletin marin, une mer « agitée » correspond à des vagues de quelle hauteur ?',
      options: ['0,1 à 0,5 m', '1,25 à 2,5 m', 'Plus de 6 m'],
      correct: [1],
      explication: 'Mer agitée : 1,25 à 2,5 m. De 0,1 à 0,5 m, la mer est « belle » ; au-delà de 6 m, elle est « grosse » ou plus.',
      sources: ['weatherGuide'], reference: 'Guide marine, tableau de l’état de la mer'
    },
    {
      id: 'meteo-q018', type: 'association', lecon: 'meteo-mer-visibilite', theme: 'meteo', difficulte: 2, examen: false,
      enonce: 'Associez chaque état de la mer à la hauteur des vagues.',
      paires: [
        ['Belle', '0,1 à 0,5 m'],
        ['Peu agitée', '0,5 à 1,25 m'],
        ['Agitée', '1,25 à 2,5 m'],
        ['Forte', '2,5 à 4 m'],
        ['Grosse', '6 à 9 m']
      ],
      explication: 'Ces termes sont ceux des bulletins de Météo-France : « peu agitée » reste maniable par un bateau adapté, « agitée » déjà beaucoup moins pour un petit bateau.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q019', type: 'choix', lecon: 'meteo-mer-visibilite', theme: 'meteo', difficulte: 2, examen: true,
      enonce: 'Quelle est la différence entre la houle et la mer du vent ?',
      options: ['La mer du vent est levée par le vent local ; la houle vient d’un vent qui a soufflé ailleurs ou plus tôt', 'La houle est produite par la marée montante', 'Il n’y a aucune différence, ce sont deux mots pour la même chose'],
      correct: [0],
      explication: 'La mer du vent naît du vent qui souffle sur place. La houle s’est formée loin ou plus tôt et se propage en longues ondulations, parfois par temps calme. La marée n’en est pas la cause.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q020', type: 'choix', lecon: 'meteo-mer-visibilite', theme: 'meteo', difficulte: 3, examen: true,
      enonce: 'Le bulletin annonce une visibilité « mauvaise ». Jusqu’à quelle distance voyez-vous à peu près ?',
      options: ['Moins de 0,5 mille', 'Entre 0,5 et 2 milles', 'Entre 2 et 5 milles'],
      correct: [1],
      explication: 'Visibilité mauvaise : de 0,5 à 2 milles. En dessous de 0,5 mille, elle est « très mauvaise » (brume ou brouillard) ; de 2 à 5 milles, elle est « moyenne ».',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q021', type: 'choix', lecon: 'meteo-mer-visibilite', theme: 'meteo', difficulte: 3, examen: true,
      enonce: 'Votre bateau est de catégorie de conception C. Le bulletin annonce un vent de force 7 et une mer forte. Que retenez-vous ?',
      options: ['Ces conditions dépassent celles pour lesquelles le bateau est conçu : je ne sors pas', 'La catégorie C permet de sortir jusqu’à force 8', 'La catégorie de conception ne concerne que la vitesse du bateau'],
      correct: [0],
      explication: 'La catégorie C correspond à un vent jusqu’à force 6 et à des vagues jusqu’à 2 m. Force 7 et mer forte (2,5 à 4 m) dépassent ces limites. La force 8 relève de la catégorie B ; la catégorie porte sur le vent et les vagues, pas sur la vitesse.',
      sources: ['design', 'weatherGuide'], reference: 'Directive 2013/53/UE, annexe I.A.1'
    },
    {
      id: 'meteo-q022', type: 'multi', lecon: 'meteo-mer-visibilite', theme: 'visibilite-restreinte', difficulte: 2, examen: true,
      enonce: 'La brume tombe pendant votre sortie. Quelles précautions prenez-vous ? Plusieurs réponses possibles.',
      options: ['Réduire la vitesse', 'Allumer les feux de navigation', 'Émettre les signaux sonores de brume adaptés à votre bateau', 'Accélérer pour sortir plus vite de la brume'],
      correct: [0, 1, 2],
      explication: 'Par visibilité réduite, le RIPAM impose une vitesse de sécurité, les feux de navigation et des signaux sonores. Accélérer réduit votre temps de réaction alors que vous voyez mal : c’est l’inverse de ce qu’il faut faire.',
      sources: ['ripam'], reference: 'RIPAM, règles 19, 20 et 35'
    },
    {
      id: 'meteo-q023', type: 'association', lecon: 'meteo-mer-visibilite', theme: 'meteo', difficulte: 3, examen: false,
      enonce: 'Associez chaque terme de visibilité du bulletin à la distance correspondante.',
      paires: [
        ['Bonne', 'Plus de 5 milles'],
        ['Moyenne', 'De 2 à 5 milles'],
        ['Mauvaise', 'De 0,5 à 2 milles'],
        ['Très mauvaise', 'Moins de 0,5 mille']
      ],
      explication: 'Ces seuils sont ceux du guide marine de Météo-France. Sous 2 milles, une petite embarcation devient difficile à voir pour les autres navires.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    // — Brises, dépressions, fronts —
    {
      id: 'meteo-q024', type: 'visuel', lecon: 'meteo-phenomenes', theme: 'meteo', difficulte: 1, examen: true,
      enonce: 'Par une belle journée d’été, dans quel sens souffle en général la brise thermique l’après-midi ?',
      visuel: 'meteo/brises?masque',
      options: ['De la mer vers la terre', 'De la terre vers la mer', 'Toujours parallèlement à la côte'],
      correct: [0],
      explication: 'L’après-midi, la terre est plus chaude que la mer : l’air monte au-dessus de la terre et la brise de mer souffle de la mer vers la terre. La brise de terre, en sens inverse, s’établit la nuit.',
      sources: ['weatherGuide', 'weatherSea'], reference: 'Météo-France, guide de la météo marine ; Météo-France, « Météo-France et la mer »'
    },
    {
      id: 'meteo-q025', type: 'choix', lecon: 'meteo-phenomenes', theme: 'meteo', difficulte: 2, examen: true,
      enonce: 'À quel moment de la journée la brise de terre souffle-t-elle surtout ?',
      options: ['La nuit et au petit matin', 'En début d’après-midi', 'Seulement en hiver, à midi'],
      correct: [0],
      explication: 'La nuit, la terre se refroidit plus vite que la mer : la brise de terre souffle alors vers la mer, jusqu’au petit matin. L’après-midi, c’est au contraire la brise de mer.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q026', type: 'visuel', lecon: 'meteo-phenomenes', theme: 'meteo', difficulte: 2, examen: true,
      enonce: 'Dans l’hémisphère nord, comment le vent tourne-t-il autour d’une dépression ?',
      visuel: 'meteo/depression?masque',
      options: ['Dans le sens inverse des aiguilles d’une montre', 'Dans le sens des aiguilles d’une montre', 'Il ne tourne pas : il va tout droit vers le centre'],
      correct: [0],
      explication: 'Dans l’hémisphère nord, le vent tourne autour d’une dépression dans le sens inverse des aiguilles d’une montre, en rentrant légèrement vers le centre. Le sens des aiguilles d’une montre est celui de l’anticyclone.',
      sources: ['weatherSea'], reference: 'Météo-France, « Météo-France et la mer »'
    },
    {
      id: 'meteo-q027', type: 'choix', lecon: 'meteo-phenomenes', theme: 'meteo', difficulte: 3, examen: true,
      enonce: 'Sur une carte météo, que signalent des isobares très serrées ?',
      options: ['Un vent fort', 'Un vent faible', 'Un brouillard épais'],
      correct: [0],
      explication: 'Les isobares relient les points de même pression. Plus elles sont serrées, plus la pression varie vite sur une courte distance et plus le vent est fort. Des isobares espacées annoncent un vent faible ; elles ne renseignent pas directement sur le brouillard.',
      sources: ['weatherSea'], reference: 'Météo-France, « Météo-France et la mer »'
    },
    {
      id: 'meteo-q028', type: 'choix', lecon: 'meteo-phenomenes', theme: 'meteo', difficulte: 3, examen: true,
      enonce: 'Qu’accompagne souvent le passage d’un front froid ?',
      options: ['Des grains, un renforcement du vent puis un changement de sa direction', 'Un calme plat durable', 'Une mer qui devient toujours plate'],
      correct: [0],
      explication: 'Un front froid amène souvent un ciel sombre, des averses, des grains, un vent qui forcit brusquement puis tourne. Il ne s’accompagne pas d’un calme durable, et la mer a plutôt tendance à se creuser.',
      sources: ['weatherSea', 'weatherGuide'], reference: 'Météo-France, « Météo-France et la mer » ; Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q029', type: 'choix', lecon: 'meteo-phenomenes', theme: 'meteo', difficulte: 3, examen: false,
      enonce: 'Dans l’hémisphère nord, vous tournez le dos au vent. Où se trouve la dépression ?',
      options: ['Sur votre gauche', 'Sur votre droite', 'Juste derrière vous'],
      correct: [0],
      explication: 'C’est la règle de Buys-Ballot : dos au vent, dans l’hémisphère nord, la dépression est sur la gauche (un peu en avant). Elle découle de la rotation du vent autour des dépressions, dans le sens inverse des aiguilles d’une montre.',
      sources: ['weatherSea'], reference: 'Météo-France, « Météo-France et la mer »'
    },
    // — Décider —
    {
      id: 'meteo-q030', type: 'choix', lecon: 'meteo-decision', theme: 'meteo', difficulte: 1, examen: true,
      enonce: 'La météo est incertaine et vous hésitez à sortir. Quelle est la bonne attitude ?',
      options: ['Reporter, ou choisir une sortie courte près d’un abri', 'Partir quand même et aviser sur place', 'Aller plus loin au large, où le temps est souvent meilleur'],
      correct: [0],
      explication: 'Dans le doute, on réduit le risque : report, ou sortie courte à proximité d’un abri. « Aviser sur place » vous expose à une dégradation loin du port, et le large n’est pas plus sûr que la côte.',
      sources: ['weatherGuide', 'safety'], reference: 'Météo-France, guide de la météo marine ; Division 240'
    },
    {
      id: 'meteo-q031', type: 'multi', lecon: 'meteo-decision', theme: 'meteo', difficulte: 2, examen: true,
      enonce: 'Que comparez-vous avant de décider de sortir ? Plusieurs réponses possibles.',
      options: ['La force du vent et des rafales prévues, retour compris', 'L’état de la mer annoncé', 'La catégorie de conception du bateau et l’expérience de l’équipage', 'La couleur de la coque'],
      correct: [0, 1, 2],
      explication: 'La décision repose sur la météo (vent, rafales, mer, évolution) confrontée aux limites du bateau et de l’équipage. La couleur de la coque n’a aucun rapport avec la sécurité de la sortie.',
      sources: ['weatherGuide', 'design'], reference: 'Météo-France, guide de la météo marine ; Directive 2013/53/UE, annexe I, partie A, point 1 (catégories de conception)'
    },
    {
      id: 'meteo-q032', type: 'choix', lecon: 'meteo-decision', theme: 'meteo', difficulte: 2, examen: true,
      enonce: 'Le vent souffle de la terre vers la mer. Près de la plage, la mer est plate. Quel est le piège ?',
      options: ['Au large, la mer se creuse et, en cas de panne, le vent vous éloigne de la côte', 'Il n’y en a pas : un vent de terre rend toujours la mer calme', 'Le vent de terre faiblit toujours quand on s’éloigne'],
      correct: [0],
      explication: 'Abrité par la terre, le plan d’eau paraît calme près du bord. Plus loin, le vent a de la place pour lever la mer, et un bateau en panne dérive vers le large. Rien ne garantit que ce vent faiblisse en s’éloignant.',
      sources: ['weatherGuide'], reference: 'Météo-France, guide de la météo marine'
    },
    {
      id: 'meteo-q033', type: 'choix', lecon: 'meteo-mer-visibilite', theme: 'meteo', difficulte: 3, examen: true,
      enonce: 'Près d’une pointe, le courant de marée porte contre le vent. Que devient la mer ?',
      options: ['Plus courte et plus creuse', 'Plus calme', 'Elle ne change pas'],
      correct: [0],
      explication: 'Quand le courant s’oppose au vent, les vagues se raccourcissent et se creusent, parfois brutalement. Quand ils vont dans le même sens, la mer s’allonge.',
      sources: ['weatherGuide', 'tides'], reference: 'Météo-France, guide de la météo marine ; Shom, horaires et hauteurs des marées'
    },
    {
      id: 'meteo-q034', type: 'scenario', lecon: 'meteo-decision', theme: 'meteo', difficulte: 2, examen: false,
      enonce: 'Préparer la sortie du dimanche.',
      contexte: 'Vous possédez un bateau à moteur de 5,50 m, catégorie de conception C. Vous voulez emmener deux amis à une plage située à 4 milles. Le bulletin côte du matin annonce : « Ouest 3 à 4, fraîchissant 6 l’après-midi, rafales 30 nœuds. Mer peu agitée devenant agitée. Visibilité bonne. »',
      etapes: [
        { enonce: 'À quoi correspondent des rafales de 30 nœuds, comparées à l’échelle de Beaufort ?', options: ['Des pointes à la vitesse d’un vent moyen de force 7 (grand frais)', 'Des pointes à la vitesse d’un vent moyen de force 4 (jolie brise)', 'Des pointes à la vitesse d’un vent moyen de force 10 (tempête)'], correct: [0], explication: '30 nœuds, c’est la vitesse d’un vent moyen de force 7 (28 à 33 nœuds) : ces rafales dépassent nettement le vent frais annoncé. L’échelle de Beaufort, elle, décrit le vent moyen.' },
        { enonce: 'Quelle décision est la plus raisonnable ?', options: ['Partir tôt et rentrer avant le renforcement de l’après-midi, ou reporter', 'Partir après le déjeuner pour profiter du soleil', 'Partir et décider sur place selon la mer'], correct: [0], explication: 'Le matin est maniable ; l’après-midi atteint la limite de conception d’un bateau de catégorie C (force 6, vagues de 2 m). On organise la sortie pour rentrer avant.' },
        { enonce: 'Avant de partir, que faites-vous encore ?', options: ['Je préviens un proche de ma destination et de mon heure de retour', 'Rien, la météo est bonne le matin', 'Je coupe la VHF pour économiser la batterie'], correct: [0], explication: 'Un proche informé pourra donner l’alerte en cas de retard. La VHF reste allumée pour entendre les bulletins et les appels.' }
      ],
      explication: 'Une bonne décision tient compte de l’évolution annoncée et des rafales, pas seulement de la météo du départ.',
      sources: ['weatherGuide', 'design', 'rescue'], reference: 'Météo-France, guide de la météo marine ; Directive 2013/53/UE, annexe I, partie A, point 1 (catégories de conception) ; Ministère chargé de la Mer, guide « Loisirs nautiques en mer »'
    },
    {
      id: 'meteo-q035', type: 'scenario', lecon: 'meteo-decision', theme: 'meteo', difficulte: 3, examen: false,
      enonce: 'Le ciel noircit pendant la balade.',
      contexte: 'Vous êtes à 3 milles de votre port, avec deux passagers. Un gros nuage noir arrive de l’ouest, le vent forcit, des moutons apparaissent. Une petite crique abritée est à 1 mille, votre port à 3 milles face au vent.',
      etapes: [
        { enonce: 'Quelle est la première chose à faire à bord ?', options: ['Faire porter les gilets à tout le monde et réduire la vitesse', 'Accélérer au maximum vers le port', 'Continuer la balade pour voir si ça passe'], correct: [0], explication: 'Gilets portés et vitesse adaptée protègent l’équipage et le bateau avant même de choisir la route.' },
        { enonce: 'Où allez-vous ?', options: ['Vers l’abri le plus proche que je peux atteindre en sécurité', 'Toujours vers mon port de départ, quoi qu’il arrive', 'Au large pour avoir de l’eau à courir'], correct: [0], explication: 'L’abri le plus proche et accessible réduit le temps passé dans le mauvais temps. Le port de départ n’est pas une obligation.' },
        { enonce: 'Comment vous informez-vous de l’évolution ?', options: ['J’écoute les bulletins à la VHF', 'J’attends de voir le ciel', 'Je regarde une ancienne capture d’écran de la météo'], correct: [0], explication: 'Les CROSS diffusent les bulletins et les BMS : c’est l’information la plus récente disponible en mer.' }
      ],
      explication: 'Face à une dégradation : protéger l’équipage, rejoindre un abri proche, s’informer, et appeler le CROSS si la situation devient difficile.',
      sources: ['weatherGuide', 'safety', 'vhf'], reference: 'Météo-France, guide de la météo marine ; Division 240 ; ANFR, manuel de préparation du CRR'
    }
  ]
};

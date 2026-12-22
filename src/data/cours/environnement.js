// Module 11 · Environnement et pêche de loisir. Contenu original (Mission 2b · Pédagogie), vérifié le 21/12/2026
// sur la brochure « Les écogestes en mer » du ministère (environment, texte lu le 21/12/2026), le code rural et de la
// pêche maritime, art. R921-83 à R921-93 (fishingLaw, via faits-cles.md), la page « Pêche de loisir en mer »
// mise à jour le 30/09/2026 (fishing, fishingFlyer), le code du tourisme, art. L341-13-1 (sewage, rédaction non relue)
// et le communiqué du 26/11/2026 (reform2027 : herbiers, mouillage responsable).
export default {
  id: 'environnement',
  titre: 'Protéger la mer, pêcher juste',
  resume: 'Ne rien rejeter, entretenir son bateau proprement, mouiller sans abîmer les fonds et pêcher dans les règles.',
  lecons: [
    {
      id: 'environnement-rejets',
      titre: 'Ne rien rejeter : déchets, carburant, eaux usées',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Savoir quoi faire de ses déchets à bord.',
        'Éviter les pollutions par hydrocarbures.',
        'Distinguer eaux grises et eaux noires, et savoir où les vidanger.'
      ],
      intro: 'Un sac plastique emporté par le vent, une tache de carburant, une chasse d’eau au mouillage : pris un par un, ces gestes paraissent minimes. Multipliés par des milliers de bateaux, ils abîment la mer que l’on vient chercher.',
      blocs: [
        { type: 'texte', titre: 'Les déchets restent à bord', texte: 'Rien ne se jette par-dessus bord : ni emballage, ni mégot, ni ligne de pêche. Les déchets sont gardés à bord, dans un sac fermé ou une caisse, et **déposés au port** dans les conteneurs prévus. Les plastiques se fragmentent, accumulent des polluants et sont avalés par les poissons et les oiseaux. Utilisez un cendrier de poche, et attachez ce que le vent pourrait emporter.' },
        { type: 'texte', titre: 'Le carburant', texte: 'Faites le plein **doucement**, sans faire déborder le réservoir. Gardez à portée un chiffon ou un absorbant. Si du carburant se répand sur le pont, **ne le dispersez jamais avec un détergent** : il finirait à l’eau, plus nocif encore. Rejeter en mer des substances nuisibles à la faune et à la flore est un **délit** puni par le code de l’environnement.' },
        { type: 'texte', titre: 'Eaux grises et eaux noires', texte: 'Les [[Eaux grises]] viennent de la vaisselle et de la douche ; les [[Eaux noires]], des toilettes. Les eaux noires contiennent des germes qui contaminent les plages et les coquillages. Les bateaux équipés de toilettes **construits après le 1er janvier 2008** doivent disposer d’un dispositif de stockage ou de traitement des eaux noires pour accéder aux ports et aux zones de mouillage. Les cuves se vident **dans les installations de pompage des ports**. Au mouillage près des côtes, évitez d’utiliser les toilettes du bord et préférez les sanitaires du port.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Fin de pique-nique au mouillage : restes de repas, bouteilles, emballages. Un équipier propose de jeter les épluchures à l’eau « puisque c’est biodégradable ».', question: 'Que répondez-vous ?', reponse: 'Tout repart au port. Les restes alimentaires ne disparaissent pas aussitôt, attirent les nuisibles et s’accumulent dans les criques fréquentées. Un sac poubelle à bord règle la question.' },
        { type: 'astuce', texte: 'Embarquez moins d’emballages : gourdes plutôt que petites bouteilles, boîtes réutilisables. Moins on embarque, moins on risque d’en perdre.' },
        { type: 'attention', texte: 'Un bidon d’huile ou de carburant mal fermé dans un coffre peut fuir vers la cale, puis être pompé à la mer. Vérifiez vos fonds de cale avant d’actionner la pompe.' }
      ],
      pointsCles: [
        'Aucun déchet par-dessus bord : on les rapporte au port.',
        'Plein prudent ; jamais de détergent sur une tache de carburant.',
        'Eaux grises = vaisselle et douche ; eaux noires = toilettes.',
        'Bateaux à toilettes construits après le 01/01/2008 : stockage ou traitement des eaux noires ; vidange au port.'
      ],
      termes: ['Eaux grises', 'Eaux noires'],
      themes: ['environnement-rejets'],
      sources: ['environment', 'sewage']
    },
    {
      id: 'environnement-carenage',
      titre: 'Entretenir son bateau proprement',
      duree: 5,
      niveau: 1,
      objectifs: [
        'Savoir ce qu’est un antifouling et pourquoi il pollue.',
        'Connaître l’obligation de caréner sur une aire équipée.',
        'Choisir des produits d’entretien adaptés.'
      ],
      intro: 'Une coque qui reste à l’eau se couvre d’algues et de coquillages. Pour l’en protéger, on utilise des peintures souvent toxiques, et pour la nettoyer, on la gratte et on la lave. Ces gestes d’entretien se font dans des lieux prévus pour cela.',
      blocs: [
        { type: 'texte', titre: 'L’antifouling', texte: 'L’[[Antifouling]], ou peinture antisalissure, empêche les organismes marins de se fixer sur la coque. Pour cela, il libère des substances **toxiques pour le milieu**. On n’utilise que des produits **autorisés**, en respectant la notice, et l’on préfère, quand c’est possible, un **nettoyage mécanique** de la coque.' },
        { type: 'texte', titre: 'Le carénage', texte: 'Le [[Carénage]] consiste à sortir le bateau de l’eau pour nettoyer et repeindre sa coque. Les eaux de lavage chargées de peinture et de produits doivent être récupérées : on carène **obligatoirement sur une [[Aire de carénage]]** équipée pour les collecter et les traiter. Jamais sur une plage, une cale de mise à l’eau ou à flot.' },
        { type: 'texte', titre: 'Les produits d’entretien', texte: 'Pour laver le bateau, l’**eau claire** suffit souvent. Si un produit est nécessaire, choisissez-le **biodégradable et sans chlore**. Les moteurs récents, conformes aux normes d’émissions, polluent moins.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Au printemps, vous voulez repeindre la coque de votre bateau sur remorque. Plutôt que de le faire dans votre jardin près d’un ruisseau, vous réservez un créneau sur l’aire de carénage du port : les eaux de lavage y sont récupérées et traitées.' },
        { type: 'attention', texte: 'Gratter une coque au mouillage, dans une crique, rejette directement à l’eau les écailles de peinture et leurs toxiques.' }
      ],
      pointsCles: [
        'L’antifouling est toxique : produits autorisés, dose de la notice, nettoyage mécanique quand c’est possible.',
        'Carénage obligatoirement sur une aire équipée.',
        'Lavage à l’eau claire ou produits biodégradables sans chlore.'
      ],
      termes: ['Antifouling', 'Carénage', 'Aire de carénage'],
      themes: ['environnement-rejets'],
      sources: ['environment']
    },
    {
      id: 'environnement-milieu',
      titre: 'Herbiers, mouillage et faune marine',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Reconnaître l’importance des herbiers de posidonies et de zostères.',
        'Mouiller sans abîmer les fonds.',
        'Observer la faune sans la déranger.'
      ],
      intro: 'Sous un mouillage tranquille se cachent parfois de véritables prairies sous-marines. Une ancre qui laboure le fond peut détruire en quelques minutes ce qui a mis des décennies à pousser. Les nouvelles questions d’examen annoncées pour 2027 insistent sur ce point.',
      blocs: [
        { type: 'texte', titre: 'Les herbiers', texte: 'Un [[Herbier]] est une prairie de plantes marines à fleurs, qui poussent sur les fonds de sable. En Méditerranée, ce sont les [[Posidonie|posidonies]] ; en Atlantique et en Manche, les [[Zostère|zostères]]. Ces herbiers abritent et nourrissent de nombreuses espèces, en particulier les jeunes poissons, et ils poussent très lentement. Une ancre et sa chaîne qui raclent le fond les arrachent.' },
        { type: 'visuel', cle: 'environnement/mouillage-herbier', legende: 'À gauche, l’ancre repose sur une tache de sable ; à droite, l’ancre et la chaîne arrachent l’herbier.' },
        { type: 'texte', titre: 'Mouiller sans abîmer', texte: '- Vérifiez d’abord que le [[Mouillage]] n’est pas dans une **zone protégée** ou interdite au mouillage.\n- Choisissez une **tache de sable**, claire, plutôt que l’herbier, plus sombre.\n- Faites descendre l’[[Ancre]] doucement et **évitez de la traîner** sur le fond.\n- Quand il en existe, préférez un [[Corps-mort]] ou une bouée d’amarrage.\n- En remontant l’ancre, rincez-la : vous évitez de transporter des espèces invasives d’un site à l’autre.' },
        { type: 'texte', titre: 'La faune', texte: 'Dauphins, phoques, tortues et oiseaux marins sont sensibles au dérangement. **Naviguez à distance**, ne les **poursuivez** pas, ne **coupez** pas leur trajectoire, réduisez votre vitesse et ne cherchez jamais à les toucher ou à les nourrir. Évitez de débarquer sur les îlots où nichent les oiseaux, surtout au printemps.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Un groupe de dauphins apparaît à 200 m de votre bateau. Vos passagers voudraient s’approcher pour les filmer.', question: 'Que faites-vous ?', reponse: 'Vous réduisez la vitesse et gardez votre route ou vous vous écartez. Vous ne les poursuivez pas et ne coupez pas leur trajectoire. S’ils viennent d’eux-mêmes, vous les laissez faire, moteur au ralenti, sans changer brusquement de cap.' },
        { type: 'astuce', texte: 'Vue de la surface, une tache **claire** est souvent du sable ; une tache **sombre**, de l’herbier ou de la roche. Mouillez dans le clair.' },
        { type: 'attention', texte: 'Des zones d’interdiction de mouillage existent, notamment pour protéger les herbiers. Elles sont fixées localement : renseignez-vous auprès de la préfecture maritime ou de la capitainerie.' }
      ],
      pointsCles: [
        'Posidonies en Méditerranée, zostères en Atlantique et Manche : des herbiers fragiles et précieux.',
        'Mouiller sur le sable, sans traîner l’ancre ; préférer un corps-mort quand il existe.',
        'Vérifier les zones protégées et les interdictions locales de mouillage.',
        'Faune : distance, pas de poursuite, pas de contact.'
      ],
      termes: ['Herbier', 'Posidonie', 'Zostère', 'Corps-mort'],
      themes: ['environnement-milieu'],
      sources: ['environment', 'reform2027']
    },
    {
      id: 'environnement-peche',
      titre: 'La pêche de loisir',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Connaître les règles de base de la pêche de loisir en mer.',
        'Savoir ce qu’impliquent les tailles minimales et le marquage des captures.',
        'Connaître les règles de la pêche sous-marine et l’enregistrement des pêcheurs.'
      ],
      intro: 'Une ligne de traîne derrière le bateau, quelques maquereaux pour le dîner : la pêche de loisir fait partie du plaisir de la mer. Elle obéit à des règles simples, qui protègent les poissons et les pêcheurs professionnels.',
      blocs: [
        { type: 'texte', titre: 'Pour sa table, jamais pour la vente', texte: 'Le produit de la pêche de loisir est réservé à la **consommation du pêcheur et de sa famille**. Il est **interdit de le vendre**, et aussi de le colporter, de l’exposer à la vente ou de l’acheter en connaissance de cause. Ne pêchez que ce que vous consommerez.' },
        { type: 'texte', titre: 'Tailles minimales', texte: 'Chaque espèce a une [[Taille minimale de capture]], la même que pour les professionnels ou plus stricte. Un poisson trop petit n’a pas encore pu se reproduire : on le **remet à l’eau**. Les tailles sont fixées par arrêté ; le ministère en publie la liste et des réglettes de mesure existent.' },
        { type: 'texte', titre: 'Le marquage des captures', texte: 'Pour empêcher la vente illégale, **certaines espèces** doivent être marquées dès leur capture : on coupe la **partie inférieure de la nageoire de la queue** (la nageoire caudale). C’est le [[Marquage des captures]]. Il s’applique quel que soit le type de pêche de loisir : à pied, du bord, sous-marine ou embarquée.' },
        { type: 'visuel', cle: 'peche/marquage', legende: 'Marquage d’une capture : la partie inférieure de la nageoire caudale est coupée.' },
        { type: 'texte', titre: 'Le matériel à bord', texte: 'Le matériel est limité. Par exemple, à bord d’un bateau de plaisance, **12 hameçons au maximum** pour l’ensemble des lignes (un leurre compte comme un hameçon), **2 casiers** au plus. Les filets sont très encadrés et souvent interdits : renseignez-vous avant d’en embarquer.' },
        { type: 'texte', titre: 'La pêche sous-marine', texte: 'Elle se pratique **en apnée**, **sans bouteille** de plongée, **pas de nuit**, sans éclairage, et le **fusil-harpon est interdit avant 16 ans**. Le chasseur signale sa présence par une **bouée** surmontée du [[Pavillon de plongée]] rouge à diagonale blanche (ou une bouée de couleur vive, selon les arrêtés).' },
        { type: 'texte', titre: 'S’enregistrer et déclarer', texte: 'Depuis le **12 février 2026**, les pêcheurs de loisir de **16 ans et plus** qui visent certaines espèces listées doivent s’**enregistrer**, sur l’application [[RecFishing]] ou le site du ministère (enregistrement valable 12 mois), et **déclarer leurs captures** de ces espèces le jour même. La liste des espèces figure sur le site du ministère.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Belle journée : vous avez pris une douzaine de bars. Un restaurateur du port vous propose de vous en acheter quelques-uns.', question: 'Que répondez-vous ?', reponse: 'Non : la vente du produit de la pêche de loisir est interdite, et lui n’a pas le droit de l’acheter. Vérifiez aussi que chaque bar atteint la taille minimale, qu’il est marqué si l’espèce est concernée, et que vous avez déclaré vos captures si le bar figure dans la liste des espèces soumises à déclaration.' },
        { type: 'attention', texte: 'Les règles de pêche varient selon les espèces, les zones et les saisons (périodes de fermeture, quotas, zones interdites). Consultez la page « pêche de loisir » du ministère et la réglementation locale avant chaque saison.' }
      ],
      pointsCles: [
        'Vente interdite : la pêche de loisir est réservée à la consommation familiale.',
        'Taille minimale : un poisson trop petit est remis à l’eau.',
        'Marquage : lobe inférieur de la nageoire caudale coupé, pour les espèces concernées.',
        'Pêche sous-marine : apnée, de jour, fusil-harpon à partir de 16 ans.',
        'Depuis le 12/02/2026 : enregistrement et déclaration pour certaines espèces (16 ans et plus).'
      ],
      termes: ['Taille minimale de capture', 'Marquage des captures', 'RecFishing'],
      themes: ['environnement-peche'],
      sources: ['fishing', 'fishingLaw', 'fishingFlyer', 'environment']
    }
  ],
  questions: [
    // — Rejets —
    {
      id: 'environnement-q001', type: 'choix', lecon: 'environnement-rejets', theme: 'environnement-rejets', difficulte: 1, examen: true,
      enonce: 'Que faites-vous des déchets produits pendant votre sortie ?',
      options: ['Je les garde à bord et je les dépose dans les conteneurs du port', 'Je jette à l’eau ceux qui sont biodégradables', 'Je les brûle à bord'],
      correct: [0],
      explication: 'Tous les déchets sont rapportés au port. Même les déchets dits biodégradables ne disparaissent pas aussitôt en mer ; brûler à bord est dangereux et polluant.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q002', type: 'choix', lecon: 'environnement-rejets', theme: 'environnement-rejets', difficulte: 1, examen: true,
      enonce: 'À bord, que désigne-t-on par « eaux noires » ?',
      options: ['Les eaux des toilettes', 'Les eaux de vaisselle et de douche', 'L’eau de mer qui entre dans la cale'],
      correct: [0],
      explication: 'Les eaux noires proviennent des toilettes. Les eaux de vaisselle et de douche sont les eaux grises ; l’eau de cale est un autre sujet.',
      sources: ['environment', 'sewage'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer » ; Code du tourisme, art. L341-13-1'
    },
    {
      id: 'environnement-q003', type: 'choix', lecon: 'environnement-rejets', theme: 'environnement-rejets', difficulte: 1, examen: true,
      enonce: 'À bord, que désigne-t-on par « eaux grises » ?',
      options: ['Les eaux de vaisselle et de douche', 'Les eaux des toilettes', 'Le mélange d’huile et d’eau du moteur'],
      correct: [0],
      explication: 'Les eaux grises sont les eaux de vaisselle et de toilette (douche, lavabo). Celles des toilettes sont les eaux noires ; les résidus huileux du moteur sont des hydrocarbures.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q004', type: 'choix', lecon: 'environnement-rejets', theme: 'environnement-rejets', difficulte: 2, examen: true,
      enonce: 'Où videz-vous la cuve à eaux noires de votre bateau ?',
      options: ['Dans les installations de pompage prévues au port', 'Au mouillage, dans la baie', 'Dans la bande des 300 m, la nuit'],
      correct: [0],
      explication: 'Les ports disposent d’installations pour pomper les eaux usées. Vider la cuve au mouillage ou près du rivage contamine les eaux de baignade et les coquillages.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q005', type: 'choix', lecon: 'environnement-rejets', theme: 'environnement-rejets', difficulte: 3, examen: true,
      enonce: 'Les bateaux de plaisance équipés de toilettes et construits après le 1er janvier 2008 doivent…',
      options: ['Disposer d’un dispositif de stockage ou de traitement des eaux noires pour accéder aux ports et zones de mouillage', 'N’avoir aucun équipement particulier', 'Rejeter leurs eaux noires uniquement au-delà de 6 milles'],
      correct: [0],
      explication: 'Le code du tourisme impose à ces bateaux un dispositif de stockage ou de traitement des eaux noires pour accéder aux ports, aux zones de mouillage et d’équipements légers. Le code du tourisme vise l’accès aux ports et aux zones de mouillage : il ne prévoit pas de rejet au large comme solution.',
      sources: ['sewage'], reference: 'Code du tourisme, art. L341-13-1'
    },
    {
      id: 'environnement-q006', type: 'choix', lecon: 'environnement-rejets', theme: 'environnement-rejets', difficulte: 2, examen: true,
      enonce: 'Du carburant s’est répandu sur le pont pendant le plein. Que faites-vous ?',
      options: ['Je l’absorbe avec un chiffon ou un absorbant, sans utiliser de détergent', 'Je le disperse avec du liquide vaisselle et je rince par-dessus bord', 'Je le laisse s’évaporer et couler à l’eau'],
      correct: [0],
      explication: 'On récupère le carburant avec un absorbant. Un détergent ne le fait pas disparaître : il le disperse dans l’eau, ce qui est encore plus nocif pour la vie marine.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q007', type: 'multi', lecon: 'environnement-rejets', theme: 'environnement-rejets', difficulte: 2, examen: true,
      enonce: 'Quelles sont de bonnes pratiques pour faire le plein de carburant ? Plusieurs réponses possibles.',
      options: ['Remplir doucement, sans faire déborder', 'Garder à portée de main un chiffon ou un absorbant', 'Ne jamais rincer une tache de carburant avec un détergent par-dessus bord', 'Remplir à ras bord pour gagner en autonomie'],
      correct: [0, 1, 2],
      explication: 'Un plein lent, un absorbant prêt et l’absence de détergent évitent la pollution. Remplir à ras bord fait déborder le carburant, surtout quand il se dilate à la chaleur.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q008', type: 'choix', lecon: 'environnement-rejets', theme: 'environnement-rejets', difficulte: 2, examen: true,
      enonce: 'Jeter ou laisser s’écouler en mer des substances qui nuisent à la faune et à la flore est…',
      options: ['Un délit, puni par le code de l’environnement', 'Toléré pour de petites quantités', 'Autorisé au-delà de 3 milles des côtes'],
      correct: [0],
      explication: 'Le code de l’environnement fait de ces rejets un délit. Ni la quantité ni la distance à la côte ne les rendent licites.',
      sources: ['environment'], reference: 'Code de l’environnement, art. L218-73'
    },
    {
      id: 'environnement-q009', type: 'choix', lecon: 'environnement-rejets', theme: 'environnement-rejets', difficulte: 1, examen: true,
      enonce: 'Un équipier fume à bord. Que fait-il de ses mégots ?',
      options: ['Il les garde dans un cendrier de poche', 'Il les jette à l’eau, ils sont biodégradables', 'Il les écrase sur le pont et les balaie à l’eau'],
      correct: [0],
      explication: 'Les mégots mettent longtemps à se décomposer et contiennent des substances nocives que les animaux peuvent avaler. Ils ne vont jamais à l’eau : un cendrier de poche suffit.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q010', type: 'association', lecon: 'environnement-rejets', theme: 'environnement-rejets', difficulte: 1, examen: false,
      enonce: 'Associez chaque type de rejet à la bonne pratique.',
      paires: [
        ['Eaux noires', 'Cuve vidée aux pompes du port'],
        ['Déchets du repas', 'Rapportés aux conteneurs du port'],
        ['Carburant renversé', 'Récupéré avec un absorbant, sans détergent'],
        ['Mégots', 'Cendrier de poche']
      ],
      explication: 'La règle est toujours la même : rien ne part à la mer, tout se récupère à bord puis au port.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    // — Entretien —
    {
      id: 'environnement-q011', type: 'choix', lecon: 'environnement-carenage', theme: 'environnement-rejets', difficulte: 1, examen: true,
      enonce: 'Où devez-vous caréner votre bateau ?',
      options: ['Sur une aire de carénage équipée pour récupérer les eaux de lavage', 'Sur la plage, à marée basse', 'À flot, au mouillage'],
      correct: [0],
      explication: 'Le carénage se fait obligatoirement sur une aire équipée, qui collecte et traite les eaux chargées de peinture. Sur la plage ou à flot, tout part directement à la mer.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q012', type: 'choix', lecon: 'environnement-carenage', theme: 'environnement-rejets', difficulte: 2, examen: true,
      enonce: 'Qu’est-ce qu’un antifouling ?',
      options: ['Une peinture antisalissure qui empêche algues et coquillages de se fixer sur la coque, toxique pour le milieu', 'Un vernis qui protège le pont des rayons du soleil', 'Un produit qui empêche le carburant de geler'],
      correct: [0],
      explication: 'L’antifouling protège la coque immergée en libérant des substances toxiques pour les organismes marins. Il n’a rien à voir avec un vernis de pont ou un additif de carburant.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q013', type: 'multi', lecon: 'environnement-carenage', theme: 'environnement-rejets', difficulte: 2, examen: true,
      enonce: 'Comment limiter l’impact de l’antifouling sur le milieu ? Plusieurs réponses possibles.',
      options: ['N’utiliser que des produits autorisés, en respectant la notice', 'Préférer le nettoyage mécanique de la coque quand c’est possible', 'Caréner sur une aire équipée', 'Gratter la coque au mouillage dans une crique abritée'],
      correct: [0, 1, 2],
      explication: 'Produits autorisés, nettoyage mécanique et aire de carénage réduisent les rejets. Gratter la coque au mouillage disperse directement la peinture toxique dans l’eau.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q014', type: 'choix', lecon: 'environnement-carenage', theme: 'environnement-rejets', difficulte: 2, examen: true,
      enonce: 'Quel produit choisir pour laver votre bateau ?',
      options: ['De l’eau claire ou, si besoin, un produit biodégradable sans chlore', 'De l’eau de Javel', 'Un dégraissant industriel puissant'],
      correct: [0],
      explication: 'L’eau claire suffit souvent ; sinon, un produit biodégradable et sans chlore. La Javel et les dégraissants industriels finissent à la mer et nuisent à la vie aquatique.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q036', type: 'choix', lecon: 'environnement-carenage', theme: 'environnement-rejets', difficulte: 3, examen: true,
      enonce: 'Votre bateau est sur sa remorque, la coque couverte d’algues. Un ami propose de la gratter et de la repeindre sur la cale de mise à l’eau du port, à marée basse, « puisque le bateau est hors de l’eau ». Que lui répondez-vous ?',
      options: ['Non : écailles de peinture et eaux de lavage partiraient à la mer ; on réserve l’aire de carénage', 'Oui, puisque le bateau est hors de l’eau, rien ne part à la mer', 'Oui, à condition d’utiliser un antifouling autorisé', 'Oui, si l’on rince ensuite la cale à grande eau'],
      correct: [0],
      explication: 'Hors de l’eau ne veut pas dire sans rejet : sur une cale, la marée montante emporte écailles et résidus toxiques. Le carénage se fait sur une aire équipée qui récupère et traite les eaux. Un produit autorisé reste toxique, et rincer la cale envoie justement les résidus à la mer.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer » (carénage)'
    },
    // — Milieu —
    {
      id: 'environnement-q015', type: 'choix', lecon: 'environnement-milieu', theme: 'environnement-milieu', difficulte: 1, examen: true,
      enonce: 'Que sont les posidonies ?',
      options: ['Des plantes marines à fleurs qui forment des herbiers en Méditerranée', 'Des méduses de la Manche', 'Des algues mortes à retirer des plages'],
      correct: [0],
      explication: 'Les posidonies sont des plantes à fleurs qui forment de vastes herbiers sur les fonds de sable méditerranéens. Ce ne sont ni des méduses ni des déchets.',
      sources: ['environment', 'reform2027'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer » ; Ministère chargé de la Mer, réforme de l’épreuve théorique (1er avril 2027)'
    },
    {
      id: 'environnement-q016', type: 'choix', lecon: 'environnement-milieu', theme: 'environnement-milieu', difficulte: 2, examen: true,
      enonce: 'Où trouve-t-on des herbiers de zostères en France métropolitaine ?',
      options: ['En Atlantique et en Manche', 'Seulement en Méditerranée', 'Uniquement dans les ports'],
      correct: [0],
      explication: 'Les zostères forment des herbiers sur les côtes de l’Atlantique et de la Manche ; la Méditerranée abrite surtout les posidonies. On ne les trouve pas seulement dans les ports.',
      sources: ['reform2027', 'environment'], reference: 'Ministère chargé de la Mer, réforme de l’épreuve théorique (1er avril 2027) ; Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q017', type: 'choix', lecon: 'environnement-milieu', theme: 'environnement-milieu', difficulte: 1, examen: true,
      enonce: 'Pour préserver les herbiers, où mouillez-vous votre ancre ?',
      options: ['Sur une tache de sable', 'Au milieu de l’herbier, où l’ancre accroche bien', 'Peu importe, l’ancre ne touche que la surface du fond'],
      correct: [0],
      explication: 'On mouille sur le sable pour épargner les herbiers. L’ancre et la chaîne arrachent les plantes, qui repoussent très lentement.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q018', type: 'multi', lecon: 'environnement-milieu', theme: 'environnement-milieu', difficulte: 2, examen: true,
      enonce: 'Quelles sont de bonnes pratiques au mouillage ? Plusieurs réponses possibles.',
      options: ['Préférer un corps-mort ou une bouée d’amarrage quand il en existe', 'Éviter de traîner l’ancre sur le fond', 'Vérifier que la zone n’est pas protégée ou interdite au mouillage', 'Laisser l’ancre déraper pour qu’elle se recroche plus loin'],
      correct: [0, 1, 2],
      explication: 'Corps-mort, ancre posée sans la traîner et vérification des zones protégées : ce sont les gestes recommandés par le ministère. Une ancre qui dérape laboure le fond et met le bateau en danger.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q019', type: 'choix', lecon: 'environnement-milieu', theme: 'environnement-milieu', difficulte: 1, examen: true,
      enonce: 'Des dauphins apparaissent près de votre bateau. Quelle est la bonne attitude ?',
      options: ['Garder mes distances, réduire la vitesse, ne pas les poursuivre ni couper leur route', 'Les suivre à vive allure pour les filmer', 'Leur lancer de la nourriture pour qu’ils restent'],
      correct: [0],
      explication: 'Les mammifères marins sont protégés et sensibles au dérangement : on les observe à distance, sans les poursuivre ni les nourrir.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q020', type: 'visuel', lecon: 'environnement-milieu', theme: 'environnement-milieu', difficulte: 1, examen: true,
      enonce: 'Sur ce schéma, quel bateau mouille de façon respectueuse du fond ?',
      visuel: 'environnement/mouillage-herbier?masque',
      options: ['Celui dont l’ancre repose sur la tache de sable', 'Celui dont l’ancre et la chaîne sont dans l’herbier', 'Les deux : l’herbier repousse en quelques jours'],
      correct: [0],
      explication: 'L’ancre posée dans le sable épargne l’herbier. La chaîne qui balaie l’herbier arrache des plantes qui mettent des années à repousser.',
      sources: ['environment', 'reform2027'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer » ; Ministère chargé de la Mer, réforme de l’épreuve théorique (1er avril 2027)'
    },
    {
      id: 'environnement-q021', type: 'choix', lecon: 'environnement-milieu', theme: 'environnement-milieu', difficulte: 2, examen: true,
      enonce: 'Pourquoi les herbiers marins sont-ils précieux ?',
      options: ['Ils abritent et nourrissent de nombreuses espèces, en particulier les jeunes poissons', 'Ils n’ont pas de rôle particulier, ce sont des algues comme les autres', 'Ils servent surtout à bien tenir les ancres'],
      correct: [0],
      explication: 'Les herbiers sont des nurseries et des zones d’alimentation pour une grande partie de la vie côtière. Ce ne sont pas des algues ordinaires, et ils ne doivent pas servir de fond d’ancrage.',
      sources: ['environment', 'reform2027'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer » ; Ministère chargé de la Mer, réforme de l’épreuve théorique (1er avril 2027)'
    },
    {
      id: 'environnement-q022', type: 'choix', lecon: 'environnement-milieu', theme: 'environnement-milieu', difficulte: 2, examen: true,
      enonce: 'Au printemps, des oiseaux marins nichent sur un îlot. Que faites-vous ?',
      options: ['Je ne débarque pas et je m’en tiens à distance, sans bruit', 'Je débarque pour voir les nids de près', 'Je fais le tour de l’îlot à vive allure pour les faire s’envoler'],
      correct: [0],
      explication: 'Les zones de nidification sont très sensibles : un débarquement ou un bateau bruyant peut faire abandonner les nids. On reste à distance.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q023', type: 'choix', lecon: 'environnement-milieu', theme: 'environnement-milieu', difficulte: 3, examen: true,
      enonce: 'Pourquoi rincer l’ancre en la remontant à bord ?',
      options: ['Pour éviter de transporter des espèces invasives d’un site à l’autre', 'Pour l’empêcher de rouiller', 'Pour qu’elle accroche mieux au prochain mouillage'],
      correct: [0],
      explication: 'Le ministère recommande ce rinçage pour limiter la propagation d’espèces invasives accrochées à l’ancre ou à la chaîne. La rouille et la tenue au fond ne sont pas en cause.',
      sources: ['environment'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q024', type: 'choix', lecon: 'environnement-milieu', theme: 'environnement-milieu', difficulte: 3, examen: true,
      enonce: 'Vue de la surface, une zone sombre alterne avec des taches claires sur un fond de 5 m en Méditerranée. Où mouillez-vous ?',
      options: ['Dans une tache claire, probablement du sable', 'Dans la zone sombre, probablement un herbier où l’ancre tient mieux', 'N’importe où, la couleur ne veut rien dire'],
      correct: [0],
      explication: 'Les taches claires sont souvent du sable, les zones sombres de l’herbier ou de la roche. Mouiller dans le clair épargne les posidonies.',
      sources: ['environment', 'reform2027'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer » ; Ministère chargé de la Mer, réforme de l’épreuve théorique (1er avril 2027)'
    },
    {
      id: 'environnement-q025', type: 'scenario', lecon: 'environnement-milieu', theme: 'environnement-milieu', difficulte: 2, examen: false,
      enonce: 'Une journée dans une crique méditerranéenne.',
      contexte: 'Vous arrivez dans une crique de Méditerranée pour déjeuner et vous baigner. Le fond alterne taches claires et zones sombres. Deux bouées d’amarrage sont libres au fond de la crique. Le pique-nique est prévu à bord.',
      visuel: 'environnement/mouillage-herbier?masque',
      etapes: [
        { enonce: 'Comment vous arrêtez-vous ?', options: ['Je prends une bouée d’amarrage libre, ou je mouille sur une tache claire de sable', 'Je mouille au plus près de la plage, quel que soit le fond', 'Je laisse le bateau dériver moteur coupé'], correct: [0], explication: 'La bouée d’amarrage évite de toucher le fond ; à défaut, le sable épargne l’herbier.' },
        { enonce: 'Après le repas, que deviennent les restes et les emballages ?', options: ['Ils restent à bord jusqu’aux conteneurs du port', 'Les restes alimentaires vont à l’eau, les emballages au port', 'Tout va à l’eau, la crique est déserte'], correct: [0], explication: 'Rien ne part à la mer : tout est rapporté au port.' },
        { enonce: 'En partant, vous remontez l’ancre d’un ami qui avait mouillé à côté. Que faites-vous ?', options: ['Je la remonte verticalement sans la traîner, et je la rince', 'Je la décroche en tirant fort avec le moteur, en marche avant', 'Je la laisse au fond'], correct: [0], explication: 'Remonter l’ancre à la verticale limite les dégâts sur le fond ; le rinçage évite de transporter des espèces invasives.' }
      ],
      explication: 'Un mouillage responsable : bouée ou sable, rien à la mer, ancre remontée sans labourer le fond.',
      sources: ['environment', 'reform2027'], reference: 'Ministère chargé de la Mer, brochure « Les écogestes en mer » ; Ministère chargé de la Mer, réforme de l’épreuve théorique (1er avril 2027)'
    },
    // — Pêche —
    {
      id: 'environnement-q026', type: 'choix', lecon: 'environnement-peche', theme: 'environnement-peche', difficulte: 1, examen: true,
      enonce: 'Pouvez-vous vendre le poisson pris en pêche de loisir ?',
      options: ['Non, jamais : il est réservé à la consommation du pêcheur et de sa famille', 'Oui, au marché du port', 'Oui, s’il s’agit de petites quantités'],
      correct: [0],
      explication: 'Le code rural et de la pêche maritime interdit la vente du produit de la pêche de loisir, quelle que soit la quantité. L’acheter en connaissance de cause est aussi interdit.',
      sources: ['fishingLaw', 'fishing'], reference: 'CRPM, art. R921-83'
    },
    {
      id: 'environnement-q027', type: 'choix', lecon: 'environnement-peche', theme: 'environnement-peche', difficulte: 1, examen: true,
      enonce: 'Vous pêchez un poisson plus petit que la taille minimale de son espèce. Que faites-vous ?',
      options: ['Je le remets à l’eau', 'Je le garde comme appât', 'Je le garde : les tailles ne concernent que les professionnels'],
      correct: [0],
      explication: 'Les pêcheurs de loisir respectent les mêmes tailles minimales que les professionnels, ou plus strictes : le poisson trop petit retourne à l’eau. Le garder, même comme appât, est interdit.',
      sources: ['fishingLaw', 'fishing'], reference: 'CRPM, art. R921-84'
    },
    {
      id: 'environnement-q028', type: 'visuel', lecon: 'environnement-peche', theme: 'environnement-peche', difficulte: 2, examen: true,
      enonce: 'Pourquoi coupe-t-on ainsi la nageoire de la queue de certains poissons pris en pêche de loisir ?',
      visuel: 'peche/marquage?masque',
      options: ['Pour marquer la capture et empêcher sa vente illégale', 'Pour qu’il se conserve plus longtemps', 'Pour mesurer sa taille'],
      correct: [0],
      explication: 'Le marquage (partie inférieure de la nageoire caudale coupée) identifie un poisson de pêche de loisir, qui ne peut être vendu. Il ne sert ni à la conservation ni à la mesure.',
      sources: ['fishing', 'environment'], reference: 'Ministère chargé de la Mer, page « Pêche de loisir en mer » ; Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q029', type: 'choix', lecon: 'environnement-peche', theme: 'environnement-peche', difficulte: 2, examen: true,
      enonce: 'Pour marquer une capture de pêche de loisir, quelle partie du poisson coupe-t-on ?',
      options: ['La partie inférieure de la nageoire caudale', 'La nageoire du dos', 'Une nageoire latérale'],
      correct: [0],
      explication: 'Le marquage consiste à couper la partie inférieure de la nageoire de la queue (caudale). Les autres nageoires ne servent pas au marquage.',
      sources: ['fishing', 'environment'], reference: 'Ministère chargé de la Mer, page « Pêche de loisir en mer » ; Ministère chargé de la Mer, brochure « Les écogestes en mer »'
    },
    {
      id: 'environnement-q030', type: 'multi', lecon: 'environnement-peche', theme: 'environnement-peche', difficulte: 2, examen: true,
      enonce: 'Quelles règles s’appliquent à la pêche sous-marine de loisir ? Plusieurs réponses possibles.',
      options: ['Pas d’équipement respiratoire (bouteille de plongée)', 'Pas de pêche de nuit', 'Fusil-harpon interdit avant 16 ans', 'Pêche de nuit autorisée avec une lampe'],
      correct: [0, 1, 2],
      explication: 'La pêche sous-marine se pratique en apnée, de jour, et le fusil-harpon est interdit avant 16 ans. L’usage d’une lampe la nuit est justement interdit.',
      sources: ['fishingLaw', 'fishing'], reference: 'CRPM, art. R921-90 ; page ministère'
    },
    {
      id: 'environnement-q031', type: 'choix', lecon: 'environnement-peche', theme: 'environnement-peche', difficulte: 3, examen: true,
      enonce: 'À bord d’un bateau de plaisance, combien d’hameçons au maximum peut-on utiliser pour l’ensemble des lignes ?',
      options: ['12', '30', 'Il n’y a pas de limite'],
      correct: [0],
      explication: 'Le code rural et de la pêche maritime limite à 12 le nombre d’hameçons pour l’ensemble des lignes à bord ; un leurre compte comme un hameçon. 30 correspond aux palangres, qui ont leur propre règle.',
      sources: ['fishingLaw'], reference: 'CRPM, art. R921-88'
    },
    {
      id: 'environnement-q032', type: 'choix', lecon: 'environnement-peche', theme: 'environnement-peche', difficulte: 3, examen: true,
      enonce: 'Depuis février 2026, que doit faire un pêcheur de loisir de 16 ans ou plus qui vise certaines espèces listées ?',
      options: ['S’enregistrer (application RecFishing ou site du ministère) et déclarer ses captures de ces espèces', 'Rien de particulier : la pêche de loisir en mer est totalement libre', 'Demander une autorisation au CROSS avant chaque sortie'],
      correct: [0],
      explication: 'Depuis le 12 février 2026, l’enregistrement (valable 12 mois) et la déclaration quotidienne des captures sont obligatoires pour les espèces listées. Le CROSS coordonne le sauvetage, il ne délivre pas d’autorisations de pêche.',
      sources: ['fishing', 'fishingFlyer'], reference: 'Ministère chargé de la Mer, page « Pêche de loisir en mer » ; Ministère chargé de la Mer, dépliant « Pêche de loisir 2026 »'
    },
    {
      id: 'environnement-q033', type: 'association', lecon: 'environnement-peche', theme: 'environnement-peche', difficulte: 2, examen: false,
      enonce: 'Associez chaque règle de pêche de loisir à son contenu.',
      paires: [
        ['Vente des captures', 'Interdite'],
        ['Poisson trop petit', 'Remis à l’eau'],
        ['Marquage', 'Lobe inférieur de la nageoire caudale coupé'],
        ['Fusil-harpon', '16 ans minimum'],
        ['Hameçons à bord', '12 au plus pour l’ensemble des lignes']
      ],
      explication: 'Ces règles du code rural et de la pêche maritime s’appliquent partout ; s’y ajoutent des règles locales (zones, périodes, quotas).',
      sources: ['fishingLaw', 'fishing'], reference: 'CRPM, art. R921-83 à R921-93 ; Ministère chargé de la Mer, page « Pêche de loisir en mer »'
    },
    {
      id: 'environnement-q034', type: 'visuel', lecon: 'environnement-peche', theme: 'environnement-peche', difficulte: 2, examen: true,
      enonce: 'Vous chassez sous l’eau depuis votre bateau. Comment signalez-vous votre présence en surface ?',
      visuel: 'pavillon/plongee?masque',
      options: ['Par une bouée portant ce pavillon rouge à diagonale blanche', 'Par un fumigène orange', 'Ce n’est pas nécessaire, le bateau suffit'],
      correct: [0],
      explication: 'Le chasseur sous-marin se signale par une bouée surmontée du pavillon rouge à diagonale blanche (ou une bouée de couleur vive selon les arrêtés). Le fumigène orange est un signal de détresse, et le bateau peut être loin du chasseur.',
      sources: ['fishing', 'localManche', 'local'], reference: 'Ministère chargé de la Mer, page « Pêche de loisir en mer » ; Arrêtés des préfets maritimes : Méditerranée 109/2024 ; Manche 41/2018'
    },
    {
      id: 'environnement-q035', type: 'scenario', lecon: 'environnement-peche', theme: 'environnement-peche', difficulte: 3, examen: false,
      enonce: 'Retour de pêche fructueux.',
      contexte: 'Vous rentrez d’une matinée de pêche en Atlantique avec votre petit-fils de 17 ans. Vous avez pris des maquereaux et trois bars ; l’un des bars vous paraît petit. Au ponton, un voisin vous propose de vous acheter les deux autres.',
      etapes: [
        { enonce: 'Le bar qui vous paraît petit mesure moins que la taille minimale. Que faites-vous ?', options: ['Je le remets à l’eau', 'Je le garde, il est déjà pris', 'Je le donne au voisin'], correct: [0], explication: 'Un poisson sous la taille minimale ne doit pas être conservé : on le remet à l’eau.' },
        { enonce: 'Le voisin insiste pour acheter les deux autres bars. Que répondez-vous ?', options: ['Non : la vente du produit de la pêche de loisir est interdite', 'D’accord, à prix modeste', 'D’accord, s’il les paie en espèces'], correct: [0], explication: 'Vendre comme acheter en connaissance de cause sont interdits, quel que soit le prix.' },
        { enonce: 'Le bar fait partie des espèces soumises à déclaration. Votre petit-fils a 17 ans. Qui doit être enregistré et déclarer ?', options: ['Chaque pêcheur de 16 ans et plus qui vise ces espèces, donc lui aussi s’il a pêché', 'Seulement le propriétaire du bateau', 'Personne, la déclaration concerne les professionnels'], correct: [0], explication: 'L’obligation concerne les pêcheurs de loisir de 16 ans et plus qui ciblent les espèces listées.' }
      ],
      explication: 'Taille minimale, interdiction de vente, enregistrement et déclaration : la pêche de loisir a des règles simples mais strictes.',
      sources: ['fishingLaw', 'fishing', 'fishingFlyer'], reference: 'CRPM, art. R921-83 à R921-93 ; Ministère chargé de la Mer, page « Pêche de loisir en mer » ; Ministère chargé de la Mer, dépliant « Pêche de loisir 2026 »'
    }
  ]
};

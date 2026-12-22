// Contenus originaux d'entraînement au permis plaisance, option côtière.
// Les références de source sont résolues dans le registre du projet.
const lesson = (id, title, objective, sections, example, takeaway, source, visual) => ({
  id, title, objective, sections: sections.map(([title, text]) => ({ title, text })),
  example, takeaway, source, ...(visual ? { visual } : {})
});

export const modules = [
  {
    id: 'depart', title: 'Les premiers repères', description: 'Comprendre le permis côtier et trouver ses repères à bord.',
    lessons: [
      lesson('depart-permis', 'Le permis côtier, à quoi sert-il ?', 'Connaître les limites du titre et les conditions du premier permis.', [
        ['Un titre pour conduire en mer', 'Le permis plaisance option côtière donne le droit de conduire un bateau de plaisance à moteur de puissance supérieure à 4,5 kW (environ 6 ch) jusqu’à 6 milles marins d’un abri. Pour dépasser cette distance, il faut l’extension hauturière.'],
        ['Qu’est-ce qu’un abri ?', 'C’est un lieu où le bateau et les personnes peuvent se mettre en sécurité et repartir sans assistance. Un abri dépend du bateau et des conditions du moment. Un mille marin mesure 1 852 m.'],
        ['Comment se préparer ?', 'Pour le premier permis, il faut normalement avoir 16 ans, remplir les conditions médicales et suivre la formation d’un établissement agréé. Comptez au minimum 5 heures de théorie avec formateur et 3 h 30 de pratique, dont 2 heures de conduite.']
      ], 'Un port situé à 4 milles de votre position ferme son accès à cause de la houle. Vous devez réévaluer l’abri utilisable et votre itinéraire.', 'La limite de navigation se calcule depuis un abri utilisable, au regard des conditions.', 'reg'),
      lesson('depart-examen', 'Le parcours de l’examen', 'Comprendre les étapes et la règle de réussite.', [
        ['L’épreuve de théorie', 'L’épreuve est un questionnaire numérique de 40 questions, organisé par un opérateur agréé dans le cadre prévu par l’État. Le candidat doit présenter une pièce d’identité. Cinq erreurs au maximum sont admises.'],
        ['La pratique', 'Le formateur valide les compétences dans le livret d’apprentissage au cours de la formation. L’obtention du permis suppose la réussite de la théorie et la validation de la pratique. Le bénéfice de la théorie reste acquis pendant 18 mois.'],
        ['Votre entraînement', 'Sur ce site, les questions sont originales et les examens simulés. Utilisez les corrections pour reprendre les thèmes difficiles, en complément de la formation obligatoire.']
      ], 'Luc obtient 35 bonnes réponses sur 40. Il atteint le seuil théorique, mais doit également faire valider les compétences pratiques.', '35/40 ou plus à la théorie et une formation pratique validée.', 'exam'),
      lesson('depart-bord', 'Parler le langage du bateau', 'Identifier les côtés et les principaux repères à bord.', [
        ['Gauche et droite', 'En regardant vers l’avant du bateau, le côté gauche est bâbord et le côté droit est tribord. Ces mots restent les mêmes lorsque vous tournez la tête.'],
        ['L’avant et l’arrière', 'La proue est l’avant et la poupe l’arrière. La coque forme le corps du bateau. Le franc-bord désigne la distance entre la surface de l’eau et le bord supérieur de la coque selon le contexte.'],
        ['La vitesse et la direction', 'Un nœud correspond à un mille marin parcouru en une heure. Un cap est la direction dans laquelle pointe l’avant, mesurée en degrés à partir du nord. Le courant et le vent peuvent écarter la route réelle du cap.']
      ], 'À l’arrêt dans le port, votre ami vous indique une amarre à tribord. Pour la trouver, orientez-vous mentalement vers l’avant, même si vous êtes dos à la proue.', 'Bâbord à gauche, tribord à droite, du point de vue du bateau.', 'practice')
    ]
  },
  {
    id: 'balisage', title: 'Lire les balises', description: 'Reconnaître les marques qui guident les navigateurs de jour comme de nuit.',
    lessons: [
      lesson('balisage-laterales', 'Entrer dans un chenal', 'Identifier les marques latérales en région A et en région B.', [
        ['Le sens conventionnel', 'Un chenal est une voie navigable bien définie. On suit le sens de balisage indiqué par la carte, généralement du large vers le port sur nos côtes. En région A, une marque bâbord est rouge et cylindrique, une marque tribord verte et conique. Les feux prennent les mêmes couleurs.'],
        ['Changer de sens', 'En sortant d’un port dans le sens opposé au balisage, la marque rouge se retrouve sur votre tribord. L’identification de la marque, elle, demeure bâbord.'],
        ['Chenal préféré et région B', 'À une bifurcation, une large bande de couleur opposée indique le chenal préféré. Un corps rouge avec bande verte marque le chenal préféré à tribord. En région B, rouge et vert sont inversés pour les latérales, les formes restent associées à bâbord et tribord.']
      ], 'Vous rentrez dans un port métropolitain, la bouée conique verte doit être à votre droite. Vous la retrouvez à votre gauche en repartant vers le large.', 'Identifiez le sens de balisage avant de choisir de quel côté passer.', 'buoy', 'laterales'),
      lesson('balisage-cardinales', 'Les quatre cardinales', 'Reconnaître les quatre directions et choisir le côté de passage.', [
        ['Les deux cônes', 'Une cardinale indique où sont les eaux navigables par rapport à la marque. Les deux pointes en haut donnent le nord (noir sur jaune) et les deux pointes en bas le sud (jaune sur noir).'],
        ['Est et ouest', 'À l’est, les cônes s’écartent et la couleur est noir-jaune-noir. À l’ouest, leurs pointes se font face et la couleur est jaune-noir-jaune.'],
        ['Les feux blancs', 'Repérez une horloge : nord sans interruption, est trois scintillements, sud six scintillements puis un éclat long, ouest neuf scintillements. Le rythme peut être rapide ou très rapide.']
      ], 'Une cardinale ouest se trouve devant vous. Après consultation de la carte, choisissez de passer à l’ouest de la marque, avec une marge de sécurité.', 'Le nom de la cardinale désigne le côté où passer par rapport à la marque.', 'buoy', 'cardinales'),
      lesson('balisage-autres', 'Danger isolé, eaux saines et marques spéciales', 'Distinguer les marques au corps noir, rouge, blanc ou jaune.', [
        ['Danger isolé', 'Cette marque noire à bandes rouges surmonte ou signale un danger de faible étendue entouré d’eaux navigables. Elle porte deux boules noires et, si elle est lumineuse, deux éclats blancs groupés. Son voisinage immédiat doit être évité.'],
        ['Eaux saines', 'Les bandes verticales rouges et blanches, parfois surmontées d’une boule rouge, indiquent des eaux navigables tout autour. Cette marque peut notamment signaler l’axe d’un chenal.'],
        ['Zone spéciale et nouvelle épave', 'Une marque spéciale de couleur jaune, souvent avec un X jaune en sommet, indique une zone ou installation particulière dont la carte précise la nature. Une balise d’épave récente peut être bleue et jaune, avec un feu alternant ces couleurs.']
      ], 'Une marque jaune apparaît à proximité d’une côte. Vérifiez la carte, qui pourra par exemple identifier une installation d’aquaculture.', 'L’identification d’une marque complète la lecture de la carte et la veille.', 'buoy', 'danger-isole'),
      lesson('balisage-plage', 'Se repérer près des plages', 'Identifier les chenaux, la bande littorale et les pictogrammes.', [
        ['La zone des 300 mètres', 'La limite peut être matérialisée par des bouées jaunes sphériques. Les chenaux réservés aux engins motorisés permettent de rejoindre le large selon la réglementation locale. Dans leur sens conventionnel, les limites jaunes ont une forme cylindrique à bâbord et conique à tribord.'],
        ['Des zones de pratique distinctes', 'Les baignades, la planche à voile et les activités motorisées peuvent avoir des zones réservées. Les pictogrammes de plage utilisent généralement un symbole d’activité, accompagné d’une signalisation d’autorisation ou d’interdiction.'],
        ['La prudence à proximité du littoral', 'Adaptez et réduisez votre vitesse. Près du littoral, le ministère rappelle la limitation de 5 nœuds dans la bande des 300 m. Consultez le plan de balisage et les arrêtés locaux car certaines limites ou interdictions peuvent être plus contraignantes.']
      ], 'Un panneau interdit les engins à moteur dans une zone de baignade. Vous devez contourner la zone et rejoindre le chenal autorisé.', 'Près d’une plage, vérifiez toujours les restrictions locales et surveillez les baigneurs.', 'buoy')
    ]
  },
  {
    id: 'route', title: 'Les règles de navigation', description: 'Anticiper les rencontres et éviter les abordages.',
    lessons: [
      lesson('route-veille', 'Observer avant d’agir', 'Identifier un risque de collision et adapter sa vitesse.', [
        ['La veille', 'Le RIPAM, règlement international pour prévenir les abordages en mer, impose de surveiller en permanence ce qui se passe autour de vous, par la vue, l’ouïe et les moyens adaptés disponibles.'],
        ['Une vitesse sûre', 'Elle permet d’agir assez tôt pour éviter une collision et s’arrêter à une distance adaptée. Tenez compte du trafic, de la visibilité, des vagues, de la manœuvrabilité et de la proximité des dangers.'],
        ['Risque d’abordage', 'Un navire dont la direction apparente depuis vous (le relèvement) reste sensiblement constante pendant qu’il se rapproche présente un risque. En cas de doute, considérez que le risque existe. Agissez assez tôt, de façon franche, sans créer un autre danger.']
      ], 'Un bateau reste aligné avec un repère de votre cockpit et devient plus gros dans votre champ de vision. Surveillez son évolution et prenez les mesures nécessaires.', 'Une veille continue et une manœuvre précoce vous laissent du temps et de l’espace.', 'ripam'),
      lesson('route-croisement', 'Deux bateaux à moteur se croisent', 'Savoir quel bateau doit s’écarter dans une situation de croisement.', [
        ['Cap croisé', 'Lorsque deux bateaux à moteur se croisent à vue avec risque d’abordage, celui qui voit l’autre sur son tribord doit s’écarter. Il évite, si les circonstances le permettent, de passer devant son étrave.'],
        ['Le navire qui doit conserver sa route', 'L’autre bateau conserve initialement son cap et sa vitesse. Il doit néanmoins surveiller la situation et intervenir si l’action de l’autre ne suffit plus à éviter l’abordage.'],
        ['Une manœuvre lisible', 'Une action claire, prise assez tôt, est plus facile à comprendre qu’une suite de petites corrections de cap. Contrôlez jusqu’à ce que les bateaux se soient effectivement écartés.']
      ], 'Vous voyez un autre bateau à moteur arriver de votre droite et se diriger en travers de votre route. Vous choisissez tôt une manœuvre sûre et contrôlez votre distance.', 'Si l’autre moteur est sur votre tribord lors d’un croisement à risque, c’est à vous de dégager sa route.', 'ripam', 'route-croisement'),
      lesson('route-face-rattrapage', 'Face à face et dépassement', 'Appliquer les bonnes règles quand les bateaux se rencontrent ou se rattrapent.', [
        ['Proue contre proue', 'Lorsque deux bateaux à moteur s’approchent à vue sur des caps opposés ou presque, avec risque de collision, chacun doit modifier son cap vers tribord. Les navires se passent alors bâbord contre bâbord.'],
        ['Le navire rattrapant', 'Un navire est rattrapant lorsqu’il arrive d’une direction située à plus de 22,5° derrière le travers (c’est-à-dire la direction perpendiculaire au bateau) de l’autre. Celui qui rattrape doit s’écarter jusqu’à être franchement dépassé et libre.'],
        ['En cas de doute', 'Si vous hésitez sur la caractérisation du rattrapage, considérez que vous êtes rattrapant. Cette règle vaut même lorsqu’un voilier rattrape un navire à moteur.']
      ], 'Une vedette lente vous précède. Vous devez faire en sorte de la dépasser sans la gêner, même si sa route évolue.', 'Face à face : chacun vers tribord. Rattrapage : le plus rapide s’écarte.', 'ripam', 'route-face-a-face'),
      lesson('route-voile-navires', 'Voiliers et navires particuliers', 'Reconnaître les cas où un bateau doit s’écarter d’un autre.', [
        ['Moteur et voile', 'Sous réserve des règles relatives aux chenaux, aux dispositifs de séparation du trafic et au dépassement, un navire à moteur s’écarte notamment des navires non maîtres de leur manœuvre, à capacité de manœuvre restreinte, en train de pêcher ou sous voile. Un voilier qui utilise sa propulsion mécanique est traité comme un navire à moteur.'],
        ['Entre voiliers', 'Le bateau recevant le vent par bâbord s’écarte de celui qui le reçoit par tribord. Avec le vent du même côté, le bateau au vent (celui le plus proche de la provenance du vent) s’écarte de celui sous le vent.'],
        ['Les contraintes des professionnels', 'Un bateau de moins de 20 m de longueur ou un voilier ne doit pas gêner le passage d’un bateau qui ne peut naviguer en sécurité qu’à l’intérieur d’un chenal étroit. À proximité des navires professionnels, pensez à leur capacité de manœuvre, leurs angles morts et leur distance d’arrêt.']
      ], 'Un voilier arrive à votre rencontre mais son moteur propulse également le bateau. Pour appliquer le RIPAM, traitez-le comme un navire à moteur.', 'La règle applicable dépend de la situation et de la capacité réelle de manœuvre.', 'ripam'),
      lesson('route-brume', 'Chenal, trafic et brume', 'Naviguer avec prudence lorsque l’espace ou la visibilité sont réduits.', [
        ['Les chenaux étroits', 'Naviguez aussi près du bord extérieur tribord du chenal que la sécurité le permet. N’entravez pas le trafic des navires qui dépendent du chenal. Dans un dispositif de séparation du trafic, si vous devez traverser une voie, faites-le avec un cap aussi proche que possible de l’angle droit par rapport au trafic.'],
        ['La visibilité réduite', 'Si les navires ne sont pas en vue l’un de l’autre dans ou près d’une zone de visibilité réduite, les règles spécifiques de la brume s’appliquent. Ralentissez, gardez les machines prêtes à manœuvrer et émettez les signaux adaptés.'],
        ['Un signal proche dans l’avant', 'Sauf si le risque d’abordage a été exclu, si vous entendez apparemment un signal de brume sur l’avant du travers, réduisez la vitesse au minimum permettant de garder votre cap. Au besoin, cassez votre erre, c’est-à-dire votre mouvement résiduel, et progressez très prudemment.']
      ], 'La visibilité se ferme à l’approche d’un port. Vous ralentissez avant de perdre les repères visuels et organisez une veille visuelle et auditive renforcée.', 'Dans la brume, la diminution de vitesse est l’une des premières actions possibles.', 'ripam')
    ]
  },
  {
    id: 'feux', title: 'Les feux et marques', description: 'Comprendre ce que révèlent les lumières la nuit et les marques le jour.',
    lessons: [
      lesson('feux-nav', 'Reconnaître les feux de route', 'Identifier les feux principaux et leur secteur.', [
        ['Les feux de côté', 'Le feu de bâbord est rouge et celui de tribord vert. Chacun couvre un secteur de 112,5° depuis l’avant. Le feu de poupe est blanc et couvre 135° sur l’arrière.'],
        ['Le moteur', 'Le feu de tête de mât est blanc sur 225° vers l’avant. Un moteur faisant route montre normalement ses feux de côté, son feu de poupe et son feu de tête de mât. Des configurations simplifiées sont autorisées pour certains petits navires.'],
        ['La voile', 'Un voilier faisant route sous voile seule présente des feux de côté et de poupe. Les feux prescrits sont utilisés du coucher au lever du soleil ainsi qu’en visibilité réduite de jour dans les conditions fixées par le RIPAM.']
      ], 'Vous voyez de nuit un feu rouge et un feu blanc de tête de mât d’un bateau qui fait route. Vous observez son côté bâbord et devez apprécier le risque d’abordage.', 'Rouge bâbord, vert tribord, blanc à la poupe ou à la tête de mât selon la position.', 'ripam', 'feux-nav'),
      lesson('feux-station', 'Au mouillage, échoué et voile-moteur', 'Interpréter les marques correspondant à une situation particulière.', [
        ['Le mouillage', 'Un navire mouillé présente de jour une boule noire. La nuit, il montre des feux blancs visibles sur tout l’horizon, avec simplification possible pour les embarcations de moins de 50 m. Certaines exceptions s’appliquent aux très petits navires hors des zones usuelles de trafic.'],
        ['L’échouement', 'Un navire échoué (sous réserve des exceptions prévues pour certaines petites longueurs) ajoute deux feux rouges visibles sur tout l’horizon l’un au-dessus de l’autre et trois boules noires le jour aux feux de mouillage prescrits de nuit.'],
        ['Voile et moteur', 'Un bateau avançant à la voile avec l’aide de son moteur montre de jour, à l’avant, un cône pointe en bas. Les règles de route du moteur s’appliquent.']
      ], 'Un voilier présente un cône pointe en bas. La présence de voiles ne suffit pas pour lui appliquer les règles des voiliers sous voile seule.', 'Reliez la marque affichée à la situation réelle du navire.', 'ripam'),
      lesson('feux-metiers', 'Pêche, manœuvre et remorquage', 'Reconnaître les combinaisons utiles de feux et formes.', [
        ['La pêche', 'Un navire en opération de chalutage montre de nuit vert sur blanc. Un autre navire en train de pêcher montre rouge sur blanc. De jour, deux cônes pointes jointes signalent le navire en train de pêcher. La pêche désigne ici un engin qui restreint la capacité de manœuvre.'],
        ['Capacité de manœuvre', 'Un navire non maître de sa manœuvre présente deux rouges verticaux visibles sur tout l’horizon (deux boules de jour). Un navire à capacité de manœuvre restreinte présente rouge-blanc-rouge (boule-losange-boule le jour). Des feux de route peuvent s’y ajouter selon la situation.'],
        ['Remorquage', 'Dans le cas courant d’un remorquage par l’arrière, le remorqueur montre deux feux de tête de mât superposés, trois si la longueur de remorque dépasse 200 m. Un feu jaune de remorquage surplombe le feu de poupe. Un losange est porté de jour si la remorque dépasse 200 m.']
      ], 'De nuit, deux feux rouges visibles sur tout l’horizon l’un au-dessus de l’autre vous avertissent d’un navire non maître de sa manœuvre. Laissez-lui suffisamment d’espace.', 'Ces marques avertissent d’une activité ou d’une contrainte de manœuvre.', 'ripam')
    ]
  },
  {
    id: 'signaux', title: 'Les signaux en mer', description: 'Comprendre les messages sonores, de détresse, de port et de météo.',
    lessons: [
      lesson('signaux-sonores', 'Sifflet et manœuvre', 'Associer les signaux sonores aux intentions à vue.', [
        ['Le rythme', 'Un son bref dure environ une seconde. Un son prolongé dure de quatre à six secondes. À vue, les navires à propulsion mécanique utilisent des signaux du sifflet pour indiquer leurs manœuvres.'],
        ['Un, deux et trois', 'Un son bref signifie que le navire vient sur tribord. Deux brefs indiquent qu’il vient sur bâbord. Trois brefs signifient que la machine bat en arrière. Cela n’implique pas que le bateau recule déjà.'],
        ['Le doute', 'Si vous ne comprenez pas l’intention du navire à vue ou si sa manœuvre vous paraît insuffisante, émettez au moins cinq sons brefs rapides. À l’approche d’un coude de chenal où un obstacle cache des navires, le signal prescrit est un son prolongé, auquel répond un navire à portée derrière l’obstacle.']
      ], 'Vous entendez trois sons brefs près d’un navire à moteur. Sa propulsion est actionnée en arrière, mais il peut encore avancer sur son erre.', 'Un bref tribord, deux brefs bâbord, trois brefs machine en arrière.', 'ripam', 'signaux-sonores'),
      lesson('signaux-brume', 'Entendre dans la brume', 'Identifier les signaux en visibilité réduite.', [
        ['Un moteur qui avance', 'En visibilité réduite, un navire à moteur ayant de l’erre émet un son prolongé à intervalles de deux minutes au plus. À l’arrêt sans erre, il émet deux sons prolongés séparés par environ deux secondes, à intervalles de deux minutes au plus.'],
        ['Les autres navires', 'Un voilier sous voile, un navire en train de pêcher, un navire non maître de sa manœuvre, un navire à capacité restreinte et certains autres navires émettent un son prolongé suivi de deux brefs aux mêmes intervalles.'],
        ['Un navire au mouillage', 'Un navire au mouillage sonne rapidement la cloche environ cinq secondes au plus toutes les minutes, avec des compléments selon sa longueur. Les navires de moins de 12 m peuvent utiliser un autre signal sonore efficace aux intervalles prescrits.']
      ], 'Vous entendez un prolongé suivi de deux brefs sans voir le bateau. Il faut prendre en compte plusieurs types de navires possibles et rester prêt à manœuvrer.', 'Un signal de brume identifie une catégorie de navire ou une situation, rarement sa position exacte.', 'ripam'),
      lesson('signaux-detresse', 'Reconnaître une détresse', 'Identifier des signaux visuels et radio de détresse.', [
        ['Signaux visibles', 'Les fusées à étoiles rouges, les feux à main rouges, la fumée orange et les bras étendus abaissés et levés lentement et de façon répétée sont des exemples de signaux de détresse.'],
        ['Signaux transmis', 'Le groupe Morse SOS et le mot MAYDAY en radiotéléphonie font partie des signaux de détresse reconnus. L’ASN permet également une alerte numérique de détresse.'],
        ['Réagir', 'Alertez le CROSS avec les renseignements dont vous disposez. Portez assistance si vous le pouvez sans mettre gravement en danger votre équipage ou votre bateau. N’utilisez jamais un signal de détresse pour vous exercer en situation réelle.']
      ], 'Un bateau proche émet une fumée orange. Vous avisez le CROSS et précisez sa position ainsi que la situation observée.', 'Un signal de détresse doit être pris au sérieux et faire l’objet d’une alerte appropriée.', 'ripam'),
      lesson('signaux-port', 'Entrer dans un port', 'Interpréter les signaux de contrôle du trafic.', [
        ['Trois feux rouges', 'Trois feux rouges fixes ou à occultations lentes, superposés, interdisent de passer. Trois feux rouges à éclats signalent un danger grave et demandent l’arrêt ou le déroutement sur instruction.'],
        ['Les feux verts', 'Trois feux verts autorisent le passage en sens unique. Vert-vert-blanc (de haut en bas) autorise un trafic à double sens. Vert-blanc-vert indique que le passage exige une autorisation spécifique.'],
        ['Conditions locales', 'Des signaux auxiliaires peuvent préciser le message principal. Suivez les instructions de la capitainerie, les règles locales et gardez une vitesse réduite.']
      ], 'Vous attendez devant un port équipé de trois feux rouges fixes. Même si la passe semble libre, vous attendez l’autorisation requise.', 'Les signaux portuaires priment sur l’impression que le passage est libre.', 'port'),
      lesson('signaux-meteo', 'Avertissements de vent fort', 'Comprendre quelques avertissements visuels de météo marine.', [
        ['Feux d’avis de vent fort', 'Certains ports possèdent un feu blanc scintillant utilisé uniquement de jour. Par périodes de scintillement de quatre secondes séparées de quatre secondes, il annonce des vents prévus au-delà de force 6 dans les six heures. Un scintillement continu signale un vent local d’au moins force 6 ou une prévision supérieure à force 6 dans les trois heures.'],
        ['Avis internationaux', 'Un disque noir de jour, ou un feu blanc au-dessus d’un vert la nuit, avertit de vents force 6 à 7 de direction quelconque. Les cônes ou triangles des avis de tempête renseignent aussi sur la direction prévue.'],
        ['Le bulletin reste indispensable', 'Ces signaux ne remplacent pas la lecture d’un bulletin météorologique détaillé. Reconsidérez votre sortie si le vent attendu excède vos capacités ou celles du bateau.']
      ], 'Un feu d’avis de vent fort scintille continûment en quittant le port. Vous interrompez votre départ pour consulter le bulletin de la zone.', 'Les avis de vent fort signalent un danger présent ou imminent, selon le rythme.', 'port')
    ]
  },
  {
    id: 'securite', title: 'La sécurité à bord', description: 'Préparer un bateau sûr, connaître son équipement et agir en cas d’accident.',
    lessons: [
      lesson('securite-charge', 'Bateau, charge et catégorie CE', 'Lire la plaque constructeur et adapter la sortie aux conditions.', [
        ['La plaque constructeur', 'Pour un bateau marqué CE, la plaque renseigne notamment sur la catégorie de conception, le nombre maximal de personnes recommandé et la charge maximale recommandée. Répartissez correctement la charge et tenez compte du matériel embarqué.'],
        ['Les catégories', 'A : vent et vagues pouvant dépasser force 8 et 4 m, hors conditions exceptionnelles. B : jusqu’à force 8 et 4 m de hauteur significative. C : jusqu’à force 6 et 2 m. D : jusqu’à force 4 et 0,30 m, avec vagues occasionnelles de 0,50 m maximum.'],
        ['Le choix du jour', 'La catégorie donne des conditions de conception. Vérifiez le bulletin, l’expérience de l’équipage, l’état du bateau et la zone autorisée par le permis. Des conditions moins sévères peuvent déjà justifier de rester au port.']
      ], 'Le bateau est classé C. Le bulletin annonce une mer significative de 2,5 m. Vous renoncez à la sortie.', 'Catégorie du bateau, charge, météo, permis et expérience conditionnent la sécurité.', 'design'),
      lesson('securite-materiel', 'Les armements basique et côtier', 'Repérer les principales catégories de matériel de la Division 240.', [
        ['Éloignement', 'La Division 240 prévoit le matériel basique à moins de 2 milles d’un abri, côtier de 2 à moins de 6, semi-hauturier de 6 à moins de 60 et hauturier à partir de 60 milles. Vérifiez les prescriptions propres au type de bateau.'],
        ['Le matériel de base', 'Pour un bateau de plaisance classique, examinez les équipements individuels de flottabilité (EIF), le moyen lumineux de repérage, la lutte contre l’incendie, l’assèchement, le remorquage, le mouillage et la connaissance des horaires/coefs de marée selon les exigences et exceptions applicables.'],
        ['Les compléments côtiers', 'Préparez notamment les moyens de repérage d’une personne à l’eau, trois feux rouges à main, le compas magnétique ou une solution admise, les cartes nautiques à jour et les documents de balisage et du RIPAM. Les exceptions et caractéristiques sont détaillées dans la Division 240.']
      ], 'Vous prévoyez de vous tenir à 3 milles de l’abri le plus proche. Contrôlez le matériel côtier avant de larguer les amarres.', 'La distance à un abri utilisable détermine l’armement minimum.', 'safety', 'securite'),
      lesson('securite-personnes', 'Protéger l’équipage', 'Préparer et utiliser les équipements de flottabilité et de repérage.', [
        ['Un gilet adapté', 'Le niveau de performance exigé dépend de la navigation et des conditions prévues par la Division 240. En principe : niveau 50 à moins de 2 milles, niveau 100 en côtier. Pour un enfant de 30 kg au plus, le niveau 100 est requis quelle que soit la zone. La taille et le poids doivent correspondre à la personne.'],
        ['Accessibilité', 'Montrez les emplacements du matériel et expliquez son emploi au départ. Contrôlez les dates, cartouches et déclencheurs des modèles gonflables. Le port du gilet est vivement conseillé dès que vous embarquez.'],
        ['Pièces administratives', 'Ayez le titre de conduite lorsque nécessaire, le justificatif d’enregistrement du bateau si celui-ci est soumis à enregistrement, et la licence radio lorsque l’équipement l’exige. Consultez les exigences spécifiques au bateau.']
      ], 'Un enfant de 25 kg monte à bord : choisissez un gilet adapté à son poids offrant le niveau requis de 100.', 'Un équipement a de la valeur s’il est adapté, accessible, entretenu et connu de tous.', 'safety'),
      lesson('securite-incidents', 'Homme à la mer et accidents', 'Organiser les premières actions en situation d’urgence.', [
        ['Personne à l’eau', 'Donnez l’alerte, lancez un moyen de flottabilité et de repérage, maintenez le contact visuel et notez la position. Manœuvrez pour récupérer la personne avec prudence et neutralisez l’hélice au moment approprié. Alertez le CROSS sans délai si la situation l’exige.'],
        ['Voie d’eau ou incendie', 'Dès que possible, alertez les secours, protégez les personnes, essayez de limiter le sinistre sans vous exposer et utilisez le matériel approprié. En cas d’incendie évitez une ouverture brutale d’un compartiment fermé. Ne mettez personne en danger pour sauver du matériel.'],
        ['Le chef de bord', 'Il est responsable de la conduite, des personnes et du respect de la réglementation. Un manquement peut engager sa responsabilité civile ou pénale. En cas de danger grave, son rôle est de protéger l’équipage, demander de l’aide et suivre les consignes des secours.']
      ], 'Un équipier tombe par-dessus bord. Demandez immédiatement à une personne de le montrer du doigt pendant que les autres actions sont organisées.', 'Priorité à la vie humaine, à une alerte rapide et à une récupération sûre.', 'rescue')
    ]
  },
  {
    id: 'vhf', title: 'Communiquer et demander secours', description: 'Découvrir la VHF, les procédures radio et l’organisation du sauvetage.',
    lessons: [
      lesson('vhf-voies', 'Les voies de la VHF', 'Choisir la bonne voie radio et comprendre la portée.', [
        ['La radio maritime', 'La VHF (très haute fréquence, autour de 156 à 162 MHz pour les voies de la radio maritime) permet de communiquer avec les bateaux et stations terrestres. La portée dépend notamment de la hauteur des antennes, des obstacles et de la puissance.'],
        ['Les voies utiles', 'La voie 16 (156,8 MHz) est réservée à l’alerte, à la détresse, à l’urgence, à la sécurité et aux appels selon les procédures. La voie 70 (156,525 MHz) sert uniquement à l’appel sélectif numérique (ASN). La voie 9 est courante pour les ports de plaisance en France.'],
        ['Parler brièvement', 'Écoutez avant de transmettre, identifiez-vous, restez concis, passez sur une voie de travail si demandé et gardez les fréquences de détresse libres pour leurs usages prioritaires.']
      ], 'Vous voulez connaître votre place de port. Consultez la voie de la capitainerie, souvent la 9, plutôt que d’occuper la 16 pour une longue conversation.', '16 pour les messages prioritaires et appels réglementés, 70 pour le numérique, voie du port pour la place.', 'vhf'),
      lesson('vhf-alerte', 'MAYDAY, PAN PAN, SÉCURITÉ', 'Formuler un appel suivant la nature du danger.', [
        ['Détresse', 'MAYDAY caractérise un danger grave et imminent nécessitant une assistance immédiate. En phonique, annoncez MAYDAY, identifiez votre bateau, répétez le signal et donnez position, nature du danger, aide demandée et personnes à bord ; restez à l’écoute.'],
        ['Urgence et sécurité', 'PAN PAN correspond à un message urgent concernant la sécurité d’un navire ou d’une personne, lorsque la détresse immédiate n’est pas déclarée. SÉCURITÉ annonce des renseignements importants pour la navigation ou la météorologie. Suivez les procédures détaillées de l’ANFR.'],
        ['Le sauvetage', 'Le CROSS (Centre régional opérationnel de surveillance et de sauvetage) coordonne les secours en mer et peut demander l’intervention de navigateurs, de moyens publics et de sauveteurs. En France, privilégiez la voie 16 en mer ; depuis le littoral, appelez le 196.']
      ], 'Votre bateau prend l’eau rapidement et risque de couler. Lancez une alerte de détresse et donnez notamment votre position et le nombre de personnes.', 'Choisissez le niveau d’alerte selon le risque réel et communiquez clairement votre position.', 'vhf'),
      lesson('vhf-numerique', 'ASN, MMSI et SMDSM', 'Comprendre l’identification numérique et les zones radio.', [
        ['Le MMSI', 'Le Maritime Mobile Service Identity est un identifiant numérique à neuf chiffres attribué par l’ANFR aux stations concernées. L’ASN permet d’alerter et d’appeler numériquement sur la voie 70. Selon l’équipement et les données disponibles, l’alerte peut transmettre identité, position et nature du danger.'],
        ['La procédure', 'Une alerte ASN de détresse s’accompagne de la procédure radiotéléphonique prévue sur la voie 16. Comprenez les fonctions et possibilités d’annulation correcte de votre poste avant le départ.'],
        ['Les quatre zones', 'Le SMDSM est le système mondial de détresse et de sécurité en mer. A1 : couverture côtière VHF ASN ; A2 : hors A1, couverture MF ASN ; A3 : hors A1-A2, couverture d’un service mobile par satellite reconnu ; A4 : hors A1-A2-A3. Les contours dépendent des couvertures effectives.']
      ], 'Votre poste ASN est connecté au GPS. En détresse, il peut communiquer numériquement votre position en plus de votre identifiant.', 'Le MMSI identifie la station et l’ASN offre une autre voie d’alerte, complémentaire à la parole.', 'vhf'),
      lesson('vhf-langue', 'Épeler, comprendre et émettre', 'Énoncer un indicatif et comprendre les termes radio essentiels.', [
        ['L’alphabet phonétique', 'A Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.'],
        ['Anglais maritime', 'This is = ici. My position is = ma position est. Over = terminé, à vous. Out = terminé, je quitte la communication. I require assistance = j’ai besoin d’assistance. Persons on board = personnes à bord.'],
        ['Les autorisations', 'Une licence de station est requise et demandée auprès de l’ANFR. En eaux territoriales françaises, le permis plaisance maritime autorise l’usage d’une VHF fixe ou ASN ; une portative sans ASN de 6 W au plus bénéficie d’une dispense de certificat d’opérateur dans les conditions légales. Pour les eaux étrangères, vérifiez l’exigence de CRR.']
      ], 'Pour transmettre un nom difficile à entendre, vous épeleriez CAP comme Charlie – Alfa – Papa.', 'Une communication brève, structurée et prononcée distinctement facilite l’intervention.', 'vhf')
    ]
  },
  {
    id: 'meteo', title: 'Météo marine', description: 'Lire les prévisions et choisir un créneau de navigation.',
    lessons: [
      lesson('meteo-bulletin', 'Choisir le bulletin maritime', 'Trouver une prévision qui correspond au lieu et à l’heure.', [
        ['Avant de quitter le port', 'Consultez Météo-France et le bulletin côtier correspondant à la zone, sa période de validité, le vent moyen, les rafales, la houle, l’état de la mer et la visibilité.'],
        ['Une alerte', 'Un BMS (bulletin météorologique spécial) informe d’un épisode dangereux. Météo-France indique que les BMS marine peuvent débuter à partir du grand frais (force 7). Consultez le BMS de votre zone et les mises à jour.'],
        ['Pendant la sortie', 'Suivez l’évolution du ciel, du vent et de la mer. Organisez une solution de repli suffisamment tôt pour rejoindre un abri sûr.']
      ], 'Le bulletin annoncé à votre départ expire à midi, mais votre retour est prévu à 17 h. Consultez la tendance et le bulletin couvrant votre retour.', 'Consulter la zone et le créneau exacts, puis surveiller l’évolution réelle.', 'weather', 'meteo'),
      lesson('meteo-beaufort', 'La force du vent et l’état de la mer', 'Interpréter Beaufort et comprendre les rafales et les vagues.', [
        ['Beaufort', 'L’échelle du vent comporte les forces 0 à 12. Force 0 : calme. 4 : jolie brise. 5 : bonne brise. 6 : vent frais. 7 : grand frais. 8 : coup de vent. 9 : fort coup de vent. 10 : tempête. Les forces croissantes impliquent généralement des conditions de mer plus difficiles.'],
        ['Rafales', 'La force Beaufort décrit le vent moyen. Une rafale peut être nettement plus forte, notamment sous les grains ou près des reliefs. Le vent est nommé par la direction dont il provient.'],
        ['La hauteur des vagues', 'L’état de la mer dépend du vent, du courant, de la profondeur et de la houle. Une hauteur significative annoncée correspond approximativement à la moyenne du tiers des vagues les plus hautes. Des vagues individuelles peuvent la dépasser.']
      ], 'Un vent du nord souffle de la terre vers le sud si vous êtes sur une côte orientée vers le sud. Cela peut éloigner un petit engin du rivage.', 'Beaufort mesure le vent moyen ; l’état de la mer et les rafales doivent être étudiés aussi.', 'weather'),
      lesson('meteo-decision', 'Fronts, grains et météo locale', 'Réagir aux indices de dégradation et aux dangers locaux.', [
        ['Les grandes situations', 'Une dépression est une région de basses pressions, souvent associée à un temps perturbé. Un anticyclone correspond à de hautes pressions, mais le beau temps et la bonne visibilité ne sont pas garantis. Un front est la limite entre des masses d’air différentes.'],
        ['Les évolutions locales', 'Un grain peut s’accompagner d’un renforcement brutal du vent, de pluie et d’une baisse de visibilité. Les vents locaux, la brise côtière et les effets de relief peuvent changer les conditions.'],
        ['Vent et courant', 'Quand un courant s’oppose au vent ou aux vagues, la mer peut devenir forte et courte. Prendre une marge avant de passer un cap ou de rentrer dans une passe peut faire la différence.']
      ], 'Votre retour doit se faire dans un passage étroit où la marée sera opposée au vent, avec orages possibles. Envisagez de modifier l’heure, l’itinéraire ou de rester à quai.', 'Une prévision marine est une base de décision, à compléter par les dangers et conditions locaux.', 'weather')
    ]
  },
  {
    id: 'cartes', title: 'Cartes, marées et orientation', description: 'Préparer une route à l’aide des cartes et prévoir la hauteur d’eau.',
    lessons: [
      lesson('cartes-initiation', 'Découvrir la carte marine', 'Repérer quelques symboles et choisir la bonne échelle.', [
        ['Ce qu’elle montre', 'La carte marine présente les profondeurs, les dangers, les aides à la navigation, les types de fond, chenaux, zones réglementées et côte. Les chiffres de sondes se rapportent au niveau de référence indiqué sur la carte.'],
        ['Le bon document', 'Utilisez des cartes nautiques à jour à l’échelle la plus grande disponible pour votre passage. L’ouvrage 1D du Shom explique les symboles et abréviations. Vérifiez les avis aux navigateurs et les restrictions susceptibles de changer.'],
        ['Le GPS', 'Le GPS fournit une position, mais sa précision, le réglage de la carte, l’échelle choisie et la qualité des données influent sur la sécurité. Surveillez aussi les repères visuels et la profondeur réelle.']
      ], 'Pour franchir l’entrée d’un port, choisissez la carte détaillée du port à 1:10 000 plutôt qu’une carte générale de toute la côte à 1:300 000.', 'La plus grande échelle appropriée représente davantage de détails utiles.', 'cards'),
      lesson('cartes-marees', 'Marée et profondeur disponible', 'Calculer une hauteur d’eau simple et vérifier la marge sous la coque.', [
        ['Les mouvements de la mer', 'La marée fait varier le niveau de la mer sous l’influence des astres. La pleine mer est un maximum local de hauteur et la basse mer un minimum. La différence de hauteur entre elles est le marnage.'],
        ['Le coefficient', 'En France, le coefficient de marée donne une indication de l’amplitude astronomique : une valeur élevée accompagne généralement de grandes marées, une valeur faible des mortes-eaux. Il n’indique pas à lui seul la hauteur dans un port ni la force et l’heure du courant.'],
        ['Sous le bateau', 'Dans un exemple simple, sonde de 2 m et hauteur de marée de 1,5 m donnent 3,5 m d’eau. Si le tirant d’eau, la profondeur immergée du bateau, vaut 1 m, il reste théoriquement 2,5 m sous la coque. Conservez une marge pour le mouvement, les vagues et les écarts de prévision.']
      ], 'Une cale accessible à marée haute peut être inutilisable à marée basse. Consultez les prédictions du Shom pour le port et l’heure.', 'Profondeur théorique = sonde cartographiée + hauteur de marée, à amender selon le contexte.', 'tides', 'marees'),
      lesson('cartes-courants', 'Les courants et la route', 'Tenir compte des déplacements de la masse d’eau.', [
        ['Courant et heure', 'Le courant de marée est un déplacement horizontal de l’eau. Les atlas et tableaux du Shom donnent des indications de direction et vitesse en fonction de la marée. Les courants peuvent s’inverser à des instants qui varient selon le lieu.'],
        ['Cap et route', 'Un courant transversal vous entraîne sur le côté et un courant de face réduit votre vitesse sur le fond. Comparez cap, vitesse et route réelle ; corrigez votre conduite et conservez une marge à proximité des dangers.'],
        ['Une estimation', 'Distance en milles = vitesse en nœuds × durée en heures lorsque la vitesse sur le fond est supposée constante. Une vitesse fond de 10 nœuds permet de parcourir environ 5 milles en trente minutes.']
      ], 'Vous faites 7 nœuds par rapport à l’eau face à 2 nœuds de courant exactement opposé. En première approximation, votre vitesse sur le fond est de 5 nœuds.', 'Utilisez les prédictions locales, et suivez votre position réelle pendant la navigation.', 'tides')
    ]
  },
  {
    id: 'loisirs', title: 'Partager le littoral', description: 'Respecter les restrictions et sécuriser les loisirs autour du bateau.',
    lessons: [
      lesson('loisirs-zones', 'Zones réglementées et cultures marines', 'Identifier les secteurs de danger ou d’accès limité.', [
        ['La carte et les arrêtés', 'Une zone peut être interdite, réglementée ou réservée à certaines activités. Les consignes peuvent porter sur la vitesse, le mouillage ou le passage et changer dans le temps. Consultez les arrêtés des autorités maritimes et locales.'],
        ['Les cultures marines', 'Les parcs à huîtres, moules et autres installations conchylicoles peuvent comporter tables, pieux, cordages et bouées. Certaines structures sont immergées ou peu visibles. Restez à distance des installations et ne traversez pas une concession sans vérifier le droit de passage.'],
        ['Les vagues de sillage', 'Réduisez votre vitesse près des ports, des zones fréquentées et des petits bateaux. Des vagues de sillage peuvent déstabiliser d’autres usagers ou endommager les installations.']
      ], 'Des rangées de bouées dans un secteur aquacole semblent laisser un passage dégagé. La carte et les règles locales vous permettent de vérifier si ce passage est autorisé.', 'Une zone calme en apparence peut comporter des dangers immergés ou être interdite.', 'local'),
      lesson('loisirs-plongee', 'Plongeurs et pavillon Alpha', 'Reconnaître le signal et prendre une marge de sécurité.', [
        ['Le pavillon Alpha', 'Bleu et blanc, fendu en queue-de-pie, le pavillon Alpha indique la présence de plongeurs et demande aux autres navigateurs de rester à distance et de réduire leur vitesse. D’autres pavillons indiquent les activités sous-marines selon les situations.'],
        ['La distance', 'Gardez au moins 100 mètres des pavillons signalant des plongeurs, selon les recommandations réglementaires de sécurité du ministère et les prescriptions locales applicables. Ne passez jamais entre un plongeur et son embarcation ou sa bouée de signalisation.'],
        ['L’observation', 'Des bulles ou une bouée peuvent trahir la présence de personnes dans l’eau même si un pavillon est difficile à voir. Redoublez de prudence et laissez une large marge.']
      ], 'Vous apercevez un pavillon bleu et blanc devant vous. Réduisez votre allure et adaptez votre cap pour tenir une distance sûre.', 'Alpha = plongeurs, distance et allure réduite.', 'local', 'pavillon-alpha'),
      lesson('loisirs-tractes', 'Ski nautique et engins tractés', 'Organiser la pratique en réduisant les risques pour tous.', [
        ['L’équipage', 'En règle générale, les activités de ski nautique et de traction d’engins nécessitent deux personnes à bord du bateau : un conducteur et une personne chargée de surveiller le pratiquant. Les équipements et règles spécifiques de signalisation sont à vérifier.'],
        ['Le bon endroit', 'Respectez les restrictions des 300 mètres et la circulation dans les chenaux. Ne pratiquez que dans les zones autorisées et restez loin des plages, baigneurs, plongeurs et embarcations.'],
        ['La manœuvre', 'Expliquez les signaux convenus avant la mise à l’eau. Lors d’une récupération, neutralisez la propulsion lorsqu’une personne approche de l’hélice ; rentrez dans une zone sûre et maintenez la veille.']
      ], 'Une personne tractée tombe. Le surveillant garde le contact visuel, prévient le pilote et aide à organiser la récupération en sécurité.', 'Le conducteur surveille la navigation ; un équipier surveille le pratiquant.', 'local')
    ]
  },
  {
    id: 'environnement', title: 'Préserver la mer', description: 'Réduire les rejets et préserver les espèces, les fonds et le littoral.',
    lessons: [
      lesson('environnement-rejets', 'Les déchets et les eaux du bord', 'Prévenir les pollutions quotidiennes liées à la plaisance.', [
        ['Déchets et hydrocarbures', 'Conservez les déchets à bord pour les déposer dans les installations prévues. Prévenez les fuites d’huile ou de carburant, contrôlez les fonds du bateau, ne rejetez pas les produits polluants.'],
        ['Les eaux sanitaires', 'Les navires habitables équipés de toilettes, selon leur date de construction ou la réglementation applicable, doivent disposer des équipements sanitaires requis. Utilisez les installations portuaires de pompage et respectez les zones où les rejets sont interdits.'],
        ['Entretien de la coque', 'Utilisez des peintures antisalissures (antifouling) autorisées conformément à leur étiquette. Réalisez le carénage, y compris le nettoyage des résidus, dans une installation qui traite les eaux et déchets.']
      ], 'Votre bateau dispose d’un réservoir d’eaux noires. Au port, utilisez le service de vidange prévu et évitez tout rejet dans le bassin.', 'Prévoyez l’élimination à terre des déchets et des produits polluants.', 'environment'),
      lesson('environnement-fonds', 'Mouillage et vie marine', 'Choisir une façon de naviguer et de mouiller qui protège le milieu naturel.', [
        ['Préserver les fonds', 'Les herbiers de posidonie abritent de nombreuses espèces. Les ancres et chaînes peuvent les arracher. Choisissez des fonds sableux autorisés et utilisez les équipements de mouillage organisés quand ils existent.'],
        ['Observer de loin', 'N’approchez pas les animaux sauvages de trop près, ralentissez et évitez de les poursuivre. Les espaces protégés peuvent imposer des règles supplémentaires.'],
        ['Avant de partir', 'Repérez les aires protégées, les sites de conservation et les zones de mouillage autorisées. Évitez les produits d’entretien nuisibles au milieu marin.']
      ], 'Vous arrivez dans une baie avec des zones d’herbiers et une zone sableuse autorisée. Choisissez un mouillage qui permet à l’ancre et à la chaîne de rester sur le sable.', 'Le bon mouillage protège à la fois le bateau et les fonds marins.', 'environment'),
      lesson('environnement-peche', 'La pêche de loisir', 'Respecter les restrictions qui préservent les ressources.', [
        ['Usage familial', 'Le produit de la pêche de loisir est destiné à la consommation personnelle et familiale. Sa vente, son colportage et son achat sont interdits. Respectez les tailles, les quotas, les périodes et zones.'],
        ['Identifier les captures', 'Certaines espèces doivent être marquées selon la réglementation. Les obligations de déclaration ou d’enregistrement dépendent du lieu et des espèces, avec des évolutions récentes. Consultez les règles à jour pour votre zone.'],
        ['La pêche sous-marine', 'Elle s’effectue sans bouteille de plongée et de jour. Il faut notamment avoir au moins 16 ans pour pratiquer avec un fusil-harpon, disposer de l’assurance requise et signaler sa présence en surface.']
      ], 'Vous prenez du poisson lors d’une sortie familiale. Vérifiez que vous respectez les tailles et quantités autorisées. Vous ne pouvez pas le vendre au restaurant du port.', 'Respectez les règles locales et gardez la pêche de loisir pour un usage non commercial.', 'fishing')
    ]
  },
  {
    id: 'pratique', title: 'Préparer et manœuvrer', description: 'Préparer un trajet, gérer l’énergie et comprendre les gestes de base du bateau-école.',
    lessons: [
      lesson('pratique-depart', 'La préparation et le carburant', 'Établir une vérification réaliste avant de quitter le port.', [
        ['Préparer le bateau', 'Choisissez la route et les abris, consultez la météo et la marée, contrôlez le moteur, le carburant, la batterie, le matériel et les équipements individuels. Informez un proche de vos intentions et horaires.'],
        ['Calculer l’autonomie', 'Une consommation de 8 litres par heure pendant 3 heures représente 24 litres, dans les conditions de l’hypothèse. Les manœuvres, l’état de la mer et le courant peuvent modifier la consommation réelle. Conservez une réserve adaptée et vérifiez les moyens de retour.'],
        ['Ravitaillement', 'Évitez les débordements, coupez les équipements selon les consignes de sécurité du bateau et éloignez les sources d’inflammation. Vérifiez la ventilation appropriée avant de redémarrer.']
      ], 'Vous disposez de 40 L de carburant pour un trajet estimé à 36 L dans de bonnes conditions. Cette marge est faible et justifie de revoir le trajet ou le ravitaillement.', 'Estimez votre consommation dans les conditions réelles et anticipez les aléas.', 'practice'),
      lesson('pratique-manoeuvres', 'Les manœuvres fondamentales', 'Comprendre les gestes que vous pratiquerez avec le moniteur.', [
        ['La barre et l’inertie', 'La vitesse se réduit avant l’obstacle, car un bateau peut continuer à avancer même après le passage au point mort. Le vent et le courant déplacent le bateau. À faible vitesse, une propulsion adaptée permet de garder le contrôle.'],
        ['Accostage et amarrage', 'Préparez les pare-battages (protections entre coque et quai) et les amarres avant l’arrivée, observez vent et courant et approchez lentement. Ne placez jamais un membre du corps entre le bateau et le quai.'],
        ['Mouillage', 'Choisissez un fond adapté et une zone autorisée. Vérifiez la profondeur, les conditions, le rayon d’évitage (espace nécessaire au bateau pour tourner autour de l’ancre) et le bon maintien de l’ancre.']
      ], 'Le vent repousse le bateau du quai. Préparez l’équipage et les amarres et adaptez l’angle d’approche avec le moniteur.', 'Manœuvrer doucement, préparer les équipements et protéger l’équipage.', 'practice'),
      lesson('pratique-ecluses', 'Franchir une écluse', 'Suivre les instructions et monter ou descendre en sécurité.', [
        ['Écluses gardées', 'Une écluse permet de franchir une différence de niveau d’eau. Attendez l’autorisation donnée par les feux ou l’éclusier. Approchez à faible vitesse, préparez amarres et pare-battages.'],
        ['Écluses automatiques', 'Suivez la procédure indiquée localement (commande, perche ou télécommande selon l’installation). Ne pénétrez dans le sas qu’au feu autorisant le passage. N’actionnez le cycle qu’une fois les consignes respectées.'],
        ['Dans le sas', 'Surveillez les amarres pendant la variation de niveau, sans les bloquer lorsqu’il faut les filer ou reprendre. Gardez les mains à l’écart des zones de pincement. Attendez l’autorisation et l’ouverture complète des portes pour sortir.']
      ], 'Les portes sont ouvertes mais le feu d’entrée est rouge. Vous restez à l’extérieur du sas et attendez l’autorisation de franchissement.', 'L’autorisation, la gestion des amarres et la sortie au feu prévu sont les trois repères essentiels.', 'lock')
    ]
  }
];

export const glossary = [
  ['Abordage', 'Collision entre deux navires.', 'route'],
  ['Abri', 'Lieu où le bateau et les personnes peuvent trouver refuge et d’où ils peuvent repartir sans assistance, dans les conditions du moment.', 'depart'],
  ['Amarre', 'Cordage servant à fixer le bateau au quai, à une bouée ou à un autre point d’amarrage.', 'pratique'],
  ['Ancre', 'Pièce que l’on descend au fond pour immobiliser le bateau.', 'pratique'],
  ['Antifouling', 'Peinture antisalissures qui limite le développement d’organismes sur la coque.', 'environnement'],
  ['ASN', 'Appel sélectif numérique. Procédé d’appel radio numérique, sur la voie 70 en VHF.', 'vhf'],
  ['Au vent', 'Du côté d’où vient le vent.', 'route'],
  ['Bâbord', 'Côté gauche du bateau quand on regarde vers la proue.', 'depart', 'lateral-babord'],
  ['Balise', 'Aide fixe ou flottante à la navigation contenant un symbole ou des caractéristiques reconnaissables.', 'balisage'],
  ['Barre', 'Dispositif permettant de diriger le bateau.', 'pratique'],
  ['Basse mer', 'Moment où le niveau de la mer atteint un minimum local.', 'cartes', 'marees'],
  ['Beaufort', 'Échelle de classification du vent moyen, de force 0 à force 12.', 'meteo'],
  ['BMS', 'Bulletin météorologique spécial pour avertir de circonstances dangereuses.', 'meteo'],
  ['Bouée', 'Flotteur pouvant signaler un danger, baliser un chenal ou servir au mouillage.', 'balisage'],
  ['Cap', 'Direction vers laquelle pointe l’avant du navire.', 'cartes'],
  ['Cardinale', 'Marque jaune et noire indiquant la direction des eaux navigables par rapport à elle.', 'balisage', 'cardinales'],
  ['Carénage', 'Opération d’entretien et de nettoyage de la partie immergée de la coque.', 'environnement'],
  ['Catégorie CE', 'Catégorie de conception du bateau établie suivant certaines conditions de vent et de vague.', 'securite'],
  ['Chalutage', 'Pêche avec un chalut, filet traîné par un bateau.', 'feux'],
  ['Chenal', 'Voie navigable définie, parfois délimitée par des marques.', 'balisage', 'laterales'],
  ['Coefficient de marée', 'Indicateur d’amplitude astronomique utilisé dans les prévisions françaises de marée.', 'cartes', 'marees'],
  ['Compas', 'Instrument qui indique une direction, notamment le cap.', 'cartes'],
  ['Conchyliculture', 'Élevage de coquillages comme les huîtres ou les moules.', 'loisirs'],
  ['Coque', 'Structure constituant le corps du bateau.', 'depart'],
  ['CRR', 'Certificat restreint de radiotéléphoniste qui permet d’utiliser certaines installations radio.', 'vhf'],
  ['CROSS', 'Centre régional opérationnel de surveillance et de sauvetage.', 'vhf'],
  ['Danger isolé', 'Marque noire et rouge signalant un danger entouré d’eaux navigables.', 'balisage', 'danger-isole'],
  ['Dépression', 'Région où la pression atmosphérique est plus basse, souvent associée à un temps perturbé.', 'meteo'],
  ['EIF', 'Équipement individuel de flottabilité destiné à soutenir une personne dans l’eau.', 'securite', 'securite'],
  ['Écluse', 'Ouvrage fermé par des portes permettant de franchir une différence de niveau d’eau.', 'pratique'],
  ['Erre', 'Mouvement du navire par rapport à l’eau, notamment lorsqu’il continue d’avancer sur son inertie.', 'route'],
  ['Évitage', 'Rotation du bateau au mouillage autour de son point d’ancrage.', 'pratique'],
  ['Feu de poupe', 'Feu blanc visible dans un secteur vers l’arrière du bateau.', 'feux', 'feux-nav'],
  ['Feu de tête de mât', 'Feu blanc de route visible dans un secteur de 225° vers l’avant.', 'feux', 'feux-nav'],
  ['Feux de côté', 'Lumières rouge à bâbord et verte à tribord, chacune visible sur 112,5°.', 'feux', 'feux-nav'],
  ['Gîte', 'Inclinaison du bateau sur un côté.', 'pratique'],
  ['GPS', 'Système de positionnement par satellites.', 'cartes'],
  ['Grain', 'Phénomène de courte durée avec variation brutale du vent, parfois de fortes précipitations.', 'meteo'],
  ['Houle', 'Ondulation de la mer pouvant se propager loin de la région où elle a été créée.', 'meteo'],
  ['Marnage', 'Différence de hauteur entre une pleine mer et une basse mer successives.', 'cartes', 'marees'],
  ['MAYDAY', 'Signal parlé indiquant une détresse grave et imminente.', 'vhf'],
  ['Mille marin', 'Unité de distance égale à 1 852 mètres.', 'depart'],
  ['MMSI', 'Identifiant numérique à neuf chiffres attribué à une station radio maritime concernée.', 'vhf'],
  ['Mouillage', 'Immobilisation d’un navire au moyen d’une ancre ; désigne également le lieu où elle se pratique.', 'pratique'],
  ['Nœud', 'Unité de vitesse égale à un mille marin par heure.', 'depart'],
  ['PAN PAN', 'Signal parlé d’urgence concernant la sécurité d’un navire ou d’une personne.', 'vhf'],
  ['Pare-battage', 'Protection placée entre le bateau et le quai ou une autre coque.', 'pratique'],
  ['Pavillon Alpha', 'Pavillon bleu et blanc signalant des plongeurs.', 'loisirs', 'pavillon-alpha'],
  ['Pleine mer', 'Moment où le niveau de la mer atteint un maximum local.', 'cartes', 'marees'],
  ['Poupe', 'Arrière du bateau.', 'depart'],
  ['Proue', 'Avant du bateau.', 'depart'],
  ['Rafale', 'Renforcement bref du vent au-dessus de sa vitesse moyenne.', 'meteo'],
  ['Relèvement', 'Direction dans laquelle un objet ou un autre navire est observé.', 'route'],
  ['RIPAM', 'Règlement international pour prévenir les abordages en mer.', 'route'],
  ['Route fond', 'Direction du mouvement réel du bateau par rapport au fond.', 'cartes'],
  ['SÉCURITÉ', 'Signal parlé précédant un message concernant la sécurité de la navigation ou la météo.', 'vhf'],
  ['Sillage', 'Perturbation produite à la surface de l’eau par la marche d’un bateau.', 'loisirs'],
  ['SMDSM', 'Système mondial de détresse et de sécurité en mer.', 'vhf'],
  ['Sonde', 'Valeur de profondeur du fond rapportée à la référence de la carte marine.', 'cartes'],
  ['Sous le vent', 'Du côté vers lequel souffle le vent.', 'route'],
  ['Tirant d’eau', 'Distance verticale de la surface au point immergé le plus profond du bateau.', 'cartes', 'marees'],
  ['Tribord', 'Côté droit du bateau quand on regarde vers la proue.', 'depart', 'lateral-tribord'],
  ['VHF', 'Radio maritime dans la gamme des très hautes fréquences.', 'vhf'],
  ['Voie d’eau', 'Entrée d’eau accidentelle dans le bateau.', 'securite'],
  ['Voyant', 'Forme portée au sommet d’une balise pour faciliter son identification.', 'balisage'],
  ['Zone A1', 'Zone côtière définie par la couverture d’une station VHF avec ASN de détresse permanente.', 'vhf']
].map(([term, definition, module, visual]) => ({ term, definition, module, ...(visual ? { visual } : {}) }))
  .sort((a, b) => a.term.localeCompare(b.term, 'fr'));

// Chaque question possède une justification et une référence. Les réponses exactes
// sont les indices (à partir de zéro) dans le tableau proposé, avant tout mélange.
const questionSet = (module, rows) => rows.map(([difficulty, prompt, options, correct, explanation, source, visual], index) => ({
  id: module + '-' + String(index + 1).padStart(2, '0'), module, difficulty, prompt, options,
  correct: Array.isArray(correct) ? correct : [correct], explanation, source,
  ...(visual ? { visual } : {})
}));

export const questions = [
  ...questionSet('depart', [
    [1, 'Vous êtes debout, le regard vers l’avant. Quel côté du bateau est à gauche ?', ['Tribord', 'Bâbord', 'La poupe'], 1, 'En regardant vers la proue, le côté gauche est bâbord.', 'practice'],
    [1, 'Quelle distance est un mille marin ?', ['1 000 m', '1 609 m', '1 852 m'], 2, 'Le mille marin équivaut exactement à 1 852 mètres.', 'reg'],
    [1, 'Le permis est obligatoire pour conduire un bateau de plaisance à moteur de quelle puissance ?', ['Strictement supérieure à 4,5 kW', 'À partir de 1 kW', 'Seulement au-dessus de 20 kW'], 0, 'Le seuil réglementaire est une puissance supérieure à 4,5 kW.', 'reg'],
    [1, 'Quel est le seuil de réussite au questionnaire officiel de 40 questions ?', ['30/40', '35/40', '40/40'], 1, 'Cinq erreurs sont admises, ce qui correspond à au moins 35 bonnes réponses sur 40.', 'program'],
    [2, 'Quelles sont les étapes obligatoires pour un premier permis côtier classique ?', ['Une formation théorique avec un formateur agréé', 'Uniquement l’entraînement sur Internet', 'Une formation pratique validée', 'La réussite à l’épreuve théorique'], [0,2,3], 'La première délivrance exige la formation en établissement agréé et la réussite théorique, ainsi que la validation pratique.', 'exam'],
    [2, 'Combien de temps le bénéfice de la réussite théorique reste-t-il acquis ?', ['6 mois', '12 mois', '18 mois'], 2, 'La réussite à l’épreuve théorique est conservée pendant 18 mois.', 'program'],
    [3, 'Un port à 3 milles est rendu inaccessible par la houle. Pouvez-vous automatiquement le compter comme abri ?', ['Oui, tout port est un abri', 'Non, il doit être utilisable avec les conditions présentes', 'Oui, si le port est profond'], 1, 'La notion d’abri prend en compte le bateau et les circonstances de navigation, dont la météo.', 'reg'],
    [3, 'Quelle affirmation est exacte sur les limites du permis côtier ?', ['Six milles maximum d’un abri', 'Six kilomètres maximum de la côte', 'Dix milles du port de départ'], 0, 'La limite concerne six milles marins d’un abri, pas une distance depuis le port de départ.', 'reg'],
    [2, 'Quelles durées minimales distinguent la formation du premier permis ?', ['5 h de théorie', '3 h 30 de pratique dont 2 h de conduite', '1 h de théorie et 1 h de conduite'], [0,1], 'Il faut au minimum 5 h de théorie et 3 h 30 de pratique, dont 2 h à la conduite.', 'exam']
  ]),
  ...questionSet('balisage', [
    [1, 'Quelle marque latérale est représentée, en région A ?', ['Marque bâbord', 'Marque tribord', 'Eaux saines'], 0, 'La marque rouge cylindrique est la latérale bâbord dans la région A.', 'buoy', 'question-lateral-babord'],
    [1, 'Quelle marque latérale est représentée, en région A ?', ['Danger isolé', 'Marque bâbord', 'Marque tribord'], 2, 'La marque verte conique est la latérale tribord dans la région A.', 'buoy', 'question-lateral-tribord'],
    [1, 'Quel est le nom de la marque représentée ?', ['Cardinale ouest', 'Cardinale nord', 'Cardinale sud'], 1, 'Deux cônes pointant vers le haut et noir sur jaune caractérisent la cardinale nord.', 'buoy', 'question-cardinal-nord'],
    [2, 'Quel est le côté de passage indiqué par cette marque ?', ['L’est', 'Le sud', 'Le nord'], 1, 'Les pointes des deux cônes vers le bas indiquent la cardinale sud. Elle signale des eaux navigables au sud.', 'buoy', 'question-cardinal-sud'],
    [2, 'Quelle direction cette cardinale indique-t-elle ?', ['Sud', 'Ouest', 'Est'], 2, 'À l’est, les cônes s’écartent et la couleur est noir-jaune-noir.', 'buoy', 'question-cardinal-est'],
    [2, 'À quel côté correspond la cardinale dessinée ?', ['Ouest', 'Nord', 'Est'], 0, 'Les pointes des cônes se font face et le corps est jaune-noir-jaune pour la cardinale ouest.', 'buoy', 'question-cardinal-ouest'],
    [1, 'Que désigne cette marque ?', ['Zone spéciale', 'Danger isolé', 'Marque de plage'], 1, 'Le corps noir avec bande rouge et deux boules noires indique le danger isolé.', 'buoy', 'question-danger-isole'],
    [2, 'À quel type de marque correspond ce dessin ?', ['Eaux saines', 'Épave récente', 'Marque bâbord'], 0, 'Les bandes verticales rouges et blanches caractérisent les eaux saines.', 'buoy', 'question-eaux-saines'],
    [2, 'Que révèle cette balise jaune ?', ['Toujours un chenal à tribord', 'Une zone ou installation particulière, à identifier sur la carte', 'Une route sans danger garantie'], 1, 'La marque spéciale est jaune. Sa signification exacte se vérifie sur la carte.', 'buoy', 'question-marque-speciale'],
    [3, 'Vous observez six scintillements blancs suivis d’un éclat long. De quelle marque s’agit-il ?', ['Cardinale ouest', 'Cardinale est', 'Cardinale sud'], 2, 'La cardinale sud est identifiée par un groupe de six scintillements puis un éclat long.', 'buoy'],
    [3, 'Quelle combinaison décrit la cardinale est la nuit ?', ['Trois scintillements blancs groupés', 'Neuf scintillements blancs groupés', 'Deux éclats blancs groupés'], 0, 'La logique de l’horloge associe 3 h à l’est.', 'buoy'],
    [2, 'Dans le sens conventionnel de balisage en région B, quelle couleur identifie la latérale tribord ?', ['Verte', 'Rouge', 'Jaune'], 1, 'En région B les couleurs latérales rouge et verte sont inversées par rapport à la région A.', 'buoy'],
    [3, 'Vous quittez un port côtier de région A, à l’opposé du sens de balisage. De quel côté voyez-vous normalement passer les marques rouges du chenal ?', ['À tribord', 'À bâbord', 'Au nord'], 0, 'En sortant à contre-sens conventionnel, les marques bâbord du chenal (rouges) sont à tribord de votre bateau.', 'buoy'],
    [3, 'Quelle association est correcte pour une marque de chenal préféré rouge, à bande horizontale verte, en région A ?', ['Chenal préféré à bâbord', 'Chenal préféré à tribord', 'Danger isolé'], 1, 'Sa couleur rouge principale correspond à une marque bâbord sur le chenal préféré, qui se trouve à tribord.', 'buoy'],
    [2, 'Quelles caractéristiques signalent typiquement la bande littorale des 300 mètres ?', ['Bouées jaunes sphériques', 'Suites de cardinales nord', 'Bouées à bandes verticales rouges et blanches'], 0, 'La limite peut être matérialisée par des bouées jaunes sphériques.', 'buoy']
  ]),
  ...questionSet('route', [
    [1, 'Quel signe attire votre attention sur un risque de collision ?', ['Un navire approchant dont le relèvement reste sensiblement constant', 'Un navire amarré à quai à grande distance', 'Un navire qui s’éloigne rapidement'], 0, 'Si le bateau grossit à relèvement constant, une collision est possible. Toute hésitation doit être traitée comme un risque.', 'ripam'],
    [1, 'Deux bateaux à moteur se croisent à vue. Vous voyez l’autre sur tribord et il y a risque d’abordage. Qui s’écarte ?', ['L’autre', 'Vous', 'Le plus petit uniquement'], 1, 'Le navire qui voit l’autre sur tribord dans cette rencontre doit s’écarter.', 'ripam'],
    [2, 'Dans un face-à-face à risque entre deux bateaux à moteur à vue, quelle action est prévue ?', ['Chacun vient sur bâbord', 'Le plus lent stoppe', 'Chacun vient sur tribord'], 2, 'Chacun modifie son cap vers tribord et les bateaux se passent bâbord contre bâbord.', 'ripam', 'route-face-a-face'],
    [2, 'Vous rattrapez une vedette dans un secteur arrière. Quelle obligation vous incombe ?', ['Dégager sa route jusqu’à ce que le dépassement soit terminé', 'Lui demander de stopper', 'Conserver strictement votre cap'], 0, 'Le navire rattrapant doit s’écarter de la route du navire rattrapé jusqu’à être franchement dépassé et libre.', 'ripam'],
    [2, 'Un voilier sous voile seule vient de bâbord vers vous. Vous êtes en vedette à moteur, à vue, hors chenal, sans rattrapage. Qui s’écarte ?', ['Le voilier', 'La vedette', 'Le plus grand'], 1, 'Dans le cas ordinaire décrit, le navire à moteur s’écarte du navire à voile.', 'ripam'],
    [2, 'Au large, deux voiliers approchent à risque et reçoivent le vent de côtés opposés. Lequel doit s’écarter ?', ['Celui qui reçoit le vent par tribord', 'Celui qui a le plus grand mât', 'Celui qui reçoit le vent par bâbord'], 2, 'Lorsque le vent est de côtés différents, le voilier qui le reçoit sur bâbord s’écarte.', 'ripam'],
    [3, 'Sur un chenal étroit, comment une vedette de 8 m doit-elle se comporter face à un grand cargo qui dépend du chenal ?', ['Gêner son passage si elle est à tribord', 'Ne pas gêner son passage et rester dans la mesure du possible près du bord extérieur tribord', 'Passer obligatoirement devant lui'], 1, 'Un navire de moins de 20 m ne doit pas gêner le navire qui ne peut naviguer en sécurité qu’à l’intérieur du chenal (règle 9).', 'ripam'],
    [3, 'Vous devez traverser une voie du dispositif de séparation du trafic. Quel cap choisir autant que possible ?', ['Parallèle au trafic et contre son sens', 'Vers le navire le plus proche', 'Presque à angle droit par rapport au trafic'], 2, 'Le RIPAM prescrit, lorsque la traversée est nécessaire, un cap aussi proche que possible de l’angle droit de la direction générale du trafic.', 'ripam'],
    [3, 'Dans le brouillard, sans contact visuel, vous entendez un signal apparemment sur l’avant du travers et le risque n’a pas été exclu. Que faire ?', ['Augmenter la vitesse', 'Réduire à la vitesse minimale permettant de tenir le cap, et au besoin casser l’erre', 'Venir immédiatement sur bâbord dans tous les cas'], 1, 'La règle 19 impose dans ces circonstances de ralentir et si nécessaire de stopper l’erre, avec une extrême prudence.', 'ripam'],
    [3, 'Vous devez initialement conserver cap et vitesse en situation de croisement, mais l’autre bateau ne manœuvre pas et l’abordage devient imminent.', ['Continuez sans réagir', 'Manœuvrez pour contribuer à éviter l’abordage', 'Attendez que la collision se produise'], 1, 'La règle 17 prévoit que le navire privilégié doit finalement agir lorsque l’abordage ne peut plus être évité par la seule action de l’autre.', 'ripam'],
    [1, 'Quels moyens font partie de la veille ?', ['Les yeux', 'L’ouïe', 'Les moyens disponibles adaptés aux circonstances'], [0,1,2], 'La règle 5 exige une veille visuelle, auditive et l’usage des moyens adaptés.', 'ripam'],
    [2, 'Un voilier avance avec les voiles et son moteur en fonctionnement propulsif. Dans les règles de route, il est considéré comme…', ['Un navire à moteur', 'Un navire au mouillage', 'Un voilier sous voile seule'], 0, 'Un navire sous voile ayant recours à la propulsion mécanique est traité comme un moteur.', 'ripam']
  ]),
  ...questionSet('feux', [
    [1, 'De quelle couleur est le feu de côté bâbord ?', ['Blanc', 'Vert', 'Rouge'], 2, 'Le feu de bâbord est rouge, celui de tribord vert.', 'ripam'],
    [1, 'Quel est le secteur du feu de poupe blanc ?', ['135° vers l’arrière', '225° vers l’avant', '360°'], 0, 'Le feu de poupe blanc est visible sur 135° vers l’arrière.', 'ripam'],
    [2, 'De jour, quel signe montre normalement un voilier propulsé en même temps par son moteur ?', ['Un cône pointe vers le haut', 'Un cône pointe en bas', 'Deux boules noires'], 1, 'Le cône pointe en bas indique l’usage de la propulsion mécanique.', 'ripam'],
    [2, 'Quel navire présente normalement une boule noire de jour ?', ['Navire au mouillage', 'Navire en train de chaluter', 'Voilier au moteur'], 0, 'La boule noire est la marque de mouillage prescrite, sous réserve d’exceptions pour certains petits navires.', 'ripam'],
    [2, 'Deux feux rouges visibles sur tout l’horizon, l’un au-dessus de l’autre, signalent quelle situation ?', ['Un navire non maître de sa manœuvre', 'Un bateau qui traverse le port', 'Un voilier toutes voiles'], 0, 'Deux feux rouges verticaux caractérisent le navire non maître de sa manœuvre. D’autres feux peuvent être prescrits selon la situation.', 'ripam'],
    [2, 'Vous voyez un feu vert au-dessus d’un blanc, visibles sur tout l’horizon : quelle activité ?', ['Pêche autre que le chalutage', 'Chalutage', 'Mouillage'], 1, 'Vert sur blanc identifie le navire en train de chaluter.', 'ripam'],
    [3, 'Quelle combinaison correspond à un navire en train de pêcher autrement qu’au chalut ?', ['Blanc sur rouge', 'Rouge sur vert', 'Rouge sur blanc'], 2, 'Un navire en train de pêcher autrement qu’au chalut montre rouge sur blanc.', 'ripam'],
    [3, 'Trois feux sur tout l’horizon rouge-blanc-rouge de haut en bas, signalent quelle catégorie ?', ['Navire au mouillage', 'Navire à capacité de manœuvre restreinte', 'Navire uniquement à voile'], 1, 'Rouge-blanc-rouge indique un navire à capacité de manœuvre restreinte.', 'ripam'],
    [3, 'Dans un remorquage classique par l’arrière, si la remorque dépasse 200 m, combien de feux de tête de mât superposés le remorqueur montre-t-il vers l’avant ?', ['Deux', 'Quatre', 'Trois'], 2, 'Le troisième feu blanc de tête de mât s’ajoute si la longueur de remorque dépasse 200 m.', 'ripam'],
    [2, 'À quels moments les feux de navigation prescrits s’emploient-ils ?', ['Du coucher au lever du soleil', 'Également de jour en visibilité réduite selon le RIPAM', 'Uniquement lors des contrôles'], [0,1], 'La règle 20 vise la nuit et la visibilité réduite de jour dans les conditions prévues.', 'ripam']
  ]),
  ...questionSet('signaux', [
    [1, 'Quel signal sonore annonce une modification de cap vers tribord, à vue, entre navires à propulsion mécanique ?', ['Deux brefs', 'Un bref', 'Trois brefs'], 1, 'Un son bref signifie que le navire vient sur tribord.', 'ripam'],
    [1, 'Deux sons brefs signifient…', ['Je viens sur bâbord', 'Je viens sur tribord', 'Je suis au mouillage'], 0, 'Deux sons brefs indiquent une modification de cap vers bâbord.', 'ripam'],
    [2, 'Trois sons brefs indiquent…', ['Que le bateau recule nécessairement déjà', 'Que les machines battent en arrière', 'Un danger de météo'], 1, 'Le moteur est utilisé en marche arrière. Le navire peut avoir encore de l’erre vers l’avant.', 'ripam'],
    [2, 'À vue, au moins cinq sons brefs et rapides émis au sifflet traduisent…', ['Une demande d’accès au port', 'Un mouvement bâbord', 'Un doute sur l’intention ou la manœuvre de l’autre navire'], 2, 'Le signal de doute ou d’avertissement comprend au moins cinq sons brefs rapides.', 'ripam'],
    [3, 'En visibilité réduite, un moteur faisant route sans aucune erre émet quoi en principe ?', ['Deux sons prolongés espacés d’environ 2 s, toutes les 2 min au plus', 'Un bref toute les 3 min', 'Trois brefs toutes les 30 s'], 0, 'La règle 35 distingue un moteur ayant de l’erre (un prolongé) et un moteur sans erre (deux prolongés).', 'ripam'],
    [3, 'Dans le brouillard, un navire à voile seul émet normalement…', ['Trois sons brefs', 'Un prolongé suivi de deux brefs, toutes les deux minutes au plus', 'Un bref suivi de deux prolongés'], 1, 'Un prolongé et deux brefs est le signal applicable notamment au voilier sous voile seule.', 'ripam'],
    [1, 'Quels éléments peuvent indiquer une détresse maritime ?', ['Une fumée orange', 'Une fusée à étoiles rouges', 'Un feu de côté vert normal'], [0,1], 'La fumée orange et les fusées rouges sont des signaux de détresse reconnus.', 'ripam'],
    [2, 'Trois feux rouges fixes superposés au contrôle d’un port indiquent…', ['Passage dans un sens', 'Passage interdit', 'Passage réservé aux bateaux de plus de 12 m'], 1, 'Les trois feux rouges fixes interdisent de passer.', 'port'],
    [3, 'De haut en bas, quels feux portuaires indiquent un passage soumis à autorisation spécifique ?', ['Vert-blanc-vert', 'Vert-vert-blanc', 'Rouge-rouge-rouge'], 0, 'Vert-blanc-vert signifie qu’une autorisation particulière est nécessaire (Shom, signalisation portuaire).', 'port'],
    [3, 'Un disque noir hissé de jour comme signal météo international annonce…', ['Une marée basse', 'Un cyclone uniquement', 'Un vent fort de force 6 à 7, de toute direction'], 2, 'Le signal diurne disque noir correspond à l’avis de vent fort, force 6 à 7.', 'port']
  ]),

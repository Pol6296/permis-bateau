// Programme officiel de l'épreuve théorique · permis plaisance, option côtière
// Propriétaire : Mission 1 · Recherche. Format : docs/ARCHITECTURE.md § 4.
//
// Texte de référence : arrêté du 28 septembre 2007, article 1.2 (rédaction en vigueur depuis le
// 1er juin 2022), qui compte 14 rubriques. Lu le 21/12/2026 dans la copie de la base LEGI consolidée
// au 04/09/2026 (Légifrance refuse les accès automatisés). Chaque thème ci-dessous indique la
// rubrique officielle (champ `rubrique`, 1 à 14) dont il découle. `texteOfficiel` reprend la
// formulation du texte (citation exacte entre guillemets français, sinon reformulation fidèle).
//
// Réforme annoncée : le ministère a annoncé le 26/11/2026 de nouvelles questions à partir du
// 1er avril 2027 (format de 40 questions inchangé). Aucun texte modifiant l'article 1.2 n'est
// publié au 21/12/2026. Les thèmes renforcés sont signalés dans `notes`.
//
// poidsExamen : CONVENTION INTERNE, NON OFFICIELLE. Poids relatif servant à composer un examen
// blanc varié (le moteur normalise). La répartition des questions de l'examen officiel par thème
// n'est pas publiée. Ne jamais présenter ces poids comme ceux de l'examen.

export const programme = [
  // ---------------------------------------------------------------- Rubrique 7 : titre de conduite
  {
    id: 'titre-conduite',
    rubrique: 7,
    domaine: 'Réglementation du permis',
    intitule: 'Le permis plaisance : seuil de 4,5 kW, options, extensions, âge, prérogatives de l\'option côtière',
    texteOfficiel: '« la réglementation relative au titre de conduite des bateaux de plaisance à moteur »',
    sources: ['program', 'reg', 'exam'],
    modules: ['depart'],
    poidsExamen: 1,
    notes: 'Décret 2007-1167, art. 2 et 3 : permis exigé au-delà de 4,5 kW ; côtière jusqu\'à 6 milles d\'un abri ; hauturière au-delà ; 16 ans. Aucune restriction jour/nuit. Voilier en mer : pas de permis.',
  },

  // ---------------------------------------------------------------- Rubriques 1 et 2 : balisage
  {
    id: 'balisage-cotier',
    rubrique: 1,
    domaine: 'Balisage',
    intitule: 'Balisage latéral (région A), bifurcations, cardinal, danger isolé, eaux saines, marques spéciales, danger nouveau',
    texteOfficiel: '« le balisage des côtes, le balisage des plages et les pictogrammes à l\'exception des marques de musoir »',
    sources: ['program', 'buoy', 'sigmar', 'port'],
    modules: ['balisage'],
    poidsExamen: 3,
    notes: 'Formes, couleurs, voyants, couleurs et rythmes des feux, côté de passage. Les marques de musoir (extrémités de jetées) sont exclues du programme.',
  },
  {
    id: 'balisage-region-b',
    rubrique: 2,
    domaine: 'Balisage',
    intitule: 'Initiation au balisage de la région B (couleurs latérales inversées)',
    texteOfficiel: '« l\'initiation au système de balisage région " B " »',
    sources: ['program', 'buoy'],
    modules: ['balisage'],
    poidsExamen: 1,
    notes: 'Région B en France : Guadeloupe, Martinique, Guyane, Saint-Pierre-et-Miquelon (arrêté du 30/11/2017, annexe I, 2.2). Formes inchangées, couleurs et voyants inversés.',
  },
  {
    id: 'balisage-plages',
    rubrique: 1,
    domaine: 'Balisage',
    intitule: 'Balisage des plages : limite des 300 m, chenaux traversiers, zones réglementées, pictogrammes',
    texteOfficiel: '« le balisage des côtes, le balisage des plages et les pictogrammes à l\'exception des marques de musoir »',
    sources: ['program', 'beachLaw', 'beach'],
    modules: ['balisage', 'loisirs'],
    poidsExamen: 2,
    notes: 'Arrêté du 27/03/1991 : bouées jaunes sans voyant ; sphériques pour la limite (environ tous les 200 m) et les zones ; chenal traversier cylindrique à bâbord et conique à tribord en accédant au rivage. Pictogramme bleu = autorisation, cerclé et barré de rouge = interdiction.',
  },

  // ---------------------------------------------------------------- Rubrique 3 et 6 : règles de route
  {
    id: 'barre-route',
    rubrique: 3,
    domaine: 'Règles de route',
    intitule: 'Règles de barre et de route : veille, vitesse de sécurité, risque d\'abordage, rencontres, priorités',
    texteOfficiel: '« les règles de barre et de route »',
    sources: ['program', 'ripam'],
    modules: ['route'],
    poidsExamen: 3,
    notes: 'RIPAM règles 5 à 8 et 11 à 18. Toujours préciser dans l\'énoncé le type des navires et l\'angle de rencontre.',
  },
  {
    id: 'navires-professionnels',
    rubrique: 6,
    domaine: 'Règles de route',
    intitule: 'Navigation avec les navires professionnels : chenaux étroits, dispositifs de séparation du trafic, pêcheurs, navires à capacité restreinte',
    texteOfficiel: '« les règles de navigation et de sécurité entre navires de plaisance et entre navires de plaisance et navires professionnels »',
    sources: ['program', 'ripam'],
    modules: ['route'],
    poidsExamen: 2,
    notes: 'RIPAM règles 9, 10, 18 (navire < 20 m et voilier ne gênent pas le navire contraint au chenal ou suivant une voie de DST).',
  },

  // ---------------------------------------------------------------- Rubrique 4 : signaux
  {
    id: 'signaux-manoeuvre',
    rubrique: 4,
    domaine: 'Signaux',
    intitule: 'Signaux sonores de manœuvre et d\'avertissement',
    texteOfficiel: '« les signaux : les signaux phoniques de manœuvre et d\'avertissement ; … »',
    sources: ['program', 'ripam'],
    modules: ['signaux'],
    poidsExamen: 2,
    notes: 'RIPAM règles 32 et 34.',
  },
  {
    id: 'visibilite-restreinte',
    rubrique: 4,
    domaine: 'Signaux',
    intitule: 'Visibilité restreinte : conduite à tenir et signaux de brume',
    texteOfficiel: '« … les signaux phoniques par visibilité réduite ; … » et (rubrique 6) « la conduite en visibilité restreinte »',
    sources: ['program', 'ripam'],
    modules: ['signaux', 'route'],
    poidsExamen: 2,
    notes: 'RIPAM règles 19 et 35. Navire < 12 m : autre signal sonore efficace toutes les 2 min au plus (règle 35 j).',
  },
  {
    id: 'signaux-detresse',
    rubrique: 4,
    domaine: 'Signaux',
    intitule: 'Signaux de détresse visuels et sonores',
    texteOfficiel: '« … les signaux de détresse ; … »',
    sources: ['program', 'ripam', 'port', 'safety'],
    modules: ['signaux', 'vhf'],
    poidsExamen: 1,
    notes: 'RIPAM annexe IV ; Shom ouvrage 3, § 2.4. Armement côtier : 3 feux rouges à main (div. 240, art. 240-2.04).',
  },
  {
    id: 'trafic-portuaire',
    rubrique: 4,
    domaine: 'Signaux',
    intitule: 'Signaux réglementant le trafic portuaire',
    texteOfficiel: '« … les signaux régissant le trafic portuaire ; … »',
    sources: ['program', 'port'],
    modules: ['signaux'],
    poidsExamen: 1,
    notes: 'Shom ouvrage 3, § 2.1 : cinq messages principaux (3 feux superposés) et messages d\'exemption (feu jaune).',
  },
  {
    id: 'signaux-meteo',
    rubrique: 4,
    domaine: 'Signaux',
    intitule: 'Signaux météorologiques : feux d\'avis de vent fort, signaux internationaux d\'avis de tempête',
    texteOfficiel: '« … les signaux météorologiques »',
    sources: ['program', 'port'],
    modules: ['signaux', 'meteo'],
    poidsExamen: 1,
    notes: 'Shom ouvrage 3, § 2.3.1 et 2.3.2 (version à jour au 27/11/2024).',
  },

  // ---------------------------------------------------------------- Rubrique 5 : feux et marques
  {
    id: 'feux-marques',
    rubrique: 5,
    domaine: 'Feux et marques',
    intitule: 'Feux et marques des navires : secteurs, navires à moteur et à voile, pêche, mouillage, échouement, remorquage, non maître, capacité restreinte',
    texteOfficiel: '« les feux et marques des navires »',
    sources: ['program', 'ripam'],
    modules: ['feux'],
    poidsExamen: 3,
    notes: 'RIPAM règles 20 à 31. Toujours indiquer l\'angle d\'observation et, si utile, la longueur du navire.',
  },

  // ---------------------------------------------------------------- Rubrique 6 : navigation et sécurité
  {
    id: 'categories-ce',
    rubrique: 6,
    domaine: 'Sécurité',
    intitule: 'Catégories de conception CE (A, B, C, D) ; nombre de personnes et charge à bord',
    texteOfficiel: '« les catégories de conception des navires de plaisance marqués CE ; le nombre de personnes ou la charge embarquées »',
    sources: ['program', 'design', 'designMer', 'safety'],
    modules: ['securite'],
    poidsExamen: 1,
    notes: 'Directive 2013/53/UE, annexe I.A.1. Div. 240, art. 240-2.01 : plaque constructeur jamais dépassée ; enfants de moins d\'1 an non comptés.',
  },
  {
    id: 'zones-usage',
    rubrique: 6,
    domaine: 'Partage du plan d\'eau',
    intitule: 'Limitations de la navigation : zones interdites, vitesse (5 nœuds dans la bande des 300 m), zones conchylicoles',
    texteOfficiel: '« les limitations de la navigation (zones interdites, limitations de vitesse, signalisation des plongeurs sous-marins et distance de sécurité, zones de conchyliculture) »',
    sources: ['program', 'local', 'localAtl', 'localManche'],
    modules: ['loisirs'],
    poidsExamen: 2,
    notes: 'La limite de 5 nœuds dans la bande des 300 m est fixée par les arrêtés des trois préfets maritimes de métropole (identique sur les trois façades, même sans balisage), pas par un texte national.',
  },
  {
    id: 'plongee',
    rubrique: 6,
    domaine: 'Partage du plan d\'eau',
    intitule: 'Signalisation des plongeurs (pavillon Alpha, pavillon rouge à diagonale blanche) et distance de sécurité',
    texteOfficiel: '« … signalisation des plongeurs sous-marins et distance de sécurité … »',
    sources: ['program', 'ripam', 'local', 'localAtl', 'localManche'],
    modules: ['loisirs'],
    poidsExamen: 1,
    notes: 'Distance de 100 m autour de la marque : navigation interdite en Manche et en Atlantique (arrêtés 41/2018 art. 4, 2018/090 art. 3-4) ; en Méditerranée, vitesse réduite et au plus 5 nœuds dans ce rayon (arrêté 109/2024 art. 6). Règle à enseigner : rester à plus de 100 m.',
  },
  {
    id: 'armement',
    rubrique: 6,
    domaine: 'Sécurité',
    intitule: 'Matériel d\'armement et de sécurité : basique (< 2 milles) et côtier (2 à < 6 milles d\'un abri)',
    texteOfficiel: '« le matériel d\'armement et de sécurité des navires de plaisance de la catégorie côtière et ses compléments »',
    sources: ['program', 'safety'],
    modules: ['securite'],
    poidsExamen: 3,
    notes: 'Division 240, édition JORF du 08/06/2026 : art. 240-2.03 (basique), 240-2.04 (côtier). Le texte du programme emploie l\'ancienne expression « catégorie côtière » : on l\'entend comme l\'armement côtier actuel. Seuil semi-hauturier à partir de 6 milles.',
  },
  {
    id: 'documents',
    rubrique: 6,
    domaine: 'Sécurité',
    intitule: 'Pièces administratives à bord : permis, titre de navigation / acte de francisation, licence radio',
    texteOfficiel: '« … ainsi que les pièces administratives à posséder à bord »',
    sources: ['program', 'register', 'license', 'safety'],
    modules: ['securite'],
    poidsExamen: 1,
    notes: 'Distinguer les documents du conducteur (permis) et du navire (titre de navigation ou de francisation, licence de station radio si VHF). Le détail exact des pièces doit être relu sur la page « register » avant de rédiger des questions.',
  },

  // ---------------------------------------------------------------- Rubrique 8 : VHF et sauvetage
  {
    id: 'vhf-smdsm',
    rubrique: 8,
    domaine: 'Radio',
    intitule: 'VHF marine et SMDSM : voies 16 et 70, MMSI, ASN, zones A1 à A4, licence, qualification, alphabet phonétique',
    texteOfficiel: '« connaissances élémentaires du service mobile maritime, du système mondial de détresse et de sécurité en mer (SMDSM) et du bon usage d\'une station radioélectrique fonctionnant dans la gamme des ondes métriques (VHF) : fréquences, voies, alphabet phonétique et notions de langue anglaise de base … ; numéro MMSI et appel sélectif numérique (ASN), zones du SMDSM »',
    sources: ['program', 'vhf', 'license'],
    modules: ['vhf'],
    poidsExamen: 2,
    notes: 'Manuel CRR ANFR, éd. juin 2025. Le permis côtier vaut qualification pour VHF fixe ou portative ASN dans les eaux territoriales françaises.',
  },
  {
    id: 'detresse-urgence',
    rubrique: 8,
    domaine: 'Radio',
    intitule: 'Communications de détresse, d\'urgence et de sécurité ; organisation du sauvetage en mer (CROSS, 196)',
    texteOfficiel: '« communications liées à la détresse et à la sécurité, protection des fréquences de détresse ; l\'organisation du sauvetage en mer »',
    sources: ['program', 'vhf', 'cross', 'sauvetage'],
    modules: ['vhf'],
    poidsExamen: 1,
    notes: 'MAYDAY, PAN PAN, SÉCURITÉ. En mer, VHF 16 prioritaire ; le 196 sert depuis le littoral ou un téléphone (gratuit, 24 h/24).',
  },

  // ---------------------------------------------------------------- Rubrique 9 : engins tractés, responsabilité
  {
    id: 'engins-tractes',
    rubrique: 9,
    domaine: 'Partage du plan d\'eau',
    intitule: 'Ski nautique et engins tractés',
    texteOfficiel: '« les règles de la pratique du ski nautique et des engins tractés »',
    sources: ['program', 'local', 'localAtl'],
    modules: ['loisirs'],
    poidsExamen: 1,
    notes: 'Arrêtés de préfecture maritime : deux personnes à bord (pilote + observateur de 16 ans au moins en Méditerranée), de jour, hors bande des 300 m sauf chenaux, capacité à embarquer les personnes tractées, EIF des personnes tractées. Détails variables par façade.',
  },
  {
    id: 'responsabilite',
    rubrique: 9,
    domaine: 'Sécurité',
    intitule: 'Responsabilité du chef de bord, conséquences juridiques, réactions en cas de danger grave ou de détresse ; assistance',
    texteOfficiel: '« la responsabilité du chef de bord et ses conséquences juridiques ; les bonnes réactions du chef de bord en cas de danger grave ou de détresse lors de la navigation »',
    sources: ['program', 'safety', 'assistance', 'rescue', 'reform2027'],
    modules: ['securite'],
    poidsExamen: 1,
    notes: 'Div. 240, art. 240-1.03. Thème renforcé à partir du 01/04/2027 (rôle du chef de bord, alcool et stupéfiants, comportements responsables). Infractions d\'ivresse manifeste et de défaut de maîtrise (décret n° 2026-434) : contenu exact à vérifier, voir REGLEMENTATION.md.',
  },

  // ---------------------------------------------------------------- Rubrique 10 : carburant
  {
    id: 'carburant',
    rubrique: 10,
    domaine: 'Préparation',
    intitule: 'Notions d\'autonomie en carburant',
    texteOfficiel: '« des notions d\'autonomie en matière de carburant »',
    sources: ['program', 'rescue'],
    modules: ['securite'],
    poidsExamen: 1,
    notes: 'Aucune règle chiffrée officielle de réserve. La « règle du tiers » (un tiers aller, un tiers retour, un tiers de réserve) est un usage pédagogique à présenter comme tel.',
  },

  // ---------------------------------------------------------------- Rubrique 11 : environnement
  {
    id: 'environnement-rejets',
    rubrique: 11,
    domaine: 'Environnement',
    intitule: 'Rejets, équipement sanitaire des navires habitables (eaux noires), peintures antisalissures',
    texteOfficiel: '« la protection de l\'environnement : les rejets, l\'équipement sanitaire des navires habitables, les peintures antisalissures »',
    sources: ['program', 'environment', 'sewage'],
    modules: ['environnement'],
    poidsExamen: 1,
    notes: 'Code du tourisme, art. L341-13-1 (navires avec toilettes construits après le 01/01/2008).',
  },
  {
    id: 'environnement-peche',
    rubrique: 11,
    domaine: 'Environnement',
    intitule: 'Pêche de loisir : vente interdite, tailles minimales, marquage, pêche sous-marine, enregistrement et déclaration',
    texteOfficiel: '« la protection de la ressource halieutique : interdiction de vente, de colportage et d\'achat du poisson provenant de la pêche de loisir, réglementation de la pêche sous-marine, protection de la faune et de la flore »',
    sources: ['program', 'fishingLaw', 'fishing', 'fishingFlyer'],
    modules: ['environnement'],
    poidsExamen: 1,
    notes: 'CRPM R921-83 (vente interdite), R921-90 (fusil-harpon interdit avant 16 ans). Enregistrement RecFishing obligatoire depuis le 12/02/2026 pour les 16 ans et plus pêchant des espèces listées (page ministère MAJ 30/09/2026).',
  },
  {
    id: 'environnement-milieu',
    rubrique: 11,
    domaine: 'Environnement',
    intitule: 'Protection de la faune et de la flore : herbiers (posidonies, zostères), mouillage responsable, mammifères marins',
    texteOfficiel: '« … protection de la faune et de la flore »',
    sources: ['program', 'environment', 'reform2027'],
    modules: ['environnement'],
    poidsExamen: 1,
    notes: 'Thème ajouté par la mission 1 : explicitement renforcé par la réforme annoncée au 01/04/2027 (posidonies en Méditerranée, zostères en Atlantique et Manche, bonnes pratiques de mouillage).',
  },

  // ---------------------------------------------------------------- Rubrique 12 : météo
  {
    id: 'meteo',
    rubrique: 12,
    domaine: 'Météo',
    intitule: 'Se procurer les prévisions ; échelle de Beaufort ; état de la mer',
    texteOfficiel: '« la météorologie : savoir se procurer les prévisions ; connaître l\'échelle anémométrique Beaufort et l\'état de la mer »',
    sources: ['program', 'weather', 'weatherGuide', 'beaufort'],
    modules: ['meteo'],
    poidsExamen: 1,
    notes: 'Bulletin côte (20 milles), BMS-côte dès force 7. Les vitesses du tableau Beaufort sont des vents moyens ; rafales 40 à 50 % plus fortes.',
  },

  // ---------------------------------------------------------------- Rubrique 13 : carte et marée
  {
    id: 'carte-maree',
    rubrique: 13,
    domaine: 'Navigation',
    intitule: 'Lecture élémentaire de la carte marine ; notions de marée et conséquences sur la navigation',
    texteOfficiel: '« l\'initiation à la lecture d\'une carte marine : connaissance des symboles élémentaires, notions élémentaires sur la marée et ses conséquences sur la navigation »',
    sources: ['program', 'cards', 'zeroHydro', 'tides'],
    modules: ['cartes'],
    poidsExamen: 1,
    notes: 'Zéro hydrographique ≈ plus basses mers astronomiques. La règle des douzièmes est au programme de l\'extension hauturière (art. 4.2) ; en côtier, elle reste une notion d\'approfondissement.',
  },
  {
    id: 'aides-numeriques',
    rubrique: 13,
    domaine: 'Navigation',
    intitule: 'Outils numériques d\'aide à la navigation : usages et limites',
    texteOfficiel: 'Pas de rubrique explicite dans l\'article 1.2 en vigueur ; thème annoncé pour les questions à partir du 01/04/2027.',
    sources: ['reform2027'],
    modules: ['cartes'],
    poidsExamen: 1,
    notes: 'Thème ajouté par la mission 1 sur la base du communiqué du 26/11/2026. Rester général (le GPS et la cartographie électronique ne dispensent pas de la veille, de la carte à jour ni du compas obligatoire en côtier).',
  },

  // ---------------------------------------------------------------- Rubrique 14 : écluses
  {
    id: 'ecluses',
    rubrique: 14,
    domaine: 'Navigation',
    intitule: 'Règles d\'utilisation des écluses gardées ou automatiques',
    texteOfficiel: '« les règles d\'utilisation des écluses gardées ou automatiques »',
    sources: ['program', 'lock', 'lockNotice'],
    modules: ['loisirs'],
    poidsExamen: 1,
    notes: 'Présent au programme côtier (14e rubrique, texte en vigueur). Wikipédia affirme le contraire : erreur. Contenu à limiter aux règles générales (attendre l\'autorisation d\'entrer, s\'amarrer, moteur coupé, suivre les consignes de l\'éclusier ou du dispositif automatique, gilets). Module de rattachement à arbitrer (proposé : cartes ou loisirs).',
  },
];

export default programme;

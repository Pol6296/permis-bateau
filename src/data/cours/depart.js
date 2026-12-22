// Module 1 · Premiers repères. Contenu original (Mission 2 · Pédagogie), vérifié le 21/12/2026.
export default {
  id: 'depart',
  titre: 'Premiers repères',
  resume: 'Ce que permet le permis côtier, comment se passe l’examen, et les mots indispensables pour parler du bateau.',
  lecons: [
    {
      id: 'depart-permis',
      titre: 'Le permis côtier : ce qu’il permet',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Savoir quand le permis plaisance est obligatoire.',
        'Connaître la limite de navigation de l’option côtière.',
        'Comprendre ce qu’est un abri et pourquoi il change avec la météo.'
      ],
      intro: 'Vous avez peut-être déjà loué un petit bateau sans permis sur un lac. Dès que le moteur devient un peu plus puissant, la loi demande un titre de conduite. Voyons ce que l’option côtière autorise, et ce qu’elle n’autorise pas.',
      blocs: [
        { type: 'texte', titre: 'Quand faut-il un permis ?', texte: 'Le permis plaisance est exigé pour conduire un bateau de plaisance à moteur dont la puissance dépasse **4,5 kW**, soit environ 6 chevaux. En dessous de ce seuil, aucun permis n’est demandé ; au-dessus, il faut un permis, quelle que soit la taille du bateau. Le permis existe en deux options de base : l’**option côtière**, pour la mer, et l’option eaux intérieures, pour les fleuves, rivières et canaux.' },
        { type: 'texte', titre: 'Jusqu’où peut-on aller ?', texte: 'Avec l’option côtière, vous pouvez naviguer de jour comme de nuit, **jusqu’à 6 milles d’un abri**. Un [[Mille marin]] mesure 1 852 mètres : 6 milles font donc un peu plus de 11 kilomètres. Pour aller plus loin, il faut l’extension hauturière. Le permis côtier ne limite ni la longueur du bateau ni la puissance du moteur.' },
        { type: 'texte', titre: 'Et les voiliers ?', texte: 'En mer, le décret ne vise que les bateaux **à moteur** : un voilier peut être conduit sans permis, même s’il possède un moteur auxiliaire. Attention : un bateau très lourd avec peu de voilure peut être classé « bateau à moteur » par le décret ; il faut alors le permis. Le voilier reste soumis aux règles de route, aux feux et au matériel de sécurité que vous allez apprendre.' },
        { type: 'texte', titre: 'Qu’est-ce qu’un abri ?', texte: 'Un [[Abri]] est un endroit de la côte où le bateau et son équipage peuvent se mettre en sécurité, en mouillant, en accostant ou en se posant sur une plage (on dit « atterrir »), **puis repartir sans aide**, compte tenu des conditions du moment. Ce n’est pas forcément un port : une crique bien protégée peut convenir par beau temps. À l’inverse, un port dont l’entrée devient dangereuse par forte houle n’est plus un abri ce jour-là. La notion dépend donc du bateau et de la météo du moment. La définition officielle figure dans la division 240 (règles de sécurité) ; on l’applique aussi à la limite des 6 milles du permis côtier.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Vous partez de La Trinité vers une île située à 5 milles. Par beau temps, le port de l’île et votre port de départ sont deux abris : vous restez bien dans la limite. Si la houle se lève et ferme l’entrée du port de l’île, le seul abri utilisable redevient votre port de départ. Refaites alors le calcul avant de vous éloigner.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Votre beau-frère vous propose de conduire son semi-rigide équipé d’un moteur de 40 chevaux pour une balade le long de la côte.', question: 'Avez-vous besoin du permis côtier ?', reponse: 'Oui. 40 chevaux dépassent largement 4,5 kW (environ 6 chevaux). Le titulaire du permis doit être aux commandes ; la taille du semi-rigide ne change rien.' },
        { type: 'astuce', texte: 'Retenez le trio « 4,5 – 6 – 16 » : plus de **4,5 kW**, jusqu’à **6 milles** d’un abri, dès **16 ans**.' },
        { type: 'attention', texte: 'La limite des 6 milles se mesure depuis un abri, pas depuis votre port de départ ni depuis « la côte » en général. En cas de doute sur un abri, considérez-le comme indisponible.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Le décret n° 2007-1167 prévoit aussi une option eaux intérieures (avec une extension « grande plaisance » pour les bateaux de 20 m et plus) et l’extension hauturière, qui lève la limite des 6 milles. Le matériel de sécurité, lui, est défini par une autre réglementation (la division 240) avec ses propres seuils de distance : vous les verrez dans le module Sécurité.' }
      ],
      pointsCles: [
        'Permis obligatoire au-delà de 4,5 kW (environ 6 ch).',
        'Option côtière : jusqu’à 6 milles d’un abri, de jour comme de nuit.',
        'Un abri dépend du bateau et des conditions du moment.',
        'Un mille marin vaut 1 852 m.'
      ],
      termes: ['Abri', 'Mille marin', 'Permis côtier'],
      themes: ['titre-conduite'],
      sources: ['reg', 'safety']
    },
    {
      id: 'depart-examen',
      titre: 'L’examen et la formation',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Connaître les étapes pour obtenir un premier permis.',
        'Connaître le format de l’épreuve théorique et le seuil de réussite.',
        'Savoir comment utiliser ce site pour s’y préparer.'
      ],
      intro: 'Le permis s’obtient en deux temps : une formation dans un bateau-école agréé, puis un questionnaire sur tablette. Rien d’insurmontable, à condition de s’entraîner régulièrement.',
      blocs: [
        { type: 'texte', titre: 'La formation obligatoire', texte: 'Pour un premier permis, on s’inscrit dans un établissement de formation agréé (un bateau-école). La formation théorique dure **au moins 5 heures** en salle, avec un formateur. La formation pratique dure **au moins 3 h 30**, dont **2 heures de conduite** effective par élève. Le formateur valide vos compétences pratiques au fil des séances.' },
        { type: 'texte', titre: 'L’épreuve théorique', texte: 'L’épreuve se passe sur tablette, dans un centre d’un opérateur agréé (La Poste, Dekra, SGS « Objectif Code » ou Bureau Veritas « Code’nGo », selon le ministère). Elle comporte **40 questions**. Il faut au moins **35 bonnes réponses** : vous avez donc droit à 5 erreurs au maximum. Certaines questions ont plusieurs bonnes réponses. Un opérateur indique un temps de réponse limité, de l’ordre de 20 secondes par question : il faut donc répondre vite, d’où l’intérêt de s’entraîner.' },
        { type: 'texte', titre: 'Le dossier', texte: 'Le bateau-école constitue votre dossier : formulaire, photo, pièce d’identité, **certificat médical de moins de six mois** et timbre fiscal. Pour un premier permis, le ministère indique 78 € de timbre de délivrance et 30 € de droit d’inscription à l’épreuve, en plus du prix de la formation. Il faut avoir **16 ans** ; il n’y a pas d’âge maximum.' },
        { type: 'texte', titre: 'Après la réussite', texte: 'Une réussite à l’épreuve théorique reste valable **18 mois**. Le permis est délivré lorsque la théorie est réussie et la pratique validée.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Michel obtient 34 bonnes réponses sur 40. Il a fait 6 erreurs : c’est un échec, il doit repasser l’épreuve. Avec une seule erreur de moins, il aurait été reçu.' },
        { type: 'astuce', texte: 'Sur ce site, faites d’abord les leçons dans l’ordre, puis les exercices. Quand vous dépassez régulièrement 35/40 aux examens blancs, vous êtes prêt à vous inscrire.' },
        { type: 'attention', texte: 'Les questions de ce site sont originales et les examens blancs sont des entraînements : ils n’ont aucune valeur officielle et ne remplacent pas la formation en bateau-école.' },
        { type: 'attention', titre: 'Une réforme annoncée', texte: 'Le ministère a annoncé le 26 novembre 2026 une modernisation de l’épreuve théorique applicable au **1er avril 2027** (rôle du chef de bord, comportements responsables, protection du milieu, outils numériques). Au 21 décembre 2026, aucun texte réglementaire n’en précise encore le format : renseignez-vous auprès de votre bateau-école au moment de vous inscrire.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Si vous possédez déjà l’option eaux intérieures, vous êtes dispensé de la formation théorique pour l’option côtière et pouvez vous présenter en candidat libre à l’épreuve théorique. La formation pratique reste à faire selon les règles de l’arrêté du 28 septembre 2007.' }
      ],
      pointsCles: [
        'Au moins 5 h de théorie et 3 h 30 de pratique, dont 2 h de conduite.',
        'Épreuve : 40 questions, 35 bonnes réponses minimum (5 erreurs au plus).',
        'Certificat médical de moins de 6 mois ; 16 ans minimum.',
        'Réussite théorique conservée 18 mois.'
      ],
      termes: ['Bateau-école'],
      themes: ['titre-conduite'],
      sources: ['program', 'practice', 'exam', 'time', 'reform2027']
    },
    {
      id: 'depart-bord',
      titre: 'Parler le langage du bateau',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Distinguer bâbord et tribord sans hésiter.',
        'Nommer les principales parties du bateau.',
        'Comprendre « au vent » et « sous le vent ».'
      ],
      intro: 'À bord, « à gauche » ne veut rien dire : cela dépend de l’endroit où l’on regarde. Les marins utilisent des mots qui ne changent jamais, quelle que soit la position de celui qui parle. Ce vocabulaire revient dans toutes les questions de l’examen.',
      blocs: [
        { type: 'visuel', cle: 'bateau/vocabulaire', legende: 'Les côtés et les parties du bateau, vus du dessus.' },
        { type: 'texte', titre: 'Bâbord et tribord', texte: 'Imaginez-vous debout dans le bateau, **face à l’avant**. Le côté gauche s’appelle [[Bâbord]], le côté droit [[Tribord]]. Si vous vous retournez, bâbord reste du même côté du bateau : ce sont des côtés du bateau, pas de votre corps. La nuit, le feu de bâbord est rouge et celui de tribord vert.' },
        { type: 'texte', titre: 'L’avant et l’arrière', texte: 'L’avant du bateau s’appelle la [[Proue]] ; la pièce qui la termine et fend l’eau est l’[[Étrave]]. L’arrière est la [[Poupe]]. Le corps du bateau est la [[Coque]]. Le [[Travers]] est la direction perpendiculaire à l’axe du bateau, à droite ou à gauche : un objet « par le travers tribord » est exactement sur votre droite.' },
        { type: 'texte', titre: 'Sous l’eau et au-dessus', texte: 'Le [[Tirant d’eau]] est la hauteur de la partie immergée : un bateau qui « cale » 1 mètre touche le fond s’il y a moins d’un mètre d’eau. Le [[Franc-bord]] est la hauteur de coque hors de l’eau. Plus il est faible, plus les vagues entrent facilement à bord.' },
        { type: 'texte', titre: 'Le vent', texte: 'Le côté [[Au vent]] est celui qui reçoit le vent ; le côté [[Sous le vent]] est celui vers lequel il souffle. Un vent se nomme toujours d’après **la direction d’où il vient** : un vent d’ouest vient de l’ouest et pousse vers l’est.' },
        { type: 'texte', titre: 'Quelques mots utiles', texte: 'Une [[Amarre]] est un cordage qui retient le bateau au quai. Un [[Pare-battage]] est un coussin qui protège la coque contre le quai. Un [[Mouillage]] désigne à la fois le fait de jeter l’ancre et l’endroit où on le fait. Le [[Chef de bord]] est la personne responsable du bateau et de son équipage.' },
        { type: 'astuce', texte: 'Les mots avec un **a** vont ensemble : b**a**bord = g**a**uche. Les mots avec un **i** vont ensemble : tr**i**bord = dro**i**te. Et la nuit : rouge à bâbord, vert à tribord.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Vous êtes assis à l’arrière, face au sillage. Le formateur vous dit : « Regarde la bouée par tribord ! »', question: 'De quel côté de vous se trouve la bouée ?', reponse: 'Tribord est le côté droit du bateau quand on regarde vers l’avant. Comme vous regardez vers l’arrière, la bouée est à votre gauche.' },
        { type: 'attention', texte: 'Ne confondez pas le tirant d’eau (sous l’eau) et le tirant d’air (hauteur au-dessus de l’eau, utile sous un pont).' }
      ],
      pointsCles: [
        'Face à l’avant : bâbord à gauche, tribord à droite.',
        'Proue à l’avant, poupe à l’arrière, travers sur le côté.',
        'Le tirant d’eau est la hauteur de la partie immergée du bateau, jusqu’à son point le plus bas (quille, moteur ou hélice) : il faut toujours plus d’eau que cela sous le bateau.',
        'Un vent porte le nom de la direction d’où il vient.'
      ],
      termes: ['Bâbord', 'Tribord', 'Proue', 'Étrave', 'Poupe', 'Coque', 'Travers', 'Tirant d’eau', 'Franc-bord', 'Au vent', 'Sous le vent', 'Amarre', 'Pare-battage', 'Mouillage', 'Chef de bord'],
      themes: ['titre-conduite', 'responsabilite'],
      sources: ['practice', 'ripam']
    },
    {
      id: 'depart-mesures',
      titre: 'Distances, vitesses et directions',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Utiliser le mille et le nœud.',
        'Comprendre un cap et un relèvement en degrés.',
        'Faire un calcul simple de distance et de durée.'
      ],
      intro: 'En mer, on ne compte ni en kilomètres ni en kilomètres par heure. Deux unités suffisent : le mille et le nœud. Et les directions se donnent en degrés, comme sur une boussole.',
      blocs: [
        { type: 'texte', titre: 'Le mille et le nœud', texte: 'Le [[Mille marin]] vaut **1 852 m**. Le [[Nœud]] est une vitesse : **1 nœud = 1 mille par heure**. Un bateau à 10 nœuds parcourt 10 milles en une heure, soit un peu plus de 18 km/h.' },
        { type: 'texte', titre: 'Le calcul de base', texte: 'Distance = vitesse × durée. À 8 nœuds pendant 30 minutes (une demi-heure), vous parcourez 8 × 0,5 = **4 milles**. Pour une durée : durée = distance ÷ vitesse. 6 milles à 12 nœuds demandent 6 ÷ 12 = 0,5 heure, soit 30 minutes.' },
        { type: 'visuel', cle: 'bateau/cap-relevement', legende: 'Le cap est la direction de l’avant du bateau ; le relèvement est la direction dans laquelle on voit un objet. Tous deux se mesurent en degrés depuis le nord.' },
        { type: 'texte', titre: 'Cap et relèvement', texte: 'Les directions se mesurent en degrés, de 0 à 360, **dans le sens des aiguilles d’une montre** à partir du nord : l’est est à 090°, le sud à 180°, l’ouest à 270°. Le [[Cap]] est la direction vers laquelle pointe l’avant du bateau. Le [[Relèvement]] est la direction dans laquelle on voit un objet (un phare, un autre bateau). On mesure le cap avec un [[Compas]], la boussole du bord.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Vous faites cap au 180°, donc plein sud. Un phare se trouve exactement par votre travers tribord : vous le relevez au 270°, à l’ouest. En effet, quand on fait route au sud, la droite du bateau est tournée vers l’ouest.' },
        { type: 'astuce', texte: 'Pour passer des minutes aux heures : 15 min = 0,25 h ; 20 min = 1/3 h ; 30 min = 0,5 h ; 45 min = 0,75 h.' },
        { type: 'attention', texte: 'Le courant et le vent peuvent décaler votre trajectoire réelle par rapport au cap affiché. Vous verrez comment en tenir compte dans le module Cartes.' },
        { type: 'approfondir', titre: 'Pour aller plus loin', texte: 'Un mille correspond à une minute d’arc de latitude. C’est pour cela que, sur une carte marine, on mesure les distances sur l’échelle des latitudes (bords gauche et droit de la carte), jamais sur celle des longitudes.' }
      ],
      pointsCles: [
        '1 mille = 1 852 m ; 1 nœud = 1 mille par heure.',
        'Distance = vitesse × durée.',
        'Les directions se comptent en degrés depuis le nord, dans le sens des aiguilles d’une montre.',
        'Le cap concerne votre bateau ; le relèvement concerne un objet observé.'
      ],
      termes: ['Mille marin', 'Nœud', 'Cap', 'Relèvement', 'Compas'],
      themes: ['carte-maree', 'titre-conduite'],
      sources: ['reg', 'cards']
    }
  ],
  questions: [
    {
      id: 'depart-q001', type: 'choix', lecon: 'depart-permis', theme: 'titre-conduite', difficulte: 1, examen: true,
      enonce: 'À partir de quelle puissance de moteur le permis plaisance est-il obligatoire pour conduire un bateau de plaisance à moteur ?',
      options: ['Plus de 4,5 kW (environ 6 ch)', 'Plus de 15 kW (environ 20 ch)', 'Dès qu’il y a un moteur, quelle que soit sa puissance'],
      correct: [0],
      explication: 'Le seuil réglementaire est une puissance supérieure à 4,5 kW, soit environ 6 chevaux. Un petit moteur de 4 ch n’exige donc pas de permis, et 15 kW n’est pas un seuil prévu par le décret.',
      sources: ['reg'], reference: 'Décret n° 2007-1167, art. 1 et 2'
    },
    {
      id: 'depart-q002', type: 'choix', lecon: 'depart-permis', theme: 'titre-conduite', difficulte: 1, examen: true,
      enonce: 'Avec l’option côtière, jusqu’à quelle distance pouvez-vous naviguer ?',
      options: ['6 milles de la côte la plus proche', '6 milles d’un abri', '6 milles de votre port de départ', '12 milles d’un abri'],
      correct: [1],
      explication: 'La limite est de 6 milles d’un abri. Ce n’est ni la côte en général (une côte rocheuse n’est pas forcément un abri) ni le port de départ. Au-delà de 6 milles, il faut l’extension hauturière.',
      sources: ['reg'], reference: 'Décret n° 2007-1167, art. 2 a)'
    },
    {
      id: 'depart-q003', type: 'choix', lecon: 'depart-mesures', theme: 'titre-conduite', difficulte: 1, examen: true,
      enonce: 'Combien mesure un mille marin ?',
      options: ['1 000 m', '1 609 m', '1 852 m'],
      correct: [2],
      explication: 'Le mille marin vaut 1 852 m. 1 609 m correspond au mile terrestre anglo-saxon ; 1 000 m est le kilomètre.',
      sources: ['reg'], reference: 'Définition usuelle de navigation : 1 mille marin = 1 852 m (Shom, unités)'
    },
    {
      id: 'depart-q004', type: 'choix', lecon: 'depart-bord', theme: 'titre-conduite', difficulte: 1, examen: true,
      enonce: 'Vous êtes à bord, face à l’avant du bateau. Comment s’appelle le côté situé à votre droite ?',
      options: ['Bâbord', 'Tribord', 'La poupe'],
      correct: [1],
      explication: 'Face à l’avant, la droite est tribord et la gauche bâbord. La poupe désigne l’arrière du bateau, pas un côté.',
      sources: ['practice'], reference: 'Vocabulaire usuel du bord (formation pratique, arrêté du 28/09/2007, art. 3)'
    },
    {
      id: 'depart-q005', type: 'choix', lecon: 'depart-examen', theme: 'titre-conduite', difficulte: 1, examen: true,
      enonce: 'À l’épreuve théorique du permis côtier (40 questions), combien d’erreurs au maximum sont admises pour être reçu ?',
      options: ['3', '5', '8', '10'],
      correct: [1],
      explication: 'Il faut au moins 35 bonnes réponses sur 40, donc 5 erreurs au plus. Avec 6 erreurs, le score de 34/40 ne suffit pas.',
      sources: ['program'], reference: 'Arrêté du 28/09/2007, art. 1.1'
    },
    {
      id: 'depart-q006', type: 'choix', lecon: 'depart-mesures', theme: 'titre-conduite', difficulte: 1, examen: true,
      enonce: 'Que représente une vitesse de 1 nœud ?',
      options: ['1 kilomètre par heure', '1 mille par heure', '1 mètre par seconde'],
      correct: [1],
      explication: 'Le nœud est l’unité de vitesse marine : 1 mille (1 852 m) parcouru en une heure. C’est donc un peu plus de 1,8 km/h.',
      sources: ['reg'], reference: 'Définition usuelle de navigation : 1 nœud = 1 mille par heure (Shom, unités)'
    },
    {
      id: 'depart-q007', type: 'multi', lecon: 'depart-examen', theme: 'titre-conduite', difficulte: 2, examen: true,
      enonce: 'Pour un premier permis côtier, quelles conditions sont exigées ? Plusieurs réponses possibles.',
      options: ['Avoir au moins 16 ans', 'Fournir un certificat médical de moins de six mois', 'Suivre une formation dans un établissement agréé', 'Avoir moins de 70 ans'],
      correct: [0, 1, 2],
      explication: 'Il faut 16 ans, un certificat médical de moins de six mois et une formation en établissement agréé (au moins 5 h de théorie et 3 h 30 de pratique). Aucun âge maximum n’est fixé.',
      sources: ['reg', 'practice', 'service'], reference: 'Décret n° 2007-1167, art. 3 (âge) ; arrêté du 28/09/2007, art. 1.3 et 6.1'
    },
    {
      id: 'depart-q008', type: 'choix', lecon: 'depart-examen', theme: 'titre-conduite', difficulte: 2, examen: true,
      enonce: 'Combien de temps une réussite à l’épreuve théorique reste-t-elle valable pour obtenir le permis ?',
      options: ['6 mois', '12 mois', '18 mois', 'Sans limite de durée'],
      correct: [2],
      explication: 'Le bénéfice de l’épreuve théorique est conservé 18 mois. Passé ce délai sans validation complète, il faudrait repasser la théorie.',
      sources: ['program'], reference: 'Arrêté du 28/09/2007, art. 1.1'
    },
    {
      id: 'depart-q009', type: 'choix', lecon: 'depart-permis', theme: 'titre-conduite', difficulte: 2, examen: true,
      enonce: 'Qu’est-ce qui définit un abri au sens de la réglementation ?',
      options: ['Tout port figurant sur la carte marine', 'Un endroit où le bateau et son équipage peuvent se mettre en sécurité et repartir sans assistance, compte tenu des conditions du moment', 'Une zone située à moins de 300 m du rivage'],
      correct: [1],
      explication: 'L’abri est un lieu où l’on peut se mettre en sécurité et d’où l’on peut repartir sans aide. La notion tient compte de la météo, de l’état de la mer et du bateau. Un port peut ne pas être un abri si son entrée est impraticable ; la bande des 300 m n’a rien à voir avec cette définition.',
      sources: ['safety'], reference: 'Division 240, art. 240-1.02 IV-2'
    },
    {
      id: 'depart-q010', type: 'choix', lecon: 'depart-mesures', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'Votre bateau avance à 8 nœuds. Quelle distance parcourez-vous en 45 minutes, sans courant ?',
      options: ['4 milles', '6 milles', '8 milles', '10,7 milles'],
      correct: [1],
      explication: '45 minutes font 0,75 heure. Distance = 8 × 0,75 = 6 milles. 4 milles correspondraient à 30 minutes, 8 milles à une heure entière.',
      sources: ['cards'], reference: 'Calcul : distance = vitesse × temps'
    },
    {
      id: 'depart-q011', type: 'association', lecon: 'depart-bord', theme: 'titre-conduite', difficulte: 1, examen: false,
      enonce: 'Associez chaque mot à sa définition.',
      paires: [
        ['Proue', 'L’avant du bateau'],
        ['Poupe', 'L’arrière du bateau'],
        ['Tirant d’eau', 'La hauteur de la partie immergée'],
        ['Franc-bord', 'La hauteur de coque au-dessus de l’eau'],
        ['Travers', 'La direction perpendiculaire à l’axe du bateau']
      ],
      explication: 'Ces mots servent à décrire précisément le bateau, quelle que soit la position de celui qui parle.',
      sources: ['practice'], reference: 'Vocabulaire usuel du bord (formation pratique, arrêté du 28/09/2007, art. 3)'
    },
    {
      id: 'depart-q012', type: 'choix', lecon: 'depart-bord', theme: 'titre-conduite', difficulte: 2, examen: true,
      enonce: 'Le vent souffle de l’ouest. Vers quelle direction pousse-t-il votre bateau ?',
      options: ['Vers l’ouest', 'Vers l’est', 'Vers le nord'],
      correct: [1],
      explication: 'Un vent est nommé d’après la direction d’où il vient. Un vent d’ouest vient de l’ouest et pousse donc vers l’est.',
      sources: ['weather'], reference: 'Convention météorologique usuelle : un vent est nommé d’après la direction d’où il vient'
    },
    {
      id: 'depart-q013', type: 'choix', lecon: 'depart-mesures', theme: 'carte-maree', difficulte: 2, examen: true,
      enonce: 'Vous faites route plein nord (cap 000°). Dans quelle direction relevez-vous un phare situé exactement par votre travers tribord ?',
      options: ['090°', '180°', '270°'],
      correct: [0],
      explication: 'En route au nord, la droite du bateau (tribord) est tournée vers l’est, soit 090°. 270° serait le travers bâbord, 180° l’arrière.',
      sources: ['cards'], reference: 'Convention usuelle de navigation : relèvement en degrés de 000 à 360 depuis le nord'
    },
    {
      id: 'depart-q014', type: 'choix', lecon: 'depart-permis', theme: 'titre-conduite', difficulte: 3, examen: true,
      enonce: 'Vous êtes à 4 milles d’un petit port qui constituait votre abri. Une forte houle rend son entrée dangereuse, et le port suivant est à 9 milles. Quelle analyse est exacte pour un titulaire du permis côtier ?',
      options: ['Rien ne change : la distance au port le plus proche reste de 4 milles', 'Ce port n’est plus un abri aujourd’hui : votre éloignement réel d’un abri utilisable est d’environ 9 milles, au-delà de la limite de l’option côtière', 'Vous êtes à moins de 6 milles de la côte, donc tout va bien'],
      correct: [1],
      explication: 'Un abri doit permettre de se mettre en sécurité et de repartir sans assistance dans les conditions du moment. Un port à l’entrée dangereuse ne remplit plus ce rôle. La distance qui compte est alors celle de l’abri réellement utilisable (9 milles), qui dépasse les 6 milles autorisés. La distance à la côte n’est pas le critère.',
      sources: ['reg', 'safety'], reference: 'Décret n° 2007-1167, art. 2 a) ; division 240, art. 240-1.02'
    },
    {
      id: 'depart-q015', type: 'choix', lecon: 'depart-mesures', theme: 'carte-maree', difficulte: 3, examen: true,
      enonce: 'Vous devez parcourir 5 milles à la vitesse de 12 nœuds. Combien de temps faut-il, à la minute près ?',
      options: ['20 minutes', '25 minutes', '30 minutes', '42 minutes'],
      correct: [1],
      explication: 'Durée = distance ÷ vitesse = 5 ÷ 12 = 0,4167 heure, soit 0,4167 × 60 = 25 minutes. 30 minutes correspondraient à 6 milles, 20 minutes à 4 milles.',
      sources: ['cards'], reference: 'Calcul : durée = distance ÷ vitesse'
    },
    {
      id: 'depart-q016', type: 'multi', lecon: 'depart-permis', theme: 'titre-conduite', difficulte: 2, examen: true,
      enonce: 'Que permet l’option côtière du permis plaisance ? Plusieurs réponses possibles.',
      options: ['Naviguer de nuit', 'Conduire un bateau à moteur de 300 ch', 'Naviguer à 10 milles d’un abri', 'Conduire un bateau de 12 m en mer'],
      correct: [0, 1, 3],
      explication: 'L’option côtière n’impose aucune limite de puissance ni de longueur, et autorise la navigation de nuit. Seule la distance est limitée : 6 milles d’un abri. Naviguer à 10 milles demande l’extension hauturière.',
      sources: ['reg'], reference: 'Décret n° 2007-1167, art. 2 a)'
    },
    {
      id: 'depart-q017', type: 'scenario', lecon: 'depart-mesures', theme: 'titre-conduite', difficulte: 2, examen: false,
      enonce: 'Préparer une première sortie à la journée.',
      contexte: 'Vous préparez une sortie avec votre petite-fille sur un bateau à moteur de 50 ch. L’île que vous voulez visiter est à 3 milles du port, et son petit port est accessible par beau temps. Vous prévoyez une vitesse de 6 nœuds.',
      etapes: [
        { enonce: 'Avez-vous besoin du permis pour conduire ce bateau ?', options: ['Non, le bateau fait moins de 7 m', 'Oui, la puissance dépasse 4,5 kW', 'Seulement si vous sortez de nuit'], correct: [1], explication: '50 ch dépassent largement 4,5 kW : le permis est obligatoire. La longueur et l’heure ne changent rien à cette obligation.' },
        { enonce: 'Combien de temps dure la traversée aller, à 6 nœuds ?', options: ['20 minutes', '30 minutes', '50 minutes'], correct: [1], explication: 'Durée = 3 ÷ 6 = 0,5 heure, soit 30 minutes.' },
        { enonce: 'Le vent se lève l’après-midi et la houle déferle à l’entrée du port de l’île. Que vaut maintenant ce port comme abri ?', options: ['C’est toujours un abri, il figure sur la carte', 'Ce n’est plus un abri tant que l’entrée est dangereuse ; votre abri de référence redevient le port de départ', 'C’est un abri, puisqu’il est à moins de 6 milles'], correct: [1], explication: 'Un abri doit permettre d’entrer et de repartir sans assistance dans les conditions du moment. Une entrée où la houle déferle ne le permet pas.' }
      ],
      explication: 'Préparer une sortie, c’est vérifier son titre de conduite, estimer les durées et réévaluer les abris quand les conditions changent.',
      sources: ['reg', 'safety'], reference: 'Décret n° 2007-1167, art. 2 ; division 240, art. 240-1.02 (abri) ; calcul : durée = distance ÷ vitesse'
    },
    {
      id: 'depart-q018', type: 'choix', lecon: 'depart-bord', theme: 'responsabilite', difficulte: 1, examen: true,
      enonce: 'Comment appelle-t-on la personne responsable de la conduite du bateau, du respect des règles et de la sécurité des personnes à bord ?',
      options: ['Le chef de bord', 'Le propriétaire, toujours', 'Le passager le plus âgé'],
      correct: [0],
      explication: 'Le chef de bord est le membre d’équipage responsable de la conduite, du respect des règlements et de la sécurité des personnes embarquées. Ce n’est pas forcément le propriétaire.',
      sources: ['safety'], reference: 'Division 240, art. 240-1.02 IV-3'
    },
    {
      id: 'depart-q019', type: 'choix', lecon: 'depart-permis', theme: 'titre-conduite', difficulte: 2, examen: true,
      enonce: 'En mer, faut-il le permis plaisance pour conduire un voilier de 9 m équipé d’un moteur auxiliaire de 15 ch ?',
      options: ['Non, le permis n’est pas exigé pour un voilier en mer', 'Oui, dès que le moteur dépasse 4,5 kW', 'Oui, mais seulement de nuit'],
      correct: [0],
      explication: 'Le décret n° 2007-1167 exige le permis pour les bateaux de plaisance à moteur ; en mer, il précise qu’un voilier, même muni d’un moteur auxiliaire, n’est pas concerné. Le seuil de 4,5 kW s’applique aux bateaux à moteur.',
      sources: ['reg'], reference: 'Décret n° 2007-1167, art. 2'
    }
  ]
};

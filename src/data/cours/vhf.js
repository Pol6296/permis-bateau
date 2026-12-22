// Module 7 · VHF et secours. Contenu original (Mission 2 · Pédagogie), vérifié le 21/12/2026 sur le
// manuel de préparation au CRR de l’ANFR, la division 240 (art. 240-2.07 et 240-2.20) et la page
// ministérielle « Comment alerter les secours en mer ». Le 112 n’est pas présenté comme numéro des secours en mer.
export default {
  id: 'vhf',
  titre: 'La VHF et les secours en mer',
  resume: 'Utiliser la radio de bord, lancer un appel de détresse, d’urgence ou de sécurité, connaître l’ASN et savoir joindre le CROSS.',
  lecons: [
    {
      id: 'vhf-radio',
      titre: 'La VHF marine : voies, portée et licence',
      duree: 7,
      niveau: 1,
      objectifs: [
        'Comprendre à quoi sert la VHF et pourquoi elle vaut mieux qu’un téléphone.',
        'Connaître les voies principales : 16, 70, 9 et les voies entre navires.',
        'Savoir quels papiers il faut pour s’en servir.'
      ],
      intro: 'En mer, le téléphone ne passe pas toujours et ne joint qu’une personne. La VHF, elle, est entendue par tous les bateaux et les secours à portée. C’est l’outil de sécurité numéro un à bord.',
      blocs: [
        { type: 'texte', titre: 'Pourquoi la VHF ?', texte: 'La [[VHF]] est un émetteur-récepteur radio. Un appel sur la voie de détresse est entendu **en même temps** par le [[CROSS]] (le centre de secours en mer), les stations côtières et **tous les navires** qui veillent autour de vous : le plus proche peut venir vous aider en quelques minutes.' },
        { type: 'texte', titre: 'Les voies à connaître', texte: '- **Voie 16** (156,800 MHz) : **détresse, urgence, sécurité et appel**. Tout navire équipé d’une VHF la **veille en permanence**, lorsque c’est possible (division 240).\n- **Voie 70** : **réservée à l’ASN** (appel sélectif numérique), un signal numérique. On ne parle **jamais** dessus.\n- **Voie 9** : en France, la plus utilisée par les **ports de plaisance** (capitaineries).\n- **Voies 6, 8, 72 et 77** : conversations **entre navires**.\nOn appelle sur la 16, puis on se **dégage** sur une voie de travail pour discuter, afin de laisser la 16 libre.' },
        { type: 'texte', titre: 'Fixe ou portative ?', texte: 'La VHF **fixe** est alimentée par la batterie du bord et reliée à une antenne placée le plus haut possible : sa portée atteint couramment 20 à 30 milles vers une station côtière. La **portative** est limitée à **6 watts**, ce qui réduit sa portée à **une dizaine de milles** ; elle a l’avantage de vous suivre partout, et même dans un radeau. Choisissez-la étanche et flottante.' },
        { type: 'texte', titre: 'Licence et qualification', texte: '- Toute VHF à bord exige une **licence de station de navire**, délivrée par l’**ANFR** (Agence nationale des fréquences). Elle est **gratuite**, valable un an et renouvelée chaque année. Elle attribue au navire un numéro [[MMSI]] (9 chiffres) et un indicatif.\n- Pour l’utiliser dans les **eaux territoriales françaises**, le **permis plaisance** suffit pour une VHF fixe ou une portative ASN. Une **portative sans ASN** (6 W au plus) n’exige aucun titre.\n- **Hors des eaux françaises**, il faut le **CRR** (certificat restreint de radiotéléphoniste).' },
        { type: 'exemple', titre: 'En pratique', texte: 'Vous arrivez à l’entrée d’un port de plaisance inconnu. Vous appelez la capitainerie sur la voie 9 : « Capitainerie de Port-Bleu, ici Mistral, bonjour. Nous sommes un bateau à moteur de 6 mètres, nous souhaitons une place pour la nuit. À vous. »' },
        { type: 'attention', texte: 'Le téléphone portable ne remplace pas la VHF : réseau incertain en mer, batterie fragile, et votre appel n’est entendu que d’une seule personne. Gardez-le en secours, dans une pochette étanche.' },
        { type: 'astuce', texte: '**16 pour appeler et pour les secours, 70 pour les appareils (ASN, jamais la voix), 9 pour le port, 6-8-72-77 pour bavarder entre bateaux.**' }
      ],
      pointsCles: [
        'Voie 16 : détresse, urgence, sécurité, appel. Veille permanente si possible.',
        'Voie 70 : réservée à l’ASN, jamais de phonie (pas de voix). Voie 9 : ports de plaisance.',
        'Licence de station ANFR gratuite et annuelle pour toute VHF.',
        'Eaux françaises : permis plaisance pour VHF fixe ou portative ASN ; à l’étranger : CRR.'
      ],
      termes: ['VHF', 'MMSI', 'CRR', 'Voie de travail'],
      themes: ['vhf-smdsm'],
      sources: ['vhf', 'license', 'safety']
    },
    {
      id: 'vhf-messages',
      titre: 'MAYDAY, PAN PAN, SÉCURITÉ',
      duree: 8,
      niveau: 1,
      objectifs: [
        'Choisir le bon message selon la gravité.',
        'Construire un message de détresse complet.',
        'Savoir quoi faire quand on entend un MAYDAY.'
      ],
      intro: 'Trois mots ouvrent les messages de sécurité à la radio. Chacun correspond à un niveau de gravité. Bien choisir, c’est obtenir la bonne aide, au bon moment.',
      blocs: [
        { type: 'texte', titre: 'Trois niveaux', texte: '- [[MAYDAY]] (**détresse**) : un **danger grave et imminent** menace le navire ou une personne, et il faut une **aide immédiate**. Exemples : voie d’eau importante, incendie, échouement dangereux, homme à la mer.\n- [[PAN PAN]] (**urgence**) : un problème sérieux concernant la sécurité du navire ou d’une personne, **sans danger imminent**. Exemples : avarie avec demande de remorquage, blessé ou malade, demande de consultation médicale.\n- [[SÉCURITÉ]] : un **avis important pour la navigation ou la météo**. Exemples : objet dangereux à la dérive, phare éteint, coup de vent non annoncé. Les bulletins météo spéciaux et les avis urgents aux navigateurs commencent aussi par ce mot.\nChaque mot se prononce **trois fois**. Leur ordre de priorité : MAYDAY, puis PAN PAN, puis SÉCURITÉ.' },
        { type: 'visuel', cle: 'vhf/message-detresse', legende: 'Le message de détresse, dans l’ordre : MAYDAY ×3, ici (nom du bateau ×3, indicatif, MMSI), MAYDAY et nom, position, nature de la détresse, aide demandée, nombre de personnes, autres informations, « à vous ».' },
        { type: 'texte', titre: 'Le message de détresse', texte: 'Sur la **voie 16**, parlez lentement et clairement :\n1. « **MAYDAY, MAYDAY, MAYDAY** »\n2. « **ICI** » + nom du bateau (trois fois) + indicatif et MMSI\n3. « **MAYDAY** » + nom du bateau\n4. **Position** (latitude et longitude, ou relèvement et distance d’un point connu)\n5. **Nature** de la détresse\n6. **Aide** demandée\n7. **Nombre de personnes** à bord\n8. **Intentions** et autres informations utiles (description du bateau…)\n9. « **À VOUS** »\nPuis écoutez. Sans réponse, répétez.' },
        { type: 'texte', titre: 'Quand vous entendez un MAYDAY', texte: 'Écoutez et **notez** la position. Laissez d’abord le CROSS ou une station côtière accuser réception. Si personne ne répond et que vous êtes en mesure d’aider, accusez réception et prévenez le CROSS. Si, au bout d’**environ 5 minutes**, aucune station côtière ni aucun navire n’a accusé réception, vous **devez relayer** l’alerte par un message **MAYDAY RELAY** sur la voie 16. Pendant une opération de secours, la station qui coordonne peut imposer le silence sur la voie 16 (« **SILENCE MAYDAY** ») ; « **SILENCE FINI** » annonce la fin.' },
        { type: 'situation', titre: 'Mise en situation', texte: 'Votre passager glisse et se fait une profonde coupure à la main. Il saigne beaucoup, mais il est conscient et le saignement se calme avec un pansement serré. Vous êtes à 4 milles du port.', question: 'Quel message lancez-vous pour obtenir un avis médical ?', reponse: 'Un message PAN PAN : la situation est sérieuse, mais la vie du blessé n’est pas en danger imminent. Le CROSS peut vous mettre en relation avec un médecin. Si l’état du blessé s’aggrave, vous passerez en MAYDAY.' },
        { type: 'astuce', texte: 'Collez près de la VHF une fiche avec le message de détresse et le nom, l’indicatif et le MMSI du bateau. Sous le stress, on oublie tout.' },
        { type: 'attention', texte: 'Lancer un faux MAYDAY est une faute grave : il mobilise inutilement des secours qui peuvent manquer ailleurs.' }
      ],
      pointsCles: [
        'MAYDAY : danger grave et imminent, aide immédiate.',
        'PAN PAN : urgence sans danger imminent (avarie, blessé).',
        'SÉCURITÉ : avis de navigation ou de météo.',
        'Message de détresse : qui, où, quoi, quelle aide, combien de personnes.',
        'MAYDAY entendu : écouter, noter, laisser les secours répondre ; sans accusé de réception après 5 minutes, relayer (MAYDAY RELAY).'
      ],
      termes: ['MAYDAY', 'PAN PAN', 'SÉCURITÉ', 'MAYDAY RELAY'],
      themes: ['detresse-urgence'],
      sources: ['vhf', 'cross']
    },
    {
      id: 'vhf-asn',
      titre: 'L’ASN et le SMDSM',
      duree: 6,
      niveau: 2,
      objectifs: [
        'Comprendre l’appel sélectif numérique (ASN).',
        'Savoir lancer, et annuler, une alerte de détresse ASN.',
        'Situer les zones du SMDSM.'
      ],
      intro: 'Les VHF récentes ont un gros bouton rouge marqué « DISTRESS ». En quelques secondes, il envoie à tous une alerte numérique avec votre identité et votre position. Encore faut-il que la VHF ait été bien programmée.',
      blocs: [
        { type: 'texte', titre: 'L’appel sélectif numérique', texte: 'L’[[ASN]] envoie des messages numériques sur la **voie 70**. Chaque VHF ASN est programmée avec le **MMSI** du navire ; reliée à un GPS (ou munie d’un GPS intégré), elle ajoute automatiquement la **position**. La division 240 demande que la VHF ASN soit programmée avec le MMSI attribué au navire et, pour une VHF fixe ainsi programmée, que la position soit fournie en permanence à l’alerte de détresse.' },
        { type: 'texte', titre: 'Lancer une alerte de détresse', texte: 'Soulevez le cache et **appuyez au moins 5 secondes** sur la touche **DISTRESS**. Si vous avez le temps, choisissez d’abord la nature de la détresse dans le menu. L’alerte part vers toutes les stations à portée. Ensuite, **passez sur la voie 16** et lancez votre message MAYDAY à la voix.' },
        { type: 'texte', titre: 'Fausse alerte', texte: 'Une alerte partie par erreur s’**annule immédiatement** : par ASN si l’appareil le permet, et **toujours à la voix sur la voie 16**, en indiquant votre nom, votre indicatif, votre MMSI et que l’alerte est annulée. Les essais de messages de détresse sur les voies 16 et 70 sont interdits : utilisez la fonction de test de l’appareil.' },
        { type: 'texte', titre: 'Le SMDSM en deux mots', texte: 'Le [[SMDSM]] (système mondial de détresse et de sécurité en mer) organise les moyens d’alerte selon des zones :\n- **A1** : portée d’une station côtière VHF équipée de l’ASN (environ 20 à 30 milles en métropole) ;\n- **A2** : portée d’une station côtière en ondes moyennes (MF) ;\n- **A3** : couverture des satellites géostationnaires (entre 76° Nord et 76° Sud) ;\n- **A4** : le reste du globe (régions polaires).\nAvec le permis côtier, vous naviguez en zone A1 : la VHF ASN est le bon outil.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Le jour où vous installez votre VHF ASN, faites saisir le MMSI par l’installateur et vérifiez que la position s’affiche à l’écran. Sans MMSI, le bouton rouge ne sert à rien ; sans position, les secours ne savent pas où chercher.' },
        { type: 'attention', texte: 'L’ASN ne remplace pas la voix : après l’alerte, il faut toujours passer sur la voie 16 pour parler aux secours.' }
      ],
      pointsCles: [
        'ASN : alerte numérique sur la voie 70, avec MMSI et position.',
        'Détresse : touche DISTRESS au moins 5 secondes, puis MAYDAY à la voix sur le 16.',
        'Fausse alerte : annuler tout de suite, toujours à la voix sur le 16.',
        'Zone A1 : portée VHF ASN d’une station côtière, celle du permis côtier.'
      ],
      termes: ['ASN', 'SMDSM', 'MMSI'],
      themes: ['vhf-smdsm'],
      sources: ['vhf', 'safety']
    },
    {
      id: 'vhf-secours',
      titre: 'Le CROSS, le 196 et l’alphabet radio',
      duree: 6,
      niveau: 1,
      objectifs: [
        'Savoir qui coordonne les secours en mer.',
        'Connaître le 196 et ses limites.',
        'Épeler un nom avec l’alphabet phonétique.'
      ],
      intro: 'Quand vous appelez à l’aide en mer, ce n’est ni la police ni les pompiers qui répondent : c’est le CROSS. Il veille jour et nuit et coordonne tous les moyens de sauvetage.',
      blocs: [
        { type: 'texte', titre: 'Les CROSS', texte: 'Les [[CROSS]] (centres régionaux opérationnels de surveillance et de sauvetage) coordonnent le sauvetage en mer. En métropole, il y en a cinq : **Gris-Nez**, **Jobourg**, **Corsen**, **Étel** et **La Garde** (Méditerranée), auxquels s’ajoutent des centres outre-mer. Ils font appel aux moyens disponibles : canots de la [[SNSM]], hélicoptères, navires à proximité.' },
        { type: 'texte', titre: 'Le 196', texte: 'Depuis un **téléphone fixe ou portable**, le **196** permet de joindre un CROSS gratuitement. C’est utile depuis la côte (vous voyez une personne en difficulté) ou en mer quand il n’y a pas de VHF. Mais à bord, la **VHF voie 16** reste le moyen à privilégier : elle alerte aussi les navires proches.' },
        { type: 'texte', titre: 'L’alphabet phonétique', texte: 'À la radio, les lettres se confondent facilement. On épelle avec l’[[Alphabet phonétique]] international : **Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu**.' },
        { type: 'exemple', titre: 'En pratique', texte: 'Votre bateau s’appelle « Mistral ». À la radio : « Mike, India, Sierra, Tango, Romeo, Alfa, Lima ». Pour les chiffres, on les prononce un par un : position « quatre-sept degrés, deux-trois minutes Nord ».' },
        { type: 'situation', titre: 'Mise en situation', texte: 'En promenade sur la jetée, vous voyez un petit voilier chaviré à 500 m, deux personnes accrochées à la coque. Vous n’avez qu’un téléphone portable.', question: 'Qui appelez-vous ?', reponse: 'Le 196, qui vous met en relation avec le CROSS. Donnez votre position, ce que vous voyez, le nombre de personnes, et gardez-les en vue.' },
        { type: 'astuce', texte: 'Enregistrez dès aujourd’hui le **196** dans votre téléphone sous le nom « Secours en mer – CROSS ».' }
      ],
      pointsCles: [
        'Le CROSS coordonne le sauvetage en mer, jour et nuit.',
        'Cinq CROSS en métropole : Gris-Nez, Jobourg, Corsen, Étel, La Garde.',
        '196 depuis un téléphone ; à bord, la VHF 16 reste prioritaire.',
        'Alphabet phonétique : Alfa, Bravo, Charlie… pour épeler sans erreur.'
      ],
      termes: ['CROSS', 'SNSM', 'Alphabet phonétique'],
      themes: ['detresse-urgence', 'vhf-smdsm'],
      sources: ['vhf', 'cross', 'sauvetage', 'snsm']
    }
  ],
  questions: [
    {
      id: 'vhf-q001', type: 'choix', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 1, examen: true,
      enonce: 'Quelle voie VHF est réservée à la détresse, à l’urgence, à la sécurité et aux appels ?',
      options: ['La voie 16', 'La voie 9', 'La voie 72'],
      correct: [0],
      explication: 'La voie 16 (156,800 MHz) est la voie internationale de détresse, d’urgence, de sécurité et d’appel. La 9 sert surtout aux ports de plaisance, la 72 aux conversations entre navires.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR)'
    },
    {
      id: 'vhf-q002', type: 'choix', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 1, examen: true,
      enonce: 'À quoi sert la voie 70 ?',
      options: ['Uniquement à l’appel sélectif numérique (ASN)', 'Aux conversations entre plaisanciers', 'Aux bulletins météo en phonie'],
      correct: [0],
      explication: 'La voie 70 est réservée aux signaux numériques de l’ASN. On n’y parle jamais : une conversation brouillerait les alertes de détresse numériques.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR)'
    },
    {
      id: 'vhf-q003', type: 'choix', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 1, examen: true,
      enonce: 'Votre bateau est équipé d’une VHF. Sur quelle voie devez-vous veiller en navigation, lorsque c’est possible ?',
      options: ['La voie 16', 'La voie 9', 'La voie 70'],
      correct: [0],
      explication: 'La division 240 demande que tout navire équipé d’une VHF reste, lorsque c’est possible, en veille permanente sur la voie 16 au poste de navigation. La voie 70 est surveillée automatiquement par les VHF ASN.',
      sources: ['safety', 'vhf'], reference: 'Division 240, art. 240-2.07'
    },
    {
      id: 'vhf-q004', type: 'choix', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 2, examen: true,
      enonce: 'En France, quelle voie est la plus utilisée pour contacter la capitainerie d’un port de plaisance ?',
      options: ['La voie 9', 'La voie 16', 'La voie 70'],
      correct: [0],
      explication: 'Selon l’ANFR, la voie 9 est la plus utilisée par les ports de plaisance en France. La 16 est réservée à l’appel et à la sécurité, la 70 à l’ASN. Les guides nautiques indiquent la voie de chaque port.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR)'
    },
    {
      id: 'vhf-q005', type: 'multi', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 2, examen: true,
      enonce: 'Quelles voies sont prévues pour les conversations entre navires ? Plusieurs réponses possibles.',
      options: ['La voie 6', 'La voie 72', 'La voie 77', 'La voie 70'],
      correct: [0, 1, 2],
      explication: 'Les voies 6, 8, 72 et 77 servent aux communications entre navires. La voie 70 est réservée à l’ASN.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR)'
    },
    {
      id: 'vhf-q006', type: 'choix', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 1, examen: true,
      enonce: 'Vous voulez installer une VHF fixe à bord. Quel document faut-il obtenir pour le bateau ?',
      options: ['Une licence de station de navire, délivrée par l’ANFR', 'Un certificat d’immatriculation de voiture', 'Aucun document'],
      correct: [0],
      explication: 'Toute VHF de bord, fixe ou portative, exige une licence de station de navire délivrée par l’ANFR. Elle est gratuite et attribue le MMSI du navire.',
      sources: ['license', 'vhf'], reference: 'Manuel CRR (ANFR), § 2.1'
    },
    {
      id: 'vhf-q007', type: 'choix', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 2, examen: true,
      enonce: 'Combien coûte la licence de station de navire pour une VHF de plaisance, et combien de temps vaut-elle ?',
      options: ['Elle est gratuite et valable un an, renouvelée chaque année', 'Elle coûte 78 € et vaut à vie', 'Elle est gratuite et valable dix ans'],
      correct: [0],
      explication: 'Selon l’ANFR, la licence est gratuite, valable un an et renouvelée chaque année. 78 € est le montant du timbre de délivrance du permis plaisance.',
      sources: ['license', 'vhf'], reference: 'Manuel CRR (ANFR), § 2.1'
    },
    {
      id: 'vhf-q008', type: 'choix', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 2, examen: true,
      enonce: 'Dans les eaux territoriales françaises, quel titre faut-il pour utiliser une VHF fixe ASN ?',
      options: ['Le permis plaisance ou le CRR', 'Aucun titre', 'Uniquement le CRR'],
      correct: [0],
      explication: 'Dans les eaux territoriales françaises, le permis plaisance vaut qualification pour une VHF fixe ou une portative ASN ; le CRR convient aussi. Seule une portative non ASN de 6 W au plus peut être utilisée sans titre.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), § 1.3.1'
    },
    {
      id: 'vhf-q009', type: 'choix', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 3, examen: true,
      enonce: 'Titulaire du permis côtier, vous partez en vacances en Italie avec votre VHF fixe. Que faut-il pour l’utiliser dans les eaux italiennes ?',
      options: ['Le CRR', 'Le permis côtier suffit', 'Aucun titre, la licence suffit'],
      correct: [0],
      explication: 'Le permis plaisance ne vaut qualification que dans les eaux territoriales françaises. Hors de ces eaux, il faut le certificat restreint de radiotéléphoniste (CRR). La licence concerne le bateau, pas l’opérateur.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), § 1.3.1'
    },
    {
      id: 'vhf-q010', type: 'choix', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 3, examen: true,
      enonce: 'Votre VHF portative n’a pas l’ASN et émet à 5 W. Vous naviguez dans les eaux françaises. Quel titre d’opérateur vous faut-il ?',
      options: ['Aucun titre d’opérateur', 'Le CRR obligatoirement', 'Le permis hauturier'],
      correct: [0],
      explication: 'Dans les eaux territoriales françaises, une VHF portative sans ASN de 6 W au plus peut être utilisée sans titre d’opérateur. Le bateau doit tout de même avoir sa licence de station.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), § 1.3.1'
    },
    {
      id: 'vhf-q011', type: 'choix', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 2, examen: true,
      enonce: 'Pourquoi une VHF portative porte-t-elle moins loin qu’une VHF fixe ?',
      options: ['Sa puissance est limitée à 6 W et son antenne est basse', 'Elle n’utilise pas les mêmes voies', 'Elle ne fonctionne que de jour'],
      correct: [0],
      explication: 'Les ondes VHF se propagent en ligne droite : la portée dépend surtout de la hauteur des antennes et de la puissance. Une portative de 6 W tenue à la main porte à une dizaine de milles environ ; elle utilise les mêmes voies et fonctionne de jour comme de nuit.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), § 1'
    },
    {
      id: 'vhf-q012', type: 'choix', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 2, examen: true,
      enonce: 'Vous avez joint un ami sur la voie 16 pour un échange de routine. Que faites-vous ensuite ?',
      options: ['Vous convenez d’une voie de travail (par exemple la 72) pour poursuivre la conversation', 'Vous continuez sur la 16, c’est plus simple', 'Vous passez sur la 70'],
      correct: [0],
      explication: 'La voie 16 doit rester libre pour les détresses : après l’appel, on se dégage sur une voie de travail entre navires (6, 8, 72, 77). La 70 est réservée à l’ASN.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), procédures de routine'
    },
    {
      id: 'vhf-q013', type: 'multi', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 1, examen: true,
      enonce: 'Pourquoi la VHF est-elle préférable au téléphone portable pour appeler les secours en mer ? Plusieurs réponses possibles.',
      options: ['Un appel sur la voie 16 est entendu par tous les navires proches', 'Le CROSS et les stations côtières veillent la voie 16', 'Le réseau téléphonique est incertain en mer', 'La VHF n’a besoin d’aucune énergie'],
      correct: [0, 1, 2],
      explication: 'Sur la voie 16, votre appel est entendu à la fois par les secours et par les bateaux proches, qui peuvent intervenir vite. Le réseau téléphonique peut manquer en mer. La VHF a besoin d’une batterie chargée.',
      sources: ['cross', 'vhf'], reference: 'Manuel CRR (ANFR), voie 16 ; page ministérielle « Comment alerter les secours en mer »'
    },
    {
      id: 'vhf-q014', type: 'association', lecon: 'vhf-radio', theme: 'vhf-smdsm', difficulte: 1, examen: false,
      enonce: 'Associez chaque voie VHF à son usage principal.',
      paires: [
        ['Voie 16', 'Détresse, urgence, sécurité et appel'],
        ['Voie 70', 'Appel sélectif numérique (ASN)'],
        ['Voie 9', 'Ports de plaisance'],
        ['Voie 72', 'Conversations entre navires']
      ],
      explication: 'Manuel CRR de l’ANFR : la 16 est la voie de sécurité et d’appel, la 70 celle de l’ASN, la 9 la plus utilisée par les ports de plaisance, et les 6, 8, 72, 77 servent entre navires.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), plan des voies VHF'
    },
    {
      id: 'vhf-q015', type: 'choix', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 1, examen: true,
      enonce: 'Votre bateau prend l’eau rapidement et commence à couler. Quel message lancez-vous sur la voie 16 ?',
      options: ['MAYDAY', 'PAN PAN', 'SÉCURITÉ'],
      correct: [0],
      explication: 'Une voie d’eau importante est un danger grave et imminent : c’est une détresse, signalée par MAYDAY. PAN PAN signale une urgence sans danger imminent ; SÉCURITÉ un avis de navigation ou de météo.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), communications de détresse'
    },
    {
      id: 'vhf-q016', type: 'choix', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 1, examen: true,
      enonce: 'Votre moteur est en panne. Le temps est calme, vous êtes loin de tout danger et vous souhaitez être remorqué. Quel message convient ?',
      options: ['PAN PAN', 'MAYDAY', 'SÉCURITÉ'],
      correct: [0],
      explication: 'Une avarie avec demande de remorquage, sans danger imminent, relève de l’urgence : PAN PAN. MAYDAY est réservé au danger grave et imminent.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), communications d’urgence'
    },
    {
      id: 'vhf-q017', type: 'choix', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 1, examen: true,
      enonce: 'Vous apercevez un gros conteneur flottant à la dérive dans un chenal fréquenté. Quel message diffusez-vous ?',
      options: ['SÉCURITÉ', 'MAYDAY', 'PAN PAN'],
      correct: [0],
      explication: 'Un objet dangereux à la dérive est une information importante pour la sécurité de la navigation : on diffuse un message SÉCURITÉ. Personne n’est en danger immédiat, ce n’est ni une détresse ni une urgence.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), communications de sécurité'
    },
    {
      id: 'vhf-q018', type: 'association', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 2, examen: false,
      enonce: 'Associez chaque situation au message radio adapté.',
      paires: [
        ['Incendie incontrôlable à bord', 'MAYDAY'],
        ['Équipier blessé, besoin d’un avis médical', 'PAN PAN'],
        ['Feu d’un phare éteint', 'SÉCURITÉ']
      ],
      explication: 'MAYDAY : danger grave et imminent ; PAN PAN : urgence sans danger imminent ; SÉCURITÉ : avis pour la navigation ou la météo. L’ANFR classe aussi l’homme à la mer parmi les détresses, et la demande de remorquage après avarie parmi les urgences.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), communications de détresse, d’urgence et de sécurité'
    },
    {
      id: 'vhf-q019', type: 'choix', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 1, examen: true,
      enonce: 'Combien de fois prononce-t-on le mot MAYDAY au début d’un appel de détresse ?',
      options: ['Trois fois', 'Une fois', 'Cinq fois'],
      correct: [0],
      explication: 'MAYDAY, PAN PAN et SÉCURITÉ se prononcent trois fois au début du message, pour qu’ils soient bien compris malgré les parasites.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR)'
    },
    {
      id: 'vhf-q020', type: 'multi', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 2, examen: true,
      enonce: 'Quelles informations doit contenir un message de détresse ? Plusieurs réponses possibles.',
      options: ['La position du bateau', 'La nature de la détresse', 'Le nombre de personnes à bord', 'Le prix du bateau'],
      correct: [0, 1, 2],
      explication: 'Le message de détresse donne l’identité du navire, sa position, la nature de la détresse, l’aide demandée, le nombre de personnes et toute information utile. Le prix du bateau n’aide pas les secours.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), message de détresse'
    },
    {
      id: 'vhf-q021', type: 'visuel', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 2, examen: true,
      enonce: 'Voici la trame d’un message de détresse. Quelle information vient juste après l’identification du navire en détresse (« MAYDAY » + nom) ?',
      visuel: 'vhf/message-detresse?masque',
      options: ['La position', 'Le nombre de personnes à bord', 'Le port de destination'],
      correct: [0],
      explication: 'Après l’identification, on donne d’abord la position : c’est l’information la plus importante si la communication est coupée. Viennent ensuite la nature de la détresse, l’aide demandée et le nombre de personnes.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), message de détresse'
    },
    {
      id: 'vhf-q022', type: 'choix', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 2, examen: true,
      enonce: 'Vous entendez un MAYDAY sur la voie 16. Le CROSS répond aussitôt. Que faites-vous ?',
      options: ['J’écoute, je note la position et je reste prêt à aider sans encombrer la voie', 'Je réponds tout de suite pour donner mon avis', 'Je change de voie et je continue ma route'],
      correct: [0],
      explication: 'Quand les secours ont accusé réception, on évite d’encombrer la voie 16, mais on reste à l’écoute et on note la position : on peut être appelé à porter assistance.',
      sources: ['vhf', 'assistance'], reference: 'Manuel CRR (ANFR), trafic de détresse'
    },
    {
      id: 'vhf-q023', type: 'choix', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 3, examen: true,
      enonce: 'Pendant une opération de sauvetage, vous entendez « SILENCE MAYDAY » sur la voie 16. Que devez-vous faire ?',
      options: ['Cesser toute émission sur la voie 16, sauf si vous participez au sauvetage', 'Répéter le message pour aider', 'Envoyer une alerte ASN'],
      correct: [0],
      explication: 'La station qui coordonne le sauvetage peut imposer le silence sur la voie 16 avec « SILENCE MAYDAY ». On n’émet plus sur cette voie jusqu’à « SILENCE FINI », sauf pour participer au sauvetage.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), trafic de détresse'
    },
    {
      id: 'vhf-q024', type: 'choix', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 3, examen: true,
      enonce: 'Vous entendez un faible MAYDAY d’un petit bateau. Cinq minutes passent : ni le CROSS ni aucune station ne répond. Que devez-vous faire ?',
      options: ['Relayer l’alerte par un message MAYDAY RELAY sur la voie 16', 'Ne rien faire, ce n’est pas votre rôle', 'Lancer un message SÉCURITÉ'],
      correct: [0],
      explication: 'Un navire qui entend une détresse restée sans accusé de réception au bout de 5 minutes (manuel CRR de l’ANFR) doit la relayer par un MAYDAY RELAY sur la voie 16, en reprenant les informations du navire en détresse. SÉCURITÉ ne convient pas à une détresse, et l’obligation d’assistance s’applique.',
      sources: ['vhf', 'assistance'], reference: 'Manuel CRR (ANFR), retransmission d’un message de détresse (délai de 5 minutes)'
    },
    {
      id: 'vhf-q025', type: 'choix', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 2, examen: true,
      enonce: 'Quel est l’ordre de priorité des messages, du plus prioritaire au moins prioritaire ?',
      options: ['MAYDAY, PAN PAN, SÉCURITÉ', 'PAN PAN, MAYDAY, SÉCURITÉ', 'SÉCURITÉ, PAN PAN, MAYDAY'],
      correct: [0],
      explication: 'La détresse (MAYDAY) passe avant l’urgence (PAN PAN), qui passe avant la sécurité (SÉCURITÉ), puis les communications ordinaires.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR)'
    },
    {
      id: 'vhf-q026', type: 'choix', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 3, examen: true,
      enonce: 'Un équipier fait un malaise : il est conscient, respire normalement, mais se plaint d’une douleur inhabituelle. Vous voulez un avis médical. Que faites-vous ?',
      options: ['J’appelle le CROSS avec un message PAN PAN pour obtenir une consultation médicale', 'J’attends le retour au port, à 3 heures de route', 'Je lance une alerte ASN de détresse puis je coupe la VHF'],
      correct: [0],
      explication: 'Un problème médical sans danger vital immédiat relève de l’urgence : PAN PAN. Le CROSS peut organiser une consultation médicale à distance. Si l’état s’aggrave (perte de connaissance), on passe en MAYDAY.',
      sources: ['vhf', 'cross'], reference: 'Manuel CRR (ANFR), communications d’urgence'
    },
    {
      id: 'vhf-q027', type: 'choix', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 2, examen: true,
      enonce: 'Par quel mot commence un bulletin météorologique spécial (BMS) diffusé à la radio ?',
      options: ['SÉCURITÉ', 'PAN PAN', 'MAYDAY'],
      correct: [0],
      explication: 'Les bulletins météorologiques spéciaux et les avis urgents aux navigateurs sont précédés du signal SÉCURITÉ, qui concerne la sécurité de la navigation et la météo.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), communications de sécurité'
    },
    {
      id: 'vhf-q028', type: 'choix', lecon: 'vhf-asn', theme: 'vhf-smdsm', difficulte: 1, examen: true,
      enonce: 'Que signifie le sigle ASN sur une VHF ?',
      options: ['Appel sélectif numérique', 'Alerte sonore nautique', 'Antenne de secours numérique'],
      correct: [0],
      explication: 'ASN signifie appel sélectif numérique : la VHF envoie des messages numériques sur la voie 70, dont l’alerte de détresse avec l’identité (MMSI) et la position du navire.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR)'
    },
    {
      id: 'vhf-q029', type: 'choix', lecon: 'vhf-asn', theme: 'vhf-smdsm', difficulte: 1, examen: true,
      enonce: 'Combien de chiffres compte un numéro MMSI ?',
      options: ['9 chiffres', '6 chiffres', '12 chiffres'],
      correct: [0],
      explication: 'Le MMSI (identité du service mobile maritime) est un numéro de 9 chiffres attribué à la station du navire avec la licence.',
      sources: ['vhf', 'license'], reference: 'Manuel CRR (ANFR)'
    },
    {
      id: 'vhf-q030', type: 'choix', lecon: 'vhf-asn', theme: 'vhf-smdsm', difficulte: 2, examen: true,
      enonce: 'Comment déclenche-t-on une alerte de détresse ASN ?',
      options: ['En appuyant au moins 5 secondes sur la touche DISTRESS', 'En appuyant brièvement sur la touche de la voie 16', 'En parlant sur la voie 70'],
      correct: [0],
      explication: 'L’alerte de détresse part après un appui d’au moins 5 secondes sur la touche rouge DISTRESS (protégée par un cache contre les déclenchements accidentels). On ne parle jamais sur la voie 70.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), alerte ASN'
    },
    {
      id: 'vhf-q031', type: 'choix', lecon: 'vhf-asn', theme: 'vhf-smdsm', difficulte: 2, examen: true,
      enonce: 'Vous venez d’envoyer une alerte de détresse ASN. Que faites-vous ensuite ?',
      options: ['Je passe sur la voie 16 et je lance le message MAYDAY à la voix', 'J’éteins la VHF pour économiser la batterie', 'J’attends sur la voie 70'],
      correct: [0],
      explication: 'L’alerte ASN signale la détresse et la position ; il faut ensuite parler aux secours sur la voie 16 pour donner les détails. La voie 70 ne sert jamais à la voix.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), alerte ASN'
    },
    {
      id: 'vhf-q032', type: 'choix', lecon: 'vhf-asn', theme: 'vhf-smdsm', difficulte: 3, examen: true,
      enonce: 'En rangeant le bateau, un enfant déclenche par erreur une alerte de détresse ASN. Que faites-vous ?',
      options: ['J’annule immédiatement : par ASN si possible, et toujours à la voix sur la voie 16 en donnant nom, indicatif et MMSI', 'Je ne fais rien : personne n’a dû la recevoir', 'J’éteins la VHF et je la rallume'],
      correct: [0],
      explication: 'Une fausse alerte doit être annulée immédiatement pour ne pas déclencher les secours : par ASN si l’appareil le permet, et toujours en phonie sur la voie 16, avec l’identité du navire. Éteindre la VHF n’annule rien.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), annulation d’une fausse alerte'
    },
    {
      id: 'vhf-q033', type: 'multi', lecon: 'vhf-asn', theme: 'vhf-smdsm', difficulte: 3, examen: true,
      enonce: 'Votre VHF fixe ASN vient d’être installée. Que doit-on vérifier pour que l’alerte de détresse soit utile ? Plusieurs réponses possibles.',
      options: ['Que le MMSI du navire est programmé', 'Que la VHF reçoit la position GPS', 'Que l’antenne est placée le plus haut possible', 'Que la voie 70 est réglée pour la phonie'],
      correct: [0, 1, 2],
      explication: 'La division 240 demande que la VHF ASN soit programmée avec le MMSI du navire et, pour une VHF fixe ainsi programmée, que la position soit fournie en permanence à l’alerte de détresse. Une antenne haute et dégagée améliore la portée. La voie 70 ne sert jamais à la phonie.',
      sources: ['safety', 'vhf'], reference: 'Division 240, art. 240-2.20, III et IV ; Manuel CRR (ANFR)'
    },
    {
      id: 'vhf-q034', type: 'choix', lecon: 'vhf-asn', theme: 'vhf-smdsm', difficulte: 2, examen: true,
      enonce: 'Dans quelle zone du SMDSM naviguez-vous avec le permis côtier, près des côtes de métropole ?',
      options: ['La zone A1, à portée d’une station côtière VHF ASN', 'La zone A3, couverte par les satellites', 'La zone A4, régions polaires'],
      correct: [0],
      explication: 'La zone A1 correspond à la portée d’une station côtière VHF équipée de l’ASN, soit environ 20 à 30 milles en métropole. Elle couvre la navigation côtière.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), SMDSM'
    },
    {
      id: 'vhf-q035', type: 'association', lecon: 'vhf-asn', theme: 'vhf-smdsm', difficulte: 3, examen: false,
      enonce: 'Associez chaque zone du SMDSM à sa définition.',
      paires: [
        ['A1', 'Portée d’une station côtière VHF avec ASN'],
        ['A2', 'Portée d’une station côtière en ondes moyennes (MF)'],
        ['A3', 'Couverture des satellites géostationnaires'],
        ['A4', 'Régions polaires, hors des autres zones']
      ],
      explication: 'Manuel CRR de l’ANFR : les zones du SMDSM vont de la portée VHF (A1) aux régions polaires (A4).',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), SMDSM : zones A1 à A4'
    },
    {
      id: 'vhf-q036', type: 'choix', lecon: 'vhf-asn', theme: 'vhf-smdsm', difficulte: 3, examen: true,
      enonce: 'Vous voulez vérifier que votre VHF fonctionne. Que faut-il éviter ?',
      options: ['Faire un essai en envoyant un message de détresse sur la voie 16 ou la voie 70', 'Utiliser la fonction de test interne de l’appareil', 'Demander un essai de routine à une station côtière'],
      correct: [0],
      explication: 'Les essais de messages de détresse, d’urgence ou de sécurité sur les voies 16 et 70 sont interdits. On utilise le test interne de l’appareil ou un appel d’essai de routine.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), essais'
    },
    {
      id: 'vhf-q037', type: 'choix', lecon: 'vhf-secours', theme: 'detresse-urgence', difficulte: 1, examen: true,
      enonce: 'Depuis un téléphone, quel numéro permet de joindre un CROSS ?',
      options: ['Le 196', 'Le 15', 'Le 3615'],
      correct: [0],
      explication: 'Le 196 est le numéro d’urgence pour les secours en mer : il aboutit au CROSS. Le 15 est le SAMU, à terre.',
      sources: ['cross', 'vhf'], reference: 'Manuel CRR (ANFR) ; page ministérielle « Comment alerter les secours en mer »'
    },
    {
      id: 'vhf-q038', type: 'choix', lecon: 'vhf-secours', theme: 'detresse-urgence', difficulte: 1, examen: true,
      enonce: 'Qui coordonne les opérations de sauvetage en mer au large des côtes françaises ?',
      options: ['Le CROSS', 'La capitainerie du port le plus proche', 'La mairie de la commune'],
      correct: [0],
      explication: 'Les CROSS (centres régionaux opérationnels de surveillance et de sauvetage) coordonnent le sauvetage en mer. Ils engagent les moyens nécessaires, dont les canots de la SNSM.',
      sources: ['cross', 'sauvetage'], reference: 'Manuel CRR (ANFR)'
    },
    {
      id: 'vhf-q039', type: 'multi', lecon: 'vhf-secours', theme: 'detresse-urgence', difficulte: 2, examen: true,
      enonce: 'Parmi ces noms, lesquels sont des CROSS de métropole ? Plusieurs réponses possibles.',
      options: ['Étel', 'Corsen', 'La Garde', 'Brest-Ville'],
      correct: [0, 1, 2],
      explication: 'Les cinq CROSS de métropole sont Gris-Nez, Jobourg, Corsen, Étel et La Garde. « Brest-Ville » n’en est pas un.',
      sources: ['vhf', 'sauvetage'], reference: 'Manuel CRR (ANFR)'
    },
    {
      id: 'vhf-q040', type: 'choix', lecon: 'vhf-secours', theme: 'vhf-smdsm', difficulte: 1, examen: true,
      enonce: 'À la radio, comment épelle-t-on la lettre M ?',
      options: ['Mike', 'Marcel', 'Mary'],
      correct: [0],
      explication: 'L’alphabet phonétique international utilise « Mike » pour M. Les prénoms français ne sont pas standardisés et prêtent à confusion.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), alphabet phonétique'
    },
    {
      id: 'vhf-q041', type: 'association', lecon: 'vhf-secours', theme: 'vhf-smdsm', difficulte: 2, examen: false,
      enonce: 'Associez chaque lettre à son mot de l’alphabet phonétique international.',
      paires: [
        ['A', 'Alfa'],
        ['J', 'Juliett'],
        ['Q', 'Quebec'],
        ['W', 'Whiskey'],
        ['Z', 'Zulu']
      ],
      explication: 'L’alphabet phonétique international (Alfa, Bravo, Charlie…) évite les confusions entre lettres à la radio.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), alphabet phonétique international'
    },
    {
      id: 'vhf-q042', type: 'choix', lecon: 'vhf-secours', theme: 'detresse-urgence', difficulte: 2, examen: true,
      enonce: 'Vous êtes en mer avec une VHF et un téléphone. Votre bateau prend l’eau. Quel moyen d’alerte privilégiez-vous ?',
      options: ['La VHF, voie 16', 'Le téléphone, en appelant un ami à terre', 'Un message sur les réseaux sociaux'],
      correct: [0],
      explication: 'À bord, la VHF 16 reste le moyen à privilégier : le CROSS et les navires proches vous entendent directement. Le 196 sert en complément ou faute de VHF. Un ami à terre perdrait un temps précieux.',
      sources: ['cross', 'vhf'], reference: 'Page ministérielle « Comment alerter les secours en mer »'
    },
    {
      id: 'vhf-q043', type: 'visuel', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 3, examen: true,
      enonce: 'D’après la trame de ce message de détresse, quelle information donne-t-on juste avant « À VOUS » ?',
      visuel: 'vhf/message-detresse?masque',
      options: ['Les intentions et les autres informations utiles', 'La position', 'Le mot MAYDAY trois fois'],
      correct: [0],
      explication: 'Le message se termine par les intentions du chef de bord et toute information utile (description du bateau, matériel de survie…), puis « À VOUS ». La position vient juste après l’identification ; les trois MAYDAY ouvrent le message.',
      sources: ['vhf'], reference: 'Manuel CRR (ANFR), message de détresse'
    },
    {
      id: 'vhf-q044', type: 'scenario', lecon: 'vhf-messages', theme: 'detresse-urgence', difficulte: 3, examen: false,
      enonce: 'Incendie à bord au large de la côte.',
      contexte: 'Vous naviguez à 4 milles de la côte avec trois personnes à bord. De la fumée noire sort du compartiment moteur et les flammes reprennent malgré l’extincteur. Votre VHF fixe est équipée de l’ASN et reliée au GPS.',
      etapes: [
        { enonce: 'Quel type d’alerte donnez-vous ?', options: ['Une détresse : alerte ASN puis MAYDAY sur la voie 16', 'Une urgence : PAN PAN sur la voie 9', 'Un message SÉCURITÉ sur la voie 16'], correct: [0], explication: 'Un incendie non maîtrisé est un danger grave et imminent : détresse. L’alerte ASN transmet automatiquement votre MMSI et votre position ; le MAYDAY à la voix suit sur la voie 16.' },
        { enonce: 'Quelle information donnez-vous juste après l’identification de votre bateau ?', options: ['La position', 'Le nombre de personnes', 'Le nom du propriétaire'], correct: [0], explication: 'La position vient en premier : si la communication est coupée, les secours savent au moins où chercher.' },
        { enonce: 'Le CROSS accuse réception. Que faites-vous ensuite ?', options: ['Je fais mettre les gilets, je prépare l’évacuation et je reste à l’écoute sur la voie 16', 'J’éteins la VHF pour économiser la batterie', 'Je change de voie pour appeler un ami'], correct: [0], explication: 'Après l’accusé de réception, on suit les instructions du CROSS, on prépare l’équipage (gilets, feux à main, évacuation) et on garde la veille sur la voie 16.' }
      ],
      explication: 'Détresse : ASN si disponible, puis MAYDAY à la voix, position en premier, et veille radio jusqu’à l’arrivée des secours.',
      sources: ['vhf', 'cross', 'safety'], reference: 'Manuel CRR (ANFR), alerte ASN et message de détresse'
    },
    {
      id: 'vhf-q045', type: 'scenario', lecon: 'vhf-secours', theme: 'detresse-urgence', difficulte: 2, examen: false,
      enonce: 'Témoin d’un chavirage depuis la côte.',
      contexte: 'Vous êtes sur une plage. À environ 400 m, un petit dériveur chavire. Les deux équipiers n’arrivent pas à le redresser et le vent les éloigne vers le large. Vous n’avez que votre téléphone.',
      etapes: [
        { enonce: 'Quel numéro appelez-vous ?', options: ['Le 196', 'Le numéro de la capitainerie', 'Personne, ils vont se débrouiller'], correct: [0], explication: 'Le 196 joint directement le CROSS, qui coordonne les secours en mer et peut engager un canot de la SNSM.' },
        { enonce: 'Que donnez-vous comme information en priorité ?', options: ['Le lieu précis, ce que vous voyez et le nombre de personnes', 'Votre nom et votre adresse', 'La marque du bateau'], correct: [0], explication: 'Les secours ont besoin d’abord du lieu, de la nature du problème et du nombre de personnes. Gardez ensuite les naufragés en vue pour guider les secours.' }
      ],
      explication: 'Depuis la côte, le 196 est le bon réflexe ; donner le lieu et garder les personnes en vue fait gagner un temps précieux.',
      sources: ['cross', 'vhf'], reference: 'Page ministérielle « Comment alerter les secours en mer » (numéro 196) ; Manuel CRR (ANFR)'
    }
  ]
};

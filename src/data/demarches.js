// Démarches « Se préparer à l'examen » · permis plaisance, option côtière
// Propriétaire : Mission 1 · Recherche. Faits vérifiés le 21/12/2026 (voir docs/faits-cles.md).
// Chaque étape : { titre, texte, conseils: [...], sources: [clés de sources.js] }.

export const demarches = [
  {
    titre: 'Vérifier que le permis côtier correspond à votre projet',
    texte: 'Le permis plaisance est obligatoire pour conduire un bateau à moteur de plus de 4,5 kW (environ 6 chevaux). L\'option côtière permet de naviguer en mer, de jour comme de nuit, jusqu\'à 6 milles d\'un abri, soit environ 11 km. Il faut avoir au moins 16 ans. Pour aller plus loin en mer, il faudra plus tard l\'extension hauturière. Pour les rivières et les canaux, c\'est une autre option : « eaux intérieures ».',
    conseils: [
      'Un abri est un endroit où le bateau peut se mettre en sécurité puis repartir sans aide, compte tenu de la météo du moment : un port, une crique bien protégée.',
      'Un voilier, même équipé d’un moteur auxiliaire, se conduit en général en mer sans permis. Exception : un bateau très lourd avec peu de voilure peut être classé « bateau à moteur » ; demandez à votre bateau-école en cas de doute.',
      'Une petite annexe ou un bateau de location de 4,5 kW ou moins se conduit sans permis, mais les règles de sécurité restent les mêmes.',
    ],
    sources: ['reg', 'exam'],
  },
  {
    titre: 'Choisir un bateau-école agréé',
    texte: 'Pour un premier permis, la formation se fait obligatoirement dans un établissement agréé par l\'État (un « bateau-école »). C\'est lui qui vous inscrit, vous donne votre numéro de candidat (appelé OEDIPP) et votre livret d\'apprentissage. Demandez plusieurs devis : le prix du forfait varie d\'un établissement à l\'autre.',
    conseils: [
      'Demandez ce que comprend le forfait : cours en salle, heures en mer, accès à des tests en ligne, frais d\'examen ou non.',
      'Demandez combien d\'élèves sont à bord pendant la pratique : quatre au maximum.',
      'Vérifiez le numéro d\'agrément de l\'établissement.',
      'Le premier permis ne peut pas se passer en « candidat libre ».',
    ],
    sources: ['exam', 'practice', 'program'],
  },
  {
    titre: 'Faire faire le certificat médical',
    texte: 'Un médecin remplit un certificat médical d\'aptitude sur le formulaire officiel (Cerfa 14673). Il doit dater de moins de six mois au moment du dépôt du dossier. Votre médecin traitant peut le faire. La consultation à distance (téléconsultation) n\'est pas acceptée.',
    conseils: [
      'Apportez vos lunettes ou lentilles : le médecin contrôle notamment la vue et l\'audition. Si vous portez des lunettes, il faudra une paire de rechange à bord.',
      'Prenez rendez-vous assez tôt pour que le certificat soit encore valable à l\'inscription.',
    ],
    sources: ['exam', 'practice'],
  },
  {
    titre: 'Préparer le dossier d\'inscription',
    texte: 'Le bateau-école vous aide à remplir le dossier. Il faut : le formulaire de demande (Cerfa 14681), une photo d\'identité en couleurs, une copie de votre pièce d\'identité, le certificat médical et le numéro du timbre fiscal électronique de délivrance du permis.',
    conseils: [
      'Le timbre fiscal s\'achète en ligne sur le site officiel des timbres fiscaux ou dans un bureau de tabac agréé : gardez bien son numéro.',
      'Faites une photocopie de tout le dossier avant de le remettre.',
    ],
    sources: ['practice', 'service', 'exam'],
  },
  {
    titre: 'Prévoir le budget',
    texte: 'Pour un premier permis, comptez 78 € de timbre fiscal pour la délivrance du permis et 30 € pour l\'inscription à l\'examen théorique (le « code »), à payer à l\'organisme d\'examen choisi. Le prix de la formation au bateau-école s\'ajoute à ces frais et dépend de l\'établissement.',
    conseils: [
      'Les 30 € sont à payer de nouveau à chaque nouvelle présentation à l\'examen.',
      'Le ministère a annoncé que ces montants resteront inchangés au 1er avril 2027.',
    ],
    sources: ['exam', 'time', 'reform2027'],
  },
  {
    titre: 'Suivre la formation théorique (au moins 5 heures)',
    texte: 'Les cours en salle durent au moins cinq heures, avec un formateur. Ils couvrent tout le programme : balisage, règles de route, feux, signaux, sécurité, radio VHF, météo, carte et marée, environnement. Ce site vous aide à réviser entre les cours et après.',
    conseils: [
      'Révisez un peu chaque jour plutôt que beaucoup en une fois.',
      'Notez les questions qui vous posent problème et posez-les au formateur.',
    ],
    sources: ['program'],
  },
  {
    titre: 'Suivre la formation pratique (au moins 3 h 30)',
    texte: 'La pratique dure au moins trois heures et demie : une heure et demie qui peut se faire en groupe (sécurité, météo, balisage, moyens de détresse) et deux heures de conduite réelle pour vous seul. Vous apprenez à démarrer, diriger, accoster, quitter un quai, mouiller l\'ancre, prendre une bouée et récupérer une personne tombée à l\'eau. Le formateur valide vos compétences au fur et à mesure dans votre livret.',
    conseils: [
      'Portez des chaussures qui ne glissent pas et des vêtements adaptés à la météo.',
      'Tout le monde à bord porte un gilet de sauvetage pendant la formation.',
      'Il n\'y a pas d\'examen pratique séparé : c\'est le formateur qui valide.',
    ],
    sources: ['practice'],
  },
  {
    titre: 'S\'inscrire à l\'examen théorique',
    texte: 'L\'examen théorique se passe dans un centre d\'un des quatre organismes agréés par l\'État : La Poste, Dekra, SGS (Objectif Code) ou Bureau Veritas (Code\'nGo). Vous choisissez le lieu et la date sur leur site internet, quand votre bateau-école vous a déclaré prêt et inscrit.',
    conseils: [
      'Choisissez un centre proche de chez vous et un horaire où vous êtes en forme.',
      'Imprimez la convocation ou gardez-la sur votre téléphone.',
      'Pour un handicap ou une langue étrangère, des sessions spéciales sont organisées par l\'administration : renseignez-vous auprès du bateau-école.',
    ],
    sources: ['exam', 'postal', 'dekra', 'time', 'codengo', 'practice'],
  },
  {
    titre: 'Le jour de l\'examen',
    texte: 'L\'examen comporte 40 questions à choix multiples sur une tablette. Il faut au moins 35 bonnes réponses : vous avez donc droit à 5 erreurs au maximum. Certaines questions ont plusieurs bonnes réponses à cocher. Selon l\'organisme SGS, les questions défilent automatiquement avec environ 20 secondes pour répondre à chacune, et l\'ensemble dure environ 30 minutes.',
    conseils: [
      'Apportez une pièce d\'identité originale en cours de validité (pas de photocopie).',
      'Arrivez en avance pour être calme.',
      'Lisez toute la question et toutes les réponses avant de cocher.',
      'Le temps par question est une information de l\'organisme, pas une règle écrite dans le texte officiel : écoutez les consignes données sur place.',
    ],
    sources: ['program', 'practice', 'time'],
  },
  {
    titre: 'Après l\'examen',
    texte: 'Le résultat arrive rapidement (selon SGS, par courriel dans l\'heure). Si vous êtes reçu, ce succès reste valable 18 mois : c\'est le délai pour terminer et faire valider la formation pratique. Si vous n\'êtes pas reçu, vous pouvez vous réinscrire en payant de nouveau 30 €.',
    conseils: [
      'En cas d\'échec, repérez les thèmes ratés et travaillez-les en priorité dans ce site.',
      'Le formateur ne peut vous remettre l\'attestation de formation qu\'après votre réussite à l\'examen théorique.',
    ],
    sources: ['program', 'time', 'practice'],
  },
  {
    titre: 'Recevoir le permis',
    texte: 'Quand l\'examen théorique est réussi et que toutes les compétences pratiques sont validées, le bateau-école vous remet une attestation de réussite et transmet le dossier. Le permis est ensuite envoyé par l\'administration, au format carte bancaire depuis octobre 2024.',
    conseils: [
      'L\'attestation de réussite vaut permis provisoire pendant un mois : gardez-la sur vous en attendant la carte.',
      'En cas de perte ou de vol du permis, un duplicata se demande en ligne.',
    ],
    sources: ['practice', 'exam', 'duplicata'],
  },
  {
    titre: 'Bon à savoir : l\'examen évolue le 1er avril 2027',
    texte: 'Le ministère a annoncé le 26 novembre 2026 de nouvelles questions à partir du 1er avril 2027. Le format reste de 40 questions. Les nouvelles questions insistent sur le rôle du chef de bord, les risques de l\'alcool et des stupéfiants, les bons comportements au mouillage et au port, les outils numériques de navigation et leurs limites, et la protection des fonds marins (herbiers de posidonies et de zostères). Les bases du programme sont conservées.',
    conseils: [
      'Si vous passez l’examen à partir du 1er avril 2027, travaillez aussi ces thèmes dans ce site.',
      'Le texte officiel détaillant le changement n\'était pas encore publié au 21 décembre 2026 : selon l\'annonce du ministère, les bateaux-écoles devraient être informés en janvier 2027.',
    ],
    sources: ['reform2027'],
  },
  {
    titre: 'Avant votre première sortie',
    texte: 'Le permis en poche, préparez chaque sortie : consultez la météo marine, vérifiez l\'heure et la hauteur de la marée, le carburant et le matériel de sécurité obligatoire, et prévenez un proche de votre itinéraire et de votre heure de retour.',
    conseils: [
      'En mer, appelez les secours sur la voie 16 de la VHF. Depuis la côte ou avec un téléphone, composez le 196 (gratuit, jour et nuit).',
      'Respectez la limite de 5 nœuds dans la bande des 300 mètres.',
      'Ne buvez pas d\'alcool quand vous conduisez le bateau.',
    ],
    sources: ['weather', 'tides', 'safety', 'cross', 'local'],
  },
];

export const ressources = [
  {
    titre: 'Le permis plaisance (ministère chargé de la Mer)',
    url: 'https://www.mer.gouv.fr/le-permis-plaisance-permis-de-conduire-les-bateaux-de-plaisance-moteur',
    description: 'Page officielle : options, formation, examen, frais, certificat médical, opérateurs d\'examen.',
    source: 'exam',
  },
  {
    titre: 'Formulaire d\'inscription (Service-Public.fr)',
    url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/R21199',
    description: 'Le formulaire Cerfa 14681 de demande d\'inscription à l\'option côtière.',
    source: 'service',
  },
  {
    titre: 'S\'inscrire à l\'examen avec La Poste',
    url: 'https://www.lecode.laposte.fr/bateau',
    description: 'Opérateur agréé : choix du centre et de la date.',
    source: 'postal',
  },
  {
    titre: 'S\'inscrire à l\'examen avec SGS (Objectif Code)',
    url: 'https://objectifcode.sgs.com/fr_FR/faq?theme=code-bateau',
    description: 'Opérateur agréé : questions fréquentes sur le déroulement du code bateau.',
    source: 'time',
  },
  {
    titre: 'S\'inscrire à l\'examen avec Bureau Veritas (Code\'nGo)',
    url: 'https://codengo-bateau.bureauveritas.fr/',
    description: 'Opérateur agréé : inscription au code bateau.',
    source: 'codengo',
  },
  {
    titre: 'S\'inscrire à l\'examen avec Dekra',
    url: 'https://www.le-code-dekra.fr/',
    description: 'Opérateur agréé : portail commun aux codes de la route et du bateau.',
    source: 'dekra',
  },
  {
    titre: 'Météo marine (Météo-France)',
    url: 'https://meteofrance.com/meteo-marine',
    description: 'Bulletins côtiers, bulletins du large et avis de vent fort (BMS).',
    source: 'weather',
  },
  {
    titre: 'Horaires et hauteurs des marées (Shom)',
    url: 'https://maree.shom.fr/',
    description: 'Prédictions officielles de marée par port.',
    source: 'tides',
  },
  {
    titre: 'Alerter les secours en mer (CROSS)',
    url: 'https://www.mer.gouv.fr/comment-alerter-les-secours-en-mer',
    description: 'VHF canal 16 en mer, numéro 196 depuis la côte : comment donner l\'alerte.',
    source: 'cross',
  },
  {
    titre: 'Matériel de sécurité obligatoire (division 240)',
    url: 'https://www.mer.gouv.fr/sites/default/files/2026-06/division-240_arrete_du_21_05_26.pdf',
    description: 'Texte officiel du matériel d\'armement selon la distance d\'un abri (édition du 8 juin 2026).',
    source: 'safety',
  },
  {
    titre: 'Licence radio et numéro MMSI (ANFR)',
    url: 'https://www.anfr.fr/gerer/radiomaritime/licence-mmsi',
    description: 'Démarche gratuite et obligatoire pour toute VHF à bord.',
    source: 'license',
  },
  {
    titre: 'Pêche de loisir en mer (ministère)',
    url: 'https://www.mer.gouv.fr/peche-de-loisir-en-mer',
    description: 'Tailles minimales, marquage, enregistrement et déclaration des captures.',
    source: 'fishing',
  },
  {
    titre: 'Conseils de sécurité de la SNSM',
    url: 'https://www.snsm.org/conseils',
    description: 'Conseils pratiques des sauveteurs en mer bénévoles.',
    source: 'snsm',
  },
];

export default demarches;

# Contenus pédagogiques : critères, couverture, incertitudes

Mission 2 · Ingénierie pédagogique. État du 22/12/2026. Périmètre de ce document : modules `depart`, `balisage`, `route`, `feux`, `signaux`, `securite`, `vhf` et `src/data/glossaire.js`. Les modules `meteo`, `cartes`, `loisirs`, `environnement` et `glossaire-2.js` relèvent de la Mission 2b, qui complète ce document.

## 1. Critères de qualité appliqués

**Leçons**
- 3 à 6 leçons par module, 5 à 8 minutes annoncées (320 à 570 mots de texte, plus schémas et interactifs).
- Chaque leçon : objectifs, introduction concrète, blocs variés (texte, visuel, exemple, mise en situation, astuce, attention, « pour aller plus loin » pour initié/expert), 3 à 5 points clés, termes, thèmes du programme, sources.
- Chaque terme technique est expliqué à sa première occurrence et lié au glossaire par `[[Terme]]` (forme exacte du terme, sans alias).
- Ton : phrases courtes, exemples du quotidien d’un plaisancier, vouvoiement, pas de félicitations creuses.

**Questions**
- Toutes originales ; aucune n’est présentée comme officielle (la banque officielle n’est pas publique).
- Énoncé autonome : le contexte nécessaire est donné (région de balisage, sens d’entrée, longueur du navire, jour ou nuit, distance d’un abri, type de navire).
- 3 ou 4 options sans doublon, distracteurs plausibles tirés d’erreurs fréquentes (bâbord/tribord, 2 et 6 milles, 225° et 135°, voie 16 et voie 70…).
- `multi` : énoncé contenant « Plusieurs réponses possibles », au moins deux bonnes réponses.
- Explication qui justifie la bonne réponse **et** écarte les autres ; champ `sources` toujours rempli, `reference` (article, règle, paragraphe) dès que possible.
- Niveau 3 réellement plus exigeant : combinaisons de feux vus sous un angle donné, signaux de brume composés, calculs d’autonomie, cas particuliers (exemption portuaire, coupe-circuit sans fil, nageur avec gilet 50 N, VHF hors eaux françaises, relais de détresse).
- Visuels : `?masque` quand la légende donnerait la réponse ; `optionsVisuels` pour les « quelle marque… ».
- Les sujets marqués « ? » dans `docs/faits-cles.md` ne font l’objet d’aucune question (alcool chiffré, seuils d’enregistrement des bateaux). Les formulations du § 19 de `faits-cles.md` sont respectées.

**Contrôles exécutés** (script hors dépôt, à chaque module) : import ES, identifiants uniques et préfixés, `correct` valides, thèmes de `programme.js`, sources de `sources.js`, leçons existantes, types et blocs conformes, interactifs connus, visuels réservés ou demandés dans `docs/demandes/visuels.md`, `examen: true` réservé à `choix`/`multi`/`visuel`, paires sans doublon, 2 ou 3 étapes par scénario, présence au glossaire de tous les `[[termes]]` et `termes`, `voirAussi` et `lecons` du glossaire valides, ordre alphabétique. Résultat au 22/12/2026 : **0 erreur**.

## 2. Chiffres (modules de la Mission 2)

| Module | Leçons | Questions | Niv. 1 / 2 / 3 | choix / multi / visuel / assoc. / scénario |
| --- | --- | --- | --- | --- |
| depart | 4 | 19 | 8 / 9 / 2 | 15 / 2 / 0 / 1 / 1 |
| balisage | 6 | 50 | 19 / 23 / 8 | 22 / 4 / 19 / 3 / 2 |
| route | 4 | 46 | 14 / 20 / 12 | 29 / 5 / 8 / 2 / 2 |
| feux | 5 | 47 | 14 / 21 / 12 | 20 / 1 / 21 / 3 / 2 |
| signaux | 5 | 46 | 13 / 19 / 14 | 28 / 4 / 8 / 4 / 2 |
| securite | 5 | 49 | 17 / 20 / 12 | 32 / 9 / 2 / 4 / 2 |
| vhf | 4 | 45 | 15 / 19 / 11 | 32 / 5 / 2 / 4 / 2 |
| **Total** | **33** | **302** | **100 / 131 / 71** | **178 / 30 / 60 / 21 / 13** |

Glossaire (`glossaire.js`) : **129 termes**.

## 3. Couverture du programme (thème → leçons → questions)

| Thème (programme) | Leçons | Questions | Niv. 1 / 2 / 3 | choix / multi / visuel / assoc. / scénario |
| --- | --- | --- | --- | --- |
| `titre-conduite` | `depart-permis`, `depart-examen`, `depart-bord`, `depart-mesures` | 15 | 7 / 7 / 1 | 11 / 2 / 0 / 1 / 1 |
| `balisage-cotier` | `balisage-reperes`, `balisage-laterales`, `balisage-bifurcation-region-b`, `balisage-cardinales`, `balisage-autres` | 41 | 15 / 19 / 7 | 17 / 3 / 16 / 3 / 2 |
| `balisage-region-b` | `balisage-bifurcation-region-b` | 4 | 1 / 2 / 1 | 3 / 0 / 1 / 0 / 0 |
| `balisage-plages` | `balisage-plages` | 5 | 3 / 2 / 0 | 2 / 1 / 2 / 0 / 0 |
| `barre-route` | `route-veille`, `route-moteurs`, `route-priorites`, `route-chenaux` | 28 | 11 / 12 / 5 | 18 / 2 / 6 / 1 / 1 |
| `navires-professionnels` | `route-priorites`, `route-chenaux`, `feux-peche-manoeuvre`, `feux-remorquage-lecture` | 18 | 3 / 8 / 7 | 11 / 3 / 2 / 1 / 1 |
| `signaux-manoeuvre` | `signaux-sonores` | 11 | 5 / 3 / 3 | 9 / 1 / 0 / 1 / 0 |
| `visibilite-restreinte` | `signaux-brume` | 13 | 3 / 6 / 4 | 9 / 2 / 0 / 1 / 1 |
| `signaux-detresse` | `signaux-detresse` | 8 | 2 / 4 / 2 | 5 / 1 / 1 / 0 / 1 |
| `trafic-portuaire` | `signaux-port` | 7 | 2 / 4 / 1 | 1 / 0 / 5 / 1 / 0 |
| `signaux-meteo` | `signaux-meteo` | 7 | 1 / 2 / 4 | 4 / 0 / 2 / 1 / 0 |
| `feux-marques` | `feux-bases`, `feux-moteur-voile`, `feux-mouillage-echoue`, `feux-peche-manoeuvre`, `feux-remorquage-lecture` | 46 | 14 / 20 / 12 | 19 / 1 / 21 / 3 / 2 |
| `categories-ce` | `securite-chef-bord` | 7 | 2 / 4 / 1 | 5 / 1 / 0 / 1 / 0 |
| `zones-usage` | `balisage-plages` | 0 | 0 / 0 / 0 | 0 / 0 / 0 / 0 / 0 |
| `plongee` | Mission 2b | 1 | 0 / 1 / 0 | 1 / 0 / 0 / 0 / 0 |
| `armement` | `securite-armement`, `securite-equipage` | 21 | 5 / 10 / 6 | 15 / 3 / 1 / 1 / 1 |
| `documents` | `securite-chef-bord` | 3 | 2 / 1 / 0 | 1 / 1 / 0 / 1 / 0 |
| `vhf-smdsm` | `vhf-radio`, `vhf-asn`, `vhf-secours` | 25 | 9 / 10 / 6 | 19 / 3 / 0 / 3 / 0 |
| `detresse-urgence` | `securite-urgences`, `vhf-messages`, `vhf-secours` | 21 | 6 / 9 / 6 | 14 / 2 / 2 / 1 / 2 |
| `engins-tractes` | Mission 2b | 0 | 0 / 0 / 0 | 0 / 0 / 0 / 0 / 0 |
| `responsabilite` | `depart-bord`, `securite-chef-bord`, `securite-equipage`, `securite-urgences` | 12 | 7 / 3 / 2 | 7 / 2 / 1 / 1 / 1 |
| `carburant` | `securite-carburant` | 6 | 2 / 2 / 2 | 4 / 2 / 0 / 0 / 0 |
| `environnement-rejets` | Mission 2b | 0 | 0 / 0 / 0 | 0 / 0 / 0 / 0 / 0 |
| `environnement-peche` | Mission 2b | 0 | 0 / 0 / 0 | 0 / 0 / 0 / 0 / 0 |
| `environnement-milieu` | Mission 2b | 0 | 0 / 0 / 0 | 0 / 0 / 0 / 0 / 0 |
| `meteo` | Mission 2b | 0 | 0 / 0 / 0 | 0 / 0 / 0 / 0 / 0 |
| `carte-maree` | `depart-mesures` | 3 | 0 / 2 / 1 | 3 / 0 / 0 / 0 / 0 |
| `aides-numeriques` | Mission 2b | 0 | 0 / 0 / 0 | 0 / 0 / 0 / 0 / 0 |
| `ecluses` | Mission 2b | 0 | 0 / 0 / 0 | 0 / 0 / 0 / 0 / 0 |

Les thèmes à 0 question ci-dessus sont traités par la Mission 2b (`meteo`, `cartes`, `loisirs`, `environnement`). `zones-usage` est abordé dans la leçon `balisage-plages` (5 nœuds, 300 m) et évalué par la Mission 2b.

## 4. Corrections issues de la revue réglementaire (21/12/2026)

Les 14 anomalies de `docs/revue-reglementaire.md` sont reportées : suppression du « panier » des pêcheurs (feux), référence art. 2 a) de `depart-q002`, astuce « c’est à moi de m’écarter » (route), portée de la règle 13 limitée aux règles de barre et de route, « trois arrêtés » des préfets maritimes, fréquences des feux scintillants (50-79 et 80-159 éclats/min), définition de l’abri rattachée à la division 240 (« atterrir » au lieu de « s’échouer »), nuance « voilier = bateau à moteur au sens du décret » dans certains cas, contexte « bateau à moteur » ajouté à la mise en situation de `feux-bases`, statut du pêcheur (règle 3 d), retrait provisoire de « c’est interdit » pour l’amarrage aux bouées (rétabli en phase 3, voir § 4 bis), références ajoutées (`depart-q005`, `q007`, `q008`, `q014`, 42 questions de balisage). `signaux-q038` est aligné sur `faits-cles.md` § 10 (G7).

## 4 bis. Corrections de la phase 3 de la revue (22/12/2026)

- P3-03 : ouragan = croix noire (`signaux-meteo`).
- P3-04 : « Vous êtes en bateau à moteur » dans la situation de `signaux-sonores`.
- P3-05 : `signaux-q026` et `securite-q008` (et la leçon `securite-chef-bord`) citent `assistanceGuide`, sans numéro d’article.
- P3-06 : la division 240, art. 240-2.20, est reformulée (`vhf-asn`, `vhf-q033`).
- P3-07 : MAYDAY RELAY obligatoire après 5 minutes sans accusé de réception (`vhf-messages`, `vhf-q024`).
- P3-14 à P3-18 : glossaire (Feu tricolore, Veille, Région B, Amures, Bande des 300 mètres). La liste de la région B est complétée aussi dans `balisage.js`.
- Amarrage aux bouées : « c’est interdit », avec la référence Premar Méditerranée 109/2024, art. 9 (source `local`, `balisage-autres`).
- U6 : `signaux-q030` reprend le sens exact du Shom.

## 5. Points d’incertitude et choix de formulation

| # | Sujet | Choix retenu | À valider par |
| --- | --- | --- | --- |
| U1 | Documents de bord (acte de francisation, carte de circulation, seuils) | Rester général : « titre de navigation » ; aucune question chiffrée. | Validé (revue phase 3) |
| U2 | Alcool (décret 2026-434) | Message de prudence sans seuil ni sanction chiffrée (`securite-q010`). | Mission 1 |
| U3 | Temps par question à l’examen | Présenté comme information d’opérateur (« de l’ordre de 20 secondes »), pas comme règle. | — |
| U4 | Réforme du 01/04/2027 | Mentionnée dans `depart-examen` comme annoncée, sans format. | Mission 1, à revoir en 2027 |
| U5 | Règle du tiers | Présentée comme usage de prudence, jamais comme obligation. | — |
| U6 | Réponse des stations de sauvetage (3 fusées blanches) | Sens exact du Shom, ouvrage 3, § 2.4 (`signaux-q030`). | Validé (revue phase 3) |
| U7 | Gestes homme à la mer, incendie, voie d’eau, plein d’essence | Bonnes pratiques de formation (sources `practice`, `snsm`, `rescue`), sans présentation comme règle. | Relecture maritime |
| U8 | Voie 9 des ports de plaisance | « La plus utilisée » selon l’ANFR ; on renvoie aux guides pour chaque port. | — |
| U9 | MAYDAY RELAY | 5 minutes sans accusé de réception (manuel CRR, faits-clés V7b). | Validé (revue phase 3) |
| U10 | Règle 35 (moins de 12 m) | Numérotation de l’alinéa non citée ; seule « règle 35 » est donnée. | — |
| U11 | Signaux d’avis de tempête de nuit | Shom, ouvrage 3, § 2.3.2. | Validé (revue phase 3) |

## 5 bis. Remarques pour l’intégration

- Visuels demandés en plus (`docs/demandes/visuels.md`) : `bouee/rythmes-feux`, `pictogramme/plage`, `feux/voilier-tricolore`, `feux/tirant-eau`, `feux/pilote`, `signaux/vent-fort`, `signaux/meteo-nuit`.
- Le glossaire de la Mission 2 évite les termes propres à la météo, aux cartes, aux loisirs et à l’environnement. Termes susceptibles de doublon avec `glossaire-2.js` : `Ancre`, `Annexe`, `Mouillage`, `Bande des 300 mètres`, `Chenal traversier`, `Pavillon Alpha`.

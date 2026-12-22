# Référentiel réglementaire · permis plaisance, option côtière

**Recherche arrêtée au 21 décembre 2026** (Mission 1). Les textes en vigueur font foi. Ce référentiel alimente `src/data/programme.js`, `src/data/sources.js`, `src/data/demarches.js` et la fiche `docs/faits-cles.md` (faits chiffrés, une ligne par fait).

## 0. Méthode et limites de vérification

- **Légifrance** refuse les accès automatisés (HTTP 403, page de contrôle anti-robot, y compris depuis le navigateur intégré). Les textes Légifrance (décret 2007-1167, arrêté du 28/09/2007, arrêté du 30/11/2017, arrêté du 27/03/1991, code rural, code des transports) ont été lus dans une **copie de la base LEGI de la DILA** (Licence Ouverte 2.0) consolidée au **04/09/2026**, publiée dans un dépôt public tiers (`github.com/Its-Just-Nans/permis-cotier`, dossier `data/sources`). Chaque fichier y cite son URL Légifrance. Ce dépôt est un produit concurrent : seuls les textes officiels recopiés ont été utilisés, aucune question ni rédaction.
- Recoupements : le contenu LEGI a été confronté aux **PDF officiels téléchargés le 21/12/2026** (division 240 édition JORF du 08/06/2026 ; RIPAM mer.gouv ; Shom ouvrage 3 à jour au 27/11/2024 ; manuel CRR ANFR juin 2025 ; Guide marine Météo-France oct. 2022 ; arrêtés des trois préfectures maritimes) et aux pages ministérielles (mer.gouv.fr, Service-Public, ecologie.gouv.fr).
- Les modifications de textes publiées entre le 04/09/2026 et le 21/12/2026 n'ont pas pu être exclues pour les seuls textes Légifrance. Aucune trace d'une telle modification n'a été trouvée par recherche web, à l'exception de la **réforme annoncée pour le 1er avril 2027** (§ 2.3).

## 1. Périmètre du permis

| Sujet | Règle | Référence | Source |
| --- | --- | --- | --- |
| Seuil | Permis exigé pour un bateau de plaisance à moteur de puissance **> 4,5 kW** | Décret 2007-1167, art. 2 | `reg` |
| Option côtière | En eaux maritimes, **jusqu'à 6 milles d'un abri** ; aucune restriction jour / nuit | Décret, art. 2 a | `reg`, `exam` |
| Extension hauturière | Au-delà de 6 milles ; exige l'option côtière ; épreuve écrite 1 h 30 sur carte 9999 | Décret art. 2 ; arrêté 28/09/2007 art. 4 | `reg`, `practice` |
| Eaux intérieures | Option « eaux intérieures » (< 20 m) ; extension « grande plaisance » (≥ 20 m, 18 ans) | Décret art. 2 b et 3 | `reg` |
| Voile | En mer, aucun permis pour un voilier, même avec moteur auxiliaire | Décret art. 2 a | `reg` |
| Âge | 16 ans (dérogation encadrée 14-16 ans dans une structure fédérale, de jour) | Décret art. 3 | `reg` |

### Arbitrage : intégrer l'option « eaux intérieures » ?

L'option eaux intérieures est un **examen distinct** (40 questions, 5 erreurs, arrêté du 28/09/2007 art. 2) au **programme largement différent** : caractéristiques des voies d'eau, écluses (gardées, automatiques **et manuelles**), barrages, stationnement et amarrage, signalisation et balisage **fluviaux** (règlement général de police de la navigation intérieure, panneaux, feux des bateaux fluviaux), marques d'identification, menues embarcations, services des voies navigables, VHF **fluviale** (réseau fluvial, code ATIS) et environnement des berges. Seuls quelques thèmes se recoupent (titre de conduite, charge à bord, détresse, environnement). La **formation pratique est commune** et le titulaire de l'option côtière est **dispensé des 5 h de théorie** : il peut passer le code eaux intérieures en candidat libre (30 € d'inscription). Pour le produit, cela représente **un second parcours complet** (environ 5 à 6 modules nouveaux, une banque de questions dédiée, de nouveaux schémas : panneaux CEVNI, écluses, feux fluviaux) et un examen blanc séparé. Recommandation : livrer d'abord le côtier seul, et prévoir l'eaux intérieures comme **extension ultérieure** si le beau-père navigue sur rivières ou canaux.

## 2. Examen théorique

### 2.1 Ce qui est fixé par le texte (officiel)

| Élément | Valeur | Référence |
| --- | --- | --- |
| Format | QCM | Arrêté 28/09/2007, art. 1.1 |
| Nombre de questions | **40** | Art. 1.1 (rédaction en vigueur depuis le 01/06/2022) |
| Erreurs admises | **5** (donc **35/40** pour réussir) | Art. 1.1 |
| Validité de la réussite | **18 mois** | Art. 1.1 |
| Formation théorique préalable | **≥ 5 h** en salle avec formateur (dispense si option eaux intérieures déjà obtenue) | Art. 1.3 |
| Formation pratique | **≥ 3 h 30** dont 1 h 30 collective possible et **2 h de conduite** effective ; 4 élèves max | Art. 3 |
| Attestation pratique | Pas avant la réussite au théorique ; vaut titre provisoire **1 mois** | Art. 3 et 21 |
| Identité | Vérifiée avant l'épreuve | Art. 6.3 |
| Sessions spéciales (handicap, langue) | Organisées par l'administration, redevance 30 € | Art. 18.3 |
| Durée totale, temps par question | **Non fixés par le texte** | — |

### 2.2 Ce qui vient d'un opérateur ou d'une page pratique (non réglementaire)

| Élément | Valeur | Source |
| --- | --- | --- |
| Support | Tablette, casque, défilement automatique | Ministère (`exam`) ; SGS (`time`) |
| Temps par question | **20 secondes** | SGS, FAQ code bateau (`time`) |
| Durée | « environ 30 minutes », variable | SGS (`time`) |
| Réponses multiples | Une ou plusieurs réponses possibles | SGS (`time`) |
| Banque | Questions tirées parmi plus de 1 000 | SGS (`time`) |
| Opérateurs | La Poste, Dekra, SGS (Objectif Code), Bureau Veritas (Code'nGo) | Ministère (`exam`, `reform2022`) |
| Frais | 30 € l'inscription (tarif réglementé) + 78 € timbre de délivrance ; 38 € pour une extension | Ministère (`exam`) |
| Résultat | Par courriel en moins d'une heure | SGS (`time`) |

**Conséquence pour le site** : l'examen blanc reproduit 40 questions / 35 requises (officiel) ; un chrono de 20 s par question peut être proposé en option, présenté comme « conditions observées chez un opérateur », jamais comme règle.

### 2.3 Réforme annoncée au 1er avril 2027

Communiqué du ministère chargé de la Mer et de la Pêche du **26/11/2026** (`reform2027`), recoupé par la presse spécialisée (Mers et Bateaux, Digischool, Ouest-France) : à partir du **1er avril 2027**, nouvelles questions et illustrations, davantage de **mises en situation** ; format **40 questions inchangé** ; frais inchangés ; thèmes renforcés : chef de bord et responsabilité, **alcool et stupéfiants**, comportements au mouillage, au port et à terre, **outils numériques** et leurs limites, **protection du milieu marin** (posidonies, zostères, mouillage). Le seuil de 5 erreurs n'est pas mentionné. **Aucun arrêté** modifiant l'article 1 n'est publié au 21/12/2026. Prise en compte : thèmes `responsabilite`, `environnement-milieu` et `aides-numeriques` dans `programme.js`. À revérifier en janvier-avril 2027.

## 3. Programme officiel (arrêté du 28/09/2007, art. 1.2) et matrice

L'article 1.2 compte **14 rubriques** (texte cité intégralement dans `programme.js`, champ `texteOfficiel`). Les **écluses** (rubrique 14) **figurent bien au programme côtier** ; Wikipédia (consulté le 21/12/2026) affirme le contraire, à tort. Les **marques de musoir** sont exclues (rubrique 1).

Toutes les sources ci-dessous consultées le **21/12/2026**.

| # | Rubrique officielle (résumé) | Thèmes `programme.js` | Modules du site | Sources (clé · URL) |
| --- | --- | --- | --- | --- |
| 1 | Balisage des côtes, des plages, pictogrammes (sauf musoirs) | `balisage-cotier`, `balisage-plages` | `balisage`, `loisirs` | `buoy` https://www.legifrance.gouv.fr/loda/id/JORFTEXT000036128953 · `sigmar` https://www.mer.gouv.fr/sites/default/files/2020-11/la_signalisation_maritime_4p_DEF_Web.pdf · `port` https://diffusion.shom.fr/shom_downloadable/download/freelink/product_id/225/ · `beachLaw` https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006872613 · `beach` https://www.mer.gouv.fr/sites/default/files/2020-11/Balisage_zones_loisirs_4p_DEF_Web.pdf |
| 2 | Initiation au balisage région B | `balisage-region-b` | `balisage` | `buoy` |
| 3 | Règles de barre et de route | `barre-route` | `route` | `ripam` https://www.mer.gouv.fr/sites/default/files/2020-11/texte-colreg.pdf |
| 4 | Signaux : manœuvre et avertissement, visibilité réduite, détresse, trafic portuaire, météo | `signaux-manoeuvre`, `visibilite-restreinte`, `signaux-detresse`, `trafic-portuaire`, `signaux-meteo` | `signaux`, `meteo`, `vhf` | `ripam` · `port` (§ 2.1, 2.3, 2.4) |
| 5 | Feux et marques des navires | `feux-marques` | `feux` | `ripam` (règles 20 à 31) |
| 6 | Navigation et sécurité plaisance / professionnels ; catégories CE ; personnes et charge ; limitations (zones, vitesse, plongeurs, conchyliculture) ; visibilité restreinte ; armement côtier ; pièces à bord | `navires-professionnels`, `categories-ce`, `zones-usage`, `plongee`, `visibilite-restreinte`, `armement`, `documents` | `route`, `securite`, `loisirs` | `safety` https://www.mer.gouv.fr/sites/default/files/2026-06/division-240_arrete_du_21_05_26.pdf · `design` https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32013L0053 · `local` https://www.premar-mediterranee.gouv.fr/uploads/mediterranee/arretes/cf9da03bbb3e5b871611f6b75ef006bc.pdf · `localAtl` https://www.pornic.fr/wp-content/uploads/2021/05/Securite-activites-nautiques.pdf · `localManche` https://www.premar-manche.gouv.fr/uploads/ckeditor_storage/manche/41%20-%20Pratique%20des%20loisirs%20et%20sports%20nautiques%20.pdf · `register` https://www.mer.gouv.fr/acheter-vendre-enregistrer-des-navires-de-plaisance-pour-naviguer-en-mer |
| 7 | Réglementation du titre de conduite | `titre-conduite` | `depart` | `reg` https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000648362 · `exam` https://www.mer.gouv.fr/le-permis-plaisance-permis-de-conduire-les-bateaux-de-plaisance-moteur |
| 8 | Service mobile maritime, SMDSM, VHF, MMSI, ASN, zones, détresse, sauvetage | `vhf-smdsm`, `detresse-urgence` | `vhf` | `vhf` https://www.anfr.fr/fileadmin/mediatheque/documents/radiomaritime/manuel-crr-maritime-25_-_tableau_vhf.pdf · `license` https://www.anfr.fr/gerer/radiomaritime/licence-mmsi · `cross` https://www.mer.gouv.fr/comment-alerter-les-secours-en-mer |
| 9 | Ski nautique et engins tractés ; responsabilité du chef de bord ; réactions en cas de danger | `engins-tractes`, `responsabilite` | `loisirs`, `securite` | `local` · `localAtl` · `safety` (art. 240-1.03) · `assistance` https://www.legifrance.gouv.fr/codes/id/LEGISCTA000023080854 |
| 10 | Autonomie en carburant | `carburant` | `securite` | `rescue` https://www.mer.gouv.fr/regles-de-securite-pour-les-loisirs-nautiques-en-mer |
| 11 | Environnement : rejets, sanitaires, antifouling ; ressource halieutique, pêche sous-marine, faune et flore | `environnement-rejets`, `environnement-peche`, `environnement-milieu` | `environnement` | `environment` https://www.mer.gouv.fr/sites/default/files/2021-03/13200-6_brochure-ecogeste-en-mer_web.pdf · `sewage` https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006813181 · `fishing` https://www.mer.gouv.fr/peche-de-loisir-en-mer · `fishingLaw` https://www.legifrance.gouv.fr/codes/id/LEGISCTA000029979371/ |
| 12 | Météorologie : prévisions, Beaufort, état de la mer | `meteo`, `signaux-meteo` | `meteo` | `weather` https://meteofrance.com/meteo-marine · `weatherGuide` https://meteofrance.fr/sites/meteofrance.fr/files/files/editorial/Guide_marine_octobre2022.pdf |
| 13 | Carte marine : symboles, marée et conséquences | `carte-maree`, `aides-numeriques` (2027) | `cartes` | `cards` https://diffusion.shom.fr/ouvrages/ouvrages-generaux/symboles-abreviations-et-termes-utilises-sur-les-cartes-marines.html · `zeroHydro` https://refmar.shom.fr/references-de-hauteur-en-maregraphie · `tides` https://maree.shom.fr/ |
| 14 | Règles d'utilisation des écluses gardées ou automatiques | `ecluses` | `cartes` (à arbitrer) | `lock` https://www.vnf.fr/vnf/accueil/tourisme-fluvial/naviguer-comme-plaisancier-2/ · `lockNotice` https://www.vnf.fr/vnf/app/uploads/2023/01/Fonctionnement-Ecluse-_2-m-x-1-m.pdf |

Couverture : les 14 rubriques ont au moins un thème et un module. Les thèmes `environnement-milieu` et `aides-numeriques` sont des ajouts de la mission 1 (réforme 2027).

## 4. Points de contrôle des schémas (mission UX et mission Pédagogie)

Règle générale : chaque schéma porte la mention « schéma pédagogique », ne montre jamais un libellé qui donne la réponse en mode `?masque`, et précise toujours ce qu'il faut pour répondre (sens de navigation, angle de vue, longueur du navire, région de balisage).

### Balisage (arrêté du 30/11/2017 ; planches `sigmar`)
- **Latérales région A**, dans le sens conventionnel (du large vers le port) : bâbord **rouge, cylindre**, voyant cylindre rouge ; tribord **vert, cône pointe en haut**, voyant cône vert. Feux de la couleur de la marque, rythme quelconque sauf Fl(2+1).
- **Région B** : couleurs **et voyants** inversés (bâbord vert cylindrique, tribord rouge conique). Toujours écrire « région B » sur le schéma.
- **Bifurcation** : chenal préféré à tribord = corps rouge, **une large bande horizontale verte**, cylindre, Fl(2+1) R ; chenal préféré à bâbord = corps vert, bande rouge, cône, Fl(2+1) G.
- **Cardinales** (voyant : deux cônes noirs superposés ; feu blanc) : **N** pointes en haut, noir sur jaune, Q ou VQ continu ; **E** base contre base, noir-jaune-noir, Q(3) 10 s / VQ(3) 5 s ; **S** pointes en bas, jaune sur noir, Q(6)+LFl 15 s / VQ(6)+LFl 10 s ; **O** pointe contre pointe, jaune-noir-jaune, Q(9) 15 s / VQ(9) 10 s. Les pointes des cônes indiquent où est le noir sur le corps.
- **Danger isolé** : noir à bande(s) rouge(s) horizontale(s), **deux sphères noires**, Fl(2) blanc.
- **Eaux saines** : bandes **verticales** rouges et blanches, **une sphère rouge**, feu blanc isophase, à occultations, LFl 10 s ou Morse A.
- **Spéciale** : jaune, **croix en X jaune**, feu jaune.
- **Danger nouveau** : bandes **verticales bleues et jaunes**, **croix droite (+) jaune**, feu alternatif bleu et jaune.
- **Scènes** (`scene/chenal-entree`, `scene/cardinales-danger`) : flèche indiquant le sens conventionnel ; la cardinale est placée **du côté** du danger correspondant à son nom (cardinale N au nord du danger).

### Plages (arrêté du 27/03/1991)
- Limite des 300 m : **sphères jaunes sans voyant**, ~tous les 200 m. Chenal traversier : **cylindres jaunes à bâbord, cônes jaunes à tribord en accédant au rivage** (vu du large). Zones réglementées : sphères jaunes. Pictogrammes : **blanc sur fond bleu = autorisé** ; **noir sur fond blanc bordé et barré de rouge = interdit**.

### Feux des navires (RIPAM règles 21 à 31)
- Secteurs (`feux/secteurs`) : tête de mât blanc **225°** (de l'avant jusqu'à 22,5° sur l'arrière du travers de chaque bord) ; feux de côté **112,5°** chacun (**vert à tribord, rouge à bâbord**) ; poupe blanc **135°** ; tout horizon 360°.
- `feux/moteur-avant` : blanc en haut + rouge et vert visibles ensemble ; `moteur-tribord` (on voit son côté tribord) : blanc + **vert** ; `moteur-babord` : blanc + **rouge** ; `moteur-arriere` : **un seul blanc** (poupe). `moteur-grand-avant` (≥ 50 m) : deux blancs, l'arrière plus haut. `moteur-petit` (< 7 m, ≤ 7 nœuds) : un blanc tout horizon, feux de côté si possible ; (< 12 m : blanc tout horizon + feux de côté).
- Voilier : feux de côté + poupe, **pas de feu de tête de mât** ; option feu tricolore en tête de mât (< 20 m). Au moteur : feux du navire à moteur, de jour **cône pointe en bas** (`marques/voilier-au-moteur`).
- Chalutier : **vert sur blanc** ; autre pêcheur : **rouge sur blanc** ; de jour **deux cônes pointes réunies**. Non maître : **rouge sur rouge**, **deux boules**. Capacité restreinte : **rouge-blanc-rouge**, **boule-bicône-boule**. Mouillage : blanc tout horizon à l'avant, **une boule**. Échoué : feux de mouillage + **deux rouges**, **trois boules**. Remorquage : deux blancs de tête de mât superposés (trois si remorque > 200 m) + **feu jaune de remorquage** au-dessus du feu de poupe ; bicône si remorque > 200 m.
- Chaque schéma de nuit indique l'angle d'observation (« vu de face », « vu par son travers tribord »…).

### Signaux
- Sonores (`signaux/sonores`) : bref ≈ 1 s, prolongé 4 à 6 s ; 1 bref tribord, 2 brefs bâbord, 3 brefs arrière, ≥ 5 brefs doute ; brume : 1 prolongé / 2 min (moteur avec erre), 2 prolongés (sans erre), 1 prolongé + 2 brefs (voilier, pêche, etc.), cloche 5 s / min (mouillage).
- Portuaires (Shom § 2.1) : 3 feux superposés. `port-danger` : **3 rouges à éclats** ; `port-interdit` : **3 rouges fixes** ; `port-sens-unique` : **3 verts** ; `port-double-sens` : **vert, vert, blanc** (de haut en bas) ; `port-autorisation` : **vert, blanc, vert**. Exemption : feu **jaune** à gauche du feu du haut.
- Météo (`signaux/meteo-jour`, Shom § 2.3.2) : **boule noire** = vent fort 6-7 ; **cône pointe en haut** = coup de vent NW ; **pointe en bas** = SW ; **deux cônes pointes en haut** = NE ; **deux cônes pointes en bas** = SE ; **croix** = ouragan. Nuit : blanc/vert, rouge/rouge, blanc/blanc, rouge/blanc, blanc/rouge, rouge/vert/rouge. Feux d'avis de vent fort (§ 2.3.1) : éteint / scintillant discontinu (période 8 s) / scintillant.
- Plongée : `pavillon/alpha` = **pavillon à queue d'aronde, moitié blanche côté mât, moitié bleue** ; `pavillon/plongee` = **rouge à diagonale blanche** (du coin haut côté mât au coin bas opposé).
- Détresse (`signaux/detresse`) : feu à main rouge, fusée parachute rouge, fumigène orange, bras tendus levés et abaissés lentement, pavillons N sur C, SOS, son continu.

### Sécurité, VHF, météo, marée
- `securite/armement` : distinguer clairement **basique (< 2 milles)** et **côtier (2 à < 6 milles)** et ne montrer **que** le matériel des articles 240-2.03 et 240-2.04.
- `vhf/message-detresse` : ordre MAYDAY ×3 / identité / MAYDAY + nom / position / nature / aide / personnes / « à vous » ; voie 16 ; **jamais de phonie sur la voie 70**.
- `meteo/beaufort` : vents moyens en nœuds selon le tableau Météo-France (faits-clés M1).
- `maree/hauteurs` : sonde et hauteur de marée comptées depuis le **zéro hydrographique** ; `maree/douziemes` : 1-2-3-3-2-1 marqué « méthode approchée ».

## 5. Incertitudes, divergences et résolutions

| # | Sujet | Divergence | Résolution |
| --- | --- | --- | --- |
| I1 | Écluses au programme côtier | Wikipédia : « le programme ne mentionne pas les écluses » ; texte LEGI art. 1.2 : rubrique 14 « les règles d'utilisation des écluses gardées ou automatiques » | **Le texte prime** : thème `ecluses` maintenu, contenu de base, poids faible |
| I2 | Nombre de questions | Anciennes brochures : 25 (2007) puis 30 questions | 40 questions, 5 erreurs depuis le 01/06/2022 (texte + ministère) |
| I3 | Temps par question | SGS : 20 s ; ancienne communication La Poste : créneau d'une heure ; texte : rien | Officiel : rien. 20 s présenté comme information opérateur |
| I4 | Vitesse dans la bande des 300 m | Souvent présentée comme règle nationale | Fixée par **chaque préfet maritime** ; identique (5 nœuds) sur les 3 façades de métropole |
| I5 | Arrêté Méditerranée | Copie LEGI tierce cite l'arrêté 125/2013 ; l'URL `local` de la v0 pointe vers l'arrêté **109/2024** du 30/04/2024 | 109/2024 retenu (plus récent, abroge le 019/2018). Vérifier qu'aucun arrêté plus récent ne l'a remplacé avant publication |
| I6 | Distance aux plongeurs | Manche et Atlantique : navigation **interdite** à moins de 100 m ; Méditerranée : **5 nœuds max** à moins de 100 m | Enseigner « au moins 100 m » ; ne pas poser de question qui oppose les façades |
| I7 | Seuil 6 milles | Permis : « jusqu'à 6 milles » ; armement : côtier « de 2 à **moins** de 6 milles », semi-hauturier « à partir de 6 milles » | Pour l'armement, appliquer la division 240. Éviter les questions au mille près sur la frontière |
| I8 | « Catégorie côtière » | Le programme (rédaction de 2007) parle d'armement « de la catégorie côtière » | Interprété comme l'armement côtier de la division 240 actuelle |
| I9 | Catégorie CE D | Tableau du JORF 2015 : « 0,5 m » ; texte de la directive : Hs 0,3 m, vagues occasionnelles 0,5 m | Retenir **0,3 m (significative) et 0,5 m (occasionnelles)** |
| I10 | Alcool | Décret 2026-434 (ivresse manifeste, défaut de maîtrise) ; presse contradictoire sur un seuil de 0,5 ou 0,8 g/l | **Aucune question chiffrée** ; message de prudence. À vérifier sur Légifrance par un humain |
| I11 | Réforme 2027 | Annoncée (communiqué), sans texte publié | Thèmes ajoutés, présentés comme « à partir du 1er avril 2027 » ; à réviser en 2027 |
| I12 | Coefficient 70 | Usage courant « marée moyenne », non retrouvé chez le Shom | Ne pas en faire une question ; 45 / 95 / 20 / 120 sont sourcés |
| I13 | Marquage des poissons | Page ministère : obligation générale ; arrêté : liste d'espèces | Enseigner le geste (nageoire caudale, lobe inférieur) sans liste exhaustive |
| I14 | Eaux noires (L341-13-1) | Rédaction exacte non relue (Légifrance inaccessible) | Formuler sans détail au-delà de « construits après le 01/01/2008, ports et zones de mouillage » |
| I15 | 112 | La page CROSS du ministère ne cite que le 196 (et la VHF 16) ; d'autres pages officielles citent aussi le 112 | Questions sur le **196** et la **VHF 16** seulement |
| I16 | Horaires de diffusion météo | Guide Météo-France d'octobre 2022 | Ne pas faire de question sur les horaires ou canaux exacts |
| I17 | Règle des douzièmes | Programme de l'extension hauturière (art. 4.2), pas explicitement du côtier | Niveau « approfondissement » ; questions de difficulté 3 seulement |

## 6. URLs non vérifiables le 21/12/2026

- Toutes les URL **legifrance.gouv.fr** (HTTP 403 anti-robot) : `reg`, `program`, `programEI`, `practice`, `buoy`, `beachLaw`, `assistance`, `fishingLaw`, `sewage`, `alcool`. URL officielles conservées ; contenu lu via la copie LEGI (sauf `sewage` et `alcool`, non lus).
- `design` (EUR-Lex, page de contrôle) et `designMer` (mer.gouv.fr, HTTP 429 au moment du contrôle) : contenu recoupé par extraits indexés.
- `rescue` : HTTP 200 mais lecture détaillée interrompue (délai serveur).

## 7. Maintenance

Avant toute publication : relire l'article 1 de l'arrêté du 28/09/2007 (réforme 2027), la division 240 (dernière édition sur mer.gouv.fr), les arrêtés des trois préfectures maritimes, la page pêche de loisir et le décret 2026-434. Mettre à jour `consulte` dans `sources.js`.

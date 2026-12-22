# Contenus de la Mission 2b · météo, cartes, loisirs, environnement

Rédaction du 21 au 22/12/2026. Fichiers : `src/data/cours/meteo.js`, `cartes.js`, `loisirs.js`, `environnement.js`, `src/data/glossaire-2.js`. Format : `docs/ARCHITECTURE.md` §6–7. Faits chiffrés tirés de `docs/faits-cles.md` ou de sources officielles relues (voir § Sources lues).

## 1. Bilan chiffré

| Module | Leçons | Questions | Difficulté 1/2/3 | choix | multi | visuel | association | scénario | Utilisables en examen |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `meteo` | 5 | 35 | 10/15/10 | 22 | 4 | 4 | 3 | 2 | 29 |
| `cartes` | 5 | 43 | 15/18/10 | 27 | 3 | 8 | 2 | 3 | 36 |
| `loisirs` | 5 | 42 | 13/20/9 | 26 | 5 | 6 | 2 | 3 | 37 |
| `environnement` | 4 | 36 | 12/17/7 | 25 | 4 | 3 | 2 | 2 | 32 |
| **Total** | **19** | **156** | **50/70/36 (32/45/23 %)** | 100 | 16 | 21 | 9 | 10 | 134 |

Glossaire `glossaire-2.js` : **57 termes** (15 météo, 20 cartes, 10 loisirs, 12 environnement), aucun doublon avec `glossaire.js`. Tous les `[[liens]]` des leçons se résolvent dans l'un des deux glossaires.

## 2. Couverture : thème → leçons → questions

| Module | Leçon | Thèmes | Q. | Diff. 1/2/3 | Types |
| --- | --- | --- | --- | --- | --- |
| meteo | `meteo-sources` Où trouver la météo marine | `meteo` | 7 | 4/2/1 | choix 6, multi 1 |
| meteo | `meteo-beaufort` Le vent : direction, force et rafales | `meteo` | 9 | 3/5/1 | visuel 2, choix 5, association 1, multi 1 |
| meteo | `meteo-mer-visibilite` L'état de la mer et la visibilité | `meteo`, `visibilite-restreinte` | 8 | 1/3/4 | choix 5, association 2, multi 1 |
| meteo | `meteo-phenomenes` Brises, dépressions et fronts | `meteo` | 6 | 1/2/3 | visuel 2, choix 4 |
| meteo | `meteo-decision` Décider de sortir, ou pas | `meteo` | 5 | 1/3/1 | choix 2, multi 1, scénario 2 |
| cartes | `cartes-lire` Lire une carte marine | `carte-maree` | 8 | 3/3/2 | choix 3, visuel 4, multi 1 |
| cartes | `cartes-profondeurs` Sondes, zéro des cartes et hauteur d'eau | `carte-maree` | 9 | 3/2/4 | choix 7, visuel 1, scénario 1 |
| cartes | `cartes-maree` Comprendre la marée | `carte-maree` | 12 | 4/6/2 | visuel 2, choix 7, association 1, multi 1, scénario 1 |
| cartes | `cartes-cap` Cap, relèvement et repères à terre | `carte-maree` | 7 | 3/3/1 | visuel 1, choix 5, association 1 |
| cartes | `cartes-numerique` GPS et applications | `aides-numeriques` | 7 | 2/4/1 | choix 5, multi 1, scénario 1 |
| loisirs | `loisirs-bande-300` La bande des 300 mètres et la vitesse | `zones-usage` | 11 | 4/4/3 | choix 7, visuel 2, multi 1, scénario 1 |
| loisirs | `loisirs-plongee` Plongeurs : signaux et distance | `plongee` | 7 | 2/4/1 | visuel 3, choix 2, multi 1, association 1 |
| loisirs | `loisirs-tractes` Ski nautique et engins tractés | `engins-tractes` | 7 | 1/4/2 | choix 5, multi 1, scénario 1 |
| loisirs | `loisirs-zones` Zones réglementées et partage du plan d'eau | `zones-usage` | 5 | 2/2/1 | choix 3, multi 1, association 1 |
| loisirs | `loisirs-ecluses` Ports, écluses et bassins à flot | `ecluses` | 12 | 4/6/2 | choix 9, multi 1, visuel 1, scénario 1 |
| environnement | `environnement-rejets` Ne rien rejeter | `environnement-rejets` | 10 | 5/4/1 | choix 8, multi 1, association 1 |
| environnement | `environnement-carenage` Entretenir son bateau proprement | `environnement-rejets` | 5 | 1/3/1 | choix 4, multi 1 |
| environnement | `environnement-milieu` Herbiers, mouillage et faune marine | `environnement-milieu` | 11 | 4/5/2 | choix 8, multi 1, visuel 1, scénario 1 |
| environnement | `environnement-peche` La pêche de loisir | `environnement-peche` | 10 | 2/5/3 | choix 5, visuel 2, multi 1, association 1, scénario 1 |

Par thème : `meteo` 34, `visibilite-restreinte` 1, `carte-maree` 36 (dont 2 questions « douzièmes » en difficulté 3 et `examen: false`), `aides-numeriques` 7, `zones-usage` 16 (couvre aussi la leçon `balisage-plages` de la Mission 2, rattachée à ce thème), `plongee` 7, `engins-tractes` 7, `ecluses` 12, `environnement-rejets` 14, `environnement-milieu` 11, `environnement-peche` 10.

Interactifs utilisés : `beaufort` (leçon `meteo-beaufort`), `maree-douziemes` (bloc `approfondir` de `cartes-maree`). Visuels demandés : voir `docs/demandes/visuels-2b.md` (3 clés).

## 3. Décisions de rédaction

- **Règle des douzièmes** : présentée uniquement dans un bloc `approfondir` (avec le visuel `maree/douziemes` et l'interactif), en précisant qu'elle relève de l'extension hauturière (arrêté du 28/09/2007, art. 4.2). Deux questions seulement (`cartes-q026`, `cartes-q027`), difficulté 3, `examen: false`, énoncé préfixé « Approfondissement ».
- **5 nœuds** : toujours attribués aux « arrêtés des trois préfets maritimes », jamais à une loi (`loisirs-q002` le vérifie).
- **Plongée** : on enseigne « plus de 100 m, à vitesse réduite », sans question qui oppose les façades (I6). La leçon mentionne les différences (interdiction en Manche et en Atlantique, 5 nœuds en Méditerranée) comme information.
- **Coefficient 70** : non utilisé (I12). Seuls 20, 45, 95 et 120 sont cités.
- **Alcool** : non traité dans ces modules.
- **Horaires et canaux VHF des bulletins** : non chiffrés (I16) ; la leçon renvoie au guide marine à jour.
- **Carte électronique** : la division 240 (édition 2026, art. 240-2.04, 6°, texte relu) admet le support électronique avec son lecteur pour les cartes officielles tenues à jour. Le site l'enseigne ainsi : pas de « carte papier obligatoire ».
- **Écluses** : contenu limité aux consignes générales du guide du ministère (voir § 4, point 2). Les feux « rouge = entrée interdite, vert = entrée autorisée » sont présentés « en règle générale ».

## 4. Incertitudes et points à faire valider

1. **[Tranché le 22/12/2026 : revue réglementaire § 3.2, la 2b a raison]** **Pavillon de plongée rouge à diagonale blanche (divergence avec la consigne reçue et avec `docs/demandes/recherche.md` point 5)**. La consigne de mission et la demande n° 5 de la Recherche disent que ce pavillon n'a pas de valeur réglementaire en France. **C'est inexact** : textes lus le 21/12/2026, l'arrêté Premar Manche 41/2018, art. 4 exige « un pavillon rouge portant la croix de Saint-André ou un pavillon rouge portant une diagonale blanche », hissé sur une bouée ; l'arrêté Premar Méditerranée 109/2024, art. 6 l'exige pour le plongeur isolé ; `faits-cles.md` D2 cite aussi l'Atlantique (2018/090, art. 3-4). Le site l'enseigne donc comme **exigé par les préfets maritimes**, en complément du pavillon Alpha du RIPAM (`loisirs-q012`, `q015`, `q016`). **À arbitrer par le chef de projet** ; la Mission 3 peut lever le `aVerifier` de `pavillon/plongee`.
2. **Source des écluses**. Le contenu vient surtout du guide du ministère « Loisirs nautiques en eau douce » (éd. 2021, p. 13 ; URL `https://www.mer.gouv.fr/sites/default/files/2021-07/13058-9_GUIDE_Loisirs-nautiques-eau-douce%20-%20edition2021_web.pdf`, lu le 21/12/2026) : attendre à distance, laisser sortir, attendre l'ouverture complète, amarrer aux bollards et régler, pas de moteur, pas d'amarrage à une péniche, larguer à la fin du cycle, ordre de sortie, éviter le barrage, consignes en écluse automatique. **Résolu le 22/12/2026** : la clé `eauDouce` existe ; elle remplace `lock` dans toute la leçon `loisirs-ecluses` et ses questions. Toutes les consignes d'éclusage, manuelles et automatiques, sont p. 13 (`loisirs-q036` corrigée). La notice VNF (`lockNotice`) ne décrit que le principe de l'éclusage.
3. **Feux d'écluse**. « Rouge = entrée interdite, vert = autorisée » est l'usage général (signalisation fluviale, A. 4241-53 du RGPNI) mais le texte n'a pas pu être lu (Légifrance et le recueil RGPNI refusent l'accès automatisé). Toujours non vérifié (revue P3-12). `loisirs-q033` garde « en règle générale » et renvoie au règlement de chaque écluse, sans référence réglementaire.
4. **Bassin à flot** : définition pédagogique, sans texte réglementaire (`loisirs-q040`).
5. **Couleurs de la carte Shom** (estran vert, terre beige, petits fonds bleus) et **sonde soulignée** (hauteur au-dessus du zéro) : conformes à l'INT 1, mais l'ouvrage 1D n'a pas été ouvert (seule sa fiche catalogue figure dans `cards`). Questions concernées : `cartes-q006`, `cartes-q009`. Le visuel `carte/symboles` porte lui-même un `aVerifier`.
6. **Eaux noires** (L341-13-1 du code du tourisme, rédaction non relue, I14) : formulé sans détail au-delà de « construits après le 01/01/2008, accès aux ports et zones de mouillage » (`environnement-q005`, explication adoucie le 22/12/2026 : plus d'affirmation sur les rejets au large).
7. **Marquage des captures** (I13) : enseigné comme concernant « certaines espèces », sans liste.
8. **Rejets en mer = délit** (code de l'environnement, L218-73) : la clé `environment` (brochure) sert de source ; le montant de l'amende n'est pas utilisé dans les questions.
9. **Ski nautique : flamme orange de 2 m et âge de l'observateur** : **résolu** (revue § 3.3, Atlantique 2018/090, art. 3-3). Flamme orange obligatoire sur les trois façades ; observateur « en âge de passer le permis » en Manche et en Atlantique, 16 ans en Méditerranée (`loisirs-tractes`, `loisirs-q021`, `q023`).
10. **Mammifères marins** : aucune distance chiffrée (aucune source officielle relue) ; seulement « distance, pas de poursuite, pas de contact ».
11. **Météo générale** (brises, fronts, règle de Buys-Ballot, courant contre le vent) : connaissances météorologiques usuelles, sans texte réglementaire ; sources `weatherSea` / `weatherGuide`. La question sur Buys-Ballot est `examen: false`.
12. **« Affichage à la capitainerie »** des bulletins : pratique courante, présentée comme « souvent ».
13. **Réforme du 01/04/2027** : `aides-numeriques` et `environnement-milieu` sont présentés comme thèmes renforcés « annoncés » ; à revoir quand les textes paraîtront.
14. **Numéro d'article de l'arrêté Atlantique pour les 5 nœuds** : `faits-cles.md` L5 cite l'art. 2, la revue (P3-18) l'art. 3. `loisirs-q001` garde « art. 2 » ; à confirmer par la Mission 1.
15. **Références documentaires** (revue P3-19) : les 120 questions sans `reference` en ont reçu une, au niveau du document source (guide Météo-France, Shom INT 1, brochure écogestes, arrêtés de façade…), sans numéro d'article quand il n'a pas été relu question par question.

## 5. Sources lues pour cette mission (21/12/2026)

- Arrêté Premar Manche–mer du Nord n° 41/2018 (PDF officiel, texte extrait) : art. 1, 2, 3.2, 3.3, 3.7, 4, 5.1.
- Arrêté Premar Méditerranée n° 109/2024 (PDF officiel, texte extrait) : art. 2, 3, 4, 6, 9.
- Division 240, édition JORF 2026 (PDF mer.gouv.fr, texte extrait) : art. 240-2.03 7°, 240-2.04 5° et 6°.
- Brochure « Les écogestes en mer » (PDF mer.gouv.fr, texte extrait) : pollutions, entretien, faune et flore, mouillage, pêche durable, marquage.
- Guide « Loisirs nautiques en eau douce », ministère de la Mer, éd. 2021 (PDF, texte extrait) : écluses p. 13 (clé `eauDouce`).
- Notice VNF « Fonctionnement d'une écluse » (`lockNotice`) : principe montant/avalant, bief.
- Pour le reste : `docs/faits-cles.md` (M1–M6, T1–T4, L1–L8, D1–D4, V-1 à V-7, C1–C4, A3, A11).

## 6. Tâches restantes

- Reprise du 22/12/2026 (revue réglementaire § 3.5) appliquée : P3-08, P3-09, P3-10, P3-11, P3-12, P3-13, P3-19 ; `environnement-q036` ajoutée (difficulté 3, carénage). Contrôle : 0 erreur, 0 avertissement ; `npm test` 22/22.
- Mission 1 : confirmer les points 3, 5 et 14 du § 4.
- Chef de projet : relecture éditoriale et maritime.

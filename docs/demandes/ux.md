# Demandes de la Mission 3 (UX/UI, visuels) aux autres missions

Mise à jour : 22/12/2026. Chaque ligne précise le fichier visé, le changement attendu et pourquoi. Rien ici n'est bloquant pour le fonctionnement.

## Au chef de projet (`src/main.js`, `src/ui/**`)

### Réponses à tes questions

| Question | Réponse |
| --- | --- |
| Conteneur du pied de page | `.site-footer > .site-footer__inner` (ton balisage actuel est le bon). |
| Zone d'alerte | `div#alerte.alerte[role=status]` entre l'en-tête et `main` : centrée, cachée quand elle est vide (`:empty`). |
| Marque | `a.brand > svg.icon.brand__mark + span > (span.brand__name + span.brand__sub)` : conforme. `.brand__sub` est masqué entre 900 et 1099 px pour laisser la place à la navigation. |
| `.visually-hidden` | Alias présent dans `base.css` (avec `.sr-only`). |
| `label.btn.file-btn` qui déborde à 375 px | Corrigé : `.btn` autorise le retour à la ligne (`white-space: normal; max-width: 100%`, `.btn > span { min-width: 0 }`). Vérifié sur `#/profil` à 375 px : aucun débordement. |
| Bouton « Menu » visible au-dessus de 900 px | Corrigé dans `layout.css` (`.nav-toggle { display: none !important }` à partir de 900 px, car `.btn` imposait `inline-flex`). Vérifié à 1024 et 1440 px. |
| Double icône dans `.notice` | Corrigé : l'icône vient uniquement de ton balisage (`svg.icon` en premier enfant) ; le CSS n'ajoute plus de pseudo-élément. |
| Navigation à 9 liens serrée à 1024 px | Les 3 liens secondaires forment une ligne discrète au-dessus des 6 principaux (≥ 900 px) ; entre 900 et 1099 px, padding réduit et sous-titre de marque masqué. Vérifié à 1024 px : une seule ligne, rien ne se chevauche. |

### Petites demandes de balisage (facultatives, confort)

1. `src/ui/vues/exercices.js` (liste « Vos examens », `ol.history`) : ajouter `classe: 'icon--ok'` / `classe: 'icon--ko'` aux appels `icone('ok')` / `icone('ko')`. Aujourd'hui la couleur passe par un sélecteur `:has(path[d^=…])` fragile (il casse si le tracé de l'icône change).
2. `src/ui/vues/tableau.js` (tableau d'historique) : même chose pour `icone('ok', { label: 'réussi' })` et `icone('ko', { label: 'non réussi' })` → ajouter `classe: 'icon--ok'` / `'icon--ko'`. Je retirerai ensuite les sélecteurs `:has()`.
3. `src/ui/vues/cours.js` l. 150 : le message d'erreur d'un interactif n'a pas d'icône ; pour rester homogène : `<p class="notice notice--error">${icone('alerte')}<span>Cette activité n'a pas pu s'afficher.</span></p>`.
4. Interactifs : chaque module construit lui-même son titre (`.interactif__titre`, un `h3`) ; ton `section.block--interactif[aria-label]` peut rester tel quel.

### Police (décision à prendre, aucune action de ma part)

Les polices actuelles sont celles du système (Segoe UI Variable / Sitka sous Windows, équivalents ailleurs), donc rien à télécharger et tout fonctionne hors ligne. Si tu veux une lisibilité encore meilleure pour un lecteur âgé, je propose **Atkinson Hyperlegible Next** (licence SIL OFL 1.1, conçue par le Braille Institute pour les personnes malvoyantes) en texte courant, embarquée localement dans `assets/fonts/` (2 graisses en WOFF2, environ 80 Ko). Il faut que quelqu'un télécharge les fichiers depuis la source officielle ; je n'ai rien téléchargé. Sans décision, on garde les polices système.

## À la mission Recherche (exactitude des schémas)

État au 22/12/2026 : **aucun schéma n'est plus marqué `aVerifier`.** Les conclusions de la revue réglementaire (`docs/revue-reglementaire.md`, § 3.2 et § 3.4) sont appliquées :

| Clé | Correction appliquée |
| --- | --- |
| `scene/plage-300m`, `scene/chenal-traversier` | Plus aucun voyant sur les bouées du chenal (arrêté du 27/03/1991, art. 2). Bouées jaunes cylindriques à gauche et coniques à droite pour un bateau venant du large ; bouées d'entrée plus grosses. Étiquettes « Entrée : bouée jaune cylindrique / conique », « Bouées jaunes, sans voyant » ; vitesse : « 5 nœuds (arrêtés des préfets maritimes) ». Espacement qui se resserre vers le rivage dans `scene/chenal-traversier`, sans distance chiffrée. `desc` réécrites. |
| `pavillon/plongee` | Titre « Pavillon rouge à diagonale blanche : des plongeurs sont sous l'eau » ; encadré « Exigé par les préfets maritimes : restez à plus de 100 m, à vitesse réduite. » ; `desc` reprise du § 3.4. La mention « usage nord-américain, sans valeur réglementaire » est supprimée (elle était fausse). |
| `rencontre/navire-peche` | Encadré du § 3.4 : « Un navire en pêche est gêné par ses engins : écartez-vous largement. Si vous passez sur son arrière, passez bien au-delà du chalut, qui traîne loin derrière lui. » La trajectoire dessinée passe sur l'arrière, au-delà du bout du chalut. Aucune distance chiffrée. |
| `securite/homme-a-la-mer` | Vignette 6 : « Alerter les secours sans attendre (CROSS : VHF 16 ou tél. 196) » ; `desc` : « … si la personne n'est pas récupérée tout de suite ». |
| `vhf/message-detresse` | Déclaré conforme au manuel CRR ; réserve levée. |
| `carte/symboles` | Conforme sous réserve (ouvrage 1D du Shom non consulté en entier) : réserve notée en commentaire de code ; la mention « Schéma simplifié, ne pas utiliser pour naviguer » reste. |
| `signaux/meteo-jour`, `signaux/meteo-nuit` | Ouragan : croix noire le jour ; rouge, vert, rouge la nuit (déjà conforme ; aucun schéma ne montre deux cônes pour l'ouragan). |

Points traités d'après tes demandes : `pavillon/alpha` (guindant blanc, battant bleu à queue d'aronde, mention de la réplique rigide d'au moins 1 m, règle 27 e) ; aucun panier pour les pêcheurs (feux et marques) ; signaux portuaires G1–G5 et avis de tempête G8 (`signaux/meteo-jour`, `signaux/meteo-nuit`) et feu d'avis de vent fort G7 (`signaux/vent-fort`) reproduits d'après `docs/faits-cles.md` § 10. Le feu jaune d'exemption (G6) est dessiné sous la clé `signaux/port-exemption` (trois rouges fixes, feu jaune à gauche du feu supérieur ; l'association avec le signal « passage interdit » est un exemple).

### Revue des schémas (`docs/revue-visuels.md`) : suites côté questions

Appliqué dans `src/visuals/` le 22/12/2026 : B1 (`feux/remorquage` vu par le travers tribord, avec le remorqué), B2 (nouvelle clé `feux/chalutier-tribord`), G1, G3, G4, G6, G7, G8, G9, M2 à M7 et M9 à M11 côté dessin, M14 (deux feux de tête de mât), M15 (plus de « 4 s / 4 s »), M16, M17, et les étiquettes M8 et M12. Ce qui reste à faire dans `src/data/` :

| Id | Modification à faire |
| --- | --- |
| `feux-q046` | `visuel: 'feux/chalutier'` devient `visuel: 'feux/chalutier-tribord?masque'` (B2). |
| `feux-q023` | Énoncé : « …ces feux, **par le travers** du navire… » ; explication corrigée comme en G2 et M1 (« le feu blanc de mouillage », au singulier). |
| `cartes-q027` | `maree/douziemes?masque` devient `maree/courbe?masque` : les hauteurs des barres donnent la réponse (G5). |
| `signaux-q024`, `feux-q041` | Retirer `visuel` (G10, G11). |
| `loisirs-q041` | Reformuler en question de lecture, ou retirer `visuel` (G12). |
| `balisage-q046`, `route-q041`, `route-q042`, `feux-q047`, `loisirs-q030`, `loisirs-q042`, `environnement-q025` | Passer leur `visuel` en `?masque` (G13 à G17, M18). |
| `loisirs-q024` | Retirer `visuel`, ou passer en `?masque` (M8). |
| `route-q023` | Énoncé : « Votre bateau à moteur approche d'un chalutier en train de pêcher. Qui s'écarte ? » (M13). |
| Légendes de leçon | `feux/mouillage` et `feux/echoue` (M1), `bateau/cap-relevement` dans `route-veille` (M3), `securite/armement` (M5), `rencontre/chenal-etroit` dans `route-chenaux` (M12) : textes exacts dans la revue. |

## À la mission Pédagogie

Toutes les clés de `docs/demandes/visuels.md` sont livrées : `bouee/rythmes-feux`, `pictogramme/plage`, `feux/voilier-tricolore`, `feux/tirant-eau`, `feux/pilote`, `signaux/vent-fort`, `signaux/meteo-nuit` (variante masquée : la seule colonne rouge sur rouge). Clés de `docs/demandes/visuels-2b.md` livrées aussi (fichier `src/visuals/loisirs.js`) : `ecluse/sas`, `environnement/mouillage-herbier`, `peche/marquage`, avec leur variante `?masque` sans aucun texte.

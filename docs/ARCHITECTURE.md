# Architecture et contrats · « Cap au large »

Document de référence pour tous les contributeurs (humains et agents). Toute évolution d'un contrat passe par le chef de projet.

## 1. Principes

- **Site statique, sans framework, sans dépendance d'exécution.** JavaScript natif (modules ES), HTML généré côté client, CSS natif.
- **Simple à ouvrir** : `npm run build` produit `dist/` avec un fichier JavaScript unique (non-module) qui fonctionne **par double-clic sur `dist/index.html`** (protocole `file://`), hors ligne, et sur n'importe quel hébergement statique.
- **Développement** : `npm start` sert `src/` sur http://127.0.0.1:4173.
- **Persistance** : `localStorage`, clé versionnée, migration explicite, export/import JSON de la progression (sauvegarde et changement d'appareil).
- **Données pédagogiques séparées du code**, validées automatiquement (`npm test` et `npm run build` échouent si une référence est cassée).

## 2. Arborescence et propriétaires

| Chemin | Rôle | Propriétaire (seul à écrire) |
| --- | --- | --- |
| `src/index.html`, `src/main.js`, `src/core/**`, `src/ui/**`, `src/data/index.js`, `src/data/examen.js` | Coquille, moteur, vues, agrégation | Chef de projet |
| `src/data/programme.js`, `src/data/sources.js`, `src/data/demarches.js`, `docs/REGLEMENTATION.md`, `docs/revue-reglementaire.md` | Programme officiel, registre des sources, démarches | Mission 1 · Recherche |
| `src/data/cours/<module>.js`, `src/data/glossaire.js`, `docs/CONTENU.md` | Leçons, questions, glossaire | Mission 2 · Pédagogie |
| `src/styles/**`, `src/visuals/**`, `src/interactifs/**`, `src/styleguide.html`, `docs/UX.md`, `assets/**` | Identité, composants, schémas, interactions | Mission 3 · UX/UI |
| `tests/**`, `scripts/**`, `package.json`, `README.md`, `docs/ETAT.md`, `docs/DECISIONS.md`, `docs/QA.md` | Tests, outillage, pilotage | Chef de projet |
| `archive/v0/**` | Première version (lecture seule, référence) | Personne |

Un contributeur qui a besoin d'un changement hors de son périmètre l'écrit dans `docs/demandes/<mission>.md` (une ligne par demande) et le signale dans son rapport.

## 3. Modules du cours (identifiants stables)

| id | Titre de travail |
| --- | --- |
| `depart` | Premiers repères : le permis, l'examen, le bateau et son vocabulaire |
| `balisage` | Le balisage (latéral, cardinal, danger isolé, eaux saines, spéciales, danger nouveau, région B, plages) |
| `route` | Règles de barre et de route (veille, vitesse de sécurité, rencontres, priorités, chenaux, DST) |
| `feux` | Feux et marques des navires |
| `signaux` | Signaux sonores, visibilité réduite, signaux portuaires et météo |
| `securite` | Sécurité, armement, responsabilité du chef de bord, documents, catégories CE, carburant |
| `vhf` | VHF, détresse, urgence, CROSS, SMDSM |
| `meteo` | Météo marine |
| `cartes` | Cartes, marées, orientation |
| `loisirs` | Partager le littoral : bande des 300 m, plongée, engins tractés, zones réglementées |
| `environnement` | Environnement, rejets, pêche de loisir |

## 4. Programme officiel : `src/data/programme.js`

```js
export const programme = [
  { id: 'balisage-cotier',            // identifiant stable du thème
    domaine: 'Balisage',
    intitule: 'Balisage latéral, cardinal, danger isolé, eaux saines, marques spéciales, danger nouveau',
    texteOfficiel: 'Reformulation fidèle du point du programme',
    sources: ['program', 'buoy'],     // clés de src/data/sources.js
    modules: ['balisage'],
    poidsExamen: 3,                   // poids relatif pour composer un examen blanc (convention interne, PAS officielle)
    notes: 'Incertitudes, précisions' }
];
```

Identifiants de thèmes pré-attribués (la mission 1 peut en ajouter, ne renomme pas sans accord) :
`titre-conduite`, `balisage-cotier`, `balisage-region-b`, `balisage-plages`, `barre-route`, `navires-professionnels`, `signaux-manoeuvre`, `visibilite-restreinte`, `signaux-detresse`, `trafic-portuaire`, `signaux-meteo`, `feux-marques`, `categories-ce`, `zones-usage`, `plongee`, `armement`, `documents`, `vhf-smdsm`, `detresse-urgence`, `engins-tractes`, `responsabilite`, `carburant`, `environnement-rejets`, `environnement-peche`, `meteo`, `carte-maree`, `ecluses`.

## 5. Sources : `src/data/sources.js`

```js
export const sources = {
  ripam: { titre: 'Règlement international pour prévenir les abordages en mer (RIPAM/COLREG)',
           editeur: 'Ministère chargé de la Mer', url: 'https://…', consulte: '2026-12-21',
           version: 'Texte consolidé …', statut: 'officiel' | 'operateur' | 'pedagogique' }
};
```
Les clés existantes de `archive/v0/sources.js` sont conservées autant que possible.

## 6. Contenu d'un module : `src/data/cours/<id>.js`

Un fichier par module, export par défaut :

```js
export default {
  id: 'balisage',
  titre: 'Lire les balises',
  resume: 'Une phrase claire.',
  lecons: [ /* Lecon */ ],
  questions: [ /* Question */ ]
};
```

### Leçon

```js
{
  id: 'balisage-cardinales',            // préfixé par l'id du module, unique
  titre: 'Les marques cardinales',
  duree: 6,                             // minutes de lecture estimées
  niveau: 1,                            // 1 essentiel · 2 approfondissement · 3 perfectionnement
  objectifs: ['Reconnaître…', 'Savoir de quel côté passer…'],
  intro: 'Deux ou trois phrases d\'accroche concrètes.',
  blocs: [
    { type: 'texte', titre: 'Facultatif', texte: 'Paragraphe. [[Bâbord]] crée un lien vers le glossaire. **gras** autorisé.' },
    { type: 'visuel', cle: 'bouee/cardinal-n', legende: 'Ce que montre le schéma.' },
    { type: 'interactif', cle: 'balisage-explorateur' },
    { type: 'exemple', titre: 'En pratique', texte: '…' },
    { type: 'situation', titre: 'Mise en situation', texte: 'Énoncé', question: 'Que faites-vous ?', reponse: 'Réponse expliquée' },
    { type: 'astuce', texte: 'Moyen mnémotechnique.' },
    { type: 'attention', texte: 'Erreur fréquente ou point de sécurité.' },
    { type: 'approfondir', titre: 'Pour aller plus loin', texte: '…' }   // replié pour le niveau débutant
  ],
  pointsCles: ['3 à 5 phrases courtes'],
  termes: ['Cardinale', 'Voyant'],      // termes du glossaire introduits ici
  themes: ['balisage-cotier'],          // ids de programme.js
  sources: ['buoy', 'port']
}
```

Règle : un terme technique est **expliqué à sa première occurrence** dans le parcours (texte ou `[[terme]]` relié au glossaire).

### Question

Champs communs :

```js
{
  id: 'balisage-q014',                  // unique, stable
  type: 'choix',                        // 'choix' | 'multi' | 'association' | 'visuel' | 'scenario'
  lecon: 'balisage-cardinales',         // leçon de remédiation
  theme: 'balisage-cotier',             // id de programme.js
  difficulte: 1,                        // 1 débutant · 2 initié · 3 expert
  examen: true,                         // utilisable en examen blanc (types 'choix', 'multi', 'visuel' seulement)
  enonce: 'Question claire, sans piège de formulation.',
  visuel: 'bouee/cardinal-n?masque',    // facultatif ; « ?masque » = variante sans légende révélant la réponse
  explication: 'Pourquoi la bonne réponse est juste ET pourquoi les autres sont fausses.',
  sources: ['buoy'],
  reference: 'Arrêté du 30/11/2017, § …'  // facultatif, précision
}
```

Selon le type :
- `choix` : `options: ['…', '…', '…']` (3 ou 4), `correct: [1]`.
- `multi` : `options` (4), `correct: [0, 2]` — l'énoncé dit « Plusieurs réponses possibles ». La correction est stricte (toutes et seulement les bonnes).
- `visuel` : comme `choix`/`multi` mais `visuel` obligatoire ; ou `optionsVisuels: ['bouee/cardinal-n?masque', …]` quand les réponses sont des images (alors `options` contient leur description textuelle accessible).
- `association` : `paires: [['Un son bref', 'Je viens sur tribord'], …]` (3 à 5 paires) ; l'interface mélange la colonne de droite.
- `scenario` : `contexte: 'Situation détaillée'`, `visuel` conseillé, `etapes: [{ enonce, options, correct, explication }]` (2 ou 3 étapes) ; chaque étape est corrigée.

Exigences de qualité : questions **originales** (jamais copiées d'une banque officielle ou commerciale), une seule interprétation possible, distracteurs plausibles, pas de « toutes les réponses », explication sourcée, vocabulaire défini dans les leçons.

## 7. Glossaire : `src/data/glossaire.js`

```js
export const glossaire = [
  { terme: 'Bâbord', definition: 'Côté gauche du bateau quand on regarde vers l\'avant.', module: 'depart',
    lecons: ['depart-bord'], visuel: 'bateau/vocabulaire', voirAussi: ['Tribord'] }
];
```

## 8. Visuels : `src/visuals/`

`src/visuals/index.js` exporte :

```js
export const catalogue = { 'bouee/cardinal-n': { titre: 'Marque cardinale Nord', alt: 'Description complète pour lecteur d\'écran', categorie: 'balisage' }, … };
export function rendreVisuel(cle, { masque = false } = {}) { return '<svg …>…</svg>'; } // SVG en ligne, viewBox, role="img", <title>
```
`masque: true` retire tout libellé qui donnerait la réponse. La clé peut porter le suffixe `?masque`.

Clés initiales réservées (la mission 3 les implémente, la mission 2 peut les utiliser dès maintenant) :

- Bateau : `bateau/vocabulaire`, `bateau/cap-relevement`
- Balisage : `bouee/lateral-babord-a`, `bouee/lateral-tribord-a`, `bouee/lateral-babord-b`, `bouee/lateral-tribord-b`, `bouee/bifurcation-tribord-a`, `bouee/bifurcation-babord-a`, `bouee/cardinal-n`, `bouee/cardinal-e`, `bouee/cardinal-s`, `bouee/cardinal-o`, `bouee/danger-isole`, `bouee/eaux-saines`, `bouee/speciale`, `bouee/danger-nouveau`, `scene/chenal-entree`, `scene/cardinales-danger`, `scene/plage-300m`, `scene/chenal-traversier`
- Feux de navires (vue de nuit) : `feux/moteur-avant`, `feux/moteur-tribord`, `feux/moteur-babord`, `feux/moteur-arriere`, `feux/moteur-grand-avant` (≥ 50 m), `feux/moteur-petit` (< 7 m, feu blanc visible sur tout l'horizon), `feux/voilier-avant`, `feux/voilier-tribord`, `feux/voilier-babord`, `feux/voilier-arriere`, `feux/mouillage`, `feux/chalutier`, `feux/pecheur`, `feux/non-maitre`, `feux/capacite-restreinte`, `feux/remorquage`, `feux/echoue`, `feux/secteurs`
- Marques de jour : `marques/mouillage`, `marques/non-maitre`, `marques/capacite-restreinte`, `marques/peche`, `marques/voilier-au-moteur`, `marques/echoue`, `marques/remorquage`
- Rencontres : `rencontre/face-a-face`, `rencontre/croisement-tribord` (l'autre navire est sur notre tribord), `rencontre/croisement-babord`, `rencontre/rattrapage`, `rencontre/moteur-voilier`, `rencontre/voiliers-amures`, `rencontre/chenal-etroit`, `rencontre/navire-peche`
- Signaux : `signaux/sonores`, `signaux/port-interdit`, `signaux/port-danger`, `signaux/port-sens-unique`, `signaux/port-double-sens`, `signaux/port-autorisation`, `signaux/meteo-jour`, `pavillon/alpha`, `pavillon/plongee`, `signaux/detresse`
- Météo, marées, cartes : `meteo/beaufort`, `meteo/brises`, `meteo/depression`, `maree/courbe`, `maree/douziemes`, `maree/hauteurs`, `carte/symboles`
- Sécurité, VHF : `securite/armement`, `securite/homme-a-la-mer`, `vhf/message-detresse`

Toute nouvelle clé utilisée par la mission 2 est listée dans `docs/demandes/visuels.md` (clé, titre, description exacte de ce qui doit être représenté, source).

## 9. Interactifs : `src/interactifs/<cle>.js`

```js
export default { titre: '…', monter(element, contexte) { /* construit l'UI dans element, retourne une fonction de nettoyage */ } };
```
Clés prévues : `balisage-explorateur`, `feux-tour-horizon`, `rencontres`, `maree-douziemes`, `beaufort`, `autonomie-carburant`. Clavier, lecteur d'écran et tactile obligatoires.

## 10. Moteur et état (chef de projet)

- `src/core/store.js` : état, sauvegarde, migration, export/import.
- `src/core/engine.js` : maîtrise par thème et module, répétition espacée des erreurs (boîtes de Leitner), sélection adaptative selon le niveau, composition des examens (40 questions, réussite à 35), score.
- `src/core/router.js` : routes par ancre (`#/accueil`, `#/cours`, `#/lecon/<id>`, `#/exercices`, `#/session`, `#/examens`, `#/resultat/<n>`, `#/glossaire`, `#/tableau`, `#/examen-officiel`, `#/sources`, `#/profil`).

### Niveaux

| | Débutant | Initié | Expert |
| --- | --- | --- | --- |
| Difficulté des exercices (1/2/3) | 60 / 30 / 10 % | 25 / 50 / 25 % | 10 / 30 / 60 % |
| Aide avant de répondre | Lien « revoir la leçon » | Non | Non |
| Blocs « Pour aller plus loin » | Repliés | Ouverts | Ouverts |
| Parcours | Leçon → exercice → validation, dans l'ordre | Ordre libre, suggestions | Priorité aux points faibles et aux examens |
| Examen blanc | Sans chrono par défaut | Chrono facultatif | Chrono conseillé |

Le niveau évolue : proposition de monter après deux séries ≥ 85 % au niveau courant, de redescendre après deux séries < 50 %.

## 11. Classes CSS de référence (contrat entre vues et styles)

Mise en page : `.shell`, `.site-header`, `.site-nav`, `.site-main`, `.site-footer`, `.page`, `.page-head`, `.eyebrow`, `.lede`, `.grid-2`, `.stack`, `.cluster`.
Actions : `.btn`, `.btn--primary`, `.btn--secondary`, `.btn--quiet`, `.btn--danger`, `.link-arrow`.
Contenus : `.lesson`, `.lesson-body`, `.block--texte`, `.block--exemple`, `.block--situation`, `.block--astuce`, `.block--attention`, `.block--approfondir`, `.key-points`, `.objectives`, `.figure`, `.source-list`, `.term` (lien de glossaire).
Exercices : `.quiz`, `.quiz-progress`, `.question`, `.question-prompt`, `.choices`, `.choice`, `.choice--correct`, `.choice--wrong`, `.choice--missed`, `.feedback`, `.feedback--ok`, `.feedback--ko`, `.match`, `.scenario-context`, `.timer`.
Suivi : `.meter`, `.mastery-list`, `.chart`, `.history`, `.empty-state`, `.notice`, `.notice--warning`, `.notice--error`, `.tag` (texte, jamais seul porteur d'information).
États : `[aria-current="page"]`, `[aria-invalid="true"]`, `:focus-visible`, `.is-hidden`.

Les états justes/faux sont toujours portés par **un texte et une icône**, pas seulement la couleur.

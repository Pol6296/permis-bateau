# Cap au large · Préparer le permis bateau côtier

Site francophone d'entraînement à l'épreuve théorique du **permis plaisance, option côtière** : parcours guidé et adaptatif, leçons courtes, glossaire, exercices corrigés, examens blancs (40 questions, réussite à 35), tableau de bord. Tout fonctionne hors ligne ; la progression reste dans le navigateur de l'appareil.

> Outil d'entraînement personnel : il complète la formation obligatoire en bateau-école agréé et ne remplace pas l'examen officiel. Les questions sont originales.

## Pour l'apprenant : ouvrir le site

1. Ouvrir le dossier `dist`.
2. Double-cliquer sur **`index.html`**. Le site s'ouvre dans le navigateur (Edge, Chrome, Firefox ou Safari).
3. Conseil : ajouter la page aux favoris du navigateur. La progression est enregistrée automatiquement **dans ce navigateur, sur cet appareil**. Pour changer d'appareil : « Mon profil » › « Enregistrer ma progression dans un fichier », puis « Reprendre depuis un fichier » sur l'autre appareil.

Le dossier `dist` peut aussi être copié tel quel sur une clé USB ou sur n'importe quel hébergement de pages statiques (voir « Hébergement »).

## Pour le développement

Prérequis : Node.js 20 ou plus récent (testé avec Node 24).

```powershell
npm install
```

```powershell
npm start
```

Ouvre la version de développement sur http://127.0.0.1:4173 (fichiers de `src/`, sans étape de compilation).

```powershell
npm run build
```

Contrôle tous les contenus (références, visuels, sources) puis produit `dist/` : un site autonome, un seul fichier JavaScript, ouvrable par double-clic. `npm run preview` sert `dist/` sur http://127.0.0.1:4174.

### Vérifications

| Commande | Ce qu'elle vérifie |
| --- | --- |
| `npm test` | Moteur (correction, maîtrise, révision espacée, niveaux, composition des examens, persistance) et contenus réels (références, couverture du programme, richesse de la banque, visuels). |
| `npm run e2e` | Parcours complets dans Microsoft Edge : novice, révision adaptative, reprise, examens blancs et final, chronomètres, niveaux, diagnostic, glossaire, clavier, export/import, liens, affichage 375/768/1440 px, accessibilité (axe, WCAG 2.1 AA), version `dist/` en `file://`. Captures dans `tests/captures/`. |
| `npm run verifier` | Les trois enchaînés. |

## Organisation du dépôt

| Chemin | Contenu |
| --- | --- |
| `src/core/` | Moteur pédagogique et stockage (sans dépendance au navigateur, testé unitairement) |
| `src/ui/` | Vues et composants d'interface |
| `src/data/` | Programme officiel, sources datées, démarches, modules de cours et banque de questions, glossaire |
| `src/visuals/`, `src/interactifs/` | Schémas SVG (balisage, feux, rencontres, signaux, météo…) et activités interactives |
| `src/styles/`, `src/styleguide.html` | Identité visuelle et catalogue des composants |
| `docs/` | État du projet, décisions, architecture, référentiel réglementaire, contenus, UX, contrôle qualité |
| `tests/` | Tests unitaires (`unit/`) et de bout en bout (`e2e/`) |
| `archive/v0/` | Première version, conservée pour référence |

## Hébergement

Le site est publié sur GitHub Pages : **https://pol6296.github.io/permis-bateau/**. Le script `.github/workflows/pages.yml` relance les tests, compile et republie le site à chaque envoi sur la branche `feat/site-permis-cotier`.


`dist/` est un site statique : il peut être publié sur n'importe quel hébergeur de pages statiques (GitHub Pages, Netlify, Cloudflare Pages, espace web d'un fournisseur d'accès…). Aucune donnée personnelle n'est envoyée : la progression reste dans le navigateur de chaque visiteur. Une publication rend le site public : elle se décide avec le propriétaire du projet.

## Sources

Le référentiel daté (textes officiels, URL, dates de consultation, incertitudes) est dans [`docs/REGLEMENTATION.md`](docs/REGLEMENTATION.md) et dans le site, page « Sources ».

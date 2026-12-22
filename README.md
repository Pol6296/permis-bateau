# Cap au large · Préparer le permis bateau côtier

Site francophone d'entraînement à l'épreuve théorique du **permis plaisance, option côtière** : parcours guidé et adaptatif, leçons courtes, glossaire, exercices corrigés, examens blancs (40 questions, réussite à 35), tableau de bord. Tout fonctionne hors ligne ; la progression reste dans le navigateur de l'appareil.

> Outil d'entraînement personnel : il complète la formation obligatoire en bateau-école agréé et ne remplace pas l'examen officiel. Les questions sont originales.

**Utiliser le site en ligne : https://pol6296.github.io/permis-bateau/** — rien à installer, sur ordinateur, tablette ou téléphone.

## Aperçu

Les captures ci-dessous montrent un apprenant fictif, « Jean », après quelques séances : les scores sont des données de démonstration.

### Un accueil qui indique la prochaine étape

<img src="docs/images/accueil.png" alt="Page d'accueil : « Bonjour Jean », la prochaine étape conseillée (réviser 15 questions), la route des modules avec leur maîtrise et le dernier examen blanc réussi à 37 sur 40" width="820">

À la première visite, le site demande seulement un prénom (facultatif) et le point de départ ; un diagnostic de quelques questions peut proposer le niveau.

<img src="docs/images/accueil-premiere-visite.png" alt="Première visite : titre « Apprendre à naviguer, pas à pas », choix du prénom et du niveau, explication du fonctionnement en trois étapes" width="820">

### Des leçons courtes, avec des activités à manipuler

Exemple : faire le tour d'un navire de nuit pour comprendre quels feux on voit selon sa position.

<img src="docs/images/lecon-feux.png" alt="Activité « Tour d'horizon » : choix du type de navire, dessin des feux vus de nuit, curseur de position autour du navire et explication de ce que l'on voit" width="560">

### Des questions corrigées et expliquées

Chaque réponse est expliquée, avec la référence réglementaire et un lien vers la leçon. Une erreur revient plus tard en révision.

<img src="docs/images/question-visuelle.png" alt="Question sur les feux d'un navire à moteur : réponse fausse marquée d'une croix, bonne réponse signalée en pointillés, explication, référence au RIPAM et lien vers la leçon" width="680">

### Des examens blancs au format de l'épreuve

40 questions, réussite à partir de 35 bonnes réponses. Le bilan liste les thèmes à retravailler et explique chaque erreur.

<img src="docs/images/resultat-examen.png" alt="Bilan d'examen blanc : réussi, 37 bonnes réponses sur 40, barre de score avec le seuil de 35, thèmes à retravailler avec un lien pour s'entraîner" width="820">

### Un suivi des progrès

<img src="docs/images/progres.png" alt="Page « Vos progrès » : maîtrise par module en barres avec pourcentage et état, prochaine étape et chiffres clés" width="820">

<img src="docs/images/graphique-examens.png" alt="Courbe des scores aux examens blancs avec la ligne pointillée du seuil de réussite" width="560">

### Un glossaire de 186 termes

<img src="docs/images/glossaire.png" alt="Glossaire alphabétique avec recherche, définitions et favoris" width="820">

### Pensé aussi pour le téléphone

<p>
<img src="docs/images/mobile-accueil.png" alt="Accueil sur téléphone" width="260">
&nbsp;
<img src="docs/images/mobile-question.png" alt="Question avec schéma de feux sur téléphone, grandes zones de réponse" width="260">
</p>

## Pour l'apprenant : ouvrir le site sans Internet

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

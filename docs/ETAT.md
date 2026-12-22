# État du projet · Cap au large (permis plaisance option côtière)

Mis à jour : 2026-12-22. Branche de travail : `feat/site-permis-cotier`, poussée sur le dépôt public https://github.com/Pol6296/permis-bateau (branche par défaut).

## Jalons

| # | Jalon | État |
| --- | --- | --- |
| J0 | Inventaire de la v0 (archivée dans `archive/v0`, `content.js` tronqué) | Fait |
| J1 | Architecture et contrats (`docs/ARCHITECTURE.md`) | Fait |
| J2 | Recherche réglementaire : programme (29 thèmes), 53 sources datées, 13 étapes de démarches, référentiel `faits-cles.md` | Fait ; revues phases 2, 3 et 4 dans `revue-reglementaire.md`, toutes appliquées |
| J3 | Contenus : 11 modules, 52 leçons, 458 questions, 186 termes de glossaire | Fait ; chaque question a une explication, des sources et une référence précise |
| J4 | Identité, composants, 85 schémas (mission 3) | Fait ; aucun schéma « à vérifier » |
| J5 | Moteur, stockage, vues, parcours adaptatif | Fait |
| J6 | 6 interactifs pédagogiques | Fait |
| J7 | Intégration, tests unitaires (22) et de bout en bout (19) | Fait : `npm run verifier` vert le 22/12 (voir `docs/QA.md`) |
| J8 | Revues : réglementaire, concordance questions/schémas, français, design | Faites et appliquées (voir `docs/QA.md`) |
| J9 | Livraison : `dist/` à ouvrir par double-clic (README) ; hébergement envisagé | Fait : en ligne sur https://pol6296.github.io/permis-bateau/ (GitHub Pages, accord de Pol du 22/12), republié à chaque envoi par `.github/workflows/pages.yml` après les tests unitaires ; README illustré de captures (docs/images, données de démonstration) |

## Questions ouvertes pour Pol

- Périmètre : option côtière seule (choix par défaut appliqué), ou option eaux intérieures en plus ? (épreuve et programme distincts : second parcours complet)
- Photos de navigation : autorisation de télécharger des photos libres (Wikimedia Commons) avec attribution ? Sans réponse, le site reste illustré par des schémas originaux.
- Hébergement : GitHub Pages, dépôt public (décidé par Pol le 22/12).

## Points invérifiables (Légifrance bloque l'accès automatisé), formulés avec prudence

- Feux d'écluse (règlement de police de la navigation intérieure) ; eaux noires (code du tourisme L341-13-1) ; obligation d'assistance (Code des transports) ; ouvrage 1D du Shom complet.
- Veille : réforme de l'épreuve annoncée au 1er avril 2027, à revérifier début mars 2027.

## Notes techniques

- Les tests de bout en bout utilisent Microsoft Edge installé (`channel: 'msedge'`) : pas de téléchargement de navigateur Playwright.
- Pas de sauvegarde à la fermeture de page : chaque action enregistre immédiatement ; le chronomètre d'examen est enregistré toutes les 5 s.
- Typographie française (espaces insécables, apostrophes) appliquée à l'affichage par `typographier()` (`src/ui/dom.js`), y compris aux contenus ajoutés dynamiquement.
- Programme : les écluses (thème `ecluses`) sont au programme côtier (art. 1.2, 14e rubrique).

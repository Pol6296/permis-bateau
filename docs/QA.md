# Contrôle qualité · Cap au large

Dernière passe : 22/12/2026, branche `feat/site-permis-cotier`, Node 24.13.1, Microsoft Edge (Playwright 1.66, canal `msedge`).

## Résultats

| Vérification | Commande | Résultat |
| --- | --- | --- |
| Moteur et contenus | `npm test` | **22 / 22** |
| Compilation et contrôle des contenus | `npm run build` | `dist/` : 11 modules, 52 leçons, 458 questions, 186 termes, 85 schémas, 0 erreur de référence |
| Parcours de bout en bout | `npm run e2e` | **19 / 19** (2,3 min) |
| Liens des sources | vérification HTTP du 22/12/2026 (53 URL) | 42 répondent (200/202) ; 10 Légifrance et EUR-Lex refusent les robots (403/202, textes lus sur copie officielle) ; 1 adresse déplacée par le ministère, corrigée |

Captures d'écran produites par la suite : `tests/captures/` (375, 768 et 1440 px, 10 écrans chacune).

## Ce que couvrent les tests de bout en bout

| Test | Critère du cahier des charges |
| --- | --- |
| novice : bienvenue, première leçon, exercice avec erreur, bilan, révision adaptative | Parcours d'un novice, leçon terminée, sélection de questions, erreurs puis révision |
| reprise : rechargement, quitter et reprendre, abandon | Persistance, états de reprise |
| examen blanc : 40 questions, correction à la remise, seuil 35/40, bilan et historique | Examen blanc, correction, calcul du score (35 réussi, 34 échoué) |
| examen final : sans retour, chronomètre par question, remise automatique | Examen final |
| examen blanc chronométré : temps restant conservé au rechargement | Reprise d'une session chronométrée |
| niveaux : difficulté et aides changent vraiment | Modes débutant / initié / expert |
| diagnostic facultatif : bilan par module et niveau conseillé | Diagnostic initial |
| scénarios et associations : correction étape par étape | Types d'exercices |
| toutes les pages, modules et leçons sans erreur ni lien interne cassé | Navigation, liens |
| liens externes bien formés, nouvel onglet | Liens |
| glossaire : recherche, favoris persistants, cartes de révision, ancre | Glossaire |
| clavier : lien d'évitement, choix au clavier, Entrée | Clavier |
| export puis import de la progression à l'identique ; stockage corrompu | Persistance, états d'erreur |
| affichage 375 / 768 / 1440 px sans débordement | Contrôle responsive |
| accessibilité axe (WCAG 2.1 AA) sur les écrans principaux | Contrastes, noms accessibles |
| `dist/index.html` en `file://` : accueil, leçon, question, persistance | Ouverture par double-clic |

## Revues

| Revue | Document | Bilan |
| --- | --- | --- |
| Réglementaire (phases 2 à 4) | `docs/revue-reglementaire.md` | 14 + 19 + 11 points ; tous appliqués (dont 4 bloquants) |
| Concordance questions / schémas | `docs/revue-visuels.md` | 94 questions et 81 blocs contrôlés ; 2 bloquants + le chenal traversier (trouvé par le chef de projet), 17 gênants : corrigés dans les schémas ou les questions |
| Français | `docs/revue-editoriale.md` | 116 corrections ponctuelles appliquées ; espaces insécables, apostrophes et majuscules des liens de glossaire corrigées à l'affichage |
| Design (unslop-anything) | `.unslop-anything/visits/2026-12-22-1800-accueil-lecon-progres.md` | 21/24 ; titre collé au paragraphe dans les leçons, cadre de focus sur les titres, « O » au lieu de « 0 » : corrigés |

Contrôles manuels au navigateur : leçon du balisage des plages à 375 px (schémas du chenal traversier), leçon de repères à 768 px, taille de texte « très grande » à 375 px sur six écrans (aucun débordement).

## Limites connues

- Contrôle au lecteur d'écran réel et zoom navigateur à 200 % : non faits.
- Performance : non profilée (site statique, un JS et un CSS, aucune image matricielle).
- Textes inaccessibles aux outils (Légifrance) : feux d'écluse, eaux noires (code du tourisme), obligation d'assistance, ouvrage 1D du Shom ; les formulations correspondantes restent générales et prudentes.
- Réforme de l'épreuve annoncée au 1er avril 2027 : à revérifier début mars 2027.

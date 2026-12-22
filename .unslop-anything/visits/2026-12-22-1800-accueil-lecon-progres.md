Dr. Unslopovich's diagnosis
Verdict: Une carte marine bien tenue, dont les leçons collaient leurs titres au paragraphe précédent et dont le tableau vide écrivait « O » au lieu de « 0 ».
Stack: site statique, HTML/CSS natif et modules ES (vues `src/ui/vues/*.js`, styles `src/styles/*.css`) ; web, du téléphone (375 px) au grand écran (1440 px).
Reviewed: accueil (premier passage et retour), leçon `balisage-reperes`, leçon `balisage-plages`, page Progrès vide, question d'entraînement. Tâches : lire la prochaine leçon, s'exercer. Captures de la suite e2e à 375, 768 et 1440 px + contrôle dans le navigateur à 375 et 768 px.
Score: 21/24 Discharged  Task path 4 · Truth 3 · Native fit 4 · States 3 · Access 4 · Specificity 3
Performance: Not profiled. Pistes statiques : aucune dépendance d'exécution, un seul fichier JS et un seul CSS en production, pas d'image matricielle ; une transition sur `width` (jauge, components.css:567).

Critical
- (corrigé) src/styles/components.css:213 `.block { margin: 0 }` annulait l'espacement entre les blocs d'une leçon ; avec `.block--texte + .block--texte { margin-top: -e2 }`, le titre « Quatre indices pour identifier une marque » chevauchait la dernière ligne du paragraphe précédent (768 et 1440 px). -> `.lesson-body > .block, .lesson-body > .figure { margin-bottom: var(--e-6) }` et marge négative limitée aux blocs sans titre. Vérifié : 32 px entre paragraphe et titre.

Noticeable
- (corrigé) src/styles/base.css:36 Le titre de page reçoit le focus par programme à chaque navigation ; le cadre magenta s'affichait autour du h1 comme un champ sélectionné. -> pas de contour sur `h1[tabindex="-1"]` (le lien d'évitement et tous les contrôles gardent leur contour).
- (corrigé) src/styles/base.css:11 Chiffres elzéviriens de la police serif : « 0 sur 52 » se lisait « O sur 52 » dans « En chiffres » (Progrès vide). -> `font-variant-numeric: lining-nums` sur `body`.
- (corrigé précédemment) leçons : figure collée au titre suivant (`.figure { margin: 0 }`).

Minor
- src/ui/vues/resultat.js:75 Méta du résultat joint par des points médians (« Examen blanc · entraînement · date · durée »). Lisible ; laissé.
- src/styles/components.css:567 Jauge animée sur `width` : coût négligeable (une jauge par ligne, une fois). Laissé.

Waived
- focus-removed (components.css:432, layout.css:145) : faux positifs. Le contour des cases et interrupteurs est reporté sur `.choice:has(input:focus-visible)` / `.toggle:has(...)` ; `main` ne reçoit le focus que par programme.
- template-punctuation dans les données (programme, cours) : points médians d'abréviations et de listes de contenu, pas des métadonnées d'interface.

Worth keeping
- La « route » magenta en pointillé du parcours : la seule signature visuelle, liée au contenu (route sur une carte).
- Aucune grille de cartes identiques, aucun dégradé, aucune capitale espacée ; encadrés pédagogiques distincts par fonction (exemple, astuce, attention).
- Grandes cibles (choix de réponse pleine largeur à 375 px), touches clavier A–D annoncées, page Progrès qui dit d'où viennent les chiffres.
- États vides rédigés (« Aucune erreur à revoir pour l'instant… », « Pas encore d'examen blanc… »).

Not checked
- Performance (non profilée), mode sombre (le site n'en propose pas), zoom navigateur 200 %, lecteur d'écran réel. (Taille de texte « très grande » du profil vérifiée à 375 px sur accueil, leçon, exercices, examens, progrès et glossaire : aucun débordement horizontal.)

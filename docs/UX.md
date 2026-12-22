# UX et identité · « Cap au large »

Propriétaire : Mission 3 (UX/UI). Version 1 du 21/12/2026. Référence pour les vues (`src/ui/**`) : le balisage exact de chaque composant est dans `src/styleguide.html`, les classes sont celles du §11 de `docs/ARCHITECTURE.md`.

## 1. Pour qui, pour quoi

Utilisateur principal : un adulte d'âge mûr, débutant complet en navigation, peu à l'aise avec le numérique, qui utilise tour à tour ordinateur, tablette et téléphone. Il veut réussir l'épreuve théorique du permis côtier (40 questions, 5 erreurs au plus) et, surtout, comprendre ce qu'il fait en mer.

Conséquences de conception :

- **Une seule chose à faire par écran**, nommée par un bouton principal explicite (« Commencer la leçon », « Valider ma réponse », « Question suivante »). Jamais deux boutons principaux côte à côte.
- **Le site dit toujours où l'on est** (titre de page, fil « Module › Leçon », position « Question 4 sur 20 ») et **comment revenir** (lien de retour nommé : « Retour au cours »).
- **Rien n'est caché derrière un survol, un geste ou une icône seule.** Toute icône est doublée d'un texte.
- **Le vocabulaire marin est expliqué au moment où il apparaît** (lien de glossaire `.term`, ouvert sans quitter la page).
- **Pas de surprise** : pas de fenêtre surgissante, pas de minuterie imposée au débutant, pas de perte de travail (progression sauvegardée à chaque réponse, reprise proposée à l'accueil).
- **Le ton est celui d'un moniteur de bateau-école patient** : phrases courtes, vouvoiement, verbes d'action, pas d'exclamation, pas de jargon informatique.

## 2. Architecture de l'information

### Navigation principale (6 entrées, dans cet ordre)

| Libellé | Route | Rôle |
| --- | --- | --- |
| Accueil | `#/accueil` | Où j'en suis, quoi faire maintenant (bouton « Reprendre ») |
| Cours | `#/cours` | Le parcours guidé : modules et leçons dans l'ordre conseillé |
| S'entraîner | `#/exercices` | Séries de questions (par module, erreurs à revoir, au hasard) |
| Examens | `#/examens` | Examens blancs (40 questions) et examen final |
| Progrès | `#/tableau` | Tableau de bord : maîtrise par thème, historique des examens |
| Glossaire | `#/glossaire` | Lexique marin, recherche, renvoi vers les leçons |

### Accès secondaires (pied de page et page Profil)

- **Mon profil** (`#/profil`) : niveau (débutant, initié, expert), taille du texte, sauvegarde et restauration de la progression (export/import), remise à zéro (avec confirmation).
- **L'examen officiel** (`#/examen-officiel`) : déroulé réel, inscription, démarches.
- **Sources** (`#/sources`) : textes de référence datés.

Ces trois liens (« Passer le vrai permis », « Mon profil », « Sources ») forment une petite ligne soulignée au-dessus de la navigation principale sur grand écran (≥ 900 px) et la fin du menu sur téléphone (balisage : `.site-nav__secondary`). L'en-tête n'est pas collant : sur téléphone, il libère toute la hauteur pour le contenu.

### Hiérarchie du contenu

```
Cours
└─ Module (11, ordre fixe : depart → balisage → route → feux → signaux → securite
           → vhf → meteo → cartes → loisirs → environnement)
   └─ Leçon (objectifs → intro → blocs → points clés → « Je m'exerce »)
      └─ Questions liées (remédiation : chaque erreur renvoie à sa leçon)
```

## 3. Parcours clés

### 3.1 Premier lancement

1. **Accueil vierge** : une phrase d'accueil, ce que propose le site en trois lignes, un bouton principal « Commencer par la première leçon » et un lien secondaire « Faire un court diagnostic (10 questions, facultatif) ».
2. **Choix du niveau** proposé une seule fois, sous forme de trois choix radio explicites (« Je découvre la navigation », « J'ai déjà navigué », « Je révise avant l'examen »). Débutant présélectionné. Modifiable ensuite dans le profil.
3. **Diagnostic facultatif** : 10 questions sans chrono, puis un bilan en une phrase par module (« Balisage : à apprendre », « Météo : déjà des bases ») et un bouton « Commencer mon parcours ». Le diagnostic ne note pas, il oriente.

### 3.2 Boucle d'apprentissage (débutant)

```
Leçon ──► « Je m'exerce » (5 à 8 questions de la leçon) ──► Bilan de série
  ▲                                                            │
  └──── « Revoir la leçon » (si < 80 %) ◄──────────────────────┘
                                         └─► « Leçon suivante » (si ≥ 80 %)
```

- Chaque question montre : position (« Question 3 sur 6 »), énoncé, visuel, choix. Le débutant voit sous l'énoncé un lien discret « Revoir la leçon » (ouvre la leçon, retour à la même question).
- Après validation : retour immédiat (icône + mot « Juste » ou « Pas tout à fait »), la bonne réponse marquée, l'explication, la source. Un seul bouton : « Question suivante ».
- Les erreurs entrent dans la **révision adaptative** (S'entraîner › « Mes erreurs à revoir », avec leur nombre).

### 3.3 Révision, examen blanc, bilan

- **Révision** : séries courtes composées d'abord des erreurs dues (répétition espacée), complétées par des questions des thèmes faibles.
- **Examen blanc** : 40 questions, une par écran, sans correction avant la fin (comme l'épreuve). Chrono facultatif (débutant : désactivé par défaut ; affiché en clair « 18 min 30 restantes », jamais en rouge clignotant). Navigation libre entre questions avec une grille de numéros (répondue / non répondue écrit dans le nom accessible). Bouton « Terminer l'examen » avec confirmation qui indique le nombre de questions sans réponse.
- **Bilan d'examen** : verdict en premier, en mots (« Réussi : 37 bonnes réponses sur 40 » / « Pas encore : 32 sur 40, il en fallait 35 »), jauge avec le seuil de 35 visible, puis la liste des erreurs avec explication et lien vers la leçon, puis les thèmes à revoir. Boutons : « Revoir mes erreurs » (principal), « Retour aux examens ».

### 3.4 Reprise

L'accueil d'un utilisateur qui revient affiche en premier **une seule carte de reprise** : ce qu'il faisait (« Leçon : Les marques cardinales, étape 3 sur 7 » ou « Examen blanc n° 2, question 18 sur 40 ») et un bouton « Reprendre ». Dessous : la route du parcours (§6.1), les erreurs à revoir, le dernier examen.

## 4. Identité : « carte et carnet »

L'idée : le site ressemble à **une carte marine annotée et à un carnet de bord**, pas à une application. Papier clair légèrement froid, encre bleu nuit, la **teinte bleu pâle des petits fonds** pour les encadrés et les schémas, et le **magenta des cartes marines** (couleur des feux sur les cartes SHOM) comme unique accent, réservé à la route du parcours, au focus clavier et aux liens de glossaire.

Ce qu'on s'interdit : grilles de cartes identiques, dégradés, ombres portées décoratives, badges, étiquettes en capitales espacées au-dessus de chaque titre, pastilles de couleur, émojis, illustrations de remplissage.

Un seul élément mémorable : **la route du parcours** (§6.1), un trait de route magenta ponctué de points tournants qui relie les modules du cours, comme une route tracée au crayon sur la carte. Tout le reste est calme.

### 4.1 Palette et contrastes mesurés (WCAG 2.2)

| Rôle | Jeton | Valeur | Contraste mesuré |
| --- | --- | --- | --- |
| Texte (encre) | `--encre` | `#102A3C` | 13,8:1 sur papier ; 12,4:1 sur haut-fond ; 13,1:1 sur sable |
| Texte secondaire | `--encre-douce` | `#46596A` | 6,7:1 sur papier ; 6,1:1 sur haut-fond |
| Papier (fond de page) | `--papier` | `#F6F7F3` | — |
| Surface de lecture | `--blanc` | `#FFFFFF` | — |
| Haut-fond (encadrés, schémas) | `--haut-fond` | `#E2EDF1` | — |
| Bleu marine (actions principales) | `--marine` | `#17466E` | texte blanc 9,8:1 ; sur papier 9,1:1 |
| Nuit (pied de page, schémas de nuit) | `--nuit` | `#0E2A44` | texte blanc 14,7:1 ; texte `#C7D6E2` 9,9:1 |
| Magenta de carte (accent, focus) | `--magenta` | `#A3256B` | 6,4:1 sur papier ; 5,8:1 sur haut-fond |
| Juste | `--juste` / fond `--juste-fond` | `#1D6B3A` / `#E6F2E8` | 5,7:1 |
| Faux | `--faux` / fond `--faux-fond` | `#A42A22` / `#FBE8E5` | 6,1:1 |
| Attention (ocre) | `--ocre` / fond `--sable` | `#7A4A00` / `#FBF0D6` | 6,6:1 |
| Filets de contrôle (bordures de champs) | `--filet-fort` | `#6B7A88` | 4,1:1 sur papier (≥ 3:1 requis) |
| Focus sur fond nuit | `--focus-nuit` | `#FFD166` | 10,2:1 sur nuit |

Les couleurs du balisage et des feux dans les schémas suivent la convention AISM (rouge, vert, jaune, noir) et ne servent **jamais** de couleur d'interface.

### 4.2 Typographie

Polices système uniquement (fonctionnement hors ligne, par double-clic) :

- **Titres** : un serif lisible à grand corps. Pile : `"Sitka Heading", "Sitka Text", "Iowan Old Style", "Charter", "Bitstream Charter", "Palatino Linotype", Georgia, serif`. Sitka (Windows) et Charter/Iowan (Apple) ont été dessinées pour la lecture à l'écran.
- **Texte** : un sans-serif humaniste. Pile : `"Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", "Noto Sans", Arial, sans-serif`.
- **Chiffres** des scores, chronos et compteurs : chiffres tabulaires (`font-variant-numeric: tabular-nums`), même police que le texte.

Échelle (rem, base 16 px) : texte courant **1,125 rem (18 px) sur téléphone, 1,1875 rem (19 px) dès 900 px**, interligne 1,6 (1,65 pour le texte long). Titres : h1 de 2 à 3 rem, h2 de 1,5 à 1,875 rem, h3 1,25 rem, interligne 1,15 à 1,25. Petit texte : jamais sous 0,9375 rem (15 px). Longueur de ligne : 65 caractères maximum pour le texte de leçon. Pas de capitales d'affichage, pas de texte justifié, alignement à gauche.

Une **demande de police libre** (Atkinson Hyperlegible Next, conçue pour les lecteurs malvoyants) est consignée dans `docs/demandes/ux.md` ; elle n'est pas nécessaire au fonctionnement.

### 4.3 Grille et espacements

- Échelle d'espacement : 4, 8, 12, 16, 24, 32, 48, 64, 96 px (`--e-1` à `--e-9`).
- Conteneur large : 72 rem (1152 px) ; colonne de lecture : 42 rem (≈ 68 caractères). Marges latérales : 20 px sur téléphone, 32 px sur tablette, auto au-delà.
- Points de rupture : **600 px** (téléphone large), **900 px** (tablette paysage, navigation horizontale), **1200 px** (grand écran, colonne latérale du tableau de bord).
- Rayons : 6 px (contrôles), 10 px (encadrés). Pas d'ombre portée : la hiérarchie vient des filets et des fonds.

### 4.4 Iconographie

Pictogrammes au trait de 2 px, 24 × 24, coins arrondis, couleur `currentColor`, toujours accompagnés d'un texte (`aria-hidden="true"` sur l'icône). Jeu restreint : juste (coche), faux (croix), manquée (cercle pointillé), attention (triangle), astuce (repère d'amer), chrono (montre), retour (flèche). Les schémas pédagogiques ont leur propre langage (§8).

### 4.5 Micro-textes

| Situation | Texte |
| --- | --- |
| Réponse juste | « Juste. » puis l'explication |
| Réponse fausse | « Pas tout à fait. La bonne réponse est : … » puis l'explication |
| Choix multiple partiel | « Presque : il manquait une réponse. » |
| Bonne réponse non cochée | « Bonne réponse que vous n'avez pas cochée » |
| Validation sans choix | « Choisissez une réponse avant de valider. » (sous les choix, `aria-invalid`) |
| Série terminée | « Série terminée : 5 bonnes réponses sur 6. » |
| Aucune erreur à revoir | « Aucune erreur à revoir pour l'instant. Les questions manquées apparaîtront ici. » |
| Sauvegarde | « Progression enregistrée sur cet appareil. » |
| Import invalide | « Ce fichier n'est pas une sauvegarde de Cap au large. Aucune donnée n'a été modifiée. » |

## 5. Responsive et accessibilité (règles vérifiables)

- **Cibles tactiles ≥ 48 × 48 px** pour boutons, choix de réponse, liens de navigation ; 8 px au moins entre deux cibles.
- **Clavier complet** : lien d'évitement « Aller au contenu », ordre de tabulation = ordre visuel, focus visible partout (anneau magenta 3 px décalé de 3 px ; jaune sur fond nuit), aucun piège. Choix de réponse = vrais `input` radio/case à cocher dans un `label` (flèches du clavier natives).
- **Changement de page** : le focus va sur le `h1` de la nouvelle vue (`tabindex="-1"`), le titre du document change.
- **Retour de correction** annoncé : conteneur `.feedback` avec `role="status"` (ou focus déplacé dessus).
- **Information jamais portée par la seule couleur** : juste/faux = icône + mot + bordure de forme différente (pleine / pointillée).
- **Contrastes** : texte ≥ 4,5:1, grands titres et éléments graphiques ≥ 3:1 (mesures §4.1).
- **Zoom 200 %** et texte agrandi : pas de défilement horizontal à 320 px de large ; aucune hauteur fixe sur un bloc de texte.
- **Mouvement** : aucune animation automatique ; transitions courtes (≤ 200 ms) supprimées sous `prefers-reduced-motion: reduce` ; les feux clignotants des interactifs ont un bouton « Pause » et passent en affichage fixe avec description textuelle du rythme si le mouvement est réduit.
- **Schémas** : SVG avec `role="img"`, titre et description complète ; lisibles à 343 px de large (libellés ≥ 14 px rendus).
- **Formulaires** : étiquette visible au-dessus du champ, aide sous l'étiquette, erreur à côté du champ.
- **Impression** : `print.css` imprime une leçon proprement (sans navigation).

## 6. Composants signature

### 6.1 La route du parcours (`.route`)

Liste ordonnée des modules, reliée par un trait de route vertical magenta. Chaque module est un point tournant : cercle plein (terminé, texte « Terminé »), cercle cerclé (en cours, texte « En cours : leçon 3 sur 6 »), cercle vide (à venir). Le nom du module est un lien. C'est une liste `<ol>` : le lecteur d'écran l'annonce « liste de 11 éléments ».

### 6.2 La jauge de maîtrise (`.meter`)

Barre horizontale fine, valeur écrite à côté (« 72 % »), libellé au-dessus. Pour l'examen : graduation marquée au seuil de réussite (35 sur 40) avec le mot « Seuil ». Élément `<meter>` natif ou `role="meter"` avec `aria-valuetext`.

### 6.3 Les graphiques de progression (`.chart`)

Le balisage est produit par `src/ui/graphiques.js` (chef de projet) ; `components.css` le met en forme :
- barres de maîtrise : `figure.chart.chart--bars > ul.bars > li.bar` (`.bar__label` lien, `.bar__track > .bar__fill`, `.bar__value` en texte) ; une seule teinte, valeur et statut écrits en clair ;
- courbe des examens : `figure.chart.chart--line > svg.chart__svg` (`.chart__grid`, `.chart__threshold` en tirets à 35, `.chart__line`, `.chart__point.is-ok` rond vert / `.is-ko` carré rouge : la forme double la couleur) ;
- chaque graphique est suivi de `details.chart__data` (« Voir les chiffres ») avec le tableau équivalent.

## 7. Maquettes des écrans clés

Les maquettes montrent le téléphone (375 px) ; sur grand écran, même ordre, colonne de lecture centrée, colonne latérale pour le tableau de bord.

### 7.1 Accueil personnalisé (utilisateur qui revient)

```
┌─────────────────────────────────────┐
│ ⚓ Cap au large            [ Menu ]  │  ← .site-header (non collant)
├─────────────────────────────────────┤
│ Bonjour, vous en êtes au balisage.  │  ← h1 (serif)
│ Niveau : débutant · Profil          │  ← .lede (lien vers profil)
│                                     │
│ ┌─ Reprendre ─────────────────────┐ │  ← .resume (seule carte de la page)
│ │ Leçon en cours                  │ │
│ │ Les marques cardinales          │ │
│ │ Étape 3 sur 7                   │ │
│ │ [   Reprendre la leçon   ]      │ │  ← .btn--primary, pleine largeur
│ └─────────────────────────────────┘ │
│                                     │
│ Votre route                         │  ← h2
│ ●  Premiers repères      Terminé    │  ← .route (trait magenta)
│ │                                   │
│ ◉  Le balisage    En cours · 3/6    │
│ │                                   │
│ ○  Règles de barre et de route      │
│ ○  …                                │
│                                     │
│ À revoir                            │  ← h2
│ 7 erreurs à revoir  [Revoir]        │
│ Dernier examen blanc : 33/40        │
│ (seuil 35) [Voir le bilan]          │
└─────────────────────────────────────┘
```

### 7.2 Leçon

```
┌─────────────────────────────────────┐
│ ‹ Retour au cours                   │  ← .link-arrow (retour)
│ Le balisage · leçon 3 sur 6         │  ← .eyebrow (fil, phrase normale)
│ Les marques cardinales              │  ← h1
│ 6 minutes · Essentiel               │  ← meta
│ ┌ Vous saurez ────────────────────┐ │  ← .objectives (fond haut-fond)
│ │ ✓ reconnaître les 4 cardinales  │ │
│ │ ✓ savoir de quel côté passer    │ │
│ └─────────────────────────────────┘ │
│ Intro en texte courant (18 px)…     │  ← .lede
│                                     │
│ Une cardinale indique où passer.    │  ← h2 du bloc
│ Texte… une [[cardinale]] …          │  ← .term (souligné pointillé magenta)
│ ┌─────────────────────────────────┐ │
│ │      (schéma SVG)               │ │  ← .figure
│ └─────────────────────────────────┘ │
│ Légende du schéma.                  │  ← figcaption
│ ▌Astuce  Pointes en haut : nord…   │  ← .block--astuce (filet gauche)
│ ▌Attention  Consultez la carte…    │  ← .block--attention (ocre + icône)
│ ▸ Pour aller plus loin             │  ← .block--approfondir (<details>)
│ Ce qu'il faut retenir              │  ← .key-points (liste numérotée ? non : puces)
│ • …                                 │
│ [   Je m'exerce (6 questions)   ]   │  ← .btn--primary
│ Leçon suivante : Danger isolé ›     │  ← .link-arrow
└─────────────────────────────────────┘
```

### 7.3 Question avec retour

```
┌─────────────────────────────────────┐
│ Balisage · série de 6               │
│ Question 3 sur 6   ▓▓▓▓░░░░          │  ← .quiz-progress (texte + barre)
│                                     │
│ Quelle marque est représentée ?     │  ← .question-prompt (h2)
│ Revoir la leçon (débutant)          │
│ ┌─────────────────────────────────┐ │
│ │        (schéma masqué)          │ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ ○ Cardinale ouest               │ │  ← .choice (label + radio, ≥ 56 px)
│ ├─────────────────────────────────┤ │
│ │ ✓ Cardinale nord      Bonne rép.│ │  ← .choice--correct (bordure pleine verte)
│ ├─────────────────────────────────┤ │
│ │ ✗ Cardinale sud   Votre réponse │ │  ← .choice--wrong (bordure rouge, hachures)
│ └─────────────────────────────────┘ │
│ ┌ ✗ Pas tout à fait ──────────────┐ │  ← .feedback.feedback--ko (role=status)
│ │ La bonne réponse est : nord.    │ │
│ │ Deux cônes pointes en haut…     │ │
│ │ Source : Arrêté du 30/11/2017   │ │
│ └─────────────────────────────────┘ │
│ [    Question suivante    ]         │  ← .btn--primary
└─────────────────────────────────────┘
```

### 7.4 Résultat d'examen

```
┌─────────────────────────────────────┐
│ Examen blanc n° 3 · 21/12/2026      │
│ Pas encore réussi                   │  ← h1, avec icône ✗
│ 32 bonnes réponses sur 40.          │  ← .lede
│ Il en faut 35 (5 erreurs au plus).  │
│ 0 ──────────────▓▓▓▓▓▓▓░░|░░── 40   │  ← .meter.meter--exam (repère « Seuil 35 »)
│                                     │
│ [  Revoir mes 8 erreurs  ]          │  ← .btn--primary
│ Retour aux examens                  │  ← .btn--quiet
│                                     │
│ Thèmes à retravailler               │  ← h2
│ Balisage …… 3 erreurs  Revoir ›     │  ← .mastery-list
│ Feux ……… 2 erreurs    Revoir ›      │
│                                     │
│ Vos erreurs                         │  ← h2
│ ▸ Q12 Quelle marque… (Votre réponse │  ← <details> par erreur
│   : sud. Bonne réponse : nord.)     │
└─────────────────────────────────────┘
```

### 7.5 Tableau de bord (Progrès)

```
≥ 1200 px :
┌──────────────────────────────┬─────────────────────┐
│ Vos progrès                  │ Prochain pas        │
│ Maîtrise par module          │ [Revoir 7 erreurs]  │
│ Premiers repères ▓▓▓▓▓▓ 90 % │                     │
│ Balisage        ▓▓▓▓░░ 62 %  │ Examens blancs      │
│ Route           ▓▓░░░░ 30 %  │ 3 passés, 1 réussi  │
│ …  (barresMaitrise)          │                     │
│ ▸ Voir les chiffres          │                     │
│ Examens blancs (courbe,      │                     │
│ seuil 35 en pointillé)       │                     │
│ ▸ Voir les chiffres          │                     │
│ Historique (.history)        │                     │
└──────────────────────────────┴─────────────────────┘
Téléphone : une seule colonne, « Prochain pas » en tête.
```

## 8. Schémas pédagogiques (langage graphique)

- Trait 2 unités, extrémités arrondies, encre `#102A3C` ; mer `#DCEAF0`, terre `#EADFC0`, nuit `#0B1E2D`.
- Couleurs AISM : rouge `#C8102E`, vert `#00843D`, jaune `#F2C200`, noir `#1A1A1A`, bleu `#1F5FBF` (danger nouveau). Les feux de nuit : rouge `#FF4D4D`, vert `#3DDC84`, blanc `#FFFFFF`, jaune `#FFD23F`, avec halo.
- Les libellés écrits dans le schéma doublent toujours la couleur (« Rouge, bâbord »).
- Vues du dessus pour les rencontres (route = flèche en tirets encre, manœuvre = trait magenta plein fléché, explication écrite dans un bandeau blanc), vue de l'observateur pour les feux avec un pictogramme d'orientation (vue du dessus, « vous » en bas) placé dans le bandeau de légende.
- Variante `masque` : aucun libellé ni titre qui donne la réponse ; la description accessible décrit l'apparence sans nommer la marque.
- Mention « Schéma simplifié, ne pas utiliser pour naviguer » sur les cartes et scènes.

## 9. Référence vivante

- `src/styleguide.html` (servi par `npm start` ou `node scripts/serve.js src <port>`) : tous les composants avec leur balisage exact, les six interactifs montés, la planche de tous les schémas (case « Variante masquée »).
- Interactifs (`src/interactifs/`) : enveloppe `.interactif` (titre + consigne), corps `.ix` (`.ix--cote` : deux colonnes à partir de 900 px), commandes `.segmented` (radios natifs, donc flèches du clavier), `.range`, `.grille-champs` ; résultat dans `.ix__readout` (`aria-live="polite"`). Les conseils non réglementaires portent l'étiquette `.ix__tag` « Conseil pédagogique, pas une règle » ou « Convention pédagogique, pas une règle ».
- Animation : seul le feu de l'explorateur du balisage clignote ; il ne démarre pas si `prefers-reduced-motion: reduce`, un bouton le lance ou l'arrête, et un chronogramme fixe montre toujours le rythme.

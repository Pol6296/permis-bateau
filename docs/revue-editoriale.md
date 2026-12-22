# Revue éditoriale · Cap au large

Relecture du français, de la clarté pour un débutant et de la cohérence des termes. Faite le 22 décembre 2026 sur la version de travail de la branche `feat/site-permis-cotier`. Aucun fichier du site n'a été modifié : ce document liste des corrections à appliquer.

## Synthèse

- Le français des contenus est de très bonne qualité : peu de fautes, un ton juste, des exemples concrets. Les apostrophes typographiques (’) sont employées partout dans les cours et le glossaire.
- Deux défauts touchent tout le site. Il n'y a **aucune espace insécable**, alors qu'il en faut environ 2 250 avant « ; : ! ? » et 500 dans les guillemets. Et **144 liens de glossaire affichent une majuscule au milieu d'une phrase** (« un Abri », « la Proue », « le Chef de bord »), parce que le lien reprend le terme du glossaire tel quel.
- Défauts récurrents : la même chose porte plusieurs noms (voie ou canal 16, bande des 300 mètres, 300 m ou bande littorale, sphère ou boule, bandes ou rayures) ; quelques mots techniques ne sont pas expliqués la première fois qu'ils apparaissent (EIF, VNM, ANFR, AIS, phonie, au près, escarbilles) ; quelques phrases sont ambiguës.
- Interface : textes clairs dans l'ensemble. Points faibles : apostrophes droites ('), alors que les cours utilisent ’ ; un texte du diagnostic annonce une réponse « je ne sais pas » qui n'existe pas ; « lue » et « terminée » désignent la même chose ; « thème » est employé pour « module ».

## Mode d'emploi du tableau

- « Texte actuel » est copié tel qu'il figure dans le fichier source, échappements compris (`\'` dans les chaînes entre apostrophes droites). Chaque texte actuel n'apparaît qu'une fois dans son fichier, ce qui a été vérifié par script : un remplacement direct suffit.
- Dans les cellules, `\|` représente une barre verticale (échappement Markdown). Exemple : `[[Marque latérale\|marques latérales]]` se lit `[[Marque latérale|marques latérales]]`.
- Les corrections C1 et C2 sont globales : il faut les traiter avant le tableau, une seule fois, de préférence dans le code de rendu.
- Les chemins de la colonne « Fichier » sont relatifs à `src/`. La colonne « Id » donne l’identifiant de la leçon ou de la question et, entre parenthèses, l’endroit précis.
- Types : **orthographe** (fautes, accords, constructions), **typographie**, **clarté** (débutant), **cohérence** (même chose, même nom).

## Corrections globales

### C1 · Espaces insécables (typographie), tout le site

Aucun fichier ne contient d'espace insécable (U+00A0) ni d'espace fine insécable (U+202F). Un retour à la ligne peut donc séparer « : » ou « ? » du mot qui précède, ce qui est fréquent sur téléphone avec les grands corps de texte.

Nombre d'espaces ordinaires avant « ; : ! ? », par fichier de données : balisage 288, signaux 250, feux 226, loisirs 225, securite 220, cartes 206, meteo 201, route 165, vhf 149, environnement 124, depart 86, glossaire 51, demarches 28, glossaire-2 25, examen 1 (au total, environ 2 245). Espaces après « et avant » : environ 510. Séparateurs de milliers : « 1 852 » (12 fois, dans depart et glossaire).

Correction proposée, en un seul endroit, au rendu. Elle couvre aussi les textes d'interface, à condition de passer par la même fonction :

```js
// src/ui/dom.js : à appliquer au texte brut AVANT esc() dans texte(), et aux libellés d'interface.
export const typo = s => String(s ?? '')
  .replace(/ ([;!?])/g, '\u202F$1')        // espace fine insécable avant ; ! ?
  .replace(/ :/g, '\u00A0:')               // espace insécable avant :
  .replace(/« /g, '«\u00A0').replace(/ »/g, '\u00A0»')
  .replace(/(\d) (\d{3})\b/g, '$1\u202F$2'); // 1 852
```

Si l'on préfère corriger les fichiers une fois pour toutes, les mêmes remplacements s'appliquent aux fichiers de `src/data/`, **uniquement dans les chaînes de texte** (pas dans le code : les ternaires `a ? b : c` des vues ne doivent pas être touchés).

### C2 · Majuscules des liens de glossaire (typographie), cours

`[[Abri]]` s'affiche « Abri » : « Un Abri est un endroit… », « la Proue », « Le Chef de bord ». Cas relevés : 144 liens au milieu d'une phrase (depart 21, cartes 25, balisage 15, meteo 15, securite 14, signaux 14, environnement 13, route 12, loisirs 12, feux 2, vhf 1). Aucun lien n'ouvre une phrase. Ce relevé a été vérifié par script.

Correction proposée dans `src/ui/dom.js`, fonction `texte()`. On met en minuscule la première lettre du terme affiché, sauf pour les sigles (deuxième lettre en capitale : RIPAM, CROSS, VHF, EIF, MAYDAY…) et les noms propres :

```js
const NOMS_PROPRES = new Set(['Shom', 'RecFishing']);
const enLigne = t => (NOMS_PROPRES.has(t) || /^.[A-ZÀ-Ý]/.test(t)) ? t : t.charAt(0).toLocaleLowerCase('fr') + t.slice(1);
// puis : (affiche || enLigne(terme)) au lieu de (affiche || terme), aux deux endroits.
```

Le texte affiché explicitement (`[[Terme|texte]]`) reste inchangé. La correction du tableau sur « Homme à la mer » (securite) utilise cette forme.

### C3 · Apostrophes droites (cohérence), interface et démarches

Les cours et le glossaire utilisent ’. Les fichiers suivants affichent des apostrophes droites ' : `src/data/demarches.js` (80), `src/data/examen.js` (4 visibles : « Prenez le temps qu'il faut », « 30 minutes pour l'ensemble », « opérateur d'examen » deux fois), `src/main.js`, toutes les vues de `src/ui/vues/` et `src/ui/graphiques.js` (« S'entraîner », « l'examen », « aujourd'hui »…). Sur un même écran, la leçon affiche « l’examen » et le bouton « l'examen ».

Correction : dans ces fichiers, remplacer `\'` par `’` dans les chaînes entre apostrophes, et `'` par `’` dans le texte visible des gabarits (backticks et doubles guillemets). Le code (attributs HTML, sélecteurs) ne doit pas être modifié. Le tableau ci-dessous propose déjà ’ pour chaque texte qu'il remplace.

### C4 · Personne grammaticale des options (clarté, non bloquant)

Les options de réponse alternent entre « Vous passez entre les deux feux » (balisage-q009) et « Je viens sur tribord » (route-q014, feux-q038, signaux-q031…), parfois dans un même module. Les deux formes sont correctes. Pour un lecteur âgé, mieux vaut garder la même : je recommande « Je… » pour toutes les options d'action, qui se lisent comme une décision. Cette règle est à appliquer lors des prochaines retouches, sans correction en masse.

## Tableau des corrections

| # | Fichier | Id | Texte actuel | Correction exacte proposée | Type |
| --- | --- | --- | --- | --- | --- |
| 1 | `data/cours/depart.js` | depart-permis (bloc « Et les voiliers ? ») | `` Les règles de route, ses feux et son matériel de sécurité restent ceux que vous allez apprendre. `` | `` Le voilier reste soumis aux règles de route, aux feux et au matériel de sécurité que vous allez apprendre. `` | clarté |
| 2 | `data/cours/depart.js` | depart-examen (bloc « L’épreuve théorique ») | `` il faut donc reconnaître vite, `` | `` il faut donc répondre vite, `` | clarté |
| 3 | `data/cours/depart.js` | depart-examen (bloc « En pratique ») | `` Avec une seule erreur de moins, il était reçu. `` | `` Avec une seule erreur de moins, il aurait été reçu. `` | orthographe |
| 4 | `data/cours/depart.js` | depart-bord (Mise en situation) | `` Le moniteur vous dit `` | `` Le formateur vous dit `` | cohérence |
| 5 | `data/cours/depart.js` | depart-bord (pointsCles[2]) | `` Le tirant d’eau est la profondeur nécessaire au bateau. `` | `` Le tirant d’eau est la hauteur de la partie immergée : il faut plus d’eau que cela sous le bateau. `` | cohérence |
| 6 | `data/cours/depart.js` | depart-q015 (énoncé) | `` Vous devez parcourir 5 milles à 12 nœuds sur le fond. `` | `` Vous devez parcourir 5 milles à la vitesse de 12 nœuds. `` | clarté |
| 7 | `data/cours/balisage.js` | balisage-laterales (bloc « Le chenal et le sens conventionnel ») | `` jalonnés par des [[Marque latérale]] : `` | `` jalonnés par des [[Marque latérale\|marques latérales]] : `` | orthographe |
| 8 | `data/cours/balisage.js` | balisage-bifurcation-region-b (intro) | `` Une marque spéciale indique alors la branche principale. `` | `` Une marque de bifurcation indique alors la branche principale. `` | cohérence |
| 9 | `data/cours/balisage.js` | balisage-autres (intro) | `` Chacune a une couleur unique et un voyant qui la résume. Une fois retenues, vous saurez `` | `` Chacune a ses couleurs et un voyant qui la résume. Quand vous les aurez retenues, vous saurez `` | orthographe |
| 10 | `data/cours/balisage.js` | balisage-autres (bloc « Les dangers nouveaux ») | `` **croix jaune droite** au sommet `` | `` **croix jaune droite** (en forme de +) au sommet `` | clarté |
| 11 | `data/cours/balisage.js` | balisage-autres (astuce) | `` **Deux boules noires = danger** `` | `` **Deux sphères noires = danger** `` | cohérence |
| 12 | `data/cours/balisage.js` | balisage-autres (astuce) | `` **Une boule rouge = la voie est libre.** `` | `` **Une sphère rouge = la voie est libre.** `` | cohérence |
| 13 | `data/cours/balisage.js` | balisage-autres (pointsCles[1]) | `` Eaux saines : rayures verticales rouges et blanches, sphère rouge. `` | `` Eaux saines : bandes verticales rouges et blanches, sphère rouge. `` | cohérence |
| 14 | `data/cours/balisage.js` | balisage-plages (approfondir) | `` vitesse de 5 nœuds dans la bande des 300 m et interdit `` | `` vitesse de 5 nœuds dans la bande des 300 mètres et interdit `` | cohérence |
| 15 | `data/cours/balisage.js` | balisage-plages (pointsCles[0]) | `` Bande des 300 m : 5 nœuds maximum `` | `` Bande des 300 mètres : 5 nœuds maximum `` | cohérence |
| 16 | `data/cours/balisage.js` | balisage-q008 (explication) | `` indiqué dans les documents nautiques, sur la carte par une flèche. `` | `` indiqué dans les documents nautiques et, sur la carte, par une flèche. `` | clarté |
| 17 | `data/cours/balisage.js` | balisage-q027 (énoncé) | `` Quelle marque doit vous l’autoriser ? `` | `` Quelle marque vous indique que c’est possible ? `` | clarté |
| 18 | `data/cours/balisage.js` | balisage-q033 (explication) | `` Ce n’est ni une latérale, ni une marque d’eau saine. `` | `` Ce n’est ni une latérale ni une marque d’eaux saines. `` | orthographe |
| 19 | `data/cours/balisage.js` | balisage-q041 (explication) | `` La bordure extérieure de la bande littorale est balisée `` | `` La limite extérieure de la bande des 300 mètres est balisée `` | cohérence |
| 20 | `data/cours/balisage.js` | balisage-q042 (explication) | `` Dans la bande littorale des 300 m, la vitesse `` | `` Dans la bande des 300 mètres, la vitesse `` | cohérence |
| 21 | `data/cours/route.js` | route-veille (bloc « La veille permanente ») | `` (radar, VHF, AIS si vous en avez) `` | `` (radar, VHF et, si vous en avez, [[AIS]], le système d’identification automatique des navires) `` | clarté |
| 22 | `data/cours/route.js` | route-veille (bloc « Le risque d’abordage ») | `` (un chandelier, un hauban) `` | `` (un montant de la rambarde, un câble qui tient le mât) `` | clarté |
| 23 | `data/cours/route.js` | route-priorites (En pratique) | `` un chalutier en pêche (cônes pointes réunies) `` | `` un chalutier en pêche (deux cônes noirs réunis par la pointe) `` | clarté |
| 24 | `data/cours/route.js` | route-priorites (pointsCles[3]) | `` même amure, celui au vent s’écarte. `` | `` mêmes amures, celui au vent s’écarte. `` | orthographe |
| 25 | `data/cours/route.js` | route-q005 (explication) | `` les lumières de fond la nuit `` | `` les lumières de la côte la nuit `` | clarté |
| 26 | `data/cours/route.js` | route-q021 (énoncé) | `` Deux voiliers font route au près, avec risque d’abordage. `` | `` Deux voiliers se rapprochent, avec risque d’abordage. `` | clarté |
| 27 | `data/cours/route.js` | route-q027 (explication) | `` s’applique « nonobstant » les règles `` | `` s’applique « nonobstant » (c’est-à-dire malgré) les règles `` | clarté |
| 28 | `data/cours/route.js` | route-q028 (explication) | `` sans pouvoir déterminer son amure doit `` | `` sans pouvoir déterminer ses amures doit `` | orthographe |
| 29 | `data/cours/route.js` | route-q029 (explication) | `` à l’exclusion des lignes traînantes qui ne la restreignent pas `` | `` à l’exclusion des lignes de traîne, qui ne la restreignent pas `` | cohérence |
| 30 | `data/cours/route.js` | route-q036 (explication) | `` même si le courant décale la route fond. `` | `` même si le courant décale la route réellement suivie sur le fond. `` | clarté |
| 31 | `data/cours/route.js` | route-q039 (option 1) | `` Le RIPAM (règlement international `` | `` Le RIPAM (Règlement international `` | typographie |
| 32 | `data/cours/route.js` | route-q039 (option 2) | `` 'Le code de la route' `` | `` 'Le Code de la route' `` | typographie |
| 33 | `data/cours/route.js` | route-q041 (étape 3, énoncé) | `` un voilier sous voiles seules arrive `` | `` un voilier marchant à la voile seule arrive `` | cohérence |
| 34 | `data/cours/route.js` | route-q041 (étape 3, explication) | `` Face à un voilier sous voile seule, `` | `` Face à un voilier marchant à la voile seule, `` | cohérence |
| 35 | `data/cours/feux.js` | feux-moteur-voile (bloc « Les petits bateaux à moteur ») | `` vitesse maximale de **7 nœuds au plus** `` | `` vitesse maximale ne dépassant pas **7 nœuds** `` | clarté |
| 36 | `data/cours/feux.js` | feux-moteur-voile (bloc « Les petits bateaux à moteur ») | `` (souvent réunis dans un seul fanal bicolore à l’avant) `` | `` (souvent réunis dans une seule lanterne bicolore, appelée fanal, à l’avant) `` | clarté |
| 37 | `data/cours/feux.js` | feux-q026 (explication) | `` feux de mouillage d’un navire qui n’a pas choisi la simplification à un feu, obligatoire au-delà de 50 m. `` | `` feux de mouillage d’un navire qui n’utilise pas la simplification à un seul feu (les deux feux sont obligatoires à partir de 50 m). `` | clarté |
| 38 | `data/cours/feux.js` | feux-q045 (explication) | `` sur le remorqueur et sur la remorque indique `` | `` sur le remorqueur et sur le navire remorqué indique `` | cohérence |
| 39 | `data/cours/signaux.js` | signaux-sonores (astuce) | `` (la droite, le côté « principal ») `` | `` (la droite) `` | clarté |
| 40 | `data/cours/signaux.js` | signaux-sonores (astuce) | `` « hé, attention ! » `` | `` « attention, que faites-vous ? » `` | clarté |
| 41 | `data/cours/signaux.js` | signaux-sonores (astuce) | `` Et un long coup pour « coucou, je suis derrière le coude ». `` | `` Et un son prolongé pour « attention, j’arrive derrière le coude ». `` | clarté |
| 42 | `data/cours/signaux.js` | signaux-sonores (Mise en situation) | `` arrive sur votre droite, sa route croise la vôtre. `` | `` arrive sur votre droite ; sa route croise la vôtre. `` | typographie |
| 43 | `data/cours/signaux.js` | signaux-brume (astuce) | `` 2 longs : moteur arrêté. `` | `` 2 longs : moteur stoppé, sans erre. `` | clarté |
| 44 | `data/cours/signaux.js` | signaux-detresse (bloc « Votre matériel ») | `` pour que les escarbilles ne tombent pas `` | `` pour que les escarbilles (débris brûlants) ne tombent pas `` | clarté |
| 45 | `data/cours/signaux.js` | signaux-detresse (bloc « Si vous voyez un signal de détresse ») | `` (VHF canal 16, ou le **196** par téléphone) `` | `` (VHF voie 16, ou le **196** par téléphone) `` | cohérence |
| 46 | `data/cours/signaux.js` | signaux-detresse (En pratique) | `` Vous appelez le CROSS sur le 16, `` | `` Vous appelez le CROSS sur la voie 16, `` | cohérence |
| 47 | `data/cours/signaux.js` | signaux-port (pointsCles[3]) | `` Feu jaune à gauche du haut : `` | `` Feu jaune à gauche du feu du haut : `` | clarté |
| 48 | `data/cours/signaux.js` | signaux-q009 (explication) | `` « je compte vous rattraper sur votre tribord » ; 2 prolongés + 2 brefs = « sur votre bâbord » `` | `` « je compte vous dépasser par votre tribord » ; 2 prolongés + 2 brefs = « par votre bâbord » `` | cohérence |
| 49 | `data/cours/signaux.js` | signaux-q030 (énoncé) | `` vous voyez depuis la côte trois fusées à étoiles blanches tirées à une minute d’intervalle `` | `` vous voyez trois fusées à étoiles blanches, tirées depuis la côte à une minute d’intervalle `` | clarté |
| 50 | `data/cours/signaux.js` | signaux-q045 (étape 2, explication) | `` Un moins de 12 m peut utiliser `` | `` Un bateau de moins de 12 m peut utiliser `` | clarté |
| 51 | `data/cours/signaux.js` | signaux-q046 (étape 1, option) | `` La VHF, canal 16 `` | `` La VHF, voie 16 `` | cohérence |
| 52 | `data/cours/securite.js` | securite-chef-bord (En pratique) | `` Un ami vous propose d’embarquer « juste pour 10 minutes » avec ses trois enfants de 4, 8 et 12 ans alors que vous êtes déjà 5 adultes. `` | `` Vous êtes déjà 5 adultes à bord, cet ami compris. Il vous propose de faire monter « juste pour 10 minutes » ses trois enfants de 4, 8 et 12 ans. `` | clarté |
| 53 | `data/cours/securite.js` | securite-chef-bord (attention) | `` si la météo annonce plus que force 6, `` | `` si la météo annonce un vent supérieur à force 6, `` | orthographe |
| 54 | `data/cours/securite.js` | securite-armement (bloc « Les zones ») | `` **basique** : jusqu’à moins de **2 milles** ; `` | `` **basique** : moins de **2 milles** ; `` | clarté |
| 55 | `data/cours/securite.js` | securite-armement (bloc « L’armement basique ») | `` - un [[EIF]] (gilet) d’au moins `` | `` - un équipement individuel de flottabilité ([[EIF]], c’est-à-dire un gilet) d’au moins `` | clarté |
| 56 | `data/cours/securite.js` | securite-armement (bloc « L’armement basique ») | `` (sauf très petites embarcations et VNM) `` | `` (sauf très petites embarcations et VNM, les véhicules nautiques à moteur comme les scooters des mers) `` | clarté |
| 57 | `data/cours/securite.js` | securite-equipage (bloc « Les niveaux de gilet ») | `` **50 N** : aide à flotter une personne consciente qui sait nager ; `` | `` **50 N** : aide une personne consciente qui sait nager à flotter ; `` | orthographe |
| 58 | `data/cours/securite.js` | securite-equipage (astuce) | `` vérifiez de temps en temps la cartouche et le témoin de percussion. Un gilet déjà percuté et non réarmé ne vous portera pas. `` | `` vérifiez de temps en temps la cartouche de gaz et le témoin qui montre si le gilet s’est déjà déclenché. Un gilet déjà déclenché et non rechargé ne vous portera pas. `` | clarté |
| 59 | `data/cours/securite.js` | securite-urgences (bloc « Un homme à la mer ») | `` « un [[Homme à la mer]] ! » `` | `` « Un [[Homme à la mer\|homme à la mer]] ! » `` | typographie |
| 60 | `data/cours/securite.js` | securite-urgences (bloc « Un homme à la mer ») | `` (MAYDAY sur le canal 16, ou le 196) `` | `` (MAYDAY sur la voie 16, ou le 196) `` | cohérence |
| 61 | `data/cours/securite.js` | securite-q008 (énoncé) | `` Le temps est maniable. `` | `` La mer est calme. `` | clarté |
| 62 | `data/cours/securite.js` | securite-q008 (explication) | `` sans danger sérieux pour son navire `` | `` sans danger grave pour son navire `` | cohérence |
| 63 | `data/cours/securite.js` | securite-q012 (explication) | `` zone basique jusqu’à moins de 2 milles d’un abri `` | `` zone basique à moins de 2 milles d’un abri `` | clarté |
| 64 | `data/cours/securite.js` | securite-q014 (explication) | `` un dispositif lumineux étanche de 6 h `` | `` un moyen lumineux étanche de 6 h `` | cohérence |
| 65 | `data/cours/securite.js` | securite-q016 (explication) | `` un dispositif lumineux étanche d’une autonomie `` | `` un moyen lumineux étanche d’une autonomie `` | cohérence |
| 66 | `data/cours/securite.js` | securite-q024 (explication) | `` le RIPAM (règlement international `` | `` le RIPAM (Règlement international `` | typographie |
| 67 | `data/cours/securite.js` | securite-q026 (explication) | `` doivent disposer d’un EIF de niveau 100 quelle que soit `` | `` doivent disposer d’un EIF d’au moins 100 N, quelle que soit `` | cohérence |
| 68 | `data/cours/securite.js` | securite-q032 (option) | `` Que le moteur ne dépasse pas 5 nœuds `` | `` Que le bateau ne dépasse pas 5 nœuds `` | clarté |
| 69 | `data/cours/securite.js` | securite-q034 (explication) | `` 30 litres correspondrait à une heure de route. `` | `` 30 litres correspondraient à une heure de route. `` | orthographe |
| 70 | `data/cours/securite.js` | securite-q035 (explication) | `` 60 milles correspond à tout le réservoir `` | `` 60 milles correspondraient à tout le réservoir `` | orthographe |
| 71 | `data/cours/securite.js` | securite-q038 (explication) | `` et prévenez à temps si besoin. `` | `` et demandez de l’aide à temps si besoin. `` | clarté |
| 72 | `data/cours/securite.js` | securite-q047 (énoncé) | `` sans risque d’échouage à court terme `` | `` sans risque d’échouement à court terme `` | cohérence |
| 73 | `data/cours/securite.js` | securite-q048 (explication) | `` La licence de station de navire (ANFR) concerne `` | `` La licence de station de navire, délivrée par l’ANFR (Agence nationale des fréquences), concerne `` | clarté |
| 74 | `data/cours/vhf.js` | vhf-radio (bloc « Licence et qualification ») | `` délivrée par l’**ANFR**. `` | `` délivrée par l’**ANFR** (Agence nationale des fréquences). `` | clarté |
| 75 | `data/cours/vhf.js` | vhf-radio (astuce) | `` 70 pour les machines (ASN) `` | `` 70 pour les appareils (ASN, jamais la voix) `` | clarté |
| 76 | `data/cours/vhf.js` | vhf-radio (pointsCles[1]) | `` Voie 70 : réservée à l’ASN, jamais de phonie. `` | `` Voie 70 : réservée à l’ASN, jamais de phonie (pas de voix). `` | clarté |
| 77 | `data/cours/vhf.js` | vhf-messages (Mise en situation, réponse) | `` la situation est sérieuse mais pas un danger imminent pour la vie. `` | `` la situation est sérieuse, mais la vie du blessé n’est pas en danger imminent. `` | orthographe |
| 78 | `data/cours/vhf.js` | vhf-asn (intro) | `` Encore faut-il qu’elle ait été bien programmée. `` | `` Encore faut-il que la VHF ait été bien programmée. `` | clarté |
| 79 | `data/cours/vhf.js` | vhf-q024 (énoncé) | `` Que pouvez-vous faire ? `` | `` Que devez-vous faire ? `` | cohérence |
| 80 | `data/glossaire.js` | Autonomie | `` Distance ou durée qu’un bateau peut parcourir avec le carburant embarqué. `` | `` Distance qu’un bateau peut parcourir, ou durée pendant laquelle il peut naviguer, avec le carburant embarqué. `` | orthographe |
| 81 | `data/glossaire.js` | Danger nouveau | `` la bouée d’épave d’urgence est rayée bleu et jaune. `` | `` la bouée d’épave en cas d’urgence porte des bandes verticales bleues et jaunes. `` | cohérence |
| 82 | `data/glossaire.js` | Dispositif de séparation du trafic | `` On la coupe à angle droit ; `` | `` On traverse ses voies avec un cap aussi proche que possible de la perpendiculaire ; `` | cohérence |
| 83 | `data/glossaire.js` | Marque d’eaux saines | `` avec une boule rouge, `` | `` avec une sphère rouge, `` | cohérence |
| 84 | `data/glossaire.js` | Marque de danger isolé | `` surmontée de deux boules noires, `` | `` surmontée de deux sphères noires, `` | cohérence |
| 85 | `data/glossaire.js` | Voyant | `` (cylindre, cône, boules, croix) `` | `` (cylindre, cône, sphères, croix) `` | cohérence |
| 86 | `data/glossaire.js` | Pavillon Alpha | `` à queue d’aronde, `` | `` échancré en V (« à queue d’aronde »), `` | clarté |
| 87 | `data/glossaire.js` | Son bref | `` Un son bref signifie « je viens sur tribord ». `` | `` Émis par un navire à moteur en vue d’un autre, un son bref signifie « je viens sur tribord ». `` | clarté |
| 88 | `main.js` | afficherAlerte (indisponible) | `` bloque l\'enregistrement local : votre progression sera perdue `` | `` ne permet pas d’enregistrer votre progression sur cet appareil : elle sera perdue `` | clarté |
| 89 | `main.js` | afficherAlerte (indisponible) | `` Pensez à l\'exporter depuis « Mon profil ». `` | `` Pensez à l’enregistrer dans un fichier depuis « Mon profil ». `` | clarté |
| 90 | `main.js` | afficherAlerte (echec) | `` Exportez votre progression depuis « Mon profil ». `` | `` Enregistrez votre progression dans un fichier depuis « Mon profil ». `` | cohérence |
| 91 | `ui/vues/accueil.js` | premiereVisite (« Comment ça marche ») | `` Vos erreurs reviennent plus tard, jusqu'à ce qu'elles soient sues. `` | `` Vos erreurs reviennent plus tard, jusqu’à ce que vous les maîtrisiez. `` | clarté |
| 92 | `ui/vues/accueil.js` | diagnostic (chapeau) | `` Répondez honnêtement : « je ne sais pas » est une réponse utile. `` | `` Ne cherchez pas à deviner : une erreur ici n’a rien de grave, elle sert à régler votre niveau. `` | clarté |
| 93 | `ui/vues/accueil.js` | diagnostic (avertissement) | `` Une série est déjà en cours. La commencer remplacera cette série. `` | `` Une série est déjà en cours. Commencer le diagnostic la remplacera. `` | clarté |
| 94 | `ui/vues/cours.js` | lecon (objectifs) | `` Dans cette leçon, vous apprendrez à `` | `` Objectifs de la leçon `` | clarté |
| 95 | `ui/vues/cours.js` | lecon (bouton) | `` 'Marquer comme terminée' `` | `` 'Marquer comme lue' `` | cohérence |
| 96 | `ui/vues/cours.js` | lecon (annonce) | `` 'Leçon marquée comme terminée.' `` | `` 'Leçon marquée comme lue.' `` | cohérence |
| 97 | `ui/vues/cours.js` | lecon (navigation) | `` Précédente : ${esc(precedente.titre)} `` | `` Leçon précédente : ${esc(precedente.titre)} `` | cohérence |
| 98 | `ui/vues/exercices.js` | exercices (chapeau) | `` Vos erreurs reviennent ensuite, jusqu'à ce qu'elles soient sues. `` | `` Vos erreurs reviennent ensuite, jusqu’à ce que vous les maîtrisiez. `` | clarté |
| 99 | `ui/vues/exercices.js` | exercices (série en cours) | `` </a> · commencer une nouvelle série la remplacera. `` | `` </a>. Attention : commencer une nouvelle série la remplacera. `` | clarté |
| 100 | `ui/vues/exercices.js` | exercices (formulaire) | `` <label for="module">Thème</label> `` | `` <label for="module">Module</label> `` | cohérence |
| 101 | `ui/vues/exercices.js` | exercices (erreur du formulaire) | `` Élargissez le thème ou le format. `` | `` Choisissez un autre module, une autre difficulté ou un autre format. `` | clarté |
| 102 | `ui/vues/session.js` | session (chrono global) | `` `${chrono(reste)} restantes pour l'examen` `` | `` `Temps restant pour l’examen : ${chrono(reste)}` `` | clarté |
| 103 | `ui/vues/session.js` | session (chrono par question) | `` `${chrono(reste)} pour cette question` `` | `` `Temps restant pour cette question : ${chrono(reste)}` `` | clarté |
| 104 | `ui/vues/tableau.js` | tableau (colonne latérale) | `` <h2>Prochain pas</h2> `` | `` <h2>Votre prochaine étape</h2> `` | cohérence |
| 105 | `ui/vues/profil.js` | profil (« Tout recommencer ») | `` Efface leçons lues, réponses, historique et favoris sur cet appareil. `` | `` Efface les leçons lues, les réponses, l’historique et les favoris enregistrés sur cet appareil. `` | orthographe |
| 106 | `ui/vues/glossaire.js` | glossaire (fin de révision) | `` Les mots « à revoir » restent dans vos favoris. `` | `` Les mots « à revoir » sont gardés dans vos favoris. `` | clarté |
| 107 | `core/engine.js` | prochaineEtape (hors périmètre strict, texte affiché) | `` » est votre thème le plus fragile `` | `` » est votre module le plus fragile `` | cohérence |
| 108 | `data/demarches.js` | Étape 1 (conseils) | `` Un abri est un endroit où le bateau peut se mettre en sécurité et où l\'on peut débarquer : un port, une crique bien protégée. `` | `` Un abri est un endroit où le bateau peut se mettre en sécurité puis repartir sans aide, compte tenu de la météo du moment : un port, une crique bien protégée. `` | cohérence |
| 109 | `data/demarches.js` | Étape 1 (conseils) | `` Un voilier, même avec un petit moteur, se conduit en mer sans permis. `` | `` Un voilier, même équipé d’un moteur auxiliaire, se conduit en mer sans permis. `` | cohérence |
| 110 | `data/demarches.js` | Prévoir le budget (conseils) | `` ces montants restent inchangés au 1er avril 2027. `` | `` ces montants resteront inchangés au 1er avril 2027. `` | orthographe |
| 111 | `data/demarches.js` | Examen 2027 (conseils) | `` Si vous passez l\'examen après le 1er avril 2027, `` | `` Si vous passez l’examen à partir du 1er avril 2027, `` | clarté |
| 112 | `data/demarches.js` | Avant votre première sortie (conseils) | `` appelez les secours sur le canal 16 de la VHF. `` | `` appelez les secours sur la voie 16 de la VHF. `` | cohérence |
| 113 | `data/demarches.js` | Avant votre première sortie (conseils) | `` Respectez la vitesse de 5 nœuds dans la bande des 300 mètres du rivage. `` | `` Respectez la limite de 5 nœuds dans la bande des 300 mètres. `` | clarté |
| 114 | `data/cours/meteo.js` | meteo-sources (bloc « Où trouver les prévisions ») | `` Ils l’annoncent d’abord sur le **canal 16**, puis indiquent le canal sur lequel ils vont lire le bulletin. `` | `` Ils l’annoncent d’abord sur la **voie 16**, puis indiquent la voie sur laquelle ils vont lire le bulletin. `` | cohérence |
| 115 | `data/cours/meteo.js` | meteo-sources (attention) | `` Les horaires et les canaux de diffusion à la VHF `` | `` Les horaires et les voies de diffusion à la VHF `` | cohérence |
| 116 | `data/cours/meteo.js` | meteo-sources (pointsCles[2]) | `` En mer : CROSS à la VHF, annonce sur le canal 16. `` | `` En mer : CROSS à la VHF, annonce sur la voie 16. `` | cohérence |

## Incohérences terminologiques

| Notion | Formes rencontrées | Forme à retenir | Où corriger (hors tableau quand indiqué) |
| --- | --- | --- | --- |
| Voie VHF | « voie 16 » (vhf, glossaire), « canal 16 » (signaux, securite, demarches, meteo), « sur le 16 », « VHF 16 » | **voie 16**, et « la voie 9 », « une voie de travail ». « VHF 16 » reste acceptable dans les pointsCles très courts. | Tableau pour les cours prioritaires. meteo-q (énoncé, options et explication de la question sur l'annonce du bulletin : « canal 16 », « canal annoncé », « un autre canal ») et loisirs (« canal VHF » des écluses) restent à aligner : la mission en cours sur ces fichiers peut le faire. |
| Bande littorale réglementée | « bande des 300 mètres » (terme du glossaire), « bande des 300 m », « bande littorale (des 300 m) » | **bande des 300 mètres** ; « 300 m » seul pour une distance. Réserver « bande littorale » au bulletin côte (20 milles), sinon les deux notions se confondent. | Tableau pour balisage. Restent loisirs (21 « bande des 300 m », et « bande littorale » deux fois), cartes (4), glossaire-2 (2), environnement (1), route-q003 et depart-q009 (une fois chacun) : à aligner lors d’une prochaine retouche. |
| Voyant sphérique des bouées | « sphère(s) » (balisage), « boule(s) » (glossaire, astuce balisage) | **sphère** pour le balisage ; **boule** pour les marques de jour des navires et les avis de tempête | Tableau |
| Rayures des bouées | « bandes verticales » (leçon), « rayures verticales » (questions balisage-q010, q031, q035, q039, q046, pointsCles) | **bandes verticales** | Tableau pour pointsCles ; options et explications à aligner (forme correcte, simple variation) |
| Bouée d'épave | « bouée d’épave en cas d’urgence », « bouée d’épave d’urgence » | **bouée d’épave en cas d’urgence** | Tableau (glossaire) |
| Marque en losange | « losange » (feux), « bicône » (glossaire, entrée « Bicône ») | **losange** dans les cours ; dans le glossaire, intituler l'entrée « Bicône (losange) » ou ajouter un renvoi « Losange » | Hors tableau (renommer une entrée change son ancre `#/glossaire/…`) |
| Feu blanc avant | « feu de tête de mât » partout | **feu de tête de mât** : forme cohérente, « feu de mât » n'apparaît nulle part | Rien à faire |
| Côtés du bateau | bâbord / tribord, toujours accentués dans le texte | conforme | Rien à faire |
| Échouement | « échouement » (feux, vhf, glossaire), « échouage » (securite-q047, cartes) | **échouement** pour un accident ; « échouage » seulement pour un échouage volontaire (cale, marée) | Tableau (securite) ; cartes à vérifier par la mission en cours |
| Lampe de l'armement | « moyen lumineux » (leçon), « dispositif lumineux » (explications) | **moyen lumineux** | Tableau |
| Formateur | « formateur » (depart, demarches), « moniteur » (depart-bord) | **formateur** pour le bateau-école ; « moniteur diplômé » reste juste pour le ski nautique (loisirs) | Tableau |
| Voilier sans moteur | « marchant à la voile seule » (route), « sous voiles » (feux), « sous voiles seules », « sous voile seule » | **marchant à la voile seule** dans les règles de route, **sous voiles** dans les feux ; supprimer les variantes « sous voile(s) seule(s) » | Tableau |
| Dépassement en chenal | « dépasser » (leçon), « rattraper » (signaux-q009) | **dépasser** | Tableau |
| Pêche de plaisance | « lignes de traîne », « lignes traînantes » | **lignes de traîne** | Tableau |
| Titres de textes | « RIPAM (Règlement international…) » / « (règlement international…) » ; « Code de la route » / « code de la route » | Majuscule initiale au titre d'un texte : **Règlement international…**, **Code de la route** (« le code de la route des mers », image, reste en minuscules) | Tableau |
| Gravité | « sans danger grave » (cours), « sans danger sérieux » (securite-q008) | **danger grave** | Tableau |
| Gilet | « EIF », « gilet », « gilet de sauvetage », « EIF de niveau 100 » | « gilet » dans le texte courant ; **EIF** développé à sa première occurrence (securite-armement) ; niveaux toujours en **N** (« 100 N ») | Tableau |
| Épreuve | « épreuve théorique » (cours, interface), « examen théorique » (demarches), « le code » | **épreuve théorique** ; « examen » acceptable dans les démarches, où l'usage courant aide le lecteur | Non bloquant |
| Interface : lecture | « lue », « terminée » (même état d'une leçon) | **lue** | Tableau (cours.js) |
| Interface : prochaine action | « Votre prochaine étape » (accueil), « Prochain pas » (tableau) | **Votre prochaine étape** | Tableau |
| Interface : regroupement | « module » (11 modules du cours), « thème » (thèmes du programme officiel), employés l'un pour l'autre (filtre « Thème » qui liste les modules, « votre thème le plus fragile » pour un module) | **module** pour les 11 parties du cours, **thème** pour le programme officiel | Tableau |
| Interface : sauvegarde | « exporter », « enregistrer ma progression dans un fichier » | **enregistrer dans un fichier** / **reprendre depuis un fichier** (le libellé des boutons) | Tableau (main.js) |
| Points cardinaux | « nord », « 76° Nord », « minutes Nord » (vhf) | minuscule (« 76° nord ») ou abréviation « N » | Non bloquant |

## À soumettre à la revue réglementaire

Formulations qui me paraissent techniquement discutables. Je ne propose pas de nouvelle règle : seule la revue réglementaire peut trancher.

1. **signaux-meteo, glossaire « Feu d’avis de vent fort », signaux-q039** : « éteint » vaut « vent inférieur à force 6 et pas de prévision de force 6 ou plus » ; « scintillant discontinu » vaut « vent **supérieur à** force 6 prévu dans les 6 heures » ; « continu » vaut « force 6 **ou plus** ». Une prévision de force 6 exactement dans les 6 heures n'entre dans aucun cas. Il faut vérifier le libellé exact dans l'ouvrage 3 du Shom.
2. **signaux-brume, astuce** : « 2 longs : moteur arrêté ». La leçon parle d'un navire à moteur **stoppé, sans erre**, dont le moteur peut tourner. Le tableau propose « moteur stoppé, sans erre » ; il faut confirmer que cette formulation suffit.
3. **securite-equipage, glossaire « Hors-bord »** : « hors-bord commandé à la barre ». Pour un débutant, « barre » désigne aussi le volant (voir l'entrée « Barre » du glossaire). Il faut vérifier si la division 240 vise la **barre franche** et, si c'est le cas, l'écrire.
4. **depart-bord, pointsCles** : « Le tirant d’eau est la profondeur nécessaire au bateau » (formulation inexacte, corrigée dans le tableau pour l'aligner sur la leçon et le glossaire). Il faut confirmer que la nouvelle formulation convient.
5. **balisage-bifurcation-region-b, pointsCles** : « la bande indique le chenal secondaire ». C'est une simplification : il faut vérifier qu'elle ne contredit pas la règle « la couleur principale commande » enseignée juste avant.
6. **demarches, étape « l’examen évolue le 1er avril 2027 »** : « votre bateau-école recevra les précisions en janvier 2027 » est une affirmation sur l'avenir. Il faut vérifier la source ou ajouter une réserve (« devrait recevoir »).
7. **demarches, étape 1** : la phrase « Un voilier, même avec un petit moteur, se conduit en mer sans permis » ne mentionne pas l'exception rappelée dans depart-permis (un bateau très lourd avec peu de voilure, classé « bateau à moteur »). Il faut décider si la page Démarches doit le signaler.
8. **glossaire « Son bref »** : « Un son bref signifie « je viens sur tribord » ». Ce n'est vrai que pour un navire à moteur, en vue d'un autre (règle 34). Le tableau propose une précision : elle est à valider.

## Remarques non bloquantes

- **Textes d'interface hors du tableau** : le verdict d'examen réussi « Le seuil est de 35 : 2 erreurs. » (resultat.js) se lit mal. Proposition : « Il fallait 35 bonnes réponses. » suivi du nombre d'erreurs dans une phrase complète. Le gabarit gère « aucune erreur » : la correction demande une petite retouche de code, d'où sa place ici.
- **Ton** : très bon en général, ni infantilisant ni technique. Deux écarts familiers dans l'astuce des signaux sonores (« coucou », « hé ») sont corrigés dans le tableau. Les moyens mnémotechniques (« Non, Capitaine, Tirez Pas Vos Moteurs ! », « Que du vert, on y va ») sont familiers, mais utiles : je les garde.
- **Objectifs de leçon** : ce sont des infinitifs avec une majuscule (« Savoir… », « Connaître… »). Après le titre actuel « Dans cette leçon, vous apprendrez à », on lit donc « vous apprendrez à Savoir ». Le tableau propose plutôt de changer le titre en « Objectifs de la leçon » que de toucher aux 40 leçons.
- **Périmètre 4** (meteo, cartes, loisirs, environnement, glossaire-2) : la version courante a été passée aux contrôles automatiques (espaces, guillemets, points de suspension, majuscules des liens, terminologie), et la leçon meteo-sources a été lue en entier. Seuls les points encore présents sont signalés : « canal » dans meteo, « bande des 300 m » dans loisirs et cartes, « échouage » dans cartes, et les liens en majuscule comptés en C2. Les leçons de cartes, loisirs et environnement n'ont pas été relues phrase par phrase.
- **Contrôles automatiques sans anomalie** : aucun guillemet droit `"` dans les textes, aucun `...` à la place de `…`, aucune double espace, aucun guillemet anglais “ ”, aucune espace avant une virgule ou un point.

## Bilan chiffré (tableau, hors corrections globales C1 à C4)

| Fichier | Orthographe | Typographie | Clarté | Cohérence | Total |
| --- | --- | --- | --- | --- | --- |
| `data/cours/depart.js` | 1 | 0 | 3 | 2 | 6 |
| `data/cours/balisage.js` | 3 | 0 | 3 | 8 | 14 |
| `data/cours/route.js` | 2 | 2 | 7 | 3 | 14 |
| `data/cours/feux.js` | 0 | 0 | 3 | 1 | 4 |
| `data/cours/signaux.js` | 0 | 1 | 8 | 4 | 13 |
| `data/cours/securite.js` | 4 | 2 | 10 | 6 | 22 |
| `data/cours/vhf.js` | 1 | 0 | 4 | 1 | 6 |
| `data/glossaire.js` | 1 | 0 | 2 | 5 | 8 |
| `main.js` | 0 | 0 | 2 | 1 | 3 |
| `ui/vues/accueil.js` | 0 | 0 | 3 | 0 | 3 |
| `ui/vues/cours.js` | 0 | 0 | 1 | 3 | 4 |
| `ui/vues/exercices.js` | 0 | 0 | 3 | 1 | 4 |
| `ui/vues/session.js` | 0 | 0 | 2 | 0 | 2 |
| `ui/vues/tableau.js` | 0 | 0 | 0 | 1 | 1 |
| `ui/vues/profil.js` | 1 | 0 | 0 | 0 | 1 |
| `ui/vues/glossaire.js` | 0 | 0 | 1 | 0 | 1 |
| `core/engine.js` | 0 | 0 | 0 | 1 | 1 |
| `data/demarches.js` | 1 | 0 | 2 | 3 | 6 |
| `data/cours/meteo.js` | 0 | 0 | 0 | 3 | 3 |
| **Total** | 14 | 5 | 54 | 43 | 116 |

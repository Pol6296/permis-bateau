# Faits clés vérifiés · permis plaisance, option côtière

Fiche de travail pour la mission Pédagogie. **Une ligne = un fait**, avec la clé de `src/data/sources.js` et la référence précise. Recherche du **21 décembre 2026**.

Légende de la colonne « Sûreté » :
- **T** = texte officiel en vigueur lu (Légifrance via copie de la base LEGI, ou PDF officiel téléchargé ce jour) ;
- **O** = information d'un opérateur ou d'une page ministérielle pratique (non réglementaire) ;
- **P** = usage pédagogique ou convention, à présenter comme tel ;
- **?** = incertain, ne pas en faire une question d'examen.

Les textes Légifrance n'ont pas pu être ouverts directement (protection anti-robot) : leur contenu a été lu dans une copie fidèle de la base LEGI (DILA, Licence Ouverte), datée du 04/09/2026, et recoupé avec les PDF officiels du ministère quand ils existent. Voir `docs/REGLEMENTATION.md`, § Incertitudes.

## 1. Le permis et son champ

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| P1 | Le permis plaisance est obligatoire pour conduire un bateau de plaisance à moteur dont la puissance motrice est **supérieure à 4,5 kW** (environ 6 ch). | T | `reg` | Décret 2007-1167, art. 2 |
| P2 | En eaux maritimes, l'**option côtière** permet de naviguer **jusqu'à 6 milles d'un abri** ; au-delà, il faut l'**extension hauturière**. | T | `reg` | Décret 2007-1167, art. 2 a |
| P3 | Aucune restriction jour/nuit n'est attachée à l'option côtière : elle vaut **de jour comme de nuit** (la restriction « de jour » concernait l'ancienne carte mer). | T (par absence de restriction) + O | `reg`, `exam` | Décret art. 2 ; page ministère (carte mer = jour seulement) |
| P4 | En mer, un **voilier**, même équipé d'un moteur auxiliaire, peut être conduit **sans permis**. | T | `reg` | Décret 2007-1167, art. 2 a, dernier alinéa |
| P5 | Âge minimum : **16 ans** (18 ans pour l'extension grande plaisance eaux intérieures). | T | `reg` | Décret 2007-1167, art. 3 |
| P6 | En eaux intérieures : option « eaux intérieures » pour un bateau de **moins de 20 m** ; extension « grande plaisance eaux intérieures » à partir de 20 m. | T | `reg` | Décret 2007-1167, art. 2 b |
| P7 | 1 mille marin = **1 852 m** ; 6 milles ≈ 11,1 km. 1 nœud = 1 mille par heure. | P (définition usuelle) | `cards` | Usage international |
| P8 | Le permis côtier tient lieu de qualification d'opérateur pour une VHF fixe ou portative ASN **dans les eaux territoriales françaises** ; hors de ces eaux, il faut le **CRR** (ou équivalent). | T + O | `vhf` | Manuel CRR ANFR, avant-propos et § 1.3.1 (arrêté du 18/05/2005 modifié) |

## 2. Formation, inscription, frais

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| F1 | Formation théorique : **au moins 5 heures**, en salle, en présence du formateur (peut être collective). Dispense si l'on détient déjà l'option eaux intérieures. | T | `program` | Arrêté 28/09/2007, art. 1.3 |
| F2 | Formation pratique : **au moins 3 h 30**, dont **1 h 30** qui peut être collective et **2 h de conduite effective** par candidat ; **4 élèves maximum** à bord. | T | `practice` | Arrêté 28/09/2007, art. 3 |
| F3 | Objectifs pratiques : sécurité de l'équipage et risques liés à l'hélice ; décider de sortir selon la météo ; balisage ; moyens de détresse ; mise en route, trajectoire, vitesse, marche arrière, alignements ; accoster, appareiller, mouiller, prendre un coffre, récupérer une personne tombée à l'eau. | T | `practice` | Arrêté 28/09/2007, art. 3 a à e |
| F4 | Pendant la formation pratique, chaque personne à bord porte un **équipement individuel de flottabilité (EIF)**. | T | `practice` | Arrêté 28/09/2007, art. 3 |
| F5 | L'attestation de réussite à la formation pratique **n'est pas délivrée avant la réussite à l'épreuve théorique**. | T | `practice` | Arrêté 28/09/2007, art. 3 |
| F6 | Dossier : demande d'inscription (Cerfa 14681), photo d'identité couleur, copie de pièce d'identité, timbre fiscal électronique de délivrance, **certificat médical de moins de 6 mois** (Cerfa 14673). | T + O | `practice`, `service`, `exam` | Arrêté 28/09/2007, art. 6.1 ; page ministère (MAJ 17/04/2026) |
| F7 | Le certificat médical est établi par un médecin inscrit à l'Ordre ; **la téléconsultation n'est pas admise**. | O | `exam` | Page ministère, MAJ 17/04/2026 |
| F8 | Frais administratifs : **78 €** de timbre de délivrance + **30 €** d'inscription à l'épreuve théorique chez l'opérateur choisi. Le prix du bateau-école s'y ajoute. | O (montants réglementés, page ministère) | `exam`, `time` | Page ministère ; FAQ SGS (« tarif réglementé ») |
| F9 | Le numéro de candidat (**OEDIPP**) est attribué lors de l'inscription par l'établissement de formation. | O | `exam` | Page ministère |
| F10 | Le **livret d'apprentissage** comporte deux cahiers : le cahier pédagogique (gardé par l'élève) et le cahier de validation des acquis (gardé par l'établissement). | O | `exam`, `practice` | Page ministère ; arrêté art. 3 (livret) |
| F11 | La première option de base ne peut **pas** être passée en candidat libre : il faut un établissement agréé. | T + O | `exam`, `program` | Arrêté art. 1.1 et 1.3 ; page ministère |
| F12 | Aptitude physique : acuité visuelle minimale (avec ou sans correction) **6/10 d'un œil et 4/10 de l'autre, ou 5/10 de chaque œil** ; lunettes admises avec système d'attache et **paire de rechange à bord** ; audition : voix chuchotée perçue à 0,50 m de chaque oreille. | T | `practice` | Arrêté 28/09/2007, annexe VI |
| F13 | L'attestation de réussite à la formation vaut **titre provisoire de conduite pendant un mois**. | T | `practice` | Arrêté 28/09/2007, art. 21 |
| F14 | Depuis octobre 2024, le permis est délivré au **format carte bancaire**. | O | `exam` | Page ministère, MAJ 17/04/2026 |
| F15 | Le bateau-école utilisé en formation : marquage CE au moins catégorie C, ≥ 5,50 m, moteur > 37 kW, commandes à distance, VHF, armement côtier, mention « Bateau-école » visible. | T | `practice` | Arrêté 28/09/2007, art. 7 b et e |

## 3. L'épreuve théorique

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| E1 | QCM de **40 questions** ; **5 erreurs admises** → il faut **au moins 35 bonnes réponses**. | T | `program` | Arrêté 28/09/2007, art. 1.1 (version issue de l'arrêté du 22/04/2022, en vigueur le 01/06/2022) |
| E2 | Le bénéfice de la réussite à l'épreuve théorique est conservé **18 mois**. | T | `program` | Arrêté 28/09/2007, art. 1.1 |
| E3 | L'épreuve se passe **sur tablette**, auprès d'un opérateur agréé : **La Poste, Dekra, SGS (Objectif Code), Bureau Veritas (Code'nGo)**. | O | `exam` | Page ministère, MAJ 17/04/2026 |
| E4 | Identité vérifiée avant l'épreuve (pièce d'identité originale). | T | `practice` | Arrêté 28/09/2007, art. 6.3 |
| E5 | Selon SGS : questions tirées parmi plus de 1 000, **20 secondes par question**, défilement automatique, casque audio, **une ou plusieurs réponses** possibles, durée « environ 30 minutes », résultat par e-mail sous une heure. | O (opérateur, non réglementaire) | `time` | FAQ SGS Objectif Code, consultée 21/12/2026 |
| E6 | Le texte réglementaire **ne fixe ni la durée totale ni le temps par question**. | T (par absence) | `program` | Arrêté 28/09/2007, art. 1.1 |
| E7 | Des sessions spéciales (handicap, langue étrangère) sont organisées par l'administration ; redevance **30 €**. | T | `practice` | Arrêté 28/09/2007, art. 18.3 |
| E8 | La banque officielle de questions n'est pas publique ; **aucune question du site ne doit se présenter comme officielle**. | P | — | — |
| E9 | Réforme du 1er juin 2022 : passage de **30 à 40 questions**, 5 erreurs admises ; examen confié à 4 organismes privés (La Poste, Dekra, SGS, Bureau Veritas) au lieu des services de l'État. L'État corrige et délivre le permis. | O | `reform2022` | Page ministère du 01/06/2022 |
| E10 | **Annonce du 26/11/2026** : nouvelles questions **à partir du 1er avril 2027**, format inchangé (40 questions + pratique validée), frais inchangés (30 € + 78 €). Thèmes renforcés : rôle et responsabilités du **chef de bord** ; **alcool et stupéfiants** ; comportements responsables en navigation, **au mouillage**, au port et à terre ; **outils numériques** d'aide à la navigation, usages et limites ; **protection du milieu marin** (zostères en Atlantique et Manche, posidonies en Méditerranée), bonnes pratiques de mouillage et d'ancrage. Davantage de **mises en situation** et de nouvelles illustrations. Nouvelles questions conçues avec Codes Rousseau ; écoles informées en janvier 2027. Le seuil (5 erreurs) n'est pas mentionné. **Aucun arrêté publié** au 21/12/2026. | O (communiqué officiel) | `reform2027` | Communiqué du ministère, 26/11/2026 |

## 4. Programme officiel (art. 1.2) : 14 rubriques

Voir le détail et la correspondance avec les modules dans `docs/REGLEMENTATION.md`. Point notable : la **14e rubrique, « les règles d'utilisation des écluses gardées ou automatiques »**, figure bien au programme de l'option côtière (texte en vigueur). Les rubriques « balisage » excluent explicitement les **marques de musoir**.

## 5. Balisage (AISM, région A ; arrêté du 30/11/2017)

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| B1 | La **métropole est en région A**. Sont en région B : **Guadeloupe, Martinique, Guyane, Saint-Pierre-et-Miquelon**. | T | `buoy` | Arrêté 30/11/2017, annexe I, 2.2 |
| B2 | Sens conventionnel du balisage : **en venant du large vers le port** (ou l'amont). | T | `buoy`, `port` | Arrêté 30/11/2017, annexe I ; Shom ouvrage 3 |
| B3 | Région A, latérale **bâbord** : **rouge**, forme **cylindrique**, voyant cylindre rouge, feu rouge (rythme quelconque sauf 2+1). | T | `buoy`, `port` | Arrêté 30/11/2017 ; planche « La signalisation maritime » |
| B4 | Région A, latérale **tribord** : **verte**, forme **conique**, voyant cône vert pointe en haut, feu vert. | T | `buoy`, `port` | Idem |
| B5 | Région B : **couleurs inversées** (vert à bâbord, rouge à tribord), **formes inchangées** (cylindre à bâbord, cône à tribord). | T | `buoy` | Arrêté 30/11/2017, annexe I, 2.4 |
| B6 | Bifurcation, **chenal préféré à tribord** : marque rouge à bande horizontale verte, cylindrique, feu Fl(2+1) R ; **chenal préféré à bâbord** : verte à bande rouge, conique, Fl(2+1) G. | T | `buoy` | Arrêté 30/11/2017, annexe I |
| B7 | Cardinale **Nord** : noir au-dessus, jaune en dessous ; deux cônes **pointes en haut** ; feu blanc **Q** ou **VQ** continu. | T | `buoy`, `port` | Arrêté 30/11/2017, annexe I, ch. 3 |
| B8 | Cardinale **Est** : noir-jaune-noir ; cônes **base contre base** ; feu blanc **Q(3) 10 s** ou **VQ(3) 5 s**. | T | `buoy`, `port` | Idem |
| B9 | Cardinale **Sud** : jaune au-dessus, noir en dessous ; cônes **pointes en bas** ; feu blanc **Q(6)+LFl 15 s** ou **VQ(6)+LFl 10 s**. | T | `buoy`, `port` | Idem |
| B10 | Cardinale **Ouest** : jaune-noir-jaune ; cônes **pointe contre pointe** ; feu blanc **Q(9) 15 s** ou **VQ(9) 10 s**. | T | `buoy`, `port` | Idem |
| B11 | On passe **du côté indiqué par le nom** de la cardinale (au nord d'une cardinale Nord). Les cardinales sont identiques en régions A et B. | T | `buoy` | Idem |
| B12 | Moyen mnémotechnique : 3, 6, 9 éclats = E, S, O comme 3 h, 6 h, 9 h sur un cadran. | P | `port` | Usage pédagogique |
| B13 | **Danger isolé** : noir à bande(s) horizontale(s) rouge(s), voyant **deux sphères noires**, feu blanc **Fl(2)**. On peut passer tout autour à distance. | T | `buoy`, `port` | Arrêté 30/11/2017, annexe I, ch. 4 |
| B14 | **Eaux saines** : bandes **verticales rouges et blanches**, voyant **une sphère rouge**, feu blanc isophase, à occultations, un éclat long toutes les 10 s, ou Morse « A ». | T | `buoy`, `port` | Idem, ch. 5 |
| B15 | **Marque spéciale** : **jaune**, voyant **croix jaune en X**, feu jaune. Signale une zone ou installation (câble, mouillage, exercices, loisirs). | T | `buoy`, `port` | Idem, ch. 6 |
| B16 | **Danger nouveau** (épave récente non portée sur les cartes) : bandes **verticales bleues et jaunes**, voyant **croix jaune droite (+)**, feu **bleu et jaune alternés**. | T | `buoy` | Arrêté 30/11/2017, annexe I, 7.2–7.3 |

## 6. Plages et bande des 300 m

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| L1 | La limite de la bande des 300 m est balisée par des **bouées sphériques jaunes** (marques spéciales sans voyant), environ tous les **200 m**. | T | `beachLaw`, `beach` | Arrêté 27/03/1991, art. 1–2 et annexe I § 1 |
| L2 | Chenal traversier : bouées jaunes **cylindriques à bâbord** et **coniques à tribord** **en accédant au rivage**. | T | `beachLaw` | Arrêté 27/03/1991, annexe I § 2 |
| L3 | Zones réglementées dans la bande (baignade…) : bouées jaunes **sphériques**. | T | `beachLaw` | Arrêté 27/03/1991, annexe I § 3 |
| L4 | Pictogrammes : figure **blanche sur fond bleu = autorisation** ; figure **noire sur fond blanc bordé et barré de rouge = interdiction**. | T | `beachLaw` | Arrêté 27/03/1991, annexe II § 1 |
| L5 | Vitesse **limitée à 5 nœuds dans la bande des 300 m** : règle posée **par chaque préfet maritime** (Manche–mer du Nord, Atlantique, Méditerranée), identique sur les trois façades, **même sans balisage**. Ce n'est **pas** un texte national unique. | T (3 arrêtés préfectoraux) | `local`, `localAtl`, `localManche` | Premar Atlantique 2018/090 art. 2 ; Premar Manche 41/2018 art. 2 ; Premar Méditerranée 109/2024 art. 2 (les trois : limitation « générale et permanente », non subordonnée au balisage) |
| L6 | La bande des 300 m se mesure **depuis la limite des eaux à l'instant considéré** (elle se déplace avec la marée). | T | `localAtl`, `localManche` | Premar Atlantique 2018/090, art. 1 ; Premar Manche 41/2018, art. 1 |
| L7 | La limite de 5 nœuds ne s'applique pas dans les **chenaux réservés aux sports nautiques de vitesse** (ou zones créées par arrêté). | T | `local`, `localManche` | Premar Méditerranée 109/2024, art. 2.1 ; Manche 41/2018, art. 2 |
| L8 | Méditerranée : l'arrêté de façade en vigueur est le n° **109/2024 du 30/04/2024** (il abroge le 019/2018). Les VNM ne traversent la bande des 300 m que dans les chenaux autorisés, ou perpendiculairement au rivage si rien n'est balisé, à 5 nœuds au plus. | T | `local` | Arrêté 109/2024, art. 2 et 3 |

## 7. Règles de barre et de route (RIPAM / COLREG, décret 77-733)

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| R1 | **Veille** visuelle et auditive permanente par tous les moyens disponibles. | T | `ripam` | Règle 5 |
| R2 | **Vitesse de sécurité** : permet d'agir efficacement pour éviter l'abordage et de s'arrêter sur une distance adaptée (visibilité, trafic, manœuvrabilité, état de la mer…). | T | `ripam` | Règle 6 |
| R3 | **Risque d'abordage** : si le relèvement (compas) d'un navire qui s'approche ne change pas de façon appréciable. Dans le doute, considérer qu'il existe. | T | `ripam` | Règle 7 |
| R4 | Manœuvre pour éviter l'abordage : **franche, faite à temps, assez large** pour être vue ; préférer un changement de cap net. | T | `ripam` | Règle 8 |
| R5 | **Chenal étroit** : naviguer près de sa limite **tribord** ; un navire < 20 m ou à voile ne doit pas gêner un navire qui ne peut naviguer qu'à l'intérieur du chenal. | T | `ripam` | Règle 9 |
| R6 | **Dispositif de séparation du trafic (DST)** : suivre la voie dans le sens général du trafic ; couper **à angle droit** (cap perpendiculaire) ; navire < 20 m et voilier ne gênent pas les navires qui suivent la voie. | T | `ripam` | Règle 10 |
| R7 | **Voiliers entre eux** : amures différentes → **bâbord amures s'écarte** ; mêmes amures → le **navire au vent s'écarte**. | T | `ripam` | Règle 12 |
| R8 | **Rattrapage** : le **rattrapant s'écarte**, quel que soit son type (même un voilier rattrapant un navire à moteur). Est rattrapant celui qui vient de plus de **22,5° sur l'arrière du travers**. | T | `ripam` | Règle 13 |
| R9 | **Navires à moteur face à face** : chacun vient **sur tribord**. | T | `ripam` | Règle 14 |
| R10 | **Navires à moteur en route de croisement** : celui qui voit l'autre **sur son tribord** s'écarte (et évite de couper sa route devant). | T | `ripam` | Règle 15 |
| R11 | Navire **non privilégié** : manœuvre tôt et franchement ; navire **privilégié** : maintient cap et vitesse, mais **doit agir** si l'abordage ne peut plus être évité par l'autre seul. | T | `ripam` | Règles 16 et 17 |
| R12 | Ordre de priorité (règle 18), hors chenal étroit, DST et rattrapage : navire **non maître de sa manœuvre** > **capacité de manœuvre restreinte** > **(tirant d'eau contraignant, à ne pas gêner)** > **en train de pêcher** > **voilier** > **navire à moteur**. | T | `ripam` | Règle 18 |
| R13 | Un navire en train de pêcher (au sens RIPAM : engins qui restreignent sa manœuvre) ; la simple pêche à la traîne d'un plaisancier **n'en fait pas** un navire « en train de pêcher ». | T | `ripam` | Règle 3 d |
| R14 | **Visibilité réduite** : vitesse de sécurité, machines prêtes à manœuvrer ; si un signal de brume est entendu sur l'avant du travers, réduire au minimum de gouverne, voire stopper. | T | `ripam` | Règle 19 |

## 8. Feux et marques (règles 20 à 31)

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| N1 | Feux obligatoires **du coucher au lever du soleil** et par visibilité réduite ; marques **de jour**. | T | `ripam` | Règle 20 |
| N2 | Secteurs : **feu de tête de mât blanc 225°** (de l'avant à 22,5° sur l'arrière du travers de chaque bord) ; **feux de côté 112,5°** chacun (vert tribord, rouge bâbord) ; **feu de poupe blanc 135°** ; feu **visible sur tout l'horizon 360°**. | T | `ripam` | Règle 21 |
| N3 | Navire à moteur en route (< 50 m) : 1 feu de tête de mât + feux de côté + feu de poupe ; ≥ 50 m : **2 feux de tête de mât**, l'arrière plus haut. | T | `ripam` | Règle 23 a |
| N4 | Navire à moteur **< 12 m** : peut remplacer tête de mât + poupe par **un feu blanc visible sur tout l'horizon** + feux de côté. **< 7 m et ≤ 7 nœuds** : un feu blanc tout horizon, avec feux de côté si possible. | T | `ripam` | Règle 23 d |
| N5 | Voilier en route : **feux de côté + feu de poupe** (pas de feu de tête de mât). < 20 m : peut les réunir en un **feu combiné en tête de mât**. < 7 m : à défaut, lampe électrique blanche prête à être montrée. | T | `ripam` | Règle 25 |
| N6 | Voilier qui fait route **au moteur** (voiles établies ou non) = navire à moteur ; de jour : **cône pointe en bas**. | T | `ripam` | Règle 25 e |
| N7 | **Chalutier** : **vert sur blanc** (tout horizon) ; autre navire **en train de pêcher** : **rouge sur blanc** ; marque de jour : **deux cônes pointes réunies**. | T | `ripam` | Règle 26 |
| N8 | **Non maître de sa manœuvre** : **deux feux rouges** superposés tout horizon ; de jour **deux boules noires**. | T | `ripam` | Règle 27 a |
| N9 | **Capacité de manœuvre restreinte** : **rouge-blanc-rouge** superposés ; de jour **boule-bicône (losange)-boule**. | T | `ripam` | Règle 27 b |
| N10 | Navire **à l'ancre** : feu blanc tout horizon à l'avant (et un 2e plus bas à l'arrière si ≥ 50 m) ; de jour **une boule noire**. | T | `ripam` | Règle 30 a |
| N11 | Navire **échoué** : feux de mouillage + **deux feux rouges** superposés ; de jour **trois boules noires**. | T | `ripam` | Règle 30 d |
| N12 | Remorquage : remorqueur de navire à moteur avec **2 feux de tête de mât** (3 si remorque > 200 m) + **feu de remorquage jaune** au-dessus du feu de poupe ; de jour **bicône** si remorque > 200 m. | T | `ripam` | Règle 24 |
| N13 | Navire **handicapé par son tirant d'eau** : peut montrer **trois feux rouges** superposés ou un **cylindre** noir. | T | `ripam` | Règle 28 |
| N14 | Bateau pilote : **blanc sur rouge** tout horizon. | T | `ripam` | Règle 29 |

## 9. Signaux sonores, lumineux, de détresse (règles 32 à 37, annexe IV)

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| S1 | Son **bref** ≈ **1 seconde** ; son **prolongé** : **4 à 6 secondes**. | T | `ripam` | Règle 32 |
| S2 | En vue : **1 bref** = je viens sur tribord ; **2 brefs** = je viens sur bâbord ; **3 brefs** = je bats en arrière (machine arrière). | T | `ripam` | Règle 34 a |
| S3 | Au moins **5 brefs rapides** = doute sur les intentions de l'autre / manœuvre insuffisante. | T | `ripam` | Règle 34 d |
| S4 | Chenal étroit : **2 prolongés + 1 bref** = je compte vous dépasser sur votre tribord ; **2 prolongés + 2 brefs** = sur votre bâbord ; accord : **prolongé-bref-prolongé-bref**. | T | `ripam` | Règle 34 c |
| S5 | Approche d'un coude masquant : **1 prolongé** (réponse : 1 prolongé). | T | `ripam` | Règle 34 e |
| S6 | Brume, navire à moteur **faisant route avec de l'erre** : **1 prolongé** au moins toutes les **2 minutes**. | T | `ripam` | Règle 35 a |
| S7 | Brume, navire à moteur **en route sans erre** : **2 prolongés** au moins toutes les 2 minutes. | T | `ripam` | Règle 35 b |
| S8 | Brume, voilier, non maître, capacité restreinte, en pêche, remorqueur, tirant d'eau : **1 prolongé + 2 brefs** au moins toutes les 2 minutes. | T | `ripam` | Règle 35 c–d |
| S9 | Brume, navire **au mouillage** : **cloche** rapide pendant environ **5 secondes** au moins **toutes les minutes**. | T | `ripam` | Règle 35 g |
| S10 | Navire < 12 m : dispensé des signaux de brume réglementaires mais doit émettre **un autre signal sonore efficace** au moins toutes les 2 minutes. | T | `ripam` | Règle 35 j (numérotation à confirmer selon version) |
| S11 | Signaux de détresse (annexe IV) : **fusées / feux à main rouges**, **signal fumigène orange**, **mouvements lents et répétés des bras tendus de chaque côté**, **SOS**, **MAYDAY** en radiotéléphonie, son continu d'un appareil de brume, pavillons **N C**, carré + boule, flamme à bord, signal ASN de détresse, balise RLS. | T | `ripam`, `port` | Annexe IV ; Shom ouvrage 3, § 2.4 |
| S12 | Matériel côtier obligatoire : **3 feux rouges à main**. | T | `safety` | Division 240, art. 240-2.04, 4° |

## 10. Signaux portuaires et météo (Shom, ouvrage 3, version à jour du 27/11/2024)

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| G1 | Trois feux **rouges à éclats** superposés = **danger grave**, tous les navires s'arrêtent ou se déroutent. | T | `port` | Shom ouvr. 3, § 2.1, message 1 |
| G2 | Trois feux **rouges fixes ou à occultations lentes** = **les navires ne doivent pas passer**. | T | `port` | § 2.1, message 2 |
| G3 | Trois feux **verts** = passage autorisé, **trafic à sens unique**. | T | `port` | § 2.1, message 3 |
| G4 | **Vert, vert, blanc** (de haut en bas) = passage autorisé, **trafic à double sens**. | T | `port` | § 2.1, message 4 |
| G5 | **Vert, blanc, vert** = un navire ne passe **que s'il a reçu une autorisation** spéciale. | T | `port` | § 2.1, message 5 |
| G6 | Un **feu jaune** à gauche du feu supérieur = message d'**exemption** pour les navires qui naviguent **hors du chenal principal**. | T | `port` | § 2.1, remarques |
| G7 | Feux d'avis de **vent fort** pour plaisanciers (de jour seulement, portée théorique 5 M) : **éteint** = vents locaux < force 6 ou pas de prévision de vents ≥ 6 dans les 6 h ; **blanc scintillant discontinu (période 8 s, scintillement de 4 s)** = prévision de vents **supérieurs à force 6** dans les **6 h** ; **blanc scintillant (continu)** = vents locaux **≥ 6**, ou prévision de vents **supérieurs à force 6** dans les **3 h**. Le tableau du Shom ne traite pas à part le cas « force 6 tout juste prévue » : ne pas l'inventer, reprendre ses libellés. | T | `port` | Shom, ouvrage 3, § 2.3.1 (relu le 22/12/2026) |
| G8 | Signaux internationaux d'avis de tempête, jour / nuit : **boule noire** / **blanc sur vert** = vent fort 6–7 Bf ; **cône pointe en haut** / **rouge-rouge** = coup de vent ≥ 8 débutant au **NW** ; **cône pointe en bas** / **blanc-blanc** = **SW** ; **deux cônes pointes en haut** / **rouge sur blanc** = **NE** ; **deux cônes pointes en bas** / **blanc sur rouge** = **SE** ; **croix** / **rouge-vert-rouge** = **ouragan** (12 Bf). Pavillon unique = saute de vent dans le sens des aiguilles d'une montre ; deux pavillons = sens inverse. | T | `port` | § 2.3.2 |

## 11. Sécurité, armement, chef de bord (division 240, édition JORF du 08/06/2026)

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| A1 | Zones d'armement selon la distance **d'un abri** : **basique** jusqu'à **moins de 2 milles** ; **côtier** de **2 à moins de 6 milles** ; **semi-hauturier** de **6 à moins de 60 milles** ; **hauturier** à **60 milles et plus**. | T | `safety` | Div. 240, art. 240-2.01 § 8 (tableau) |
| A2 | **Basique** : un **EIF ≥ 50 N** par personne (ou combinaison néoprène/sèche portée) ; **dispositif lumineux** étanche ≥ 6 h ; **extincteur(s)** ; **moyen d'assèchement** manuel (si non autovideur ou habitable) ; **dispositif de remorquage** ; **ligne de mouillage** (dispenses : < 250 kg et ≤ 4,5 kW, VNM) ; **heures et coefficients de marée** (sauf Méditerranée) ; pavillon national hors eaux territoriales. | T | `safety` | Art. 240-2.03 |
| A3 | **Côtier** = basique + **bouée couronne ou fer à cheval** + **EIF ≥ 100 N** par personne (sauf nageur portant un EIF 50 ou une combinaison adaptée) + **3 feux rouges à main** + **compas magnétique** étanche + **carte(s) marine(s)** officielle(s) à jour + **RIPAM** (ou résumé) + **document décrivant le balisage**. | T | `safety` | Art. 240-2.04 |
| A4 | **Semi-hauturier** ajoute notamment : EIF **150 N**, **VHF fixe**, **radeau de survie**, matériel pour faire le point, livre des feux, journal de bord, réception météo, harnais, trousse de secours, projecteur. | T | `safety` | Art. 240-2.05 |
| A5 | Enfants de **30 kg maximum** : EIF de niveau **100**, quelle que soit la distance d'abri. | T | `safety` | Art. 240-2.01 § 6 |
| A6 | Enfants de **moins d'1 an** non comptés dans le nombre de personnes à bord ; le nombre maximal de personnes et la charge maximale **ne sont jamais dépassés** (plaque constructeur). | T | `safety` | Art. 240-2.01 § 1–2 |
| A7 | **Coupe-circuit** (hors-bord, VNM, s'il existe) : relié au conducteur dès que le moteur tourne ; un **second coupe-circuit** accessible à bord. | T | `safety` | Art. 240-2.01 § 7 (version 2026) |
| A8 | Aucun matériel de sécurité n'est rangé dans le **compartiment moteur**. | T | `safety` | Art. 240-2.01 § 4 |
| A9 | Le **chef de bord** s'assure de l'adéquation de la navigation au bateau, de la présence, du bon état et de l'adaptation du matériel, et de sa mise en œuvre. | T | `safety` | Art. 240-1.03 |
| A10 | Un navire équipé d'une **VHF** reste, si possible, **en veille permanente sur la voie 16**. | T | `safety` | Art. 240-2.07 § 2 |
| A11 | **Annexe** : navigation limitée à **300 m d'un abri**. | T | `safety` | Art. 240-2.01 § 8 |
| A12 | **VNM (scooter des mers)** : au-delà de 2 milles, seulement les VNM **≥ 2 places**, et jamais au-delà de 6 milles. | T | `safety` | Art. 240-2.01 § 8 |
| A13 | Obligation d'**assistance** à toute personne en danger en mer, dans la mesure où cela ne met pas gravement en danger son navire ou les personnes à bord. | T (article non relu, Légifrance inaccessible) | `assistance` | Code des transports, L5262-1 et s. |

## 12. Catégories de conception CE

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| C1 | **A** : vent pouvant dépasser **force 8** et vagues significatives de plus de **4 m** (hors conditions anormales : tempête violente, ouragan, vagues scélérates…). | T | `design`, `designMer` | Directive 2013/53/UE, annexe I.A.1 (transposée) |
| C2 | **B** : jusqu'à **force 8** et vagues significatives jusqu'à **4 m**. | T | `design` | Idem |
| C3 | **C** : jusqu'à **force 6** et vagues jusqu'à **2 m**. | T | `design` | Idem |
| C4 | **D** : jusqu'à **force 4** et vagues significatives jusqu'à **0,3 m**, vagues occasionnelles jusqu'à **0,5 m**. | T | `design` | Idem |
| C5 | Le bateau-école doit être au moins en catégorie **C**, ≥ 5,50 m, moteur > 37 kW, VHF. | T | `practice` | Arrêté 28/09/2007, art. 7 b |

## 13. VHF, détresse, CROSS

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| V1 | **Voie 16** (156,800 MHz) : détresse, urgence, sécurité et appel ; veille. | T | `vhf` | Manuel CRR ANFR, éd. juin 2025 (V16) |
| V2 | **Voie 70** (156,525 MHz) : **réservée à l'ASN** (appel sélectif numérique), **jamais en phonie**. | T | `vhf` | Idem |
| V3 | **MMSI** : identifiant de **9 chiffres** de la station du navire, attribué avec la licence. | T | `vhf`, `license` | Idem |
| V4 | Toute VHF (fixe ou portative, ASN ou non) à bord exige une **licence de station de navire** (ANFR), **gratuite**, valable un an, renouvelée chaque année. | T + O | `vhf`, `license` | Manuel CRR, § 2.1 |
| V5 | Qualification d'opérateur : eaux territoriales françaises → **permis plaisance ou CRR**, sauf **VHF portative non ASN ≤ 6 W** (aucun titre requis) ; hors eaux françaises → **CRR**. | T | `vhf` | Manuel CRR, § 1.3.1 |
| V6 | **MAYDAY** = détresse (danger grave et imminent, aide immédiate) ; **PAN PAN** = urgence ; **SÉCURITÉ** = avis concernant la sécurité de la navigation ou la météo. Chaque mot prononcé **3 fois**. | T | `vhf` | Manuel CRR, procédures |
| V7 | Message de détresse : MAYDAY ×3, ici (nom ×3 / MMSI), MAYDAY + nom, **position**, **nature** de la détresse, **aide** demandée, **nombre de personnes**, autres infos ; « à vous ». | T | `vhf` | Manuel CRR |
| V7b | **MAYDAY RELAY** : un navire **doit** retransmettre une détresse si aucune station côtière ni aucun navire n'en a accusé réception **dans les 5 minutes**, ou s'il ne peut pas joindre la station côtière. | T | `vhf` | Manuel CRR (ANFR), retransmission d'un message de détresse (vérifié le 22/12/2026) |
| V8 | **CROSS** : coordonnent le sauvetage en mer. Métropole : **Gris-Nez, Jobourg, Corsen, Étel, La Garde (Méditerranée)**. | T | `vhf`, `rescue` | Manuel CRR ; ministère |
| V9 | Joindre un CROSS par téléphone : **196** (numéro d'urgence en mer, gratuit). **VHF 16** reste le moyen privilégié à bord. Le **112** est le numéro d'urgence européen général. | T + O | `vhf`, `cross` | Manuel CRR ; site ministère CROSS |
| V10 | Zones SMDSM : **A1** = portée d'une station côtière VHF avec ASN ; **A2** = MF ; **A3** = satellites géostationnaires ; **A4** = régions polaires. | T | `vhf` | Manuel CRR |
| V11 | Alphabet phonétique international : Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu. | T | `vhf` | Manuel CRR |

## 14. Plongée, engins tractés

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| D1 | Pavillon **Alpha** (code international) : **blanc et bleu** à queue d'aronde = « j'ai un plongeur en immersion ; tenez-vous à distance et réduisez votre vitesse ». | T | `port` | Code international des signaux ; Shom ouvr. 3 |
| D2 | Plongeur isolé : **pavillon rouge à diagonale blanche** (en Manche et en Atlantique, aussi « croix de Saint-André » blanche) ; hissé sur une bouée (exigence explicite de l'arrêté Manche). Le navire support de plongée arbore les marques du RIPAM (pavillon Alpha). | T | `local`, `localManche`, `localAtl` | Méd. 109/2024 art. 6 ; Manche 41/2018 art. 4 ; Atl. 2018/090 art. 3-4 |
| D3 | Distance de sécurité autour d'une marque de plongée : **100 m**. **Manche et Atlantique** : navigation **interdite** dans ce rayon. **Méditerranée** : vitesse réduite autant que possible et **au plus 5 nœuds** dans ce rayon. Règle commune à enseigner : **s'écarter d'au moins 100 m**. | T | `localManche`, `localAtl`, `local` | Manche 41/2018 art. 4 ; Atl. 2018/090 art. 3-4 ; Méd. 109/2024 art. 6 |
| D4 | Ski nautique et engins tractés : **deux personnes** à bord du bateau tracteur (l'une pilote, l'autre surveille et peut larguer) ; en Méditerranée, l'observateur a au moins **16 ans** ; pratique **de jour**, **hors de la bande des 300 m** (transit par les chenaux) ; personnes tractées avec **EIF** ; le bateau doit pouvoir **embarquer toutes les personnes tractées** ; flamme orange fluorescente de 2 m (Méditerranée). | T | `local`, `localAtl` | Méd. 109/2024 art. 4 ; Atl. 2018/090 art. 3-3 |

## 15. Météo

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| M1 | Échelle de **Beaufort** (vent moyen) : 0 calme < 1 nd ; 1 très légère brise 1–3 ; 2 légère brise 4–6 ; 3 petite brise 7–10 ; 4 jolie brise 11–16 ; 5 bonne brise 17–21 ; 6 **vent frais** 22–27 ; 7 **grand frais** 28–33 ; 8 **coup de vent** 34–40 ; 9 fort coup de vent 41–47 ; 10 tempête 48–55 ; 11 violente tempête 56–63 ; 12 **ouragan** ≥ 64. | T | `weatherGuide`, `beaufort` | Météo-France, Guide marine (oct. 2022), tableau Beaufort |
| M2 | Bulletin **côte** : jusqu'à **20 milles** des côtes. **BMS-côte** (bulletin météorologique spécial) émis dès que le vent observé ou prévu atteint **force 7** (avis de grand frais) ; **BMS-large** dès force 8. | T | `weatherGuide`, `weather` | Guide marine Météo-France, § bulletins de sécurité et glossaire |
| M3 | Les vitesses Beaufort sont des **vents moyens** ; les **rafales** peuvent être **40 à 50 %** plus fortes. 1 nœud = 1,852 km/h. | T | `weatherGuide` | Guide marine, note du tableau Beaufort |
| M4 | **État de la mer** (échelle Douglas, hauteur des vagues) : 0 calme ; 1 ridée 0–0,1 m ; 2 belle 0,1–0,5 m ; 3 peu agitée 0,5–1,25 m ; 4 agitée 1,25–2,5 m ; 5 forte 2,5–4 m ; 6 très forte 4–6 m ; 7 grosse 6–9 m ; 8 très grosse 9–14 m ; 9 énorme > 14 m. | T | `weatherGuide` | Guide marine, tableau état de la mer |
| M5 | **Visibilité** dans les bulletins : bonne > 5 milles ; moyenne 2 à 5 ; mauvaise 0,5 à 2 ; très mauvaise / brume < 0,5 mille. | T | `weatherGuide` | Guide marine, tableau visibilité |
| M6 | En mer, les CROSS diffusent les bulletins et BMS sur VHF après annonce sur le **canal 16** (horaires et canaux selon la zone). | T | `weatherGuide`, `vhf` | Guide marine, diffusion VHF (horaires 2022, à revérifier avant d'en faire une question) |

## 16. Cartes et marées

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| T1 | Le **zéro hydrographique** (zéro des cartes) est en France une estimation du niveau des **plus basses mers astronomiques**. Les **sondes** des cartes et les **hauteurs de marée** des annuaires sont comptées depuis ce même niveau : hauteur d'eau = sonde + hauteur de marée. | T | `zeroHydro`, `cards` | Shom, REFMAR « Références de hauteur » |
| T2 | **Règle des douzièmes** (marée semi-diurne, ~6 h) : l'eau monte ou descend de **1/12, 2/12, 3/12, 3/12, 2/12, 1/12** du marnage à chaque heure. Méthode **approchée**, inscrite au programme de l'**extension hauturière** (art. 4.2) ; en côtier, à présenter comme approfondissement. | T (hauturière) / P (côtier) | `program`, `tides` | Arrêté 28/09/2007, art. 4.2 |
| T3 | **Coefficient de marée** : de **20** (marnage minimal) à **120** (marnage maximal) ; **45** = mortes-eaux moyennes ; **95** = vives-eaux moyennes (références Shom). « 70 = marée moyenne » est un usage courant non vérifié dans une source Shom. | T (20, 45, 95, 120) / ? (70) | `tides`, `zeroHydro` | Shom (fiches marnage et constantes harmoniques) |
| T4b | **Marnage** = différence de hauteur entre pleine mer et basse mer consécutives. **Vive-eau** = forte marée (coefficients élevés) ; **morte-eau** = faible marée. | P | `tides` | Vocabulaire Shom |
| T4 | La division 240 impose (zone basique et au-delà) un moyen de connaître **heures et coefficients de marée**, **sauf en Méditerranée**. | T | `safety` | Art. 240-2.03, 7° |

## 17. Environnement et pêche

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| V-1 | Le produit de la pêche de loisir est réservé à la **consommation exclusive** du pêcheur et de sa famille : **vente interdite**, ainsi que colportage, exposition et achat en connaissance de cause. | T | `fishingLaw` | Code rural et de la pêche maritime, art. R921-83 |
| V-2 | La pêche de loisir respecte les mêmes **tailles minimales** que les professionnels (ou plus strictes) ; un poisson trop petit est **remis à l'eau**. Tailles : arrêté du 26/10/2012. | T | `fishingLaw`, `fishing` | CRPM R921-84 ; page ministère |
| V-3 | **Marquage** des captures : couper la **partie inférieure de la nageoire caudale** (espèces concernées listées par arrêté ; la page ministère le présente comme obligation générale du pêcheur). | T / ? (liste d'espèces) | `fishing` | Page ministère MAJ 30/09/2026 |
| V-4 | Pêche sous-marine : **fusil-harpon interdit avant 16 ans** (texte) ; **pas d'équipement respiratoire** (bouteille), **pas de nuit**, pas de foyer lumineux, se signaler par une bouée et un pavillon (page ministère). | T (16 ans) / O (le reste) | `fishingLaw`, `fishing` | CRPM R921-90 ; page ministère |
| V-4b | À bord d'un bateau de plaisance, engins limités : notamment **12 hameçons au maximum** pour l'ensemble des lignes (un leurre = un hameçon), 2 palangres de 30 hameçons, 2 casiers, 1 foëne, 1 épuisette ; moulinets électriques : 3 au plus, 800 W chacun. | T | `fishingLaw` | CRPM R921-88 et R921-89 |
| V-4c | Depuis le **12 février 2026**, les pêcheurs de loisir de **16 ans et plus** visant des espèces listées doivent s'**enregistrer** (application RecFishing, valable 12 mois) et **déclarer chaque jour** leurs captures d'espèces sensibles. | O (page officielle) | `fishing`, `fishingFlyer` | Page ministère MAJ 30/09/2026 ; arrêté du 07/11/2025 modifié |
| V-5 | Navires de plaisance équipés de **toilettes** et construits après le **1er janvier 2008** : doivent avoir un dispositif de **stockage ou de traitement des eaux noires** pour accéder aux ports, zones de mouillage et d'équipements légers. | T (rédaction exacte non relue) | `sewage` | Code du tourisme, L341-13-1 (loi 2006-1772) |
| V-6 | **Antifouling** : n'utiliser que des peintures autorisées ; **caréner sur une aire équipée** (pas sur la plage ni à flot). | O | `environment` | Brochure écogestes du ministère |
| V-7 | Rejeter en mer des substances nuisibles à la faune et la flore est un délit (jusqu'à 100 000 € d'amende) ; garder ses **déchets** à bord et les déposer au port. | T | `environment` | Code de l'environnement, L218-73 ; brochure écogestes |

## 18. Alcool et comportement (à manier avec prudence)

| # | Fait | Sûreté | Source | Référence |
| --- | --- | --- | --- | --- |
| K1 | Le **décret n° 2026-434** (JO du 4 juin 2026, en vigueur le 5 juin selon la presse) crée des contraventions de **4e classe** d'**ivresse manifeste** et de **défaut de maîtrise** à la conduite d'un navire de plaisance à moteur, avec possible suspension du permis. | ? (texte non lu, presse concordante sur l'existence) | `alcool` | Décret 2026-434 |
| K2 | **Seuils d'alcoolémie en mer** (0,5 ou 0,8 g/l) : les sources de presse se **contredisent**. Ne rédiger **aucune question chiffrée** sur un taux. Message pédagogique sûr : « pas d'alcool pour qui conduit le bateau ; le chef de bord reste responsable de son équipage ». | ? | `alcool`, `reform2027` | — |

## 19. Formulations à éviter dans les questions

- « La vitesse est limitée à 5 nœuds par la loi » : dire « par les arrêtés des préfets maritimes, sur toutes les côtes de métropole ».
- « 20 secondes par question » comme règle officielle : c'est une information d'opérateur (SGS).
- « Le permis côtier est limité au jour » : faux (c'était l'ancienne carte mer).
- « Les écluses ne sont pas au programme côtier » : faux (14e rubrique de l'article 1.2).
- « Le zéro des cartes est le niveau moyen de la mer » : faux (≈ plus basses mers astronomiques).
- Confondre la **croix en X** (marque spéciale) et la **croix droite +** (danger nouveau).
- Inverser bâbord / tribord dans le **chenal traversier** : bouées cylindriques à bâbord **en accédant au rivage**, donc en venant du large.
- « Un pêcheur de moins de 20 m peut montrer un panier » : disposition **absente** de la règle 26 en vigueur (texte consolidé du décret 77-733) ; ne pas l'enseigner.
- « Le rattrapage prime sur toutes les règles » : la règle 13 a) prime sur les règles des **sections I et II** (conduite des navires), pas sur tout le RIPAM.
- « Le privilégié doit s'arrêter / le non-privilégié doit s'arrêter » : le RIPAM demande de **s'écarter** (ralentir, stopper, battre en arrière ou changer de cap), la manœuvre est au choix pourvu qu'elle soit franche et précoce (règles 8 et 16).
- Définition de l'**abri** : elle figure dans la **division 240** (art. 240-1.02, IV, 2 : « mouillant, atterrissant ou accostant et en repartir sans assistance », en tenant compte des conditions du moment) ; le décret permis emploie le mot sans le définir.
- « Tout voilier se conduit sans permis en mer » : vrai pour un **bateau à voile** au sens du décret ; un voilier dont le rapport surface de voilure / masse est inférieur au coefficient fixé par arrêté est juridiquement un **bateau à moteur** (décret 2007-1167, art. 1 b). Rester général à l'examen.

---

**Version 2 du 21/12/2026.** Restent incertains : K1–K2 (alcool), V-3 (liste des espèces à marquer), V-5 (rédaction exacte de L341-13-1), T3 (« 70 »), M6 (horaires de diffusion), toute la réforme du 01/04/2027 (aucun texte publié). Voir `docs/REGLEMENTATION.md`, § Incertitudes.

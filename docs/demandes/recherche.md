# Demandes de la mission Recherche (Mission 1)

21/12/2026. Ces points sortent de mon périmètre d'écriture : je les signale au chef de projet pour arbitrage ou pour la mission concernée.

## Pour le chef de projet (arbitrage)

1. **Module du thème `ecluses`** (rubrique 14 du programme officiel : « Règles de passage des écluses »). Les écluses **sont bien au programme côtier** (arrêté du 28/09/2007, art. 1.2). Aucun module de `docs/ARCHITECTURE.md` ne les couvre naturellement. J'ai mis provisoirement `modules: ['cartes']` dans `programme.js`. Proposition : une courte leçon dans **`loisirs`** (« Ports, écluses et bassins à flot ») ou dans **`route`**. Contenu minimal envisagé (à valider point par point sur les sources `lock` et `lockNotice` avant rédaction) : attendre l'ouverture et le signal ; respecter les feux d'entrée (rouge = interdit, vert = autorisé) et les consignes de l'éclusier (VHF ou signaux) ; entrer à faible vitesse ; amarrer avant et arrière en gardant du mou à la descente, en reprenant à la montée ; moteur stoppé une fois amarré si demandé ; gilets portés. Je n'ai **pas trouvé de texte maritime national unique** sur le passage des écluses de port : les consignes détaillées relèvent du règlement de chaque port. Les questions doivent rester générales.
2. **Nouveaux thèmes dans `programme.js`** : `environnement-milieu` (rubrique 11) et `aides-numeriques` (rubrique 13, valeur pour la réforme du 01/04/2027). Le moteur adaptatif et l'examen blanc doivent les accepter (ils ont un `poidsExamen` faible). Chaque thème porte aussi un champ **`rubrique`** (1 à 14) : utile pour afficher la couverture du programme officiel, à ignorer sinon.
3. **Réforme du 1er avril 2027** : annoncée le 26/11/2026 sans texte publié. Je recommande un **contrôle de veille début mars 2027** (Légifrance + page du ministère) et, d'ici là, de ne rien présenter comme « nouveau format officiel ».
4. **Option eaux intérieures** : voir le paragraphe d'arbitrage dans `docs/REGLEMENTATION.md`, § 1.

## Pour la mission Visuels

5. `pavillon/alpha` : pavillon A du code international : **moitié blanche côté mât (guindant), moitié bleue à queue d'aronde (battant)**. La règle 27 e) exige une réplique **rigide** d'au moins **1 m** de haut. Ne pas le confondre avec le pavillon **rouge à diagonale blanche**, qui signale un **plongeur isolé** sur sa bouée : il est, lui aussi, reconnu par les arrêtés des préfets maritimes (voir `docs/faits-cles.md`, D2). Ce sont deux visuels distincts.
6. `signaux/meteo-nuit` (si le module Signaux le demande) : signaux de tempête du Shom, ouvrage 3, § 2 : détails dans `docs/faits-cles.md`, section 10 (G1–G8), à reproduire exactement.
7. `feux/*` : **aucun panier** à dessiner pour les pêcheurs (voir `docs/revue-reglementaire.md`, anomalie 1).

## Pour la mission Pédagogie

8. Corrections à reporter : `docs/revue-reglementaire.md` (14 anomalies, dont 2 à corriger avant publication).
9. Pour toute affirmation chiffrée, utiliser `docs/faits-cles.md` et la section 19 « Formulations à éviter ».

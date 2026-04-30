# Dashboard d'activité des magistrats

Ce repo contient ma proposition pour le test technique.
L'idée était simple : partir d'une logique de calcul qui posait probléme, la corriger proprement, puis afficher le résultat dans une interface claire.

## Ce que fait l'application

On choisit une période, puis l'app affiche :

- les affectations des magistrats,
- les stats principales (magistrats, catégories, charge globale),
- la charge moyenne ETP/jour par catégorie.

Il y a deux écrans :

- **INPUT** : vision compléte (toutes périodes),
- **RESULT** : vision filtrée sur la période sélectionnée.

## Comment lancer le projet

```bash
npm install
npm start
```

Ensuite ouvre : `http://localhost:4200`

## Comment lancer les tests

```bash
npm test
```

## Ce que j'ai corrigé cété logique

Le coeur du sujet était la fonction de calcul de charge moyenne.
J'ai refait la logique pour qu'elle soit fiable sur les cas réels :

- prise en compte correcte de l'intersection entre affectation et période,
- gestion propre des affectations hors période,
- agrégation par catégorie plus lisible,
- protection contre les divisions foireuses,
- erreur explicite quand la période est invalide (`end < start`).

## Tests unitaires (ce que j'ai voulu sécuriser)

Les tests couvrent les cas qui cassent le plus souvent ce type de calcul :

- aucune donnée,
- affectation hors période,
- période invalide,
- agrégation multi-catégories,
- cas nominal.

Le fichier principal est :
`src/app/core/domain/compute-average-load-by-category.spec.ts`

## Hypothéses que j'ai prises

- Le calcul se fait sur des **jours ouvrés** (lundi -> vendredi).
- Les données sont mockées localement (pas d'API dans cette version).
- Une période invalide est une erreur métier, pas un cas silencieux.

## Pourquoi cette architecture

J'ai séparé le projet pour garder le code lisible :

- `core/domain` : fonctions métier pures,
- `core/services` : orchestration des données,
- `features/dashboard` : composants et pages.

Le but est de pouvoir tester la logique sans dépendre de l'UI.

## Ce que j'améliorerais ensuite

- gérer les jours fériés dans le calcul,
- brancher une API réelle,
- ajouter encore des tests sur les services,
- optimiser le bundle initial,
- permettre le choix de langue utilisateur.

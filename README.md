# Dashboard d'activit� des magistrats

Ce repo contient ma proposition pour le test technique.
L'id�e �tait simple : partir d'une logique de calcul qui posait probl�me, la corriger proprement, puis afficher le r�sultat dans une interface claire.

## Ce que fait l'application

On choisit une p�riode, puis l'app affiche :

- les affectations des magistrats,
- les stats principales (magistrats, cat�gories, charge globale),
- la charge moyenne ETP/jour par cat�gorie.

Il y a deux �crans :

- **INPUT** : vision compl�te (toutes p�riodes),
- **RESULT** : vision filtr�e sur la p�riode s�lectionn�e.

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

## Ce que j'ai corrig� c�t� logique

Le coeur du sujet �tait la fonction de calcul de charge moyenne.
J'ai refait la logique pour qu'elle soit fiable sur les cas r�els :

- prise en compte correcte de l'intersection entre affectation et p�riode,
- gestion propre des affectations hors p�riode,
- agr�gation par cat�gorie plus lisible,
- protection contre les divisions foireuses,
- erreur explicite quand la p�riode est invalide (`end < start`).

## Tests unitaires (ce que j'ai voulu s�curiser)

Les tests couvrent les cas qui cassent le plus souvent ce type de calcul :

- aucune donn�e,
- affectation hors p�riode,
- p�riode invalide,
- agr�gation multi-cat�gories,
- cas nominal.

Le fichier principal est :
`src/app/core/domain/compute-average-load-by-category.spec.ts`

## Hypoth�ses que j'ai prises

- Le calcul se fait sur des **jours ouvr�s** (lundi -> vendredi).
- Les donn�es sont mock�es localement (pas d'API dans cette version).
- Une p�riode invalide est une erreur m�tier, pas un cas silencieux.

## Pourquoi cette architecture

J'ai s�par� le projet pour garder le code lisible :

- `core/domain` : fonctions m�tier pures,
- `core/services` : orchestration des donn�es,
- `features/dashboard` : composants et pages.

Le but est de pouvoir tester la logique sans d�pendre de l'UI.

## Ce que j'am�liorerais ensuite

- g�rer les jours f�ri�s dans le calcul,
- brancher une API r�elle,
- ajouter encore des tests sur les services,
- optimiser le bundle initial,
- permettre le choix de langue utilisateur.

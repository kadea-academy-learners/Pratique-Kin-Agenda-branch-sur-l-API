# Kin Agenda — pratique du J5 : l'API, les formulaires et l'état partagé

Module 8 · Semaine 22 · Jour 5 · Pratique sur le J3 et le J4

Le routage, le style, les composants et les affichages sont prêts.
Ton travail porte **uniquement** sur ce que tu as vu au J3 et au J4 :
charger des données depuis une API, envoyer un formulaire, partager un état entre les pages.
Cherche les commentaires `ÉTAPE` dans le code : ils te montrent où intervenir.

## Démarrer : deux terminaux

```bash
node -v            # 22.22 ou plus
npm install
```

| Terminal 1 : l'API | Terminal 2 : l'application |
| --- | --- |
| `npm run api` → http://localhost:3000 | `npm run dev` → http://localhost:5173 |

- Ouvre http://localhost:3000/evenements dans le navigateur : c'est ton API.
- Les données sont dans `db.json`. Chaque `POST` y écrit pour de vrai.
- Pour revenir aux 8 événements de départ : arrête l'API, lance `npm run api:reset`, puis relance `npm run api`.

## Les fichiers

```
db.json                          les données de l'API (json-server)
src/
├── api.js                       ÉTAPES 2, 4 et 6
├── main.jsx                     ÉTAPE 7
├── outils.js                    prêt : catégories, jours, filtre, format du prix
├── contexte/
│   ├── MesSortiesContext.js     ÉTAPE 7
│   ├── MesSortiesProvider.jsx   ÉTAPE 7
│   └── useMesSorties.js         ÉTAPE 7
├── components/
│   ├── BoutonParticiper.jsx     ÉTAPE 8
│   ├── EnTete.jsx               ÉTAPE 8
│   ├── Chargement.jsx           prêt
│   ├── MessageErreur.jsx        prêt (bouton « Réessayer » si on lui passe onReessayer)
│   └── …                        prêts
└── pages/
    ├── Accueil.jsx              ÉTAPE 3
    ├── DetailEvenement.jsx      ÉTAPE 4
    ├── Proposer.jsx             ÉTAPES 5 et 6
    └── MesSorties.jsx           ÉTAPE 8
```

Le guide détaillé, étape par étape, est dans le brief de la pratique sur Canvas.

## Vérifier avant de rendre

```bash
npm run lint
npm run build
```

Au départ, `npm run lint` affiche des avertissements « declared but never used » :
ce sont les fonctions et les états que tu dois encore utiliser. Ils doivent tous avoir disparu à la fin.
Aucun message rouge ou jaune dans la console du navigateur (sauf les erreurs réseau que tu provoques volontairement en arrêtant l'API).
Dans ce README, indique le niveau atteint.

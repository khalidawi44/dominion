# Dominion Empire

Jeu de grande stratégie en temps réel, en appli web installable sur iPhone et Android.
Trois cartes aux noms réels (Europe 1914, Monde 1914, Balkans 1914), mode solo contre l'IA.

## Contenu

- `index.html` : le jeu complet (moteur, IA, interface)
- `tools/` : génération des cartes (`maps.json`) à partir des données Natural Earth (paquet `world-atlas`)
- `manifest.webmanifest`, `sw.js`, `icon.svg` : installation sur l'écran d'accueil et mode hors ligne
- `maps.json`, `icons/` : cartes et icônes déjà générées, servies telles quelles par GitHub Pages (branche `main`, racine)

## Lancer en local

```
npx serve .
```

Pour régénérer les cartes après une modification de `tools/data.js` :

```
npm install
npm run maps
```

## Installer sur un téléphone

- iPhone : ouvrir l'adresse du jeu dans Safari, Partager, « Sur l'écran d'accueil »
- Android : ouvrir dans Chrome, menu, « Installer l'application »

## Suite prévue

Toutes les actions du joueur passent par l'objet `CMD` dans `index.html` : c'est le point d'entrée pour brancher un serveur multijoueur.

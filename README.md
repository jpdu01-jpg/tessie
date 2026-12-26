# Tessie et les os magiques

Un jeu de plateforme en 3D, à jouer dans le navigateur : https://jpdu01-jpg.github.io/tessie/

Tessie court après les os. Une friandise la fait aller plus vite. Un os magique la change en loup : elle mange les sangliers et les loups s'enfuient. Eliott surgit parfois pour lui faire la fête, au risque de la faire tomber.

Sept niveaux (le dernier sur la banquise, avec de la glace glissante et des ours blancs), 5 vies pour toute la partie, deux balles cachées par niveau.

## Commandes

- Clavier : flèches ou ZQSD pour courir, Espace pour sauter, Échap pour la pause, M pour le son
- Tactile : joystick à gauche, saut à droite
- Manette : stick gauche pour courir, A, B, X ou Y pour sauter

## Classement

Le nom est demandé au début de la partie et le score part tout seul à la fin. La base ne contient que le nom choisi, le score, la date et un numéro d'appareil aléatoire. Le serveur est partagé avec [Gravel Noël](https://github.com/jpdu01-jpg/gravel-noel) (`serveur/worker.js`), dans une table séparée.

## Fabrication

Le jeu tient dans `index.html`. Les sources sont dans `src/` ; `cd src && python3 build.py` le reconstruit.

Décors, personnages, niveaux, musique et bruitages sont originaux. Le rendu 3D utilise three.js (licence MIT) et la police Nunito Sans (licence OFL).

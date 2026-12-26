# Tessie et les os magiques

Un jeu de plateforme en 3D, à jouer dans le navigateur : https://jpdu01-jpg.github.io/tessie/

Tessie court après les os. Une friandise la fait aller plus vite. Un os magique la change en loup : elle mange les sangliers et les loups s'enfuient. Eliott surgit parfois pour lui faire la fête, au risque de la faire tomber. Un sifflet d'or, un par niveau à partir du deuxième, l'appelle à la rescousse : il court avec Tessie et dévore ses adversaires pendant 15 secondes. Dans le canyon et la vallée des volcans, un vautour pique sur Tessie ; il vire mal, il faut zigzaguer.

Huit niveaux (dont une banquise glissante gardée par des ours blancs, puis une vallée de volcans en éruption avec des coulées de lave à sauter), 5 vies pour toute la partie, deux balles cachées par niveau.

Un joueur qui a terminé un niveau peut ensuite le refaire seul, avec 5 vies. Le classement garde son meilleur score.

## Commandes

- Clavier : flèches ou ZQSD pour courir, Espace pour sauter, Échap pour la pause, M pour le son
- Tactile : joystick à gauche, saut à droite
- Manette : stick gauche pour courir, A, B, X ou Y pour sauter

## Classement

Le nom est demandé au début de la partie et le score part tout seul à la fin. La base ne contient que le nom choisi, le score, la date et un numéro d'appareil aléatoire. Le serveur est partagé avec [Gravel Noël](https://github.com/jpdu01-jpg/gravel-noel) (`serveur/worker.js`), dans une table séparée.

## Fabrication

La fourrure de Tessie et d'Eliott est faite de couches transparentes empilées (« shell texturing ») ; le jeu en dessine moins sur téléphone, et encore moins si l'appareil est lent.

Le jeu tient dans `index.html`. Les sources sont dans `src/` ; `cd src && python3 build.py` le reconstruit. `JEU=neo python3 build.py` construit la version [Neo et les os magiques](https://jpdu01-jpg.github.io/neo/), avec Neo le colley et Mokka le chat (`src/neo.js`).

Décors, personnages, niveaux, musique et bruitages sont originaux. Le rendu 3D utilise three.js (licence MIT) et la police Nunito Sans (licence OFL).

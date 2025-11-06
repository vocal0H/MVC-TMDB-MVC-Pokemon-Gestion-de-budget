
// app.js

// on importe le controller ds app.js

/* Il écoute quand la page est entièrement chargée (DOMContentLoaded)

   Puis, il appelle, demarre le contrôleur, en lançant MovieController.init()
*/

// Démarrer l’app

// 🧠 C’est comme le chef d’orchestre qui donne le signal de départ




import { MovieController } from './controller.js';

// Attends que le HTML soit entièrement chargé,puis exécute ce code
window.addEventListener('DOMContentLoaded', () => {
  MovieController.init();                                          // init est une fonction qui démarre le controller
});

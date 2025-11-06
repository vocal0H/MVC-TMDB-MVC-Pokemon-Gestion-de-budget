// model.js



/* ➡️   C’est une méthode asynchrone (elle retourne une promesse) qui :

        Appelle fetchPopularMovies() (fonction du service)    
*/




/* Appelle le fetch (du service)

   Reçoit les données de l’API

   Peut éventuellement les transformer, les filtrer, ou simplement LES RETOURNER
*/





import { fetchPopularMovies } from './service.js';        //   ➡️  importes une fonction depuis service.js , elle, s’occupe de faire l'appel HTTP vers l'API TMDb
  //   on crée et on exporte un objet appelé MovieModel
export const MovieModel = {                              
  // en resumé cette fonction 📦 récupère les films via le service, puis les renvoie
  async getPopularMovies() {                              //   fonction asynchrone chercher les films populaires,
    const movies = await fetchPopularMovies();            //   attend que les données arrivent (await), appelle le fetch (du service)
    return movies;                                        //   retourne les films,  le résultat (la liste des films) est stocké dans la variable movies              
  },






  //_______________________________________________________________________________________________________________________________

  /// 
  saveFavorite(movieId) {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    if (!favorites.includes(movieId)) {
      favorites.push(movieId);
      localStorage.setItem('favorites', JSON.stringify(favorites));
    }
  },

  // 🔍 (facultatif) Lire les favoris
  getFavorites() {
    return JSON.parse(localStorage.getItem('favorites')) || [];
  },

  // ❌ Supprimer un favori
  removeFavorite(movieId) {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const updated = favorites.filter(id => id !== movieId);
    localStorage.setItem('favorites', JSON.stringify(updated));
  }
  
};




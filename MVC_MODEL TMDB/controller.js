import { MovieModel } from './model.js';
import { renderMovieGallery, renderFavoritesList } from './component.js';

let allMovies = [];

export const MovieController = {
  async init() {
    allMovies = await MovieModel.getPopularMovies();
    renderMovieGallery(allMovies);
    this.updateFavoritesList();
  },


  // add

  addFavorite(movieId) {
    MovieModel.saveFavorite(movieId);
    this.updateFavoritesList();
  },
// remove
  removeFavorite(movieId) {
    MovieModel.removeFavorite(movieId);
    this.updateFavoritesList();
  },

  // update

  updateFavoritesList() {
    const favoriteIds = MovieModel.getFavorites();
    const favoriteMovies = allMovies.filter(movie => favoriteIds.includes(movie.id));
    renderFavoritesList(favoriteMovies);
  }
};

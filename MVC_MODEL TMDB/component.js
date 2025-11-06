import { MovieController } from './controller.js';
import { MovieModel } from './model.js';





export function renderMovieGallery(movies) {
  const gallery = document.getElementById('gallery');
  gallery.innerHTML = '';

  const favorites = MovieModel.getFavorites();

  movies.forEach(movie => {
    const movieCard = document.createElement('div');
    movieCard.classList.add('movie-card');

    const isFavorite = favorites.includes(movie.id);

    movieCard.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" />
      <div class="movie-title">${movie.title}</div>
      <button class="favorite-btn" data-id="${movie.id}">
        ${isFavorite ? '➕ ' : '➖'}
      </button>
    `;

    gallery.appendChild(movieCard);
  });

  // Ajoute un événement à chaque bouton favoris
  document.querySelectorAll('.favorite-btn').forEach(button => {
    button.addEventListener('click', (event) => {
      const movieId = parseInt(event.target.dataset.id);
      const isFav = MovieModel.getFavorites().includes(movieId);

      if (isFav) {
        MovieController.removeFavorite(movieId);
      } else {
        MovieController.addFavorite(movieId);
      }

      // Met à jour la galerie et la liste des favoris
      renderMovieGallery(movies);
    });
  });
}






export function renderFavoritesList(favoritesMovies) {
  const favList = document.getElementById('favorites-list');
  favList.innerHTML = '';

  if (favoritesMovies.length === 0) {
    favList.innerHTML = `<p>Aucun film favori pour l'instant.</p>`;
    return;
  }

  favoritesMovies.forEach(movie => {
    const favCard = document.createElement('div');
    favCard.classList.add('movie-card');


    favCard.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}" alt="${movie.title}" />
      <div>${movie.title}</div>
    `;
    favList.appendChild(favCard);
  });
}

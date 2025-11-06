// https://www.themoviedb.org/settings/api
// https://developer.themoviedb.org/reference/getting-started
// first i generate mi api key, then i put it into the credential, i get the code beneath ^^



const token = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NjgzZTVlMjJlZjdmZDBkNjgyZDkyYzBlODdlNzU2NiIsIm5iZiI6MTczOTI2OTM1NS4wMTIsInN1YiI6IjY3YWIyNGViNmViMzZkMGRhZDliYTE2MSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.DRWmN0zqA1fHbiOipui77HSq0cSIez0Mbu6deyjVK40';


// Fonction 1

function testerTMDbAuth() {
  const url = 'https://api.themoviedb.org/3/authentication';
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${token}`
    }
  };

  fetch(url, options)
    .then(response => response.json())
    .then(data => console.log('Réponse TMDb:', data))
    .catch(error => console.error('Erreur TMDb:', error));
}

// Fonction 2 Galerie de films populaires

async function fetchMovies() {
  const url = 'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1';

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();
    showMovies(data.results);
  } catch (error) {
    console.error('Erreur lors du chargement des films:', error);
  }
}


// Fonction 3

function showMovies(movies) {
  const gallery = document.getElementById('gallery');
  gallery.innerHTML = '';

  movies.forEach(movie => {
    const movieCard = document.createElement('div');
    movieCard.classList.add('movie-card');

    movieCard.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
      <div class="movie-title">${movie.title}</div>
    `;

    gallery.appendChild(movieCard);
  });
}

// Lancer au chargement de la page
window.addEventListener('DOMContentLoaded', () => {
  fetchMovies();
});

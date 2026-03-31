const apiKey = "YOUR_OMDB_API_KEY"; // replace with your key
const searchInput = document.getElementById('search');
const moviesContainer = document.getElementById('movies-container');

async function fetchMovies(query) {
  const response = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`);
  const data = await response.json();
  displayMovies(data.Search || []);
}

function displayMovies(movies) {
  moviesContainer.innerHTML = movies.map(movie => `
    <div class="movie-card">
      <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/180x270?text=No+Image'}" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
    </div>
  `).join('');
}

// Search when user types
searchInput.addEventListener('input', (e) => {
  const query = e.target.value.trim();
  if(query.length > 2) fetchMovies(query);
});
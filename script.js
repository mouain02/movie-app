// Hardcoded movie data
const movies = [
  {
    title: "The Shawshank Redemption",
    year: 1994,
    poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg"
  },
  {
    title: "Inception",
    year: 2010,
    poster: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg"
  },
  {
    title: "The Dark Knight",
    year: 2008,
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  },
  {
    title: "Interstellar",
    year: 2014,
    poster: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"
  },
  {
    title: "Parasite",
    year: 2019,
    poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"
  },
  {
    title: "The Matrix",
    year: 1999,
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg"
  }
];



// Select DOM elements
const movieContainer = document.getElementById("movieContainer");
const searchInput = document.getElementById("searchInput");

// Function to display movies as cards
function displayMovies(moviesList) {
  if (moviesList.length === 0) {
    movieContainer.innerHTML = `<p class="error">No movies found. Try another search!</p>`;
    return;
  }

  movieContainer.innerHTML = moviesList
    .map(
      (movie) => `
      <div class="movie-card">
        <img src="${movie.poster}" alt="${movie.title}">
        <h3>${movie.title}</h3>
        <p>${movie.year}</p>
      </div>
    `
    )
    .join("");
}

// Search functionality
searchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = movies.filter(movie =>
    movie.title.toLowerCase().includes(query)
  );
  displayMovies(filtered);
});

// Display all movies on page load
displayMovies(movies);

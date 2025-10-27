import React, { useState, useEffect } from "react";

const API_KEY = "383e691d"; // your OMDB API key
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

const MovieApp = ({ showFavorites }) => {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [message, setMessage] = useState(""); // ✅ message state

  // Fetch movies from OMDB API
  const fetchMovies = async (query = "popular") => {
    const response = await fetch(`${API_URL}&s=${query}`);
    const data = await response.json();
    if (data.Search) setMovies(data.Search);
    else setMovies([]);
  };

  useEffect(() => {
    if (!showFavorites) {
      fetchMovies();
    }
  }, [showFavorites]);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (movie) => {
    if (!favorites.find((fav) => fav.imdbID === movie.imdbID)) {
      setFavorites([...favorites, movie]);
      showTempMessage("✅ Added to favorites!");
    } else {
      showTempMessage("⚠️ Already in favorites!");
    }
  };

  const removeFromFavorites = (id) => {
    const updated = favorites.filter((fav) => fav.imdbID !== id);
    setFavorites(updated);
    showTempMessage("❌ Removed from favorites!");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMovies(searchTerm);
  };

  // ✅ Temporary message popup
  const showTempMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2000); // disappears after 2s
  };

  const moviesToDisplay = showFavorites ? favorites : movies;

  return (
    <div className="movie-app">
      {!showFavorites && (
        <form className="search-box" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      )}

      {/* ✅ Animated reaction message */}
      {message && <div className="message-popup">{message}</div>}

      <h2>{showFavorites ? "Favorite Movies" : "All Movies"}</h2>

      {moviesToDisplay.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "30px" }}>
          {showFavorites
            ? "You haven’t added any favorite movies yet!"
            : "No movies found for your search."}
        </p>
      ) : (
        <div className="movie-grid">
          {moviesToDisplay.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x450?text=No+Image"
                }
                alt={movie.Title}
              />
              <h3>{movie.Title}</h3>
              <p>{movie.Year}</p>
              {showFavorites ? (
                <button onClick={() => removeFromFavorites(movie.imdbID)}>
                  Remove from Favorites
                </button>
              ) : (
                <button onClick={() => addToFavorites(movie)}>
                  Add to Favorites
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {showFavorites && (
        <button className="back-btn" onClick={() => (window.location.href = "/")}>
          Back to Home
        </button>
      )}
    </div>
  );
};

export default MovieApp;

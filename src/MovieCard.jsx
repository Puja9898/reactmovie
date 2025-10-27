import React from "react";

export default function MovieCard({
  movie,
  isFavorite,
  onAddFavorite,
  onRemoveFavorite,
}) {
  return (
    <div className="movie-card">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : ""}
        alt={movie.Title}
      />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>

      {!isFavorite ? (
        <button onClick={() => onAddFavorite(movie)}>⭐ Add to Favorites</button>
      ) : (
        <button
          style={{ background: "#ff4747" }}
          onClick={() => onRemoveFavorite(movie)}
        >
          ❌ Remove
        </button>
      )}
    </div>
  );
}

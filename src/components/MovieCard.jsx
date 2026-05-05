export default function MovieCard({ movie }) {
  const openGoogle = () => {
    window.open(
      `https://www.google.com/search?q=${movie.title}`,
      "_blank"
    );
  };

  return (
    <div className="movie-card" onClick={openGoogle}>
      <img src={movie.poster} alt={movie.title} />
      <div className="movie-info">
        <h4>{movie.title}</h4>
        <p>{movie.genres.join(" • ")}</p>
        <span>⭐ {movie.rating}</span>
      </div>
    </div>
  );
}


import MovieCard from "./MovieCard";

export default function Trending({ movies }) {
  return (
    <div className="trending-section">
      <h2 className="trending-title">🔥 Trending Today</h2>

      <div className="trending-row">
        {movies.map((movie) => (
          <div className="trending-card" key={movie.id}>
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
}




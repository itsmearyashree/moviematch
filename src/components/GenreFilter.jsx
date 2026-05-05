const genres = ["All", "Drama", "Fantasy", "Sci-Fi", "K-Drama"];

export default function GenreFilter({ selected, setSelected }) {
  return (
    <div className="genre-filter">
      {genres.map((g) => (
        <button
          key={g}
          className={selected === g ? "active" : ""}
          onClick={() => setSelected(g)}
        >
          {g}
        </button>
      ))}
    </div>
  );
}


export default function SearchBar({ search, setSearch }) {
  return (
    <input
      className="search-bar"
      placeholder="Search movies..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}


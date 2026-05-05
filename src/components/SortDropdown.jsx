export default function SortDropdown({ sort, setSort }) {
  return (
    <select
      className="sort"
      value={sort}
      onChange={(e) => setSort(e.target.value)}
    >
      <option value="">Sort By</option>
      <option value="rating">Rating (High → Low)</option>
      <option value="az">A–Z</option>
      <option value="za">Z–A</option>
    </select>
  );
}


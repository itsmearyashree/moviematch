import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import SortDropdown from "./components/SortDropdown";
import MovieGrid from "./components/MovieGrid";
import Trending from "./components/Trending";
import movies from "./data/movies";

export default function App() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("");

  const trendingMovies = movies.filter((m) => m.rating >= 8.5);

  let filtered = movies.filter((m) => {
    const s = m.title.toLowerCase().includes(search.toLowerCase());
    const g = genre === "All" || m.genres.includes(genre);
    return s && g;
  });

  if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  if (sort === "az") filtered.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "za") filtered.sort((a, b) => b.title.localeCompare(a.title));

  return (
    <>
      <Header />

      <div className="app">
       <Trending movies={trendingMovies} />
        <SearchBar search={search} setSearch={setSearch} />
        <SortDropdown sort={sort} setSort={setSort} />
        <GenreFilter selected={genre} setSelected={setGenre} />
        <MovieGrid movies={filtered} />
        
      </div>
    </>
  );
}

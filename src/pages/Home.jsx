import { useState } from "react";
import moviesData from "../data/movies";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import MovieList from "../components/MovieList";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  const filteredMovies = moviesData.filter((movie) => {
    const matchSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchGenre =
      selectedGenre === "All" ||
      movie.genre.includes(selectedGenre);

    return matchSearch && matchGenre;
  });

  return (
    <>
      <SearchBar search={search} setSearch={setSearch} />
      <GenreFilter
        selectedGenre={selectedGenre}
        setSelectedGenre={setSelectedGenre}
      />
      <MovieList movies={filteredMovies} />
    </>
  );
}

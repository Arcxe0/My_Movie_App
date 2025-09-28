import { useState, useEffect, useContext } from "react";
import { AppContext } from "../context/AppContext";
import MovieList from "../components/MovieList";
import FilterBar from "../components/FilterBar";

const Home = () => {
  const { state } = useContext(AppContext);
  const { filters } = state;

  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const performSearch = async (pageToFetch = 1, append = false) => {
    if (!searchTerm) {
      setMovies(null);
      setError("");
      setHasMore(false);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const apiKey = import.meta.env.VITE_OMDB_API_KEY;
      const yearParam = filters.year ? `&y=${filters.year}` : "";
      const typeParam = filters.type ? `&type=${filters.type}` : "";
      const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(
        searchTerm
      )}${yearParam}${typeParam}&page=${pageToFetch}`;

      console.log("Fetching URL:", url);

      const resp = await fetch(url);
      const data = await resp.json();

      console.log("Response:", data);

      if (data.Response === "True") {
        if (append) {
          setMovies((prev) => [...(prev || []), ...data.Search]);
        } else {
          setMovies(data.Search);
        }
        const total = parseInt(data.totalResults, 10) || 0;
        setHasMore(pageToFetch * 10 < total);
      } else {
        setMovies([]);
        setError(data.Error || "No movies found.");
        setHasMore(false);
      }
    } catch (err) {
      console.error("Network error:", err);
      setError("Network error. Try again.");
      setMovies([]);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setPage(1);
    performSearch(1, false);
  };

  const loadMore = () => {
    const next = page + 1;
    setPage(next);
    performSearch(next, true);
  };

  useEffect(() => {
    if (searchTerm) {
      setPage(1);
      performSearch(1, false);
    }
  }, [filters]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div>
      <h1>Search for a movie…</h1>

      <div>
        <input
          type="text"
          placeholder="Enter movie title"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <FilterBar />

      {loading && <p>Loading…</p>}

      {!loading && error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && movies !== null && <MovieList movies={movies} />}

      {!loading && movies !== null && movies.length === 0 && !error && (
        <p>No movies found.</p>
      )}

      {!loading && hasMore && (
        <button onClick={loadMore} style={{ margin: "1rem 0" }}>
          Load More
        </button>
      )}
    </div>
  );
};

export default Home;

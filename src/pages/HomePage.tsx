import type { IMovie } from "../lib/types/IMovie";
import MovieCard from "../components/MovieCard";
import { useState, type FormEvent, useEffect } from "react";
import "../css/HomePage.css";
import { searchMovies, getPopularMovies } from "../services/api";

function HomePage() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        console.log("trying");
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.error(err);
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (loading || !searchQuery.trim()) return;
    setLoading(true);
    try {
      const searchResults = await searchMovies(searchQuery)
      setMovies(searchResults);
      setError(null);
    } catch (err) {
      setError("Failed to search movies...");
      console.error(err);
    }
    finally {
      setLoading(false);
    }
    
  };

  return (
    <div className="home">
      <form className="searchForm" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for movies..."
          className="searchInput"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="searchButton">
          Search
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="moviesGrid">
          {movies.map(
            (movie: IMovie) => (
                <MovieCard {...movie} key={movie.id} />
              )
          )}
        </div>
      )}
    </div>
  );
}

export default HomePage;

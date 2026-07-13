import { useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "../components/MovieCard";

const SearchPage = () => {
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q");

  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!query) return;

    const fetchSearchResults = async () => {
      try {
        setIsLoading(true);

        const response = await axios.get(
          `http://13.50.94.251:5000/api/search?q=${encodeURIComponent(query)}`,
        );

        setMovies(response.data.results);    

      } catch (error) {
        console.error("Search failed:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  return (
    <div className="min-h-screen bg-[#181818] text-white px-8 py-28">
      <h1 className="text-4xl font-bold">
        Results for <span className="text-red-600">"{query}"</span>
      </h1>

      <p className="text-gray-400 mt-2 mb-8">
        {movies.length} {movies.length === 1 ? "movie" : "movies"} found
      </p>

      {isLoading ? (
        <p className="text-gray-400">Loading...</p>
      ) : movies.length === 0 ? (
        <p className="text-gray-400">No movies found.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchPage;

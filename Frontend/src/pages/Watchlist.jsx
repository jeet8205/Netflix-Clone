import { useEffect, useState } from "react";
import { useAuthStore } from "../store/authStore";
import MovieCard from "../components/MovieCard";

const Watchlist = () => {
  const { user, removeFromWatchlist } = useAuthStore();
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1ZTRiMDI1MTNmYjdhMzc2ZDJjNmUyMGQyMGQxMGVhMyIsIm5iZiI6MTc4MzE3MjU4NS44MjMsInN1YiI6IjZhNDkwZGU5Zjc4NzExNGE2NzU4Mjg4YiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.aIgkFNRVQFlV7H0xV6MIo_MKoentZ9BGkFsGjpW75bQ",
    },
  };

  const fetchMovie = async (movieId) => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}?language=en-US`,
      options,
    );

    const movie = await response.json();

    return movie;
  };

  useEffect(() => {
    if (!user) {
      return;
    }
    if (user.watchlist.length === 0) {
      setMovies([]);
      setIsLoading(false);
      return;
    }

    const fetchWatchlistMovies = async () => {
      try {
        const moviePromises = user.watchlist.map((movieId) =>
          fetchMovie(movieId),
        );
        const movies = await Promise.all(moviePromises);
        console.log("movies", movies);

        setMovies(movies);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching watchlist movies:", error);
        setIsLoading(false);
      }
    };

    fetchWatchlistMovies();
  }, [user]);

  const handleRemove = async (movieId) => {
    try {
      await removeFromWatchlist(movieId);

      setMovies((prev) => prev.filter((movie) => movie.id !== movieId));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#181818] text-white p-8">
      <h1 className="text-2xl font-bold mb-8">My Watchlist</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onRemove={handleRemove} />
        ))}
      </div>
    </div>
  );
};

export default Watchlist;

import { useEffect, useState } from "react";
import { Link } from "react-router";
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
      setMovies([]);
      setIsLoading(false);
      return;
    }

    if (user.watchlist.length === 0) {
      setMovies([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const fetchWatchlistMovies = async () => {
      try {
        const moviePromises = user.watchlist.map((movieId) =>
          fetchMovie(movieId),
        );

        const movies = await Promise.all(moviePromises);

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

  console.log("Watchlist user:", user);

  return (
    <div className="min-h-screen bg-[#181818] text-white p-8">
      <h1 className="text-2xl font-bold mb-8">My Watchlist</h1>

      {isLoading ? (
        <div className="flex justify-center items-center h-[50vh]">
          <p className="text-gray-400 text-lg">Loading...</p>
        </div>
      ) : !user ? (
        <div className="flex flex-col justify-center items-center h-[50vh]">
          <h2 className="text-3xl font-semibold mb-4">
            Sign in to view your watchlist
          </h2>

          <p className="text-gray-400 mb-6">
            Save your favourite movies and access them anytime.
          </p>

          <Link
            to="/signin"
            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded font-semibold transition"
          >
            Sign In
          </Link>
        </div>
      ) : movies.length === 0 ? (
        <div className="flex flex-col justify-center items-center h-[50vh]">
          <h2 className="text-3xl font-semibold mb-4">
            Your watchlist is empty
          </h2>

          <p className="text-gray-400">
            Start adding movies to your watchlist.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onRemove={handleRemove} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;

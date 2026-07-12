import React from "react";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { Play, Heart, Check } from "lucide-react";
import { useAuthStore } from "../store/authStore";

const Moviepage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [trailerKey, setTrailerKey] = useState(null);

  const { user, addToWatchlist } = useAuthStore();

  const isWatchlisted = user?.watchlist?.includes(movie?.id?.toString());

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1ZTRiMDI1MTNmYjdhMzc2ZDJjNmUyMGQyMGQxMGVhMyIsIm5iZiI6MTc4MzE3MjU4NS44MjMsInN1YiI6IjZhNDkwZGU5Zjc4NzExNGE2NzU4Mjg4YiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.aIgkFNRVQFlV7H0xV6MIo_MKoentZ9BGkFsGjpW75bQ",
    },
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, options)
      .then((res) => res.json())
      .then((res) => setMovie(res))
      .catch((err) => console.error(err));

    fetch(
      `https://api.themoviedb.org/3/movie/${id}/recommendations?language=en-US&page=1`,
      options,
    )
      .then((res) => res.json())
      .then((res) => setRecommendations(res.results || []))
      .catch((err) => console.error(err));

    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options,
    )
      .then((res) => res.json())
      .then((res) => {
        const trailer = res.results?.find(
          (vid) => vid.site === "YouTube" && vid.type === "Trailer",
        );
        setTrailerKey(trailer?.key || null);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!movie) {
    return (
      <div className="text-white h-[480px] flex items-center justify-center bg-gray-900 rounded-2xl">
        Loading...
      </div>
    );
  }

  // button style classes for Watch Now and Add to Watchlist

  const watchlistButtonClass = isWatchlisted
    ? "bg-gray-600 border border-gray-300 cursor-not-allowed"
    : "bg-gray-700 border border-gray-300 hover:bg-gray-600  cursor-pointer ";

  const watchlistButtonText = isWatchlisted ? "Added" : "Add to Watchlist";

  const watchlistIcon = isWatchlisted ? (
    <Check className="w-5 h-5 " />
  ) : (
    <Heart className="w-5 h-5  text-red-500" />
  );

  const buttonBaseClass =
    "flex items-center justify-center gap-2 py-3 px-5 rounded-full text-white text-sm md:text-base transition-all";

  return (
    <div className="min-h-screen bg-[#181818] text-white">
      <div
        className="relative h-[60vh] flex items-end"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent"></div>

        <div className="relative z-10 flex items-end p-8 gap-8">
          <img
            src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
            className="rounded-lg shadow-lg w-48 hidden md:block"
          />
          <div>
            <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
            <div className="flex items-center gap-4 mb-2">
              <span>⭐ {movie.vote_average?.toFixed(1)}</span>
              <span>{movie.release_date}</span>
              <span>{movie.runtime} min</span>
            </div>
            <div className="flex gap-2 ">
              {movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="bg-gray-800 px-3 py-1 rounded-full text-sm"
                >
                  {genre.name}
                </span>
              ))}
            </div>
            <p className="max-w-2xl text-gray-200 mt-2 ">{movie.overview}</p>

            <div className="flex gap-10 mt-4">
              <Link
                to={`https://www.youtube.com/watch?v=${trailerKey}`}
                target="_blank"
              >
                <button
                  className={`${buttonBaseClass} bg-[#E50914] hover:bg-red-700`}
                >
                  <Play className="mr-2 w-4 h-5 md:w-5 md:h-5" /> Watch Now
                </button>
              </Link>
              <button
                onClick={() => addToWatchlist(movie.id)}
                disabled={isWatchlisted}
                className={`${buttonBaseClass} ${watchlistButtonClass}`}
              >
                {watchlistIcon}
                {watchlistButtonText}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="p-8">
        <h2 className="text-2xl font-semibold mb-4">Details</h2>
        <div className="bg-[#232323] rounded-lg shadow-lg p-6 flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <ul className="text-gray-300 space-y-3">
              <li>
                <span className="font-semibold text-white">Status:</span>
                <span className="ml-2">{movie.status}</span>
              </li>
              <li>
                <span className="font-semibold text-white">Release Date:</span>
                <span className="ml-2">{movie.release_date}</span>
              </li>
              <li>
                <span className="font-semibold text-white">
                  Original Language:
                </span>
                <span className="ml-2">
                  {movie.original_language?.toUpperCase()}
                </span>
              </li>
              <li>
                <span className="font-semibold text-white">Budget:</span>
                <span className="ml-2">
                  {movie.budget ? `$${movie.budget.toLocaleString()}` : "N/A"}
                </span>
              </li>
              <li>
                <span className="font-semibold text-white">Revenue:</span>
                <span className="ml-2">
                  {movie.revenue ? `$${movie.revenue.toLocaleString()}` : "N/A"}
                </span>
              </li>
              <li>
                <span className="font-semibold text-white">
                  Production Comapanies:
                </span>
                <span className="ml-2">
                  {movie.production_companies &&
                  movie.production_companies.length > 0
                    ? movie.production_companies
                        .map((company) => company.name)
                        .join(",  ")
                    : "N/A"}
                </span>
              </li>
              <li>
                <span className="font-semibold text-white">
                  Spoken Languages:
                </span>
                <span className="ml-2">
                  {movie.spoken_languages && movie.spoken_languages.length > 0
                    ? movie.spoken_languages
                        .map((language) => language.english_name)
                        .join(",  ")
                    : "N/A"}
                </span>
              </li>
            </ul>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-white mb-2">Tagline</h3>
            <p className="italic text-gray-400 mb-6">
              {movie.tagline || "N/A"}
            </p>
            <h3 className="font-semibold text-white mb-2">Overview</h3>
            <p className=" text-gray-300 ">{movie.overview || "N/A"}</p>
          </div>
        </div>
      </div>

      {recommendations.length > 0 && (
        <div className="p-8">
          <h2 className="text-2xl font-semibold mb-4">
            {" "}
            You might also like...
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {recommendations.slice(0, 10).map((rec) => (
              <div
                key={rec.id}
                className="bg-[#232323] rounded-lg overflow-hidden hover:scale-105 transition"
              >
                <Link to={`/movie/${rec.id}`}>
                  <img
                    src={`https://image.tmdb.org/t/p/w500/${rec.poster_path}`}
                    alt=""
                    className="w-full h-48 object-cover "
                  />
                  <div className="p-2">
                    <h3 className="text-sm font-semibold">{rec.title}</h3>
                    <span className="text-sm text-gray-400">
                      {rec.release_date?.slice(0, 4)}
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Moviepage;

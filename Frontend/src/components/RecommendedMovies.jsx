import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router";

const RecommendedMovies = ({ movieTitles }) => {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1ZTRiMDI1MTNmYjdhMzc2ZDJjNmUyMGQyMGQxMGVhMyIsIm5iZiI6MTc4MzE3MjU4NS44MjMsInN1YiI6IjZhNDkwZGU5Zjc4NzExNGE2NzU4Mjg4YiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.aIgkFNRVQFlV7H0xV6MIo_MKoentZ9BGkFsGjpW75bQ",
    },
  };

  const [movies, setMovies] = useState([]);
  const [Loading, setLoading] = useState(true);

  const fetchMovie = async (title) => {
    const encodedTitle = encodeURIComponent(title);
    const url = `https://api.themoviedb.org/3/search/movie?query=${encodedTitle}&include_adult=false&language=en-US&page=1`;

    try {
      const res = await fetch(url, options);
      const data = await res.json();
      return data.results?.[0] || null;
    } catch (error) {
      console.log("Error fetching movie:", error);
      return null;
    }
  };

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      const results = await Promise.all(
        movieTitles.map((title) => fetchMovie(title)),
      );

      setMovies(results.filter(Boolean));
      setLoading(false);
    };

    if (movieTitles.length) {
      loadMovies();
    }
  }, [movieTitles]);

  if (Loading) {
    return <p>Loading...</p>;
  }

  console.log(movies);

  return (
  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">{movies.map(movie =>(
    <Link
          to={`/movie/${movie.id}`}
          key={movie.id}
          className="bg-[#232323] rounded-lg overflow-hidden"
        >
          {movie.poster_path ? (
            <img
              src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
              className="w-full h-48 object-cover"
            />
          ) : (
            <>No Image</>
          )}

          <div className="p-2">
            <h3 className="text-sm font-semibold text-white truncate">
              {movie.title}
            </h3>
            <p className="text-xs text-gray-400">
              {movie.release_date ? movie.release_date.slice(0, 4) : "N/A"}
            </p>
          </div>
        </Link>
  ))} 
  </div>
  );
};

export default RecommendedMovies;

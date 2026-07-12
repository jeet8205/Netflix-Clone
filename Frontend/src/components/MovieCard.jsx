import { Link } from "react-router";
import { Trash2 } from "lucide-react";

const MovieCard = ({ movie, onRemove }) => {
  return (
    <div className="group">
      <Link
        to={`/movie/${movie.id}`}
        className="block overflow-hidden rounded-lg bg-[#232323] hover:scale-105 transition-transform duration-300"
      >
        <img
          src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-64 object-cover"
        />

        <div className="p-3">
          <h3
            className="text-white text-base font-semibold truncate"
            title={movie.title}
          >
            {movie.title}
          </h3>

          <div className="flex justify-between items-center mt-2">
            <span className="text-yellow-400 text-sm font-medium">
              ⭐ {movie.vote_average.toFixed(1)}
            </span>

            <span className="text-gray-400 text-sm">
              {movie.release_date?.split("-")[0]}
            </span>
          </div>
        </div>
      </Link>

      {onRemove && (
        <div className="flex justify-center mt-2">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onRemove(movie.id);
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-red-500 hover:bg-red-600 hover:text-white transition-all duration-300 cursor-pointer text-sm"
          >
            <Trash2 size={16} />
            Remove
          </button>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
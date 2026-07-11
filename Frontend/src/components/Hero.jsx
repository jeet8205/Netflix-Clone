import { Bookmark, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
const Hero = () => {
  const [movie, setMovie] = useState(null);
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1ZTRiMDI1MTNmYjdhMzc2ZDJjNmUyMGQyMGQxMGVhMyIsIm5iZiI6MTc4MzE3MjU4NS44MjMsInN1YiI6IjZhNDkwZGU5Zjc4NzExNGE2NzU4Mjg4YiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.aIgkFNRVQFlV7H0xV6MIo_MKoentZ9BGkFsGjpW75bQ",
    },
  };

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1",
      options,
    )
      .then((res) => res.json())
      .then((res) => {
        if (res.results && res.results.length > 0) {
          setMovie(res.results[1]);
          const randomIndex = Math.floor(Math.random() * res.results.length);
          setMovie(res.results[randomIndex]);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  if (!movie) {
    return (
      <div className="text-white h-[480px] flex items-center justify-center bg-gray-900 rounded-2xl">
        Loading...
      </div>
    );
  }
  return (
    <div className="text-white relative">
      <img
        src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`}
        alt="bg-img"
        className="w-full rounded-2xl h-[480px] object-center object-cover"
      />

      <div className="flex space-x-2 md:space-x-4 absolute bottom-3 left-4 md:bottom-8 md:left-10 font-medium">
        <button className="flex justify-center items-center bg-white hover:bg-gray-200 text-[#e50914] py-3 px-4 rounded-full cursor-pointer text-sm md:text-base">
          <Bookmark className="mr-2 w-4 h-5 md:w-5 md:h-5"/>
          Save for Later
        </button>
        <Link to={`/movie/${movie.id}`}>
        <button className="flex justify-center items-center bg-[#e50914] text-white py-3 px-4 rounded-full cursor-pointer text-sm md:text-base">
          <Play className="mr-2 w-4 h-5 md:w-5 md:h-5"/> Watch Now
        </button>
        </Link>
      </div>
    </div>
  );
};

export default Hero;

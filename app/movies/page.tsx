import MovieCard, { Movie } from "@/components/custom/movies/movieCard";

const Page = async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/discover/movie?api_key=${process.env.MOVIE_DB_API_KEY}&primary_release_year=2025&with_original_language=en&sort_by=popularity.desc`,
  );

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  const data = await res.json();
  const movies = data.results as Movie[];
  return (
    <div className=" w-full h-full min-h-screen ">
      <div className=" w-full h-full p-8 mt-20">
        <h1 className=" text-5xl pb-5 font-semibold">Movies</h1>
        <div className=" w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-12 items-center">
          {movies.map((m, i) => (
            <MovieCard key={i} movie={m} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;

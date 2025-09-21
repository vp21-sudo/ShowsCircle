import { Movie } from "@/components/custom/movies/movieCard";
import { ListHorizontal } from "@/components/custom/movies/movies-horizontal";

const Page = async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/discover/movie?api_key=${process.env.MOVIE_DB_API_KEY}&primary_release_year=2025&with_original_language=en&sort_by=popularity.desc`,
  );

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  const data = await res.json();
  const movies = data.results as Movie[];

  const showsRes = await fetch(
    `https://api.themoviedb.org/3/discover/tv?api_key=${process.env.MOVIE_DB_API_KEY}&primary_release_year=2025&with_original_language=en&sort_by=popularity.desc`,
  );
  if (!showsRes.ok) {
    throw new Error("Failed to fetch data");
  }

  const showData = await showsRes.json();
  const shows = showData.results as Movie[];
  return (
    <div className=" w-screen h-screen flex flex-col justify-start items-start mt-20 p-4 overflow-hidden gap-10">
      {/*<h1 className=" text-5xl pb-5 font-semibold">My Space</h1>*/}
      <div>
        <ListHorizontal sectionName="Movies Watched" movies={movies} />
      </div>
      <div>
        <ListHorizontal sectionName="Shows Watched" movies={shows} />
      </div>
    </div>
  );
};

export default Page;

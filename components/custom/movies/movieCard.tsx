import { Card, CardContent } from "@/components/ui/card";
import { Bookmark, Check, Heart, Share2 } from "lucide-react";
import Image from "next/image";

export type Movie = {
  title: string;
  overview: string;
  poster_path: string;
  release_date?: string;
};

const MovieCard = ({ movie }: { movie: Movie }) => {
  return (
    <div className=" flex justify-center items-center">
      <Card className="w-60 h-96 relative overflow-hidden group cursor-pointer rounded-xl shadow-lg p-0">
        {/* Poster */}
        <Image
          src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
          alt="poster"
          width={600}
          height={600}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay */}
        <CardContent className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 backdrop-blur-xl">
          <div className=" w-full flex flex-col justify-center items-start">
            <div className=" w-full">
              <h3 className="font-bold text-lg">{movie.title}</h3>
              {movie.release_date && (
                <p className="text-xs mt-2 opacity-80">
                  {movie.release_date.split("-")[0]}
                </p>
              )}

              <p className=" w-full text-xs mt-2 text-wrap line-clamp-5">
                {movie.overview}
              </p>
            </div>

            {/* Actions */}
            <div className=" w-full flex justify-between items-start mt-4">
              <Bookmark className="cursor-pointer" /> {/* Watchlist */}
              <Check className="cursor-pointer" /> {/* Watched */}
              <Heart className="cursor-pointer" /> {/* Like */}
              <Share2 className="cursor-pointer" /> {/* Share */}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MovieCard;

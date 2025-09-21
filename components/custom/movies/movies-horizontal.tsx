"use client";
import { useRef } from "react";
import MovieCard, { Movie } from "./movieCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

type props = {
  sectionName: string;
  movies: Movie[];
};

const ListHorizontal = ({ sectionName, movies }: props) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -500,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 500,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full">
      {/* Control buttons */}
      <div className=" w-full flex justify-between items-end mb-4 pe-12">
        <div>
          <h1 className=" text-4xl pt-5 font-semibold">{sectionName}</h1>
        </div>
        <div className=" h-full flex justify-end items-end">
          <Button
            onClick={scrollLeft}
            variant={"secondary"}
            className=" rounded-full"
          >
            <ChevronLeft size={20} />
          </Button>
          <Button
            onClick={scrollRight}
            variant={"secondary"}
            className="rounded-full"
          >
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>

      {/* Scrollable container */}
      <div
        ref={scrollRef}
        className="w-screen overflow-x-scroll overflow-y-hidden pe-8"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <div className="flex gap-4" style={{ width: "max-content" }}>
          {movies.map((m, i) => (
            <div key={i} style={{ flexShrink: 0 }}>
              <MovieCard movie={m} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export { ListHorizontal };

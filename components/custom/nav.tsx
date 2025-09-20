"use client";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TopNav = () => {
  const tabs = [
    { id: "home", label: "Home", path: "/" },
    { id: "movies", label: "Movies", path: "/movies" },
    { id: "shows", label: "Shows", path: "/shows" },
    { id: "myspace", label: "My Space", path: "/myspace" },
  ];

  const pathName = usePathname();

  return (
    <div className=" fixed top-0 z-50 w-full flex justify-between px-12 items-center p-2 bg-slate-50 h-fit">
      <div className=" hidden md:flex justify-center items-center pe-12">
        <Image
          src={"/shows-circle-full.png"}
          alt="logo"
          width={1024}
          height={1024}
          className=" h-20 w-40 object-contain "
        />
      </div>
      <div className="flex gap-4 w-fit">
        {tabs.map((t) => {
          const isActive = pathName === t.path;

          return (
            <Link
              href={t.path}
              key={t.id}
              className="relative p-2.5 text-slate-950"
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 border-2 border-purple-300 rounded-xl"
                  transition={{
                    type: "spring",
                    duration: 0.6,
                  }}
                />
              )}

              <span className="relative z-10 font-bold text-xs md:text-xl">
                {t.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export { TopNav };

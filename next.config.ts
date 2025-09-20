import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        port: "", // Optional: The port if it's not the default for the protocol
        pathname: "/t/p/**",
      },
    ],
  },
};

export default nextConfig;

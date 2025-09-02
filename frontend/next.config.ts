import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.google.com',
      },
      // {
      //   protocol: 'http',
      //   hostname: 'localhost:7000/uploads/',
      // },
      {
        protocol: 'https',
        hostname: 'www.elsalmon.info',
      },
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;

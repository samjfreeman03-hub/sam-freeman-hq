import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/flair/marketing/next-gen", destination: "/flair/college", permanent: true },
      { source: "/flair/marketing/flair-marketing", destination: "/flair/marketing", permanent: true },
      { source: "/flair/campuslink", destination: "/flair/college/campuslink", permanent: true },
      { source: "/flair/special-projects", destination: "/flair/other-projects", permanent: true },
      { source: "/flair/special-projects/concierge", destination: "/flair/concierge", permanent: true },
      { source: "/flair/pallet-wholesale", destination: "/pallet-wholesale", permanent: true },
      { source: "/flair/special-projects/wholesale", destination: "/pallet-wholesale", permanent: true },
      { source: "/flair/special-projects/price-errors", destination: "/flair/other-projects/price-errors", permanent: true },
    ];
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/walk-in-cooler/escape-tricks", destination: "/walk-in-cooler/escape-trick-or-treaters-indianapolis", permanent: true },
      { source: "/walk-in-cooler/thanksgiving-2026", destination: "/walk-in-cooler/thanksgiving-dinner-indianapolis-2026", permanent: true },
    ];
  },
};

export default nextConfig;

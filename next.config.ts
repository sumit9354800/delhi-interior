import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 420, 640, 828, 1080, 1280, 1600, 1920],
    qualities: [68, 75],
  },
  experimental: { optimizePackageImports: ["framer-motion", "lucide-react"] },
};

export default config;

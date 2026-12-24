import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // ۳۰ روز کش تصاویر برای سرعت لود برق‌آسا
  },
};

export default nextConfig;
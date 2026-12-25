import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // בדיקה מהטלפון ברשת הביתית בזמן פיתוח
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Widths the photos are actually drawn at (cards, carousel, hero), instead of the long default list.
    deviceSizes: [640, 828, 1080],
    imageSizes: [64, 96, 128, 192, 256, 384, 512],
    // Optimized files are kept for a month. The photos are imported statically (src/lib/images.ts),
    // so a replaced photo gets a new address and is never served stale.
    minimumCacheTTL: 2678400,
  },
  // Basic security headers (18/12/2026). No Content-Security-Policy on purpose:
  // it could block analytics or embeds, and needs its own check.
  async headers() {
    return [
      {
        // Photos and videos served straight from /public (video files and their posters, the
        // social-share image): let the browser keep them for a week instead of re-checking on
        // every visit. Matches only media files inside these two folders, never a page.
        // Not "immutable": the file names carry no hash, so a file replaced under the same
        // name has to be able to reach returning visitors.
        source: "/:dir(images|video)/:file(.+\\.(?:webp|png|jpg|jpeg|avif|mp4|webm))",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=()" },
        ],
      },
    ];
  },
};

export default nextConfig;

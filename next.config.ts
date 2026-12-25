import { withBotId } from "botid/next/config";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Figure (src/components/Figure.tsx) looks in public/images at render time to
  // decide between a real photo and its placeholder. Trace the folder so that
  // check still works on Vercel, where public/ otherwise only lives on the CDN.
  outputFileTracingIncludes: {
    "/*": ["./public/images/**/*"],
  },
  images: {
    // Fewer steps than the default, and none above the size of the originals:
    // each size is generated on first request, so fewer sizes means more
    // visitors get one that is already there.
    deviceSizes: [480, 640, 828, 1080, 1440, 1920],
    imageSizes: [96, 192, 288, 384],
    // AVIF looks the same at roughly two thirds of the size. Browsers that do
    // not know it get WebP.
    formats: ["image/avif", "image/webp"],
    // 60 for photos on the page, 75 for the enlarged view (Gallery.tsx).
    qualities: [60, 75],
    // Keep generated images for 31 days instead of 4 hours. With few visitors
    // almost everyone would otherwise wait for a fresh one. Replacing a file
    // under the same name still works: a new deployment picks it up.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  async headers() {
    return [
      {
        // Returning visitors see photos straight from the browser cache; it
        // checks for a newer version in the background.
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=2592000",
          },
        ],
      },
    ];
  },
};

// Routes the bot check for the forms through our own domain, see
// src/instrumentation-client.ts.
export default withBotId(nextConfig);

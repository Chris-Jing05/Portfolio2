import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root (avoids picking up lockfiles in parent folders).
  outputFileTracingRoot: process.cwd(),
  images: {
    // Allow local SVG placeholders to be served through next/image.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    // YouTube thumbnails for videos in src/data/gallery.ts
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
  async redirects() {
    return [
      { source: "/design", destination: "/ui-ux", permanent: true },
      { source: "/video", destination: "/content-creation", permanent: true },
      { source: "/web", destination: "/web-development", permanent: true },
    ];
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // standalone = a small self-contained server for Docker / Coolify (also fine on Vercel)
  output: "standalone",
  // images, fonts and videos in public/ are cached by browsers for a year (page speed).
  // If you replace one of these files, give the new file a new name so visitors get it.
  async headers() {
    return [
      {
        source: "/:path*.:ext(webp|avif|png|jpg|jpeg|gif|svg|ico|woff|woff2|mp4|webm)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  // Website detail pages are locked for now: every one goes to the list. Delete this block to open them again
  // (and put websitePages back in src/app/sitemap.js). The page itself is still in src/app/(mainLayout)/website/[id].
  async redirects() {
    return [{ source: "/website/:id", destination: "/website", permanent: false }];
  },
  images: {
    minimumCacheTTL: 31536000, // resized photos stay cached for a year (page speed)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.extrainweb.com",
      },
      {
        protocol: "https",
        hostname: "extrain-web-server.vercel.app",
      },
      {
        protocol: "https",
        hostname: "i.ibb.co",
      },
      {
        protocol: "https",
        hostname: "i.ibb.co.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "example.com",
      },
    ],
  },
};

export default nextConfig;

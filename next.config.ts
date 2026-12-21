import type { NextConfig } from "next";

// Never framed, no plugins, no foreign <base> or form targets.
const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  // .next/standalone: a minimal server.js plus only the traced node_modules. The Dockerfile ships that.
  output: "standalone",
  // No "X-Powered-By: Next.js".
  poweredByHeader: false,
  images: {
    // WebP only: the sources are WebP already, and encoding AVIF took 8 to 16 seconds for each long full-page
    // screenshot the first time it was asked for, so on a fresh container images seemed not to load.
    formats: ["image/webp"],
    // One quality for every image (client rule: keep images sharp): a quality prop, or none (75), is served
    // at the closest allowed value, so every photo goes out at 85.
    qualities: [85],
    // The design is laid out at 1440px: serve that width, and stop at 1920. Every width is one more file the
    // optimizer can be asked to make, and anyone can ask for all of them; above 1920 no screen gains enough to
    // be worth it.
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
    // Mid-size cards (430-600px) would otherwise round up to the 640px device size.
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 480, 560],
    // Images uploaded in the Sanity Studio (project bvprc5dk).
    remotePatterns: [new URL("https://cdn.sanity.io/images/bvprc5dk/**")],
  },
  experimental: {
    // Most visitors to an agency site are first-time visitors from search, so the stylesheet
    // arrives inside the HTML instead of as a render-blocking request.
    inlineCss: true,
  },
  // Tailwind v4 runs as a Turbopack loader (there is no postcss.config).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  // Answer engine optimization is part of the SEO & AEO page now (client request): its old address, linked from
  // the menus before the merge, moves there for good (308), so links and search results that kept it still land.
  // The old WordPress site's pages that Google still listed on 21 Dec 2026 (SEO audit) answered 404: each moves for
  // good to the page that now covers it, so its search results and links land somewhere useful.
  async redirects() {
    return [
      { source: "/services/answer-engine-optimization", destination: "/services/seo", permanent: true },
      { source: "/landscaping-website-design", destination: "/services/website-ui-ux-design", permanent: true },
      { source: "/10-best-landscaping-websites-in-2026", destination: "/projects", permanent: true },
      { source: "/search-engine-optimization-seo", destination: "/services/seo", permanent: true },
      { source: "/logo-branding", destination: "/services/brand-identity-design", permanent: true },
    ];
  },
};

export default nextConfig;

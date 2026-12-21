import type { NextConfig } from "next";

// Where the page may load things from (security audit, 21 Dec 2026). The site loads nothing from other sites
// except the Vimeo player in the video lightbox and Sanity images, so everything else is this origin only, and an
// injected script could neither load code from elsewhere nor send data out. Scripts and styles keep
// 'unsafe-inline': Next.js inlines its bootstrap scripts and the pages are prerendered, so a per-request nonce is
// not possible without giving up static pages. `next dev` needs eval for React's debugging, the build never does.
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.sanity.io",
  "font-src 'self' data:",
  "connect-src 'self'",
  "media-src 'self'",
  "frame-src https://player.vimeo.com",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

// Never framed, no plugins, no foreign <base> or form targets, no window shared with a page opened elsewhere.
// HSTS is sent here only: nginx must not add a second header, or the policy reads as invalid (SSL Labs).
const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), hid=(), midi=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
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
    // Off since the speed audit (client, 21 Dec 2026). Inlined CSS was sent twice, once in a
    // <style> tag and again inside the page's RSC data, was never cached between pages and
    // put every service page at 1.4 to 1.8 MB of HTML, close to the 2 MB Google reads.
    // Separate stylesheets are cached for a year and measured faster on every page tested.
    inlineCss: false,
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
  async redirects() {
    return [{ source: "/services/answer-engine-optimization", destination: "/services/seo", permanent: true }];
  },
};

export default nextConfig;

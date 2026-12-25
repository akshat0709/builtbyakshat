import { existsSync } from "node:fs";

// Drop the PDF at this path and every "Download resume" button appears on the next build.
const RESUME = "/Akshat_Gupta_Resume.pdf";

// Must match the keys of PRODUCTS in data/products.ts (tests/smoke.spec.ts checks this).
const SLUGS =
  "opsly|orange-taxi|receipt-verifier|sentinelfl|foodbridge|autonomous-rescue-robot|animal-detection|trojan-demo";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  env: { RESUME_URL: existsSync(`./public${RESUME}`) ? RESUME : "" },
  async headers() {
    // Pages are static, so inline scripts cannot carry a nonce; everything else is limited to this origin.
    const csp = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self'",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'none'",
      "form-action 'none'",
      "frame-ancestors 'none'",
    ].join("; ");
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
      {
        // A badge opened on its own is an SVG document: allow no scripts there at all.
        source: "/badge/:slug",
        headers: [{ key: "Content-Security-Policy", value: "default-src 'none'; style-src 'unsafe-inline'" }],
      },
    ];
  },
  async redirects() {
    return [
      // Links and printed QR codes already in the wild: /?ref=<slug> and /?ref=qr-<slug>
      {
        source: "/",
        has: [{ type: "query", key: "ref", value: `(?:qr-)?(?<slug>${SLUGS})` }],
        destination: "/projects/:slug",
        permanent: false,
      },
      { source: "/built/:path*", destination: "/projects/:path*", permanent: true },
      { source: "/toolbox", destination: "/skills", permanent: true },
      { source: "/uses", destination: "/skills", permanent: true },
      { source: "/now", destination: "/skills", permanent: true },
      { source: "/lab", destination: "/projects", permanent: true },
      { source: "/colophon", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;

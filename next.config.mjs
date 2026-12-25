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

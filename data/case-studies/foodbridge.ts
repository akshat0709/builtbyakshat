import type { CaseStudy } from "./types";

export const foodbridge: CaseStudy = {
  overview: {
    intro: [
      "FoodBridge connects hostel messes that have leftover food with NGOs that can collect it. A mess posts what is left after a meal, the system ranks nearby NGOs, and one of them claims and collects it before the deadline.",
      "It also includes tools for looking at waste across all messes, a forecast of tomorrow's leftovers, and a page that shows how each database query performs.",
    ],
    why: "It was a big-data course project, so it had to work at scale and show its working: which indexes help, and by how much.",
    users: "Mess managers, NGO coordinators and a platform admin. Each sees a different set of screens.",
    approach: [
      "MongoDB finds NGOs within 35 km using a geospatial index. The server then scores each one on four factors and stores the ranking with the listing.",
      "Claiming food is a single conditional update, so the database decides who was first.",
    ],
    contribution: {
      summary: "I designed and built the application.",
      items: [
        "Data model and indexes, matching engine and claim logic",
        "Express API with roles and validation",
        "React interface for the three roles",
        "Forecasting service and dataset generator",
        "Deployment to Vercel",
      ],
      others: "A teammate contributed a fix to how matching weights handle missing and negative values.",
    },
  },
  stack: [
    { area: "Frontend", items: [
      { name: "React, TypeScript, Vite, TanStack Query", why: "Role-based screens with cached server data." },
      { name: "Leaflet with OpenStreetMap", why: "Maps without a paid API key." },
    ] },
    { area: "Backend", items: [
      { name: "Express, Mongoose, Zod", why: "Validates requests before they reach the database layer." },
      { name: "PDFKit", why: "Monthly reports generated on the server." },
    ] },
    { area: "Database", items: [
      { name: "MongoDB", why: "Geospatial queries, aggregation pipelines and atomic single-document updates cover the core of the problem." },
    ] },
    { area: "Authentication and security", items: [
      { name: "JWT with three roles", why: "Each route states which roles may call it." },
      { name: "Helmet and rate limiting", why: "Standard headers and basic protection against abuse." },
    ] },
    { area: "AI and ML", items: [
      { name: "FastAPI and scikit-learn", why: "Compares linear regression, random forest and gradient boosting as a separate service." },
    ] },
    { area: "Testing", items: [
      { name: "Vitest", why: "Covers scoring rules, authentication and simultaneous claims." },
    ] },
  ],
  architecture: {
    title: "FoodBridge architecture",
    caption: "The forecasting service runs separately. It is not part of the Vercel deployment.",
    width: 1000,
    height: 470,
    boundaries: [{ label: "Vercel deployment", x: 20, y: 20, w: 620, h: 430 }],
    nodes: [
      { id: "web", label: "React app", short: "App", sub: "Mess, NGO, admin", x: 45, y: 190, w: 180, h: 90, detail: "Three roles share one app. The server checks permissions again on each request." },
      { id: "api", label: "Express API", short: "API", sub: "JWT, roles, Zod", x: 325, y: 80, w: 220, h: 80, detail: "Checks the token, the role and the request body before calling a service." },
      { id: "match", label: "Matching engine", short: "Matching", sub: "Four weighted scores", key: true, x: 325, y: 210, w: 220, h: 80, detail: "Distance 35%, capacity 25%, deadline 20%, reliability 20%. Admins can change the weights and replay past listings." },
      { id: "claim", label: "Claim service", short: "Claims", sub: "One atomic update", x: 325, y: 340, w: 220, h: 80, detail: "Changes a listing from AVAILABLE to RESERVED only if it is still available. Everyone else gets a 409." },
      { id: "db", label: "MongoDB", sub: "2dsphere, compound, TTL", x: 750, y: 230, w: 220, h: 90, detail: "Location indexes for matching, compound indexes for listings and meal logs, and automatic deletion of audit logs after 90 days." },
      { id: "ml", label: "Forecast service", short: "Forecast", sub: "FastAPI, scikit-learn", x: 750, y: 75, w: 220, h: 80, detail: "Predicts leftover weight with a 90% interval and a plain-language suggestion." },
    ],
    edges: [
      { from: "web", to: "api", out: "r-20", in: "l", label: "REST" },
      { from: "api", to: "match", out: "b", in: "t" },
      { from: "match", to: "claim", out: "b", in: "t" },
      { from: "match", to: "db", out: "r", in: "l-20", label: "$geoNear" },
      { from: "claim", to: "db", out: "r", in: "l+20" },
      { from: "api", to: "ml", out: "r", in: "l" },
    ],
  },
  implementation: [
    {
      title: "How NGOs are ranked",
      body: ["Each nearby NGO gets a score from 0 to 100 on four factors. The result includes a sentence explaining the numbers, so a coordinator can see why they were chosen."],
      table: {
        head: ["Factor", "Weight", "Meaning"],
        rows: [
          ["Distance", "35%", "Closer is better, relative to the NGO's service radius"],
          ["Capacity", "25%", "Whether the vehicle fits the amount"],
          ["Deadline", "20%", "Time left after travel and loading"],
          ["Reliability", "20%", "Past completions, adjusted for time of day and delays"],
        ],
      },
    },
    {
      title: "Two NGOs, one listing",
      body: ["Checking availability and then updating leaves a gap in which two NGOs can both succeed. Here the check is part of the update."],
      code: {
        caption: "The filter is the lock",
        text: `const claimed = await Listing.findOneAndUpdate(
  { _id: listingId, status: "AVAILABLE" },
  { $set: { status: "RESERVED", claimedByNgoId: ngo._id, ... } },
  { new: true },
);
if (!claimed) throw new AppError("...", 409, "CLAIM_CONFLICT");`,
      },
    },
    {
      title: "Showing the query behind a chart",
      body: ["Charts have a button that opens the aggregation pipeline, its running time, documents examined and whether it used an index. It makes a missing index visible to anyone using the page."],
    },
    {
      title: "Forecasting",
      body: ["Features include planned attendance, meal, food type, holidays, exam weeks and recent leftovers. The data is split by date, training on the past and testing on the future. A random split would let the model see days next to the ones it is tested on."],
    },
    {
      title: "Bad data",
      body: ["The generator adds 1 to 2% broken rows on purpose: negative weights, dates in 2099, missing categories. The importer writes in batches and reports each rejected row without losing the rest."],
    },
  ],
  decisions: [
    {
      title: "Let the database settle races",
      problem: "Popular listings attract several claims in the same second.",
      solution: "A conditional update on one document. A test fires five claims at once and expects one winner.",
      tradeoff: "It works because a listing is one document. Splitting a listing between NGOs would need a different design.",
    },
    {
      title: "Running Express on serverless functions",
      problem: "The API crashed on Vercel although it ran locally, because of module bundling and database connections that hung.",
      solution: "Several attempts led to declaring the client and server as separate services, and to failing fast when the database is unreachable.",
      tradeoff: "The first request after a quiet period is slower.",
    },
  ],
  shots: [
    { src: "/projects/foodbridge-matching.webp", width: 1148, height: 394, alt: "Matching lab with sliders for distance, capacity, deadline and reliability weights", caption: "The matching lab: change the weights and replay past listings." },
    { src: "/projects/foodbridge-overview.webp", width: 1380, height: 868, alt: "FoodBridge admin overview with redistribution totals and a daily chart", caption: "Admin overview in the public demo. The records are demo data." },
  ],
  shipped: [
    "Listings, ranking, claiming and pickup tracking",
    "Analytics with query inspection and benchmarks",
    "Data quality checks and bulk import",
    "Forecasting and what-if service (runs locally)",
    "PDF reports and three demo roles",
  ],
  planned: [
    "Host the forecasting service alongside the demo",
    "Train on real meal logs",
    "Notify NGOs when a listing matches them",
    "Compare live accuracy with the training baseline to detect real drift",
  ],
  limitations: [
    "Forecast models are trained on generated data, so their accuracy says nothing yet about a real mess.",
    "The public demo holds generated and demo records, not live partners.",
    "Opening a page inside the demo directly by its address currently fails, so start from the sign-in page.",
  ],
};

/** `usedIn` holds project slugs, so every skill links to the work that backs it. */
export interface Skill {
  name: string;
  note: string;
  usedIn: string[];
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Programming languages",
    skills: [
      { name: "TypeScript", note: "Web apps, Express APIs and Deno functions", usedIn: ["opsly", "orange-taxi", "foodbridge", "receipt-verifier"] },
      { name: "Python", note: "FastAPI services, PyTorch, Raspberry Pi control", usedIn: ["sentinelfl", "receipt-verifier", "autonomous-rescue-robot"] },
      { name: "SQL and PL/pgSQL", note: "Schema, policies and business rules in the database", usedIn: ["opsly"] },
      { name: "C++", note: "Binary parsing with libsodium, Arduino firmware", usedIn: ["receipt-verifier", "animal-detection"] },
    ],
  },
  {
    title: "Frontend development",
    skills: [
      { name: "React", note: "Used across every web project here", usedIn: ["opsly", "orange-taxi", "sentinelfl", "foodbridge", "receipt-verifier"] },
      { name: "Next.js", note: "App Router, static generation. This site runs on it", usedIn: [] },
      { name: "TanStack Query", note: "Server state and caching", usedIn: ["opsly", "foodbridge"] },
      { name: "Tailwind CSS", note: "Design tokens and responsive layout", usedIn: ["opsly", "orange-taxi", "sentinelfl", "foodbridge"] },
    ],
  },
  {
    title: "Backend development",
    skills: [
      { name: "FastAPI", note: "Verification, inference and forecasting services", usedIn: ["receipt-verifier", "sentinelfl", "foodbridge"] },
      { name: "Express", note: "REST API with Zod validation and JWT roles", usedIn: ["foodbridge"] },
      { name: "Supabase Edge Functions (Deno)", note: "Email dispatch, PDF rendering, webhooks", usedIn: ["opsly"] },
      { name: "Flask", note: "Robot control panel and video stream", usedIn: ["autonomous-rescue-robot"] },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", note: "Row-level security, constraints, triggers, functions", usedIn: ["opsly", "orange-taxi", "receipt-verifier"] },
      { name: "MongoDB", note: "Aggregation pipelines, 2dsphere indexes, atomic updates", usedIn: ["foodbridge"] },
      { name: "Supabase", note: "Auth, Realtime, private storage", usedIn: ["opsly", "orange-taxi", "sentinelfl"] },
    ],
  },
  {
    title: "APIs and integrations",
    skills: [
      { name: "Email delivery (Resend, SMTP)", note: "Idempotent sends and signed delivery webhooks", usedIn: ["opsly"] },
      { name: "UPI QR payments", note: "Per-invoice and per-ride payment codes", usedIn: ["opsly", "orange-taxi"] },
      { name: "OpenAI API", note: "Drafting assistant that cannot approve or send", usedIn: ["opsly"] },
      { name: "Maps", note: "Leaflet with OpenStreetMap", usedIn: ["foodbridge"] },
    ],
  },
  {
    title: "Cloud and deployment",
    skills: [
      { name: "Vercel", note: "Frontends and serverless APIs", usedIn: ["opsly", "sentinelfl", "foodbridge"] },
      { name: "Supabase Cloud", note: "Managed Postgres, auth and functions", usedIn: ["opsly", "orange-taxi"] },
    ],
  },
  {
    title: "DevOps and containerisation",
    skills: [
      { name: "Docker and Compose", note: "PostgreSQL, API and Nginx-served frontend", usedIn: ["receipt-verifier", "sentinelfl"] },
      { name: "GitHub Actions", note: "Lint, type check, build, browser tests. Runs on this site", usedIn: [] },
      { name: "Git", note: "Feature branches and reviewable commits", usedIn: ["opsly", "sentinelfl"] },
    ],
  },
  {
    title: "Cybersecurity",
    skills: [
      { name: "Access control design", note: "Row-level security, roles, step-up sign-in", usedIn: ["opsly"] },
      { name: "Applied cryptography", note: "Ed25519, Argon2id, HMAC through libsodium", usedIn: ["receipt-verifier"] },
      { name: "Threat modelling and remediation", note: "Findings turned into fixes with regression tests", usedIn: ["opsly"] },
      { name: "Intrusion detection", note: "Classifying botnet and DDoS flows", usedIn: ["sentinelfl"] },
    ],
  },
  {
    title: "Machine learning",
    skills: [
      { name: "PyTorch", note: "Multi-class network traffic classifier", usedIn: ["sentinelfl"] },
      { name: "Federated learning", note: "Sample-weighted averaging over 10 clients", usedIn: ["sentinelfl"] },
      { name: "scikit-learn", note: "Time-split regression for food waste", usedIn: ["foodbridge"] },
      { name: "OpenCV", note: "Person detection on a Raspberry Pi", usedIn: ["autonomous-rescue-robot"] },
    ],
  },
  {
    title: "Development tools",
    skills: [
      { name: "Vite", note: "Build tooling for the React apps", usedIn: ["opsly", "sentinelfl", "foodbridge", "receipt-verifier"] },
      { name: "Playwright and axe", note: "Browser and accessibility tests on this site", usedIn: [] },
      { name: "pytest and Vitest", note: "API and concurrency tests", usedIn: ["receipt-verifier", "sentinelfl", "foodbridge"] },
    ],
  },
];

/** Used in coursework or labs, without a finished project on this site to show for it. */
export const PRACTISED = ["Java", "C", "Kali Linux", "Cisco Packet Tracer"];

/** Being learned now. */
export const EXPLORING = [
  { name: "React Native and Expo", note: "Native mobile patterns and offline caching" },
  { name: "Model quantisation", note: "Running small vision models on constrained hardware" },
];

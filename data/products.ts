export type ProductStatus = "live" | "pre-launch" | "prototype";

export interface ChangelogEntry {
  date: string; // YYYY-MM-DD
  title: string;
  note?: string;
}

export interface AppStoreLink {
  label: string;
  audience: "Rider" | "Driver";
  platform: "App Store" | "Google Play";
  url: string;
  qrImage: string;
}

export interface Product {
  slug: string;
  name: string;
  /** One sentence: what it is. */
  oneLiner: string;
  /** One or two sentences: the problem it solves. */
  problem: string;
  status: ProductStatus;
  /** What the status means for this project, in plain words. */
  statusNote: string;
  role: string;
  stack: string[];
  highlights: string[];
  /** Featured projects get a large row on the homepage. */
  featured?: boolean;
  productUrl?: string;
  productLabel?: string;
  repoUrl?: string;
  appLinks?: AppStoreLink[];
  related: string[];
  changelog?: ChangelogEntry[];
}

export const STATUS_LABEL: Record<ProductStatus, string> = {
  live: "Live",
  "pre-launch": "Pre-launch",
  prototype: "Prototype",
};

/** Display order. Slugs are permanent: they are in URLs, badges and printed QR codes. */
export const PRODUCTS: Record<string, Product> = {
  opsly: {
    slug: "opsly",
    name: "OPSLY",
    oneLiner:
      "A business operations platform for commercial property companies in India: leases, GST billing, payments, documents, tenants, maintenance, HR and payroll.",
    problem:
      "Property companies run rent billing, approvals and staff records across spreadsheets, email and chat. One wrong invoice sent to one tenant is hard to take back.",
    status: "pre-launch",
    statusNote: "Deployed and invite-only. Not yet cleared for paying customers.",
    role: "Owner",
    stack: ["PostgreSQL", "Supabase", "React 19", "TypeScript", "Deno Edge Functions"],
    highlights: [
      "No email leaves without an owner approving that exact content, enforced inside the database",
      "Row-level security on all 59 public tables",
      "628 database checks across 19 suites",
    ],
    featured: true,
    productUrl: "https://opsly-pi.vercel.app/",
    productLabel: "Open OPSLY",
    related: ["receipt-verifier", "orange-taxi"],
  },
  "orange-taxi": {
    slug: "orange-taxi",
    name: "Orange Taxi",
    oneLiner:
      "An electric ride-hailing service in Delhi NCR, with a rider app, a driver app and an operations dashboard.",
    problem:
      "A ride involves two people on two phones and an operator watching both. All three have to agree on what state the ride is in, on mobile networks that drop.",
    status: "pre-launch",
    statusNote: "Rider and driver apps are publicly listed. The service covers selected areas.",
    role: "Software Developer Intern",
    stack: ["React", "TypeScript", "TanStack Start", "Supabase Realtime", "PostgreSQL", "Tailwind CSS"],
    highlights: [
      "Ride requests, driver location and in-ride chat over Supabase Realtime",
      "UPI payment flow with generated QR codes",
      "Role-based access to rider and dispatch records with row-level security",
    ],
    featured: true,
    productUrl: "https://orange-taxi.com",
    productLabel: "Visit orange-taxi.com",
    appLinks: [
      {
        label: "Orange Taxi",
        audience: "Rider",
        platform: "App Store",
        url: "https://apps.apple.com/app/orange-taxi/id6841031813",
        qrImage: "/qr/orange-taxi-rider-ios.svg",
      },
      {
        label: "Orange Taxi",
        audience: "Rider",
        platform: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.orangetaxi.rider",
        qrImage: "/qr/orange-taxi-rider-android.svg",
      },
      {
        label: "Orange Taxi Driver",
        audience: "Driver",
        platform: "App Store",
        url: "https://apps.apple.com/app/id6841032658",
        qrImage: "/qr/orange-taxi-driver-ios.svg",
      },
      {
        label: "Orange Taxi Driver",
        audience: "Driver",
        platform: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.orangetaxi.chauffeur",
        qrImage: "/qr/orange-taxi-driver-android.svg",
      },
    ],
    related: ["opsly", "foodbridge"],
  },
  "receipt-verifier": {
    slug: "receipt-verifier",
    name: "Receipt Verifier",
    oneLiner:
      "Signed donation receipts for Indian tax deductions (Sections 80G and 80GGC) that anyone holding the charity's public key can check offline.",
    problem:
      "Donation receipts are ordinary PDFs. An edited one looks the same as a real one, and one real receipt can be used in several tax claims.",
    status: "prototype",
    statusNote: "Team project of four. Runs locally or in Docker; no public deployment.",
    role: "Application layer: decoder, key storage, API and web app",
    stack: ["C++17", "libsodium", "FastAPI", "PostgreSQL", "React", "TypeScript"],
    highlights: [
      "Ed25519 signatures over a fixed binary format: changing one paisa breaks the signature",
      "Verifies against a public-key registry and ignores any key inside the receipt",
      "Duplicate claims are stopped by a database constraint",
    ],
    featured: true,
    repoUrl: "https://github.com/veervishal-dubey/receipt-verifier",
    related: ["opsly", "sentinelfl"],
  },
  sentinelfl: {
    slug: "sentinelfl",
    name: "SentinelFL",
    oneLiner:
      "IoT botnet detection trained with federated learning, so each client's raw network traffic stays with that client.",
    problem:
      "Spotting botnet traffic needs examples from many networks, but network captures are sensitive and owners rarely want to hand them over.",
    status: "prototype",
    statusNote: "Research prototype. The public demo runs the interface without the model server.",
    role: "Detection features, training on uploaded datasets, frontend",
    stack: ["PyTorch", "FastAPI", "React", "TypeScript", "Supabase"],
    highlights: [
      "10 simulated clients, 20 rounds of weighted averaging, 0.984 validation macro-F1",
      "Dataset adapters that refuse incompatible data rather than guess",
      "A dataset-level verdict that says when two attacks are too close to call",
    ],
    featured: true,
    productUrl: "https://sentinelfl.vercel.app/",
    productLabel: "Open the demo",
    repoUrl: "https://github.com/akshat0709/SentinelFL",
    related: ["receipt-verifier", "foodbridge"],
  },
  foodbridge: {
    slug: "foodbridge",
    name: "FoodBridge",
    oneLiner:
      "Matches leftover food from hostel messes with nearby NGOs before it spoils, and forecasts how much will be left over.",
    problem:
      "A mess learns what is left only after dinner. By then there are a few hours to find an NGO that is close enough, has a vehicle and will turn up.",
    status: "live",
    statusNote: "Public demo with demo accounts and generated data.",
    role: "Full-stack developer",
    stack: ["MongoDB", "Express", "React", "TypeScript", "FastAPI", "scikit-learn"],
    highlights: [
      "Geospatial matching scored on distance, capacity, deadline and reliability",
      "Atomic claims: two NGOs cannot reserve the same food",
      "Every chart can show the query behind it and its execution stats",
    ],
    productUrl: "https://foodbridge-orpin.vercel.app/",
    productLabel: "Open the demo",
    repoUrl: "https://github.com/akshat0709/foodbridge",
    related: ["orange-taxi", "sentinelfl"],
  },
  "autonomous-rescue-robot": {
    slug: "autonomous-rescue-robot",
    name: "Search and Rescue Robot",
    oneLiner:
      "A Raspberry Pi robot with a live camera, person detection, a servo arm and a browser control panel.",
    problem:
      "Someone has to look inside an unsafe space before people go in. A small robot can send back video, temperature and flame readings first.",
    status: "prototype",
    statusNote: "Working prototype, controlled over a local network.",
    role: "Hardware and software",
    stack: ["Raspberry Pi", "Python", "Flask", "OpenCV", "GPIO"],
    highlights: [
      "Stops at 20 cm, looks left and right, then turns to the clearer side",
      "Live video with person detection running on the Pi",
      "Timing-sensitive sensor reads isolated in their own thread",
    ],
    repoUrl: "https://github.com/akshat0709/AutonomousSearchAndRescueRobot",
    related: ["animal-detection", "sentinelfl"],
  },
  "animal-detection": {
    slug: "animal-detection",
    name: "Track Obstacle Warning System",
    oneLiner:
      "An Arduino model of a train that senses an animal or object on the track, warns the driver and applies a simulated brake.",
    problem:
      "Animals on railway tracks are often seen too late to brake. A warning ahead of the driver's own sightline buys time.",
    status: "prototype",
    statusNote: "Educational model. It detects obstacles and movement; it cannot tell what the object is.",
    role: "Hardware and firmware",
    stack: ["Arduino Uno", "C++", "Ultrasonic sensor", "PIR sensor", "Servo"],
    highlights: [
      "Three distance zones, each with its own light, sound and brake position",
      "Motion sensor that can trigger the full brake on its own",
      "A missing echo reads as clear track, a limitation I document",
    ],
    repoUrl: "https://github.com/akshat0709/AnimalDetection",
    related: ["autonomous-rescue-robot"],
  },
  "trojan-demo": {
    slug: "trojan-demo",
    name: "Trojan Behaviour Lab",
    oneLiner:
      "An isolated lab exercise on how a trojan hides inside a harmless-looking program, and how a defender notices it.",
    problem:
      "It is easier to recognise disguised malware once you have watched what it does to a machine.",
    status: "prototype",
    statusNote: "Lab exercise. The code is not published.",
    role: "Author",
    stack: ["Isolated virtual lab", "Process monitoring", "Network monitoring"],
    highlights: [
      "Run only in an isolated environment",
      "Focuses on the process and network signs a defender can check",
    ],
    related: ["sentinelfl", "receipt-verifier"],
  },
};

/** Own-property lookup: a slug such as "constructor" must not match Object.prototype. */
export function getProduct(slug: string): Product | undefined {
  return Object.prototype.hasOwnProperty.call(PRODUCTS, slug) ? PRODUCTS[slug] : undefined;
}

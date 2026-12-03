export type ProductStatus = "live" | "pre-launch" | "prototype";

export interface BuiltWithItem {
  tech: string;
  plainEnglish: string;
}

export interface ProductMediaItem {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface ProductMedia {
  screenshots?: ProductMediaItem[];
  demoVideo?: {
    src: string;
    poster?: string;
  };
  poster?: string;
}

export interface ChangelogEntry {
  date: string; // ISO date string (YYYY-MM-DD)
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
  oneLiner: string;
  status: ProductStatus;
  statusNote?: string;
  role: string;
  stack: string[];
  builtWith: BuiltWithItem[];
  builderNote: string;
  productUrl?: string;
  repoUrl?: string;
  appLinks?: AppStoreLink[];
  feedbackSubject: string;
  ogTagline: string;
  media?: ProductMedia;
  changelog?: ChangelogEntry[];
}

export const PRODUCTS: Record<string, Product> = {
  "orange-taxi": {
    slug: "orange-taxi",
    name: "Orange Taxi",
    oneLiner: "Full-stack electric ride-hailing and fleet platform in Delhi NCR.",
    status: "pre-launch",
    role: "Full-Stack Developer Intern",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase Realtime",
      "Nitro",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    builtWith: [
      {
        tech: "Supabase Realtime",
        plainEnglish: "Live driver location, ride requests, and in-ride chat engine",
      },
      {
        tech: "Next.js & Nitro",
        plainEnglish: "The rider/driver web app and the server routes that run dispatch",
      },
      {
        tech: "UPI Payments",
        plainEnglish: "Dynamic in-app QR code generation for driver cash handovers",
      },
      {
        tech: "PostgreSQL & RLS",
        plainEnglish: "Role-based data security for rider and fleet dispatch records",
      },
    ],
    builderNote: "[PLACEHOLDER]",
    productUrl: "https://orange-taxi.com",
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
    feedbackSubject: "[Orange Taxi] Feedback",
    ogTagline:
      "Electric ride-hailing platform with real-time dispatch, dynamic QR payments, and PWA client.",
    changelog: [],
  },
  "autonomous-rescue-robot": {
    slug: "autonomous-rescue-robot",
    name: "Autonomous Search and Rescue Robot",
    oneLiner:
      "Obstacle sensing, telemetry, and path planning in GPS-denied disaster environments.",
    status: "prototype",
    role: "Lead Hardware & Systems Developer",
    stack: ["ROS", "Python", "C++", "Microcontrollers", "Sensors"],
    builtWith: [
      {
        tech: "Obstacle Sensing",
        plainEnglish: "Ultrasonic and infrared telemetry for mapping GPS-denied zones",
      },
      {
        tech: "Telemetry & Path Planning",
        plainEnglish: "Real-time navigation algorithms avoiding hazardous obstacles",
      },
      {
        tech: "Embedded Microcontrollers",
        plainEnglish: "Firmware loop coordinating drive motors and sensor buses",
      },
    ],
    builderNote: "[PLACEHOLDER]",
    repoUrl: "https://github.com/akshat0709/AutonomousSearchAndRescueRobot",
    feedbackSubject: "[Autonomous Rescue Robot] Feedback",
    ogTagline:
      "Telemetry, obstacle sensing, and path planning in GPS-denied environments.",
    changelog: [],
  },
  "animal-detection": {
    slug: "animal-detection",
    name: "Animal Detection in Locomotive Tracks",
    oneLiner:
      "Computer vision with real-time alerts to prevent train-animal collisions.",
    status: "prototype",
    role: "Computer Vision Developer",
    stack: ["Python", "OpenCV", "YOLO", "Computer Vision", "Edge AI"],
    builtWith: [
      {
        tech: "YOLO & Computer Vision",
        plainEnglish: "Deep learning models detecting wildlife on railway tracks in real time",
      },
      {
        tech: "Real-Time Alert Dispatch",
        plainEnglish: "Low-latency signaling to notify operators before collision danger zones",
      },
      {
        tech: "Python & OpenCV",
        plainEnglish: "Video stream processing pipeline tuned for high-speed transit",
      },
    ],
    builderNote: "[PLACEHOLDER]",
    repoUrl: "https://github.com/akshat0709/AnimalDetection",
    feedbackSubject: "[Animal Detection] Feedback",
    ogTagline:
      "Real-time computer vision alerts to prevent animal collisions on railway tracks.",
    changelog: [],
  },
  sentinelfl: {
    slug: "sentinelfl",
    name: "SentinelFL",
    oneLiner:
      "Federated IoT threat intelligence and intrusion detection platform powered by PyTorch and privacy-preserving FedAvg.",
    status: "live",
    role: "Full-Stack & Federated ML Engineer",
    stack: [
      "React",
      "TypeScript",
      "FastAPI",
      "PyTorch",
      "Supabase",
      "Federated Learning",
      "Recharts",
    ],
    builtWith: [
      {
        tech: "Federated Averaging (FedAvg)",
        plainEnglish:
          "Trains intrusion detection across 10 simulated IoT clients (IID and non-IID) without centralizing raw network captures",
      },
      {
        tech: "PyTorch FLMLP ModelBundles",
        plainEnglish:
          "Canonical 39-feature classifier detecting 7 traffic classes, served alongside its own dataset adapter and scaler",
      },
      {
        tech: "Modular Dataset Adapters",
        plainEnglish:
          "Schema validation and leak-free preprocessing across CIC IoT 2023, Edge-IIoTset, and N-BaIoT telemetry",
      },
      {
        tech: "FastAPI & React Dashboard",
        plainEnglish:
          "Chunked batch inference, single-flow threat simulator, and benchmark analytics backed by Supabase RLS",
      },
    ],
    builderNote: "[PLACEHOLDER]",
    productUrl: "https://sentinelfl.vercel.app/",
    repoUrl: "https://github.com/akshat0709/SentinelFL",
    feedbackSubject: "[SentinelFL] Feedback",
    ogTagline:
      "Federated IoT threat intelligence platform for intrusion detection without centralizing raw telemetry.",
    changelog: [],
  },
  foodbridge: {
    slug: "foodbridge",
    name: "FoodBridge",
    oneLiner:
      "Big Data food redistribution and waste-prediction platform connecting hostel messes with nearby NGOs.",
    status: "live",
    role: "Full-Stack & Data Systems Developer",
    stack: [
      "React",
      "TypeScript",
      "Express",
      "MongoDB",
      "FastAPI",
      "Scikit-learn",
      "Leaflet",
    ],
    builtWith: [
      {
        tech: "Geospatial Matching & Atomic Claims",
        plainEnglish:
          "MongoDB 2dsphere $geoNear proximity scoring paired with atomic findOneAndUpdate reservations so pickups never double-book",
      },
      {
        tech: "Aggregation & Pipeline Inspector",
        plainEnglish:
          "Multi-stage MongoDB pipelines ($facet, $lookup, $dateTrunc) with live explain('executionStats') latency and IXSCAN checks",
      },
      {
        tech: "FastAPI ML Waste Forecasting",
        plainEnglish:
          "Scikit-learn microservice (GBDT, Random Forest, Linear Regression) predicting mess surplus with drift checks",
      },
      {
        tech: "RBAC Operations Console",
        plainEnglish:
          "Dedicated views for Mess Admins, NGOs, and Platform Admins, plus Leaflet maps and server-side PDFKit reports",
      },
    ],
    builderNote: "[PLACEHOLDER]",
    productUrl: "https://foodbridge-orpin.vercel.app/admin/overview",
    repoUrl: "https://github.com/akshat0709/foodbridge",
    feedbackSubject: "[FoodBridge] Feedback",
    ogTagline:
      "Geospatial food redistribution, MongoDB aggregation benchmarking, and ML surplus forecasting.",
    changelog: [],
  },
  "trojan-demo": {
    slug: "trojan-demo",
    name: "Trojan Horse Attack Demonstration",
    oneLiner:
      "Hands-on cybersecurity demonstration showing how a trojan payload hides inside a benign-looking program and how defenders spot it.",
    status: "prototype",
    statusNote:
      "Not pushed to GitHub yet — source repository link will be added once published.",
    role: "Cybersecurity Researcher & Builder",
    stack: [
      "Cybersecurity",
      "Payload Behavior Analysis",
      "Network & Host Telemetry",
      "Controlled Lab",
    ],
    builtWith: [
      {
        tech: "Trojan Concealment Mechanics",
        plainEnglish:
          "Demonstrates in an isolated lab how malicious behavior piggybacks inside a trusted-looking utility",
      },
      {
        tech: "Execution & Telemetry Traces",
        plainEnglish:
          "Inspects process activity and outbound signals to expose what happens behind the benign facade",
      },
      {
        tech: "Detection & Defense Walkthrough",
        plainEnglish:
          "Highlights practical indicators and defensive checks to catch disguised payloads early",
      },
    ],
    builderNote:
      "Built as a controlled security lab demonstration. Not pushed to GitHub yet — I'll link the repository once it's published.",
    feedbackSubject: "[Trojan Horse Attack Demo] Feedback",
    ogTagline:
      "Controlled cybersecurity demonstration of trojan horse mechanics and behavioral detection.",
    changelog: [],
  },
};

/**
 * Validates a raw query ref parameter against the registry.
 * Returns the matched Product or null. Never returns unvalidated input.
 */
export function getProductByRef(
  rawRef: string | null | undefined
): Product | null {
  if (!rawRef || typeof rawRef !== "string") {
    return null;
  }
  let sanitized = rawRef.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
  if (sanitized.startsWith("qr-")) {
    sanitized = sanitized.slice(3);
  }
  if (Object.prototype.hasOwnProperty.call(PRODUCTS, sanitized)) {
    return PRODUCTS[sanitized];
  }
  return null;
}

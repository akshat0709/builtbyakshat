export const profile = {
  name: "Akshat Gupta",
  designation: "Full-Stack Engineer, Software Developer, Cybersecurity Enthusiast",
  location: "Bengaluru, India",
  email: "akshat070906@gmail.com",
  github: "https://github.com/akshat0709",
  linkedin: "https://linkedin.com/in/akshat-gupta-957084317",
  /** Set by next.config.mjs when public/Akshat_Gupta_Resume.pdf exists. */
  resumeUrl: process.env.RESUME_URL || undefined,
};

export interface Job {
  role: string;
  company: string;
  companyUrl: string;
  period: string;
  summary: string;
  systems: string[];
  stack: string[];
  projectSlug: string;
}

// To update your experience or education, edit this file only.
export const experience: Job[] = [
  {
    role: "Software Developer Intern",
    company: "Orange Taxi",
    companyUrl: "https://orange-taxi.com",
    period: "September to December 2026",
    summary:
      "Orange Taxi runs electric chauffeur rides in Delhi NCR. I built the platform that connects riders, drivers and the operations team, delivered as an installable web app.",
    systems: [
      "Dispatch on Supabase Realtime: ride requests, live driver location and in-ride chat",
      "In-app UPI payment flow, with generated QR codes for driver cash handovers",
      "PostgreSQL with row-level security for rider and dispatch records",
    ],
    stack: ["React", "TypeScript", "TanStack Start", "Supabase Realtime", "PostgreSQL", "Tailwind CSS"],
    projectSlug: "orange-taxi",
  },
];

export const education = {
  institution: "BMS College of Engineering, Bengaluru",
  degree: "B.E. in Computer Science (IoT, Cybersecurity and Blockchain)",
  period: "2024 to 2028",
};

export const recognition = [
  {
    title: "INSPIRE Award, National Science Exhibition",
    detail: "For a voice-controlled wheelchair prototype.",
  },
  {
    title: "Third place, CSIR-CIMFR State Level Science Exhibition",
    detail: "Jharkhand, for the same wheelchair project.",
  },
  {
    title: "School rank 1, International Mathematics Olympiad",
    detail: "",
  },
];

export const courses = [
  "Artificial Intelligence Fundamentals, Microsoft and upGrad",
  "Java Programming, Apna College",
  "C Programming",
  "Web Development",
];

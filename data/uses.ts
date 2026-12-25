export interface UseItem {
  name: string;
  category: "tools" | "stack";
  description: string;
  url?: string;
}

export const USES_DATA: UseItem[] = [
  {
    name: "VS Code",
    category: "tools",
    description:
      "My main editor, with TypeScript, ESLint and Tailwind CSS support.",
    url: "https://code.visualstudio.com",
  },
  {
    name: "Git & GitHub",
    category: "tools",
    description:
      "Feature branches, small commits and GitHub Actions for checks.",
    url: "https://github.com",
  },
  {
    name: "Kali Linux",
    category: "tools",
    description:
      "Coursework and lab practice in network security.",
    url: "https://www.kali.org",
  },
  {
    name: "Cisco Packet Tracer",
    category: "tools",
    description:
      "Network design and routing exercises.",
  },

  {
    name: "Next.js & React",
    category: "stack",
    description:
      "This site and the interfaces of my web projects.",
    url: "https://nextjs.org",
  },
  {
    name: "TypeScript",
    category: "stack",
    description:
      "Strict types across frontends, APIs and Deno functions.",
    url: "https://www.typescriptlang.org",
  },
  {
    name: "Supabase (PostgreSQL, Realtime, RLS)",
    category: "stack",
    description:
      "Database, sign-in, live updates and row-level security.",
    url: "https://supabase.com",
  },
  {
    name: "Tailwind CSS",
    category: "stack",
    description:
      "Shared design tokens and responsive layout.",
    url: "https://tailwindcss.com",
  },
  {
    name: "C & C++",
    category: "stack",
    description:
      "Arduino firmware and binary parsing with libsodium.",
  },
  {
    name: "Python",
    category: "stack",
    description:
      "FastAPI services, PyTorch training and OpenCV on a Raspberry Pi.",
  },
];

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: "#12100E",
        raised: "#1B1815",
        line: "#38312B",
        cream: "#F1E9DE",
        muted: "#B8ADA0",
        accent: "#FF8A3D",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      maxWidth: { page: "1200px", prose: "68ch" },
    },
  },
  plugins: [],
};

export default config;

import type { Metadata } from "next";
import { PageHead } from "@/components/ui/PageHead";

const description = "How this website is designed and built: framework, colours, type and motion.";

export const metadata: Metadata = {
  title: "Colophon",
  description,
  alternates: { canonical: "/colophon" },
  openGraph: { title: "How this site is built", description, url: "/colophon" },
};

const FACTS = [
  ["Framework", "Next.js 15, React 19"],
  ["Styling", "Tailwind CSS"],
  ["Animation", "Framer Motion, CSS"],
  ["Hosting", "Vercel"],
  ["Tests", "Playwright, axe, Lighthouse"],
  ["Analytics", "Vercel, without cookies"],
];

const COLOURS = [
  { name: "Ink deep", hex: "#0A0807", use: "Page background" },
  { name: "Ink card", hex: "#15110E", use: "Cards" },
  { name: "Cream", hex: "#F1E9DE", use: "Text" },
  { name: "Ember", hex: "#FF8A3D", use: "Buttons, links, focus" },
  { name: "Copper", hex: "#E0874F", use: "Small labels" },
  { name: "Brass", hex: "#D8A84E", use: "Door plates and handles" },
];

const TYPE = [
  { name: "Anton", use: "Posters", className: "font-poster text-4xl uppercase", sample: "Magic behind doors" },
  { name: "Space Grotesk", use: "Headings", className: "font-display text-3xl font-bold", sample: "Things I've Built" },
  { name: "Plus Jakarta Sans", use: "Reading text", className: "text-base", sample: "Each case study starts with a short overview." },
  { name: "JetBrains Mono", use: "Labels and buttons", className: "font-mono text-sm font-bold", sample: "$ cd built" },
];

export default function ColophonPage() {
  return (
    <>
      <PageHead cmd="colophon" title="Site Colophon">
        <p>How this website is designed and built.</p>
      </PageHead>
      <div className="space-y-8">
        <section aria-labelledby="stack" className="card">
          <h2 id="stack" className="mb-4 text-xl sm:text-2xl">Engineering</h2>
          <p className="mb-5 leading-relaxed text-cream/85">
            Pages are built ahead of time as static files. Badges and share previews are drawn on request.
          </p>
          <dl className="grid gap-3 sm:grid-cols-3">
            {FACTS.map(([term, value]) => (
              <div key={term} className="tile">
                <dt className="label">{term}</dt>
                <dd className="mt-1 text-sm">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="colour" className="card">
          <h2 id="colour" className="mb-4 text-xl sm:text-2xl">Colour</h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {COLOURS.map((c) => (
              <li key={c.name} className="tile">
                <span className="mb-3 block h-14 rounded-lg border border-line" style={{ backgroundColor: c.hex }} />
                <span className="block font-display font-bold">{c.name}</span>
                <span className="block font-mono text-xs text-cream/80">{c.hex}</span>
                <span className="mt-1 block text-sm text-cream/80">{c.use}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="type" className="card">
          <h2 id="type" className="mb-4 text-xl sm:text-2xl">Type</h2>
          <ul className="space-y-4">
            {TYPE.map((t) => (
              <li key={t.name} className="tile">
                <p className="label !normal-case !tracking-normal">{t.name}, {t.use.toLowerCase()}</p>
                <p className={`mt-2 ${t.className}`}>{t.sample}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="motion" className="card">
          <h2 id="motion" className="mb-3 text-xl sm:text-2xl">Motion and accessibility</h2>
          <p className="leading-relaxed text-cream/85">
            The doors, year counter and stickers use springs, so they react like physical objects. If your system asks for
            reduced motion, they change state without the animation. Everything works from the keyboard.
          </p>
          <a className="btn-primary mt-6" href="https://github.com/akshat0709/builtbyakshat" target="_blank" rel="noopener noreferrer">
            View the source on GitHub
          </a>
        </section>
      </div>
    </>
  );
}

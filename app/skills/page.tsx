import type { Metadata } from "next";
import Link from "next/link";
import { EXPLORING, PRACTISED, SKILL_GROUPS } from "@/data/skills";
import { getProduct } from "@/data/products";

const description = "Technical skills of Akshat Gupta, each linked to the project that uses it.";

export const metadata: Metadata = {
  title: "Skills",
  description,
  alternates: { canonical: "/skills" },
  openGraph: { title: "Skills of Akshat Gupta", description, url: "/skills" },
};

export default function SkillsPage() {
  return (
    <>
      <header className="py-14">
        <h1 className="text-6xl sm:text-7xl">Skills</h1>
        <p className="mt-5 max-w-prose text-xl">
          I do not rate myself in percentages. Each skill links to a project that uses it, so you can judge from the work.
        </p>
      </header>

      <h2 className="mb-2 text-4xl">Used in projects</h2>
      {SKILL_GROUPS.map((g) => (
        <section key={g.title} aria-label={g.title} className="grid gap-x-10 gap-y-4 border-t border-line py-8 lg:grid-cols-[260px_1fr]">
          <h3 className="text-xl">{g.title}</h3>
          <dl className="space-y-4">
            {g.skills.map((s) => (
              <div key={s.name} className="grid gap-x-8 sm:grid-cols-[220px_1fr]">
                <dt className="font-semibold">{s.name}</dt>
                <dd>
                  {s.note}
                  {s.usedIn.length > 0 && (
                    <span className="block text-base text-muted">
                      {s.usedIn.map((slug, i) => (
                        <span key={slug}>
                          {i > 0 && ", "}
                          <Link className="link hover:text-cream" href={`/projects/${slug}`}>{getProduct(slug)!.name}</Link>
                        </span>
                      ))}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <div className="grid gap-12 border-t border-line py-12 md:grid-cols-2">
        <section aria-labelledby="practised">
          <h2 id="practised" className="text-3xl">Practised in coursework and labs</h2>
          <p className="mt-4">{PRACTISED.join(", ")}</p>
          <p className="mt-2 text-base text-muted">I have used these hands-on, but no finished project here depends on them.</p>
        </section>
        <section aria-labelledby="exploring">
          <h2 id="exploring" className="text-3xl">Learning now</h2>
          <dl className="mt-4 space-y-3">
            {EXPLORING.map((e) => (
              <div key={e.name}><dt className="font-semibold">{e.name}</dt><dd className="text-muted">{e.note}</dd></div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}

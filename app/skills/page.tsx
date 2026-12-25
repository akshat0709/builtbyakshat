import type { Metadata } from "next";
import Link from "next/link";
import { EXPLORING, PRACTISED, SKILL_GROUPS } from "@/data/skills";
import { getProduct } from "@/data/products";
import { PageHead } from "@/components/ui/PageHead";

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
      <PageHead cmd="toolbox" title="Skills Workbench">
        <p>
          I do not rate myself in percentages. Each skill links to a project that uses it, so you can judge from the work.
        </p>
      </PageHead>

      <div className="space-y-8">
        {SKILL_GROUPS.map((g, i) => (
          <section key={g.title} aria-labelledby={`drawer-${i}`} className="card">
            <h2 id={`drawer-${i}`} className="mb-5 flex flex-wrap items-center gap-3 text-xl sm:text-2xl">
              <span className="tag tracking-normal">Drawer {String(i + 1).padStart(2, "0")}</span>
              {g.title}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {g.skills.map((s) => (
                <li key={s.name} className="tile">
                  <span className="block font-mono text-sm font-bold">{s.name}</span>
                  <span className="mt-1 block text-sm leading-snug text-cream/80">{s.note}</span>
                  {s.usedIn.length > 0 && (
                    <span className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs">
                      {s.usedIn.map((slug) => (
                        <Link key={slug} className="link inline-block py-0.5" href={`/projects/${slug}`}>{getProduct(slug)!.name}</Link>
                      ))}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="grid gap-8 md:grid-cols-2">
          <section aria-labelledby="practised" className="card">
            <h2 id="practised" className="text-xl">Practised in coursework and labs</h2>
            <p className="mt-3 font-mono text-sm">{PRACTISED.join(", ")}</p>
            <p className="mt-3 text-sm text-cream/75">I have used these hands-on, but no finished project here depends on them.</p>
          </section>
          <section aria-labelledby="exploring" className="card">
            <h2 id="exploring" className="text-xl">Learning now</h2>
            <dl className="mt-3 space-y-3">
              {EXPLORING.map((e) => (
                <div key={e.name}>
                  <dt className="font-mono text-sm font-bold">{e.name}</dt>
                  <dd className="text-sm text-cream/75">{e.note}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { USES_DATA } from "@/data/uses";
import { PageHead } from "@/components/ui/PageHead";

const description = "The editor, tools, languages and frameworks Akshat Gupta uses.";

export const metadata: Metadata = {
  title: "Uses",
  description,
  alternates: { canonical: "/uses" },
  openGraph: { title: "What Akshat Gupta uses", description, url: "/uses" },
};

const GROUPS = [
  { category: "tools", title: "Editor and tools" },
  { category: "stack", title: "Languages and frameworks" },
];

export default function UsesPage() {
  return (
    <>
      <PageHead cmd="uses" title="Tools & Workbench">
        <p>The software I reach for most days.</p>
      </PageHead>
      <div className="space-y-10">
        {GROUPS.map((g) => (
          <section key={g.category} aria-labelledby={g.category}>
            <h2 id={g.category} className="mb-4 text-xl sm:text-2xl">{g.title}</h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {USES_DATA.filter((i) => i.category === g.category).map((item) => (
                <li key={item.name} className="card !p-5">
                  <h3 className="text-lg">
                    {item.url ? <a className="link" href={item.url} target="_blank" rel="noopener noreferrer">{item.name}</a> : item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/80">{item.description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

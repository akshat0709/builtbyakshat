import type { Metadata } from "next";
import Link from "next/link";
import { nowData } from "@/data/now";
import { EXPLORING } from "@/data/skills";
import { PageHead } from "@/components/ui/PageHead";

const description = "What Akshat Gupta is building and learning right now.";

export const metadata: Metadata = {
  title: "Now",
  description,
  alternates: { canonical: "/now" },
  openGraph: { title: "What Akshat Gupta is doing now", description, url: "/now" },
};

export default function NowPage() {
  return (
    <>
      <PageHead cmd="now" title="What I'm Doing Now" />
      <div className="space-y-6">
        <section aria-labelledby="building" className="card">
          <h2 id="building" className="mb-4 flex items-center gap-2 text-xl sm:text-2xl">
            <span className="h-2.5 w-2.5 rounded-full bg-tomato" aria-hidden="true" />
            Currently building
          </h2>
          <ul className="space-y-4">
            {nowData.building.map((item) => (
              <li key={item.title} className="tile">
                <h3 className="text-base"><Link className="link" href={item.href}>{item.title}</Link></h3>
                <p className="mt-1.5 text-sm leading-relaxed text-cream/80">{item.description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="learning" className="card">
          <h2 id="learning" className="mb-4 flex items-center gap-2 text-xl sm:text-2xl">
            <span className="h-2.5 w-2.5 rounded-full bg-sunny" aria-hidden="true" />
            Currently learning
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {EXPLORING.map((item) => (
              <li key={item.name} className="tile">
                <h3 className="font-mono text-sm tracking-normal text-teal">{item.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-cream/80">{item.note}</p>
              </li>
            ))}
          </ul>
        </section>
        <p className="font-mono text-xs text-cream/80">Last updated: {nowData.lastUpdated}</p>
      </div>
    </>
  );
}

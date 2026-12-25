"use client";

import { useState } from "react";
import { PRODUCTS } from "@/data/products";
import { absoluteUrl } from "@/lib/site";
import { CopyText } from "./CopyText";

const field = "min-h-[44px] rounded-xl border-2 border-line font-mono text-sm bg-ground px-3 py-2";

export function EmbedBuilder() {
  const [slug, setSlug] = useState(Object.keys(PRODUCTS)[0]);
  const [theme, setTheme] = useState("light");
  const [size, setSize] = useState("md");
  const path = `/badge/${slug}?theme=${theme}&size=${size}`;
  const target = absoluteUrl(slug === "generic" ? "/" : `/projects/${slug}`);
  const markdown = `[![Built by Akshat Gupta](${absoluteUrl(path)})](${target})`;
  const html = `<a href="${target}"><img src="${absoluteUrl(path)}" alt="Built by Akshat Gupta"></a>`;

  return (
    <div className="card">
      <div className="flex flex-wrap gap-5">
        <label className="flex flex-col gap-1.5">
          Project
          <select className={field} value={slug} onChange={(e) => setSlug(e.target.value)}>
            {Object.values(PRODUCTS).map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
            <option value="generic">No specific project</option>
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          Theme
          <select className={field} value={theme} onChange={(e) => setTheme(e.target.value)}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          Size
          <select className={field} value={size} onChange={(e) => setSize(e.target.value)}>
            <option value="md">Medium</option>
            <option value="sm">Small</option>
          </select>
        </label>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={path} alt="Preview of the badge" className="my-8" />
      <Snippet title="Markdown" code={markdown} />
      <Snippet title="HTML" code={html} />
    </div>
  );
}

function Snippet({ title, code }: { title: string; code: string }) {
  return (
    <section aria-label={title} className="mt-8">
      <h2 className="mb-3 text-xl">{title}</h2>
      <pre tabIndex={0} aria-label={`${title} code`} className="mb-3 overflow-x-auto rounded-lg border border-line bg-raised p-4 font-mono text-sm">{code}</pre>
      <CopyText text={code} label={`Copy ${title}`} />
    </section>
  );
}

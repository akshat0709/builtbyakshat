"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProjectDoodle } from "@/components/doodles";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function ThingsIveBuilt() {
  const [peeledCards, setPeeledCards] = useState<Record<string, boolean>>({});

  const togglePeel = (id: string) => {
    setPeeledCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tilts = ["rotate-[-1.5deg]", "rotate-[1.5deg]", "rotate-[-1deg]"];

  return (
    <section
      id="things-built"
      aria-label="All projects"
      className="relative overflow-hidden px-2 pb-8 pt-10"
    >
      {/* Background oversized word */}
      <div
        className="absolute top-4 right-0 text-7xl sm:text-8xl md:text-9xl font-display font-black text-ink/[0.04] dark:text-cream/[0.04] select-none pointer-events-none tracking-tighter"
        aria-hidden="true"
      >
        BUILT.
      </div>

      {/* Tilted Polaroid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.values(PRODUCTS).map((project, idx) => {
          const isPeeled = !!peeledCards[project.slug];
          const tiltClass = tilts[idx % tilts.length];

          return (
            <div
              key={project.slug}
              className={`relative group bg-[#FFFDF7] dark:bg-ink-card border-ink border-2 rounded-2xl p-5 pb-7 shadow-hard-lg dark:shadow-hard-dark-lg ${tiltClass} hover:rotate-0 hover:-translate-y-2 transition-all duration-200 flex flex-col justify-between`}
            >
              {/* Top Polaroid Art Frame */}
              <div className="relative aspect-[4/3] w-full rounded-xl bg-cream/70 dark:bg-ink-deep border-ink border-2 flex items-center justify-center p-4 mb-4 shadow-inner overflow-hidden">
                <ProjectDoodle slug={project.slug} className="h-20 w-24" />

                <div className="absolute right-2.5 top-2.5"><StatusBadge status={project.status} /></div>

                {/* Polaroid corner pin tape */}
                <div
                  className="absolute -top-3 -left-3 w-10 h-4 bg-sunny/60 dark:bg-sunny/40 border border-ink/40 rotate-[-40deg] pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Title & Description */}
              <div className="mb-4">
                <h2 className="text-lg sm:text-xl font-display font-black text-ink dark:text-cream leading-tight mb-2">
                  {project.name}
                </h2>
                <p className="text-xs sm:text-sm font-body text-ink/80 dark:text-cream/80 leading-relaxed">
                  {project.oneLiner}
                </p>
              </div>

              {/* Peel-Corner Stack Reveal Section */}
              <div className="relative pt-3 border-t border-ink/15 dark:border-cream/15">
                {/* Peel toggle button */}
                <div className="flex items-center justify-between mb-2">
                  <button
                    onClick={() => togglePeel(project.slug)}
                    type="button"
                    aria-expanded={isPeeled}
                    aria-label={`${isPeeled ? "Peel back stack" : "Peel corner for stack"} for ${project.name}`}
                    className="group/peel inline-flex items-center gap-1.5 text-xs font-mono font-bold text-teal dark:text-teal hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                  >
                    <span>{isPeeled ? "Peel back stack ▲" : "Peel corner for stack ▾"}</span>
                  </button>

                  <span className="text-[10px] font-mono text-cream/70">
                    #{project.slug}
                  </span>
                </div>

                {/* Stack reveal panel (visible on peel toggle or hover) */}
                <div
                  className={`transition-all duration-200 overflow-hidden ${
                    isPeeled
                      ? "max-h-36 opacity-100 mt-2 mb-3"
                      : "max-h-0 opacity-0 group-hover:max-h-36 group-hover:opacity-100 group-hover:mt-2 group-hover:mb-3"
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-sunny/15 dark:bg-sunny/10 border-ink border text-[11px] font-mono flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-paper dark:bg-ink-deep border border-ink/40 text-ink dark:text-cream font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Verification / Project Links */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Case study: ${project.name}`}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sunny text-ink border-ink border text-[11px] font-mono font-bold shadow-hard-sm hover:bg-sunny/80 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-transform focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                  >
                    <span>Case study</span>
                    <span aria-hidden="true">→</span>
                  </Link>

                  {[
                    { url: project.productUrl, label: project.productLabel, name: `${project.name}: ${project.productLabel}` },
                    { url: project.repoUrl, label: "GitHub", name: `GitHub: ${project.name}` },
                  ].map(
                    (l) =>
                      l.url && (
                        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" aria-label={l.name} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-paper dark:bg-ink-deep border-ink border text-[11px] font-mono font-bold text-ink dark:text-cream hover:bg-sunny shadow-hard-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-transform focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink">
                          {l.label}
                          <span aria-hidden="true">↗</span>
                        </a>
                      )
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}

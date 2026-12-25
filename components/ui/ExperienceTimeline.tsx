"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { experience } from "@/data/profile";
import { TaxiDoodle } from "@/components/doodles/TaxiDoodle";
import Link from "next/link";

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Taxi drives smoothly down the timeline line based on user scroll
  const taxiTopPercent = useTransform(scrollYProgress, [0, 1], ["0%", "88%"]);

  return (
    <section
      id="experience"
      ref={containerRef}
      aria-labelledby="experience-heading"
      className="relative py-12 md:py-16 overflow-hidden"
    >
      {/* Background oversized word */}
      <div
        className="absolute top-4 right-0 text-7xl sm:text-8xl md:text-9xl font-display font-black text-ink/[0.04] dark:text-cream/[0.04] select-none pointer-events-none tracking-tighter"
        aria-hidden="true"
      >
        EXPERIENCE.
      </div>

      <div className="flex items-center justify-between mb-10">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-teal font-bold block mb-1">
            01 / Proven Systems
          </span>
          <h2
            id="experience-heading"
            className="text-2xl sm:text-3xl font-display font-black text-ink dark:text-cream tracking-tight"
          >
            Work Experience
          </h2>
        </div>
      </div>

      {/* Main timeline container with thick ink line */}
      <div className="relative ml-8 pl-9 sm:pl-10 border-l-4 border-cream/40 space-y-12">
        {/* Driving Taxi Doodle: drives down the line as user scrolls */}
        <motion.div
          style={shouldReduceMotion ? { top: "0%" } : { top: taxiTopPercent }}
          className="absolute -left-[30px] sm:-left-[35px] z-10 pointer-events-none select-none transition-none"
          aria-hidden="true"
        >
          <div className="p-1 rounded-full bg-cream-light dark:bg-ink-deep border-ink border shadow-hard-sm">
            <TaxiDoodle className="w-12 h-8 sm:w-14 sm:h-9" decorative />
          </div>
        </motion.div>

        {experience.map((job) => (
          <article key={job.company} className="card relative rotate-[-0.5deg] transition-transform duration-200 hover:rotate-0">
            <div className="mb-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-xl sm:text-2xl">{job.role}</h3>
                <a href={job.companyUrl} target="_blank" rel="noopener noreferrer" className="link mt-1 inline-block font-mono text-sm font-bold">
                  {job.company}
                </a>
              </div>
              <span className="tag self-start whitespace-nowrap">{job.period}</span>
            </div>
            <p className="my-4 leading-relaxed text-cream/90">{job.summary}</p>
            <h4 className="label mb-2">What I built</h4>
            <ul className="mb-6 list-disc space-y-1.5 pl-5 text-cream/90 marker:text-sunny">
              {job.systems.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <h4 className="label mb-2">Stack</h4>
            <ul className="flex flex-wrap gap-2">
              {job.stack.map((tech) => (
                <li key={tech} className="rounded-lg border border-ink bg-ink-deep px-2.5 py-1 font-mono text-xs font-medium transition-transform hover:rotate-2">
                  {tech}
                </li>
              ))}
            </ul>
            <Link href={`/projects/${job.projectSlug}`} className="btn-primary mt-6">
              Read the Orange Taxi case study
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

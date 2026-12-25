"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { education, experience } from "@/data/profile";
import { Odometer } from "@/components/ui/Odometer";

interface Milestone {
  id: string;
  year: string;
  timeframe: string;
  headline: string;
  role: string;
  location?: string;
  summary: string;
  highlights: string[];
  badge: string;
  tabLabel: string;
  href?: string;
}

const job = experience[0];

const MILESTONES: Milestone[] = [
  {
    id: "orange-taxi",
    year: "2026",
    timeframe: "Sep to Dec 2026",
    headline: "Orange Taxi internship",
    role: job.role,
    location: "Delhi NCR",
    summary: job.summary,
    highlights: job.systems,
    badge: "Internship",
    tabLabel: "Orange Taxi",
    href: "/projects/orange-taxi",
  },
  {
    id: "opsly",
    year: "2026",
    timeframe: "Since Nov 2026",
    headline: "OPSLY, software for property companies",
    role: PRODUCTS.opsly.role,
    summary: PRODUCTS.opsly.oneLiner,
    highlights: PRODUCTS.opsly.highlights,
    badge: "Product",
    tabLabel: "OPSLY",
    href: "/projects/opsly",
  },
  {
    id: "rescue-robot",
    year: "2026",
    timeframe: "Early to mid 2026",
    headline: PRODUCTS["autonomous-rescue-robot"].name,
    role: PRODUCTS["autonomous-rescue-robot"].role,
    location: "Bengaluru",
    summary: PRODUCTS["autonomous-rescue-robot"].oneLiner,
    highlights: PRODUCTS["autonomous-rescue-robot"].highlights,
    badge: "Robotics",
    tabLabel: "Rescue robot",
    href: "/projects/autonomous-rescue-robot",
  },
  {
    id: "animal-detection",
    year: "2025",
    timeframe: "2025",
    headline: PRODUCTS["animal-detection"].name,
    role: PRODUCTS["animal-detection"].role,
    location: "Bengaluru",
    summary: PRODUCTS["animal-detection"].oneLiner,
    highlights: PRODUCTS["animal-detection"].highlights,
    badge: "Embedded",
    tabLabel: "Track warning",
    href: "/projects/animal-detection",
  },
  {
    id: "bmsce",
    year: "2024",
    timeframe: education.period,
    headline: education.institution,
    role: "Undergraduate",
    location: "Bengaluru",
    summary: `${education.degree}.`,
    highlights: ["Focus on IoT, cybersecurity and blockchain", "Projects in security, embedded systems and data"],
    badge: "Degree",
    tabLabel: "BMSCE",
  },
  {
    id: "inspire",
    year: "2022",
    timeframe: "2022",
    headline: "INSPIRE Award for a voice-controlled wheelchair",
    role: "Designer and builder",
    summary: "A wheelchair prototype steered by voice, built for people with limited mobility.",
    highlights: ["INSPIRE Award, National Science Exhibition", "Third place, CSIR-CIMFR State Level Science Exhibition"],
    badge: "Award",
    tabLabel: "Wheelchair",
  },
];

export function StoryTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMilestone = MILESTONES[activeIndex] || MILESTONES[0];

  return (
    <section
      id="about"
      className="relative overflow-hidden rounded-[28px] border border-white/[0.07] bg-cobalt-deep bg-[radial-gradient(90%_60%_at_50%_0%,rgba(255,110,40,0.16)_0%,transparent_65%)] shadow-none px-5 sm:px-10 lg:px-14 py-14 sm:py-20 scroll-mt-6"
      style={{
        backgroundImage: "radial-gradient(rgba(255,246,229,0.09) 1.2px, transparent 1.2px)",
        backgroundSize: "22px 22px",
      }}
    >
      {/* Section Header */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-2">
          <span className="whitespace-nowrap px-3 py-1 rounded-full bg-sunny text-ink font-mono text-xs font-bold border-2 border-ink shadow-hard-sm">
            03 / My Story
          </span>
          <span className="font-mono text-xs uppercase tracking-wider text-cream/60">
            Engineering Journey
          </span>
        </div>

        <h2 className="font-poster uppercase text-5xl sm:text-6xl md:text-7xl xl:text-[7.5rem] text-cream leading-[0.9]">
          Let&apos;s roll back the years.
        </h2>
        <p className="font-body text-sm sm:text-base text-cream/75 max-w-xl mt-3 leading-relaxed">
          From a voice-controlled wheelchair in 2022 to ride dispatch and business software today. Pick a milestone and watch the counter roll.
        </p>
      </div>

      {/* Main Odometer Stage & Timeline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Rolling Odometer & Year Navigation */}
        <div className="lg:col-span-5 bg-cream-light dark:bg-charcoal-light p-6 sm:p-8 rounded-2xl border-2 border-charcoal dark:border-stone-line shadow-hard">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-charcoal/60 dark:text-stone-light/80 block mb-2">
            Selected year
          </span>

          {/* ============ Mechanical Odometer Display ============ */}
          <div className="py-4 mb-6 border-y-2 border-dashed border-ink/20 dark:border-cream/20">
            <div className="flex items-center gap-4">
              <Odometer value={activeMilestone.year} className="text-5xl sm:text-6xl" />
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                  disabled={activeIndex === 0}
                  aria-label="Newer milestone"
                  className="w-9 h-9 rounded-lg bg-sunny text-ink border-2 border-ink shadow-hard-sm font-mono font-black active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-40 disabled:shadow-none"
                >
                  ▲
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((i) => Math.min(MILESTONES.length - 1, i + 1))}
                  disabled={activeIndex === MILESTONES.length - 1}
                  aria-label="Older milestone"
                  className="w-9 h-9 rounded-lg bg-sunny text-ink border-2 border-ink shadow-hard-sm font-mono font-black active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-40 disabled:shadow-none"
                >
                  ▼
                </button>
              </div>
            </div>
            <div className="mt-3">
              <span className="block font-mono text-xs font-bold text-teal dark:text-sunny uppercase">
                {activeMilestone.timeframe}
              </span>
              <span className="block font-mono text-[11px] text-charcoal/60 dark:text-stone-light/80">
                {activeMilestone.location}
              </span>
            </div>
          </div>

          {/* Quick Era Navigation Buttons */}
          <div className="space-y-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-charcoal/50 dark:text-stone-light/80 block mb-1">
              Select Milestone
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {MILESTONES.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={activeIndex === idx}
                  className={`p-3 rounded-xl border-2 font-mono text-left transition-all flex items-center justify-between ${
                    activeIndex === idx
                      ? "bg-charcoal text-stone-light dark:bg-stone-light dark:text-charcoal border-charcoal dark:border-stone-light shadow-hard-sm"
                      : "bg-paper dark:bg-charcoal border-charcoal/20 dark:border-stone-line/20 text-charcoal dark:text-stone-light hover:border-charcoal hover:bg-stone-light/80"
                  }`}
                >
                  <div>
                    <span className="block text-base font-black tnum">{m.year}</span>
                    <span className="block text-xs font-bold truncate opacity-90">{m.tabLabel}</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-black/10 dark:bg-white/10">
                    {m.timeframe}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Active Milestone Card */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-8 rounded-2xl bg-paper dark:bg-charcoal border-2 border-charcoal dark:border-stone-line shadow-hard-lg"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="whitespace-nowrap px-3 py-1 rounded-full bg-sunny text-charcoal border border-charcoal font-mono text-xs font-bold">
                  {activeMilestone.badge}
                </span>
                <span className="font-mono text-xs font-bold text-teal dark:text-sunny">
                  {activeMilestone.timeframe}
                </span>
              </div>

              <h3 className="font-display font-black text-2xl sm:text-3xl text-charcoal dark:text-stone-light tracking-tight mb-1">
                {activeMilestone.headline}
              </h3>
              <p className="font-mono text-xs sm:text-sm font-bold text-charcoal/70 dark:text-stone-light/80 mb-4">
                {activeMilestone.role}
              </p>

              <p className="font-body text-sm sm:text-base text-charcoal/85 dark:text-stone-light/85 leading-relaxed mb-6">
                {activeMilestone.summary}
              </p>

              <div className="space-y-2 pt-4 border-t border-charcoal/15 dark:border-stone-line/20">
                <h4 className="font-mono text-xs uppercase tracking-wider font-bold text-charcoal/60 dark:text-stone-light/80">
                  Details
                </h4>
                <ul className="space-y-2">
                  {activeMilestone.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 font-body text-xs sm:text-sm text-charcoal/90 dark:text-stone-light/90">
                      <span className="text-teal font-black text-sm" aria-hidden="true">
                        ✓
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                {activeMilestone.href && (
                  <p className="pt-4">
                    <Link href={activeMilestone.href} className="btn-primary">
                      Read the case study
                    </Link>
                  </p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

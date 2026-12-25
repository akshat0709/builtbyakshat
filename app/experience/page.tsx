import type { Metadata } from "next";
import Link from "next/link";
import { courses, education, experience, profile, recognition } from "@/data/profile";

const description = "Experience and education of Akshat Gupta: software developer intern at Orange Taxi, B.E. at BMS College of Engineering.";

export const metadata: Metadata = {
  title: "Experience",
  description,
  alternates: { canonical: "/experience" },
  openGraph: { title: "Experience of Akshat Gupta", description, url: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <header className="py-14">
        <h1 className="text-6xl sm:text-7xl">Experience</h1>
        {profile.resumeUrl && <a href={profile.resumeUrl} download className="btn-primary mt-7">Download resume</a>}
      </header>

      {experience.map((job) => (
        <section key={job.company} aria-label={job.company} className="grid gap-x-12 gap-y-6 border-t border-line py-12 lg:grid-cols-[320px_1fr]">
          <div>
            <h2 className="text-4xl">{job.company}</h2>
            <p className="mt-3 font-semibold">{job.role}</p>
            <p className="text-muted">{job.period}</p>
            <p className="mt-3"><a className="link" href={job.companyUrl} target="_blank" rel="noopener noreferrer">orange-taxi.com</a></p>
          </div>
          <div className="max-w-prose">
            <p className="text-xl leading-snug">{job.summary}</p>
            <h3 className="mb-2 mt-7 text-xl">What I built</h3>
            <ul className="list-disc space-y-2 pl-5 marker:text-accent">
              {job.systems.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <p className="mt-6 text-muted">{job.stack.join(", ")}</p>
            <p className="mt-6"><Link className="link" href={`/projects/${job.projectSlug}`}>Read the Orange Taxi case study</Link></p>
          </div>
        </section>
      ))}

      <section aria-labelledby="edu" className="grid gap-x-12 gap-y-6 border-t border-line py-12 lg:grid-cols-[320px_1fr]">
        <h2 id="edu" className="text-4xl">Education</h2>
        <div>
          <h3 className="text-2xl">{education.institution}</h3>
          <p className="mt-2">{education.degree}</p>
          <p className="text-muted">{education.period}</p>
          <h3 className="mb-2 mt-8 text-xl">Courses</h3>
          <ul className="space-y-1">{courses.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </section>

      <section aria-labelledby="rec" className="grid gap-x-12 gap-y-6 border-t border-line py-12 lg:grid-cols-[320px_1fr]">
        <h2 id="rec" className="text-4xl">Recognition</h2>
        <ul className="space-y-5">
          {recognition.map((r) => (
            <li key={r.title}><p className="font-semibold">{r.title}</p>{r.detail && <p className="text-muted">{r.detail}</p>}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

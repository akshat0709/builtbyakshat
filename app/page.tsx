import type { Metadata } from "next";
import Link from "next/link";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { ApprovalGate } from "@/components/ApprovalGate";
import { ProjectRow } from "@/components/ProjectRow";
import { MoreProjects } from "@/components/MoreProjects";
import { PRODUCTS } from "@/data/products";
import { profile, experience, education } from "@/data/profile";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const products = Object.values(PRODUCTS);

export default function HomePage() {
  const job = experience[0];
  return (
    <>
      <AnalyticsTracker refSlug="none" />

      <section className="grid items-center gap-12 py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-20">
        <div>
          <h1 className="text-[clamp(4rem,13vw,8.5rem)] leading-[0.86]">Akshat Gupta</h1>
          <p className="mt-6 text-lg font-semibold text-accent">{profile.designation}</p>
          <p className="mt-4 max-w-[34ch] text-2xl leading-snug sm:text-[1.7rem]">
            I build software where the rules matter: who can see a record, who can approve a payment, and what happens
            when a step fails.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="#work" className="btn-primary">Explore my work</Link>
            {profile.resumeUrl && <a href={profile.resumeUrl} download className="btn-quiet">Download resume</a>}
            <Link href="/contact" className="btn-quiet">Contact me</Link>
          </div>
        </div>
        <ApprovalGate />
      </section>

      <section aria-labelledby="about" className="grid gap-10 border-t border-line py-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="copy max-w-prose">
          <h2 id="about" className="mb-5 text-4xl">What I work on</h2>
          <p>
            I work across the stack, from React interfaces to APIs, PostgreSQL and MongoDB schemas, and deployment on
            Vercel, Supabase and Docker. My projects cover rent billing and payroll, ride dispatch, signed donation
            receipts and botnet detection.
          </p>
          <p>
            Security is the thread between them. I am studying computer science with a focus on IoT, cybersecurity and
            blockchain, and I like putting checks where they cannot be skipped, usually in the database.
          </p>
        </div>
        <dl className="space-y-5">
          <Fact term="Experience">
            <Link className="link" href="/experience">{job.role} at {job.company}</Link>, {job.period}
          </Fact>
          <Fact term="Education">{education.degree}, {education.institution}, {education.period}</Fact>
          <Fact term="Main technologies">
            TypeScript, React, PostgreSQL, Supabase, Python, FastAPI. <Link className="link" href="/skills">All skills</Link>
          </Fact>
          <Fact term="Areas">Full-stack products, access control, data modelling, applied cryptography, IoT</Fact>
        </dl>
      </section>

      <section id="work" aria-labelledby="work-title" className="pt-6">
        <h2 id="work-title" className="mb-10 text-5xl">Selected work</h2>
        {products.filter((p) => p.featured).map((p) => <ProjectRow key={p.slug} product={p} />)}
      </section>

      <MoreProjects products={products.filter((p) => !p.featured)} />
    </>
  );
}

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-base text-muted">{term}</dt>
      <dd className="mt-0.5">{children}</dd>
    </div>
  );
}

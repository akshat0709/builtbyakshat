import type { Metadata } from "next";
import { CopyText } from "@/components/CopyText";
import { profile } from "@/data/profile";
import { PageHead } from "@/components/ui/PageHead";
import { Signature } from "@/components/ui/Signature";

const description = "Contact Akshat Gupta by email, LinkedIn or GitHub.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Akshat Gupta", description, url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHead cmd="contact" title="Get in Touch">
        <p>Email is the best way to reach me about a role, a project or a question on something you read here.</p>
      </PageHead>

      <div className="grid gap-8 md:grid-cols-3">
        <section aria-labelledby="channels" className="card md:col-span-2">
          <h2 id="channels" className="mb-4 text-xl sm:text-2xl">Direct channels</h2>
          <p className="mb-5 break-words font-mono text-base font-bold sm:text-xl">
            <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a className="btn-primary" href={`mailto:${profile.email}`}>Write an email</a>
            <CopyText text={profile.email} />
            <a className="btn-quiet" href="/contact.vcf" download="Akshat_Gupta.vcf">Save contact card</a>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
            <a className="btn-quiet" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a className="btn-quiet" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            {profile.resumeUrl && <a className="btn-quiet" href={profile.resumeUrl} download>Download resume</a>}
          </div>
        </section>

        <div className="card self-start">
          <p className="text-sm text-cream/80">Building systems from {profile.location}.</p>
          <Signature className="mt-4 h-16 w-48 max-w-full text-cream" />
          <p className="mt-1 font-mono text-xs font-bold">{profile.name}</p>
        </div>
      </div>
    </>
  );
}

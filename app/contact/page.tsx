import type { Metadata } from "next";
import { CopyText } from "@/components/CopyText";
import { profile } from "@/data/profile";

const description = "Contact Akshat Gupta by email, LinkedIn or GitHub.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Akshat Gupta", description, url: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="py-14">
      <h1 className="text-6xl sm:text-7xl">Contact</h1>
      <p className="mt-5 max-w-prose text-xl">
        Email is the best way to reach me about a role, a project or a question on something you read here.
      </p>
      <p className="condensed mt-12 break-words text-[clamp(1.9rem,6vw,4.2rem)]">
        <a className="hover:text-accent" href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a className="btn-primary" href={`mailto:${profile.email}`}>Write an email</a>
        <CopyText text={profile.email} />
        <a className="btn-quiet" href="/contact.vcf" download="Akshat_Gupta.vcf">Save contact card</a>
      </div>
      <ul className="mt-12 space-y-3 text-lg">
        <li><a className="link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a className="link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
        {profile.resumeUrl && <li><a className="link" href={profile.resumeUrl} download>Download resume</a></li>}
      </ul>
    </div>
  );
}

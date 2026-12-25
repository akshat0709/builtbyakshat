import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { PageHead } from "@/components/ui/PageHead";

const description = "How to report a security problem in this website or in a project owned by Akshat Gupta.";

export const metadata: Metadata = {
  title: "Security policy",
  description,
  alternates: { canonical: "/security" },
  openGraph: { title: "Security policy", description, url: "/security" },
};

const report = `mailto:${profile.email}?subject=${encodeURIComponent("Security report")}&body=${encodeURIComponent(
  "Project and address:\n\nSteps to reproduce:\n\nWhat an attacker could do:\n"
)}`;

export default function SecurityPage() {
  return (
    <>
      <PageHead cmd="security" title="Security Policy" />
      <div className="card copy">
      <p className="text-lg">
        If you find a security problem in this website or in a project I own, please email{" "}
        <a className="link break-words" href={`mailto:${profile.email}`}>{profile.email}</a>.
      </p>
      <h2 className="mb-3 mt-8 text-xl">What to include</h2>
      <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">
        <li>The project and the affected address or file</li>
        <li>Steps that reproduce the problem</li>
        <li>What an attacker could do with it</li>
      </ul>
      <h2 className="mb-3 mt-8 text-xl">While testing</h2>
      <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">
        <li>Do not open other people&apos;s data. If you see personal records, stop and tell me.</li>
        <li>Do not damage or slow down a running service.</li>
        <li>Give me reasonable time to fix the problem before you publish it.</li>
      </ul>
      <p className="mt-8 text-muted">
        I read every report myself. There is no paid bounty. Orange Taxi is run by its own company, so please report
        problems with its service to them.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a className="btn-primary" href={report}>Email a report</a>
        <a className="btn-quiet" href="/.well-known/security.txt">View security.txt</a>
      </div>
      </div>
    </>
  );
}

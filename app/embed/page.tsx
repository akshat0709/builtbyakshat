import type { Metadata } from "next";
import { EmbedBuilder } from "@/components/EmbedBuilder";

const description = "Badges that link a project back to its case study on this site.";

export const metadata: Metadata = {
  title: "Project badges",
  description,
  alternates: { canonical: "/embed" },
  openGraph: { title: "Project badges", description, url: "/embed" },
};

export default function EmbedPage() {
  return (
    <div className="py-14">
      <h1 className="text-6xl">Project badges</h1>
      <p className="mt-5 max-w-prose text-xl">
        Add a badge to a README or website footer. It shows the project&apos;s status and links to its case study.
      </p>
      <EmbedBuilder />
    </div>
  );
}

import type { Metadata } from "next";
import { PageHead } from "@/components/ui/PageHead";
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
    <>
      <PageHead cmd="embed" title="Project Badges">
        <p>Add a badge to a README or website footer. It shows the project&apos;s status and links to its case study.</p>
      </PageHead>
      <EmbedBuilder />
    </>
  );
}

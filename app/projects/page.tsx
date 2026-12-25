import type { Metadata } from "next";
import { PageHead } from "@/components/ui/PageHead";
import { ThingsIveBuilt } from "@/components/ui/ThingsIveBuilt";

const description =
  "Case studies by Akshat Gupta: OPSLY, Orange Taxi, Receipt Verifier, SentinelFL, FoodBridge and embedded projects.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects by Akshat Gupta", description, url: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHead cmd="built" title="Things I've Built">
        <p>
          Each case study starts with a short overview. The technical detail follows, including what is unfinished and
          what I would change.
        </p>
      </PageHead>
      <ThingsIveBuilt />
    </>
  );
}

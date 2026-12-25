import type { Metadata } from "next";
import { ProjectRow } from "@/components/ProjectRow";
import { MoreProjects } from "@/components/MoreProjects";
import { PRODUCTS } from "@/data/products";

const description =
  "Case studies by Akshat Gupta: OPSLY, Orange Taxi, Receipt Verifier, SentinelFL, FoodBridge and embedded projects.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects by Akshat Gupta", description, url: "/projects" },
};

export default function ProjectsPage() {
  const products = Object.values(PRODUCTS);
  return (
    <>
      <header className="py-14">
        <h1 className="text-6xl sm:text-7xl">Projects</h1>
        <p className="mt-5 max-w-prose text-xl">
          Each case study starts with a short overview. The technical detail follows, including what is unfinished and
          what I would change.
        </p>
      </header>
      <h2 className="sr-only">Selected work</h2>
      {products.filter((p) => p.featured).map((p) => <ProjectRow key={p.slug} product={p} />)}
      <MoreProjects products={products.filter((p) => !p.featured)} />
    </>
  );
}

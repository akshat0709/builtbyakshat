import Link from "next/link";
import type { Product } from "@/data/products";
import { CASE_STUDIES } from "@/data/case-studies";
import { DiagramSvg } from "./DiagramSvg";
import { StatusLine } from "./StatusLine";

/** Featured project: the drawing is the project's real architecture diagram, scaled down. */
export function ProjectRow({ product }: { product: Product }) {
  const diagram = CASE_STUDIES[product.slug]?.architecture;
  return (
    <article className="grid gap-8 border-t border-line py-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
      <div>
        <h3 className="condensed text-4xl sm:text-5xl">
          <Link href={`/projects/${product.slug}`} className="hover:text-accent">{product.name}</Link>
        </h3>
        <p className="mt-4 text-xl leading-snug">{product.oneLiner}</p>
        <p className="mt-4 text-muted">{product.problem}</p>
        <dl className="mt-5 grid grid-cols-[4.5rem_1fr] gap-y-1 text-base">
          <dt className="text-muted">Role</dt>
          <dd>{product.role}</dd>
          <dt className="text-muted">Built with</dt>
          <dd>{product.stack.join(", ")}</dd>
        </dl>
        <div className="mt-3"><StatusLine product={product} /></div>
        <ProjectLinks product={product} />
      </div>
      <div>
        {diagram && (
          <div className="rounded-lg border border-line p-4">
            <DiagramSvg diagram={diagram} id={`mini-${product.slug}`} mini />
          </div>
        )}
        <ul className="mt-5 list-disc space-y-1.5 pl-5 text-base marker:text-accent">
          {product.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
      </div>
    </article>
  );
}

export function ProjectLinks({ product }: { product: Product }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link href={`/projects/${product.slug}`} className="btn-primary" aria-label={`View case study: ${product.name}`}>
        View case study
      </Link>
      {product.productUrl && (
        <a className="link" href={product.productUrl} target="_blank" rel="noopener noreferrer">{product.productLabel}</a>
      )}
      {product.repoUrl && (
        <a className="link" href={product.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${product.name} source on GitHub`}>GitHub</a>
      )}
    </div>
  );
}

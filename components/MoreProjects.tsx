import Link from "next/link";
import type { Product } from "@/data/products";
import { StatusLine } from "./StatusLine";

export function MoreProjects({ products }: { products: Product[] }) {
  return (
    <section aria-labelledby="more" className="border-t border-line pt-12">
      <h2 id="more" className="mb-8 text-4xl">More projects</h2>
      <ul className="grid gap-x-14 gap-y-10 md:grid-cols-2">
        {products.map((p) => (
          <li key={p.slug}>
            <h3 className="text-2xl">
              <Link className="link" href={`/projects/${p.slug}`}>{p.name}</Link>
            </h3>
            <p className="mt-2">{p.oneLiner}</p>
            <p className="mt-2 text-base text-muted">{p.stack.join(", ")}</p>
            <div className="mt-1"><StatusLine product={p} /></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

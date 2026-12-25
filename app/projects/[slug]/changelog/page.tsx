import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, PRODUCTS } from "@/data/products";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PRODUCTS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  const url = `/projects/${product.slug}/changelog`;
  return {
    title: `${product.name} changelog`,
    description: `Release notes for ${product.name}.`,
    alternates: { canonical: url, types: { "application/atom+xml": `${url}/feed.xml` } },
    robots: product.changelog?.length ? undefined : { index: false },
  };
}

export default async function ChangelogPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const entries = [...(product.changelog ?? [])].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="py-6">
      <Link href={`/projects/${product.slug}`} className="btn-quiet">{product.name} case study</Link>
      <h1 className="mt-6 text-3xl sm:text-4xl">{product.name} changelog</h1>
      {entries.length === 0 ? (
        <p className="mt-6">No release notes have been published yet.</p>
      ) : (
        <ol className="mt-10 space-y-8">
          {entries.map((e) => (
            <li key={`${e.date}-${e.title}`} className="card">
              <h2 className="text-xl">{e.title}</h2>
              <time dateTime={e.date} className="text-base text-muted">{e.date}</time>
              {e.note && <p className="mt-2">{e.note}</p>}
            </li>
          ))}
        </ol>
      )}
      <p className="mt-10"><a className="link" href={`/projects/${product.slug}/changelog/feed.xml`}>Atom feed</a></p>
    </div>
  );
}

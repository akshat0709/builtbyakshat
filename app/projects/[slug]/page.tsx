import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, PRODUCTS, type Product } from "@/data/products";
import { CASE_STUDIES } from "@/data/case-studies";
import type { Block } from "@/data/case-studies/types";
import { profile } from "@/data/profile";
import { absoluteUrl, jsonLd } from "@/lib/site";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { CopyText } from "@/components/CopyText";
import { DiagramFigure } from "@/components/DiagramFigure";
import { Rich } from "@/components/Rich";
import { RoundsChart } from "@/components/RoundsChart";
import { ProjectDoodle } from "@/components/doodles";
import { ProductAppLinks } from "@/components/ui/ProductAppLinks";
import { StatusBadge } from "@/components/ui/StatusBadge";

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
  const url = `/projects/${product.slug}`;
  const images = [{ url: `/api/og?ref=${product.slug}`, width: 1200, height: 630, alt: `${product.name}, a project by Akshat Gupta` }];
  return {
    title: product.name,
    description: product.oneLiner,
    alternates: { canonical: url },
    openGraph: { title: product.name, description: product.oneLiner, url, siteName: "Akshat Gupta", type: "article", images },
    twitter: { card: "summary_large_image", title: product.name, description: product.oneLiner, images },
  };
}

export default async function ProjectPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const study = CASE_STUDIES[product.slug];

  const toc: [string, string][] = [["overview", "Overview"]];
  if (study) {
    toc.push(["architecture", "Architecture"], ["stack", "Technology choices"], ["implementation", "Implementation"]);
    if (study.decisions.length) toc.push(["decisions", "Decisions and trade-offs"]);
    if (study.shots.length) toc.push(["screens", "Screens"]);
    if (study.planned.length) toc.push(["status", "What is done, what is next"]);
  }
  toc.push(["links", "Links"]);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: product.name,
    description: product.oneLiner,
    creator: { "@type": "Person", name: profile.name },
    keywords: product.stack.join(", "),
    url: absoluteUrl(`/projects/${product.slug}`),
  };

  return (
    <article>
      <AnalyticsTracker refSlug={product.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />

      <Link href="/projects" className="btn-quiet mt-4">
        <span aria-hidden="true">←</span> All projects
      </Link>

      <header className="card relative mt-5">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div className="tile self-start !p-2">
            <ProjectDoodle slug={product.slug} className="h-16 w-20" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="label">Built by {profile.name}</p>
              <StatusBadge status={product.status} />
            </div>
            <h1 className="mt-1 text-4xl sm:text-5xl lg:text-6xl">{product.name}</h1>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-lg font-medium leading-relaxed sm:text-xl">{product.oneLiner}</p>
        <dl className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="tile"><dt className="label">Role</dt><dd className="mt-1 text-[15px]">{product.role}</dd></div>
          <div className="tile"><dt className="label">Built with</dt><dd className="mt-1 text-[15px]">{product.stack.join(", ")}</dd></div>
          <div className="tile"><dt className="label">Status</dt><dd className="mt-1 text-[15px]">{product.statusNote}</dd></div>
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {product.productUrl && <Ext className="btn-primary" href={product.productUrl}>{product.productLabel}</Ext>}
          {product.repoUrl && <Ext className="btn-quiet" href={product.repoUrl}>View source on GitHub</Ext>}
          <CopyText text={absoluteUrl(`/projects/${product.slug}`)} label="Copy link" />
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-10">
        <nav aria-label="On this page" className="no-print hidden lg:block">
          <ul className="sticky top-20 space-y-1 pt-10 font-mono text-[13px]">
            {toc.map(([id, label]) => (
              <li key={id}>
                <a className="block py-1.5 text-muted hover:text-cream" href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 pt-8">
          <section id="overview" aria-labelledby="overview-t" className="card copy scroll-mt-20">
            <h2 id="overview-t" className="mb-5 text-2xl sm:text-3xl">Overview</h2>
            <div className="max-w-prose">
              {(study?.overview.intro ?? [product.oneLiner]).map((p) => <p key={p}>{p}</p>)}
              <h3 className="mb-2 mt-8 text-lg">The problem</h3>
              <p>{product.problem}</p>
              {study && (
                <>
                  <p>{study.overview.why}</p>
                  <h3 className="mb-2 mt-8 text-lg">The approach</h3>
                  {study.overview.approach.map((p) => <p key={p}>{p}</p>)}
                  <h3 className="mb-2 mt-8 text-lg">Who it is for</h3>
                  <p>{study.overview.users}</p>
                </>
              )}
            </div>
            <div className="mt-10 grid gap-8 rounded-xl border border-line bg-ink-deep p-5 sm:p-6 md:grid-cols-2">
              {study && (
                <div>
                  <h3 className="mb-2 text-lg">My part</h3>
                  <p>{study.overview.contribution.summary}</p>
                  <Bullets items={study.overview.contribution.items} />
                  {study.overview.contribution.others && <p className="mt-4 text-base text-muted">{study.overview.contribution.others}</p>}
                </div>
              )}
              <div>
                <h3 className="mb-2 text-lg">Worth knowing</h3>
                <Bullets items={product.highlights} />
              </div>
            </div>
          </section>

          {study && (
            <>
              <Section id="architecture" title="Architecture">
                {study.architecture && <DiagramFigure diagram={study.architecture} />}
                {study.workflow && <DiagramFigure diagram={study.workflow} />}
              </Section>

              <Section id="stack" title="Technology choices">
                <dl className="divide-y divide-line border-y border-line">
                  {study.stack.map((group) => (
                    <div key={group.area} className="grid gap-x-8 gap-y-3 py-5 md:grid-cols-[180px_1fr]">
                      <dt className="text-muted">{group.area}</dt>
                      <dd className="space-y-3">
                        {group.items.map((item) => (
                          <p key={item.name}>
                            <strong className="font-semibold">{item.name}.</strong> {item.why}
                          </p>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Section>

              <Section id="implementation" title="Implementation">
                {study.implementation.map((b) => <BlockView key={b.title} block={b} />)}
                {study.rounds && <RoundsChart values={study.rounds} />}
              </Section>

              {study.decisions.length > 0 && (
                <Section id="decisions" title="Decisions and trade-offs">
                  <div className="space-y-10">
                    {study.decisions.map((d) => (
                      <div key={d.title} className="max-w-prose">
                        <h3 className="text-xl">{d.title}</h3>
                        <dl className="mt-3 space-y-3">
                          <Row term="Problem">{d.problem}</Row>
                          <Row term="Solution">{d.solution}</Row>
                          <Row term="Cost">{d.tradeoff}</Row>
                        </dl>
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              {study.shots.length > 0 && (
                <Section id="screens" title="Screens">
                  <div className="space-y-10">
                    {study.shots.map((s) => (
                      <figure key={s.src}>
                        <a href={s.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${s.caption}`}>
                          <Image src={s.src} width={s.width} height={s.height} alt={s.alt} sizes="(min-width: 1200px) 920px, 100vw" className="h-auto w-full rounded-lg border border-line" />
                        </a>
                        <figcaption className="mt-3 max-w-prose text-base text-muted">{s.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </Section>
              )}

              {study.planned.length > 0 && (
                <Section id="status" title="What is done, what is next">
                  <div className="grid gap-10 md:grid-cols-2">
                    <div><h3 className="text-xl">Built</h3><Bullets items={study.shipped} /></div>
                    <div><h3 className="text-xl">Planned</h3><Bullets items={study.planned} /></div>
                  </div>
                  {study.limitations.length > 0 && (
                    <div className="mt-10 max-w-prose"><h3 className="text-xl">Known limitations</h3><Bullets items={study.limitations} /></div>
                  )}
                </Section>
              )}
            </>
          )}

          <Section id="links" title="Links">
            {product.appLinks && <ProductAppLinks apps={product.appLinks} />}
            <ul className="space-y-2">
              {product.productUrl && <li><Ext className="link" href={product.productUrl}>{product.productLabel}</Ext></li>}
              {product.repoUrl && <li><Ext className="link" href={product.repoUrl}>Source on GitHub</Ext></li>}
              {product.changelog && product.changelog.length > 0 && <li><Link className="link" href={`/projects/${product.slug}/changelog`}>Changelog</Link></li>}
              <li>
                <a className="link" href={`mailto:${profile.email}?subject=${encodeURIComponent(`Question about ${product.name}`)}`}>Ask me about {product.name}</a>
              </li>
            </ul>
            <h3 className="mb-3 mt-10 text-xl">Related projects</h3>
            <ul className="grid gap-6 md:grid-cols-2">
              {product.related.map((slug) => getProduct(slug)).filter((p): p is Product => !!p).map((p) => (
                <li key={p.slug}>
                  <Link className="link text-lg font-semibold" href={`/projects/${p.slug}`}>{p.name}</Link>
                  <p className="mt-1 text-base text-muted">{p.oneLiner}</p>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </article>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="card mt-8 scroll-mt-20">
      <h2 id={`${id}-t`} className="mb-6 text-2xl sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-accent">
      {items.map((i) => <li key={i}><Rich>{i}</Rich></li>)}
    </ul>
  );
}

function Row({ term, children }: { term: string; children: string }) {
  return (
    <div className="grid gap-x-4 sm:grid-cols-[5.5rem_1fr]">
      <dt className="text-muted">{term}</dt>
      <dd><Rich>{children}</Rich></dd>
    </div>
  );
}

function Ext({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function BlockView({ block }: { block: Block }) {
  return (
    <div className="mb-12">
      <h3 className="mb-3 text-xl">{block.title}</h3>
      <div className="copy max-w-prose">
        {block.body.map((p) => <p key={p}><Rich>{p}</Rich></p>)}
        {block.list && <Bullets items={block.list} />}
      </div>
      {block.table && (
        <div className="mt-5 max-w-3xl overflow-x-auto" tabIndex={0} role="region" aria-label={`${block.title}, table`}>
          <table className="w-full min-w-[480px] border-collapse text-left text-base">
            <thead>
              <tr>{block.table.head.map((h) => <th key={h} scope="col" className="border-b border-muted py-2 pr-6 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {block.table.rows.map((row) => (
                <tr key={row[0]} className="align-top">
                  {row.map((cell, i) => <td key={i} className="border-b border-line py-2.5 pr-6"><Rich>{cell}</Rich></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {block.code && (
        <figure className="mt-5 max-w-3xl">
          <pre tabIndex={0} aria-label={block.code.caption} className="overflow-x-auto rounded-lg border border-line bg-ink-deep p-4 font-mono text-[14px] leading-relaxed">
            <code>{block.code.text}</code>
          </pre>
          <figcaption className="mt-2 text-base text-muted">{block.code.caption}</figcaption>
        </figure>
      )}
    </div>
  );
}

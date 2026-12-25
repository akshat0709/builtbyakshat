import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24">
      <h1 className="text-6xl">This page does not exist</h1>
      <p className="mt-5 max-w-prose text-xl">The link may be out of date. Every project has its own page under Projects.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/projects" className="btn-primary">See all projects</Link>
        <Link href="/" className="btn-quiet">Go to the homepage</Link>
      </div>
    </div>
  );
}

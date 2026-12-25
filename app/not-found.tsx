import Link from "next/link";
import { RobotDoodle } from "@/components/doodles/RobotDoodle";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center py-12 text-center">
      <div className="card max-w-lg">
        <RobotDoodle className="mx-auto mb-5 h-20 w-20" decorative />
        <h1 className="text-2xl sm:text-3xl">This page does not exist</h1>
        <p className="mt-3 leading-relaxed text-cream/80">
          The link may be out of date. Every project has its own page under Built.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/projects" className="btn-primary">See all projects</Link>
          <Link href="/" className="btn-quiet">Go to the homepage</Link>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="site mt-24 border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:justify-between">
        <div>
          <p className="condensed text-3xl">Have a system to build?</p>
          <p className="mt-3">
            <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-3">
          <li><a className="link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a className="link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          {profile.resumeUrl && <li><a className="link" href={profile.resumeUrl} download>Resume</a></li>}
          <li><Link className="link" href="/projects">Projects</Link></li>
          <li><Link className="link" href="/security">Security policy</Link></li>
          <li><Link className="link" href="/embed">Project badges</Link></li>
        </ul>
      </div>
      <p className="mx-auto max-w-page px-5 pb-10 text-base text-muted sm:px-8">
        © {new Date().getFullYear()} {profile.name}. Visits are counted anonymously, without cookies.
      </p>
    </footer>
  );
}

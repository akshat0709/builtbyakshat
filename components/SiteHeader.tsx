"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";

const NAV = [
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  // The menu is a native <details>; close it after navigation and on Escape.
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const links = NAV.map((item) => {
    const active = pathname.startsWith(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-[44px] items-center underline-offset-8 hover:text-cream ${
          active ? "text-cream underline decoration-accent decoration-2" : "text-muted"
        }`}
      >
        {item.label}
      </Link>
    );
  });

  const resume = profile.resumeUrl && (
    <a href={profile.resumeUrl} download className="btn-primary">
      Download resume
    </a>
  );

  return (
    <header className="site sticky top-0 z-40 border-b border-line bg-ground">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-page items-center justify-between gap-6 px-5 py-2 sm:px-8">
        <Link href="/" className="condensed flex min-h-[44px] items-center text-2xl">
          Akshat Gupta
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          {links}
          {resume}
        </div>
        <details ref={menu} className="relative md:hidden">
          <summary className="btn-quiet cursor-pointer list-none [&::-webkit-details-marker]:hidden">Menu</summary>
          <div className="absolute right-0 top-[calc(100%+8px)] flex w-60 flex-col rounded-lg border border-line bg-raised p-4 text-lg">
            {links}
            {resume && <div className="mt-3">{resume}</div>}
          </div>
        </details>
      </nav>
    </header>
  );
}

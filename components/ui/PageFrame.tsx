"use client";

import { usePathname } from "next/navigation";

/** Home and case studies use the full width; other pages keep a comfortable measure. */
export function PageFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const wide = pathname === "/" || /^\/projects\/[^/]+$/.test(pathname);
  return (
    <div key={pathname} className={`page-in w-full ${wide ? "" : "mx-auto max-w-4xl"}`}>
      {children}
    </div>
  );
}

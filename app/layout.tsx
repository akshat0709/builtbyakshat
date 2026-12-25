import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { profile, education } from "@/data/profile";
import { SITE_URL } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  display: "swap",
});

const title = "Akshat Gupta, Full-Stack Engineer";
const description =
  "Full-stack engineer in Bengaluru. Case studies on business software, ride dispatch, signed receipts and intrusion detection, with architecture, decisions and limitations.";

export const viewport: Viewport = { themeColor: "#12100E" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Akshat Gupta" },
  description,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  openGraph: { title, description, url: "/", siteName: "Akshat Gupta", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "/icon.svg" },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Full-Stack Engineer",
  url: SITE_URL,
  alumniOf: { "@type": "CollegeOrUniversity", name: education.institution },
  sameAs: [profile.github, profile.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="mx-auto max-w-page px-5 outline-none sm:px-8">
          {children}
        </main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}

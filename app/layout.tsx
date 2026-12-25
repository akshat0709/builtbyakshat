import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { profile, education } from "@/data/profile";
import { jsonLd, SITE_URL } from "@/lib/site";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { LazyCursorBlob } from "@/components/ui/LazyCursorBlob";
import { PageFrame } from "@/components/ui/PageFrame";

const anton = localFont({ src: "./fonts/anton.woff2", variable: "--font-poster", weight: "400", display: "swap" });
const spaceGrotesk = localFont({ src: "./fonts/space-grotesk.woff2", variable: "--font-display", weight: "300 700", display: "swap" });
const plusJakarta = localFont({ src: "./fonts/plus-jakarta-sans.woff2", variable: "--font-body", weight: "200 800", display: "swap" });
const jetbrainsMono = localFont({ src: "./fonts/jetbrains-mono.woff2", variable: "--font-mono", weight: "100 800", display: "swap", preload: false });

const title = "Akshat Gupta, Full-Stack Engineer";
const description =
  "Full-stack engineer in Bengaluru. Case studies on business software, ride dispatch, signed receipts and intrusion detection, with architecture, decisions and limitations.";

export const viewport: Viewport = { themeColor: "#0A0807" };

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
    <html lang="en" className={`dark ${anton.variable} ${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="vesper-canvas min-h-screen text-cream antialiased selection:bg-sunny selection:text-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(personSchema) }} />
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <LazyCursorBlob />
        <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-4 sm:px-8 lg:px-24">
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            <PageFrame>{children}</PageFrame>
          </main>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}

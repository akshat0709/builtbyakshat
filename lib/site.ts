/** Every absolute URL (metadata, sitemap, Open Graph, feeds, badges) derives from SITE_URL. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://builtbyakshat.vercel.app";

export function absoluteUrl(path = ""): string {
  return `${SITE_URL}${path && !path.startsWith("/") ? "/" : ""}${path}`;
}

/** JSON for a <script> tag. Escaping "<" stops any value from closing the tag. */
export function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

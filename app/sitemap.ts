import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/projects",
    ...Object.keys(PRODUCTS).map((slug) => `/projects/${slug}`),
    "/skills",
    "/experience",
    "/contact",
    "/lab",
    "/now",
    "/uses",
    "/colophon",
    "/security",
  ].map((path) => ({ url: absoluteUrl(path) }));
}

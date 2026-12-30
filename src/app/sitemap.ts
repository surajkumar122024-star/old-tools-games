import type { MetadataRoute } from "next";
import { games } from "@/data/games";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/games", "/about", "/contact", "/privacy", "/terms", "/dmca"];
  return [...pages, ...games.map((g) => `/games/${g.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}

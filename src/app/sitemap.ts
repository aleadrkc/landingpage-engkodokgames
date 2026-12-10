import type { MetadataRoute } from "next";
import { SITE_URL, events, mainPages } from "@/lib/site";

export const dynamic = "force-static";

const LAST_MOD = new Date("2026-12-09");

export default function sitemap(): MetadataRoute.Sitemap {
  const main = mainPages.map((key) => ({
    url: `${SITE_URL}/${key ? `${key}/` : ""}`,
    lastModified: LAST_MOD,
    changeFrequency: key === "" ? ("weekly" as const) : ("monthly" as const),
    priority: key === "" ? 1 : 0.8,
  }));
  const eventPages = events.map((e) => ({
    url: `${SITE_URL}${e.path}`,
    lastModified: LAST_MOD,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));
  return [...main, ...eventPages];
}

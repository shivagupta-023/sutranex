import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { servicePath, services } from "@/data/services";
import { site } from "@/data/site";

// Content changes ship with each deploy, so the build time is the last-modified date.
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  const url = (path: string) => new URL(path, site.url).href;

  return [
    {
      url: url("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [url("/images/og-sutranex.jpg"), url("/images/hero.webp")],
    },
    ...services.map(({ id }) => ({
      url: url(servicePath(id)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [url(`${servicePath(id)}/opengraph-image`)],
    })),
    ...projects.map(({ slug, image }) => ({
      url: url(`/work/${slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: [url(image)],
    })),
  ];
}

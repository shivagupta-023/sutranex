import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { servicePath, services } from "@/data/services";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  return ["/", ...services.map(({ id }) => servicePath(id)), ...projects.map(({ slug }) => `/work/${slug}`)].map((path) => ({
    url: new URL(path, site.url).href,
  }));
}

import type { Metadata } from "next";
import { site } from "@/data/site";

export const homeTitle = "SutraNex | Web Design, Custom Software & Digital Growth";

const socialImage = {
  path: "/images/og-sutranex.jpg",
  alt: "SutraNex. Web design, software, and digital growth.",
  width: 1200,
  height: 630,
};

export function absoluteUrl(path: string) {
  return site.url ? new URL(path, site.url).href : undefined;
}

export function resourceUrl(path: string) {
  return absoluteUrl(path) ?? path;
}

export const organizationId = resourceUrl("/#organization");
export const websiteId = resourceUrl("/#website");

type SocialImage = { path: string; alt: string; width?: number; height?: number };

/**
 * Per-page metadata. Pass `image: false` to let a colocated `opengraph-image` file supply the image:
 * an explicit `images` key (even empty) would override it.
 */
export function pageMetadata({ title, description, path, image = socialImage, keywords }: {
  title: string;
  description: string;
  path: string;
  image?: SocialImage | false;
  keywords?: string[];
}): Metadata {
  const home = path === "/";
  const displayTitle = home ? title : `${title} | ${site.name}`;
  const url = absoluteUrl(path);
  const imageUrl = image ? absoluteUrl(image.path) : undefined;
  const images = image && imageUrl ? [{ url: imageUrl, alt: image.alt, width: image.width, height: image.height }] : undefined;

  return {
    title: home ? { absolute: title } : title,
    description,
    ...(keywords && { keywords }),
    alternates: { ...(url && { canonical: url }), types: { "text/plain": [{ url: "/llms.txt", title: "SutraNex for AI assistants" }] } },
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", title: displayTitle, description, url, ...(image && { images }) },
    twitter: { card: "summary_large_image", title: displayTitle, description, ...(image && { images }) },
  };
}

export function breadcrumbData(crumbs: readonly (readonly [name: string, path: string])[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: resourceUrl(path),
    })),
  };
}

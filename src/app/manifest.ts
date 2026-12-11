import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} | Web Design, Custom Software & Digital Growth`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#08080a",
    theme_color: "#08080a",
    icons: [{ src: "/brand/sutranex-mark.png", sizes: "480x480", type: "image/png", purpose: "any" }],
  };
}

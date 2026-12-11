import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Search engines and AI assistants that may crawl, cite, or answer from the site.
const aiCrawlers = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot", "Applebot-Extended",
  "Bingbot", "DuckAssistBot", "meta-externalagent", "Amazonbot", "MistralAI-User", "YouBot", "cohere-ai", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: site.url ? new URL("/sitemap.xml", site.url).href : undefined,
    host: site.url?.host,
  };
}

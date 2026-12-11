import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { BrandLoader } from "@/components/BrandLoader";
import { site } from "@/data/site";
import { homeTitle } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: site.url,
  title: { default: homeTitle, template: "%s | SutraNex" },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url?.href }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  keywords: [
    "web design agency", "website development", "3D websites", "e-commerce development", "WordPress development",
    "SaaS development", "CRM development", "ERP development", "CMS development", "video production",
    "motion graphics", "performance marketing", "SEO", "answer engine optimization", "generative engine optimization",
  ],
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  alternates: { types: { "text/plain": [{ url: "/llms.txt", title: "SutraNex for AI assistants" }] } },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased">
        <BrandLoader />
        {children}
      </body>
    </html>
  );
}

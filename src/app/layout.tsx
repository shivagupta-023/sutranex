import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { BrandLoader } from "@/components/BrandLoader";
import { site } from "@/data/site";
import "./globals.css";

const title = "SutraNex — Digital Development & Growth";

export const metadata: Metadata = {
  metadataBase: site.url,
  title: { default: title, template: "%s | SutraNex" },
  description: site.description,
  alternates: site.url ? { canonical: site.url } : undefined,
  openGraph: {
    type: "website",
    siteName: "SutraNex",
    title,
    description: site.description,
    url: site.url,
    images: site.url ? ["/images/hero.webp"] : undefined,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased">
        <BrandLoader />
        {children}
      </body>
    </html>
  );
}

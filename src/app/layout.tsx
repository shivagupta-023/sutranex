import type { Metadata } from "next";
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
  robots: { index: true, follow: true, "max-image-preview": "large" },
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

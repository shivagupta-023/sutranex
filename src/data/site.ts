export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Services", "services"],
  ["Packages", "packages"],
  ["Work", "work"],
  ["Contact", "contact"],
] as const;

function siteUrl() {
  const value = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  if (!value) return undefined;
  try {
    return new URL(value);
  } catch {
    return undefined;
  }
}

export const site = {
  name: "SutraNex",
  // SITE_URL wins; on Vercel the production domain is used automatically.
  url: siteUrl(),
  email: process.env.CONTACT_EMAIL,
  whatsapp: process.env.WHATSAPP_NUMBER?.replace(/\D/g, ""),
  socials: [
    { name: "LinkedIn", url: process.env.LINKEDIN_URL },
    { name: "Instagram", url: process.env.INSTAGRAM_URL },
  ],
  tagline: "Technology & digital growth agency",
  description: "SutraNex designs and develops websites, 3D experiences, online stores, and custom business software, plus video production and motion graphics, with SEO, AEO, GEO, and performance marketing.",
};

export function inquiryPath(kind: "package" | "service", id: string) {
  return `/?${new URLSearchParams({ [kind]: id })}#project-inquiry`;
}

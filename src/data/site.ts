export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Services", "services"],
  ["Packages", "packages"],
  ["Work", "work"],
  ["Approach", "approach"],
  ["Process", "process"],
  ["Founder", "founder"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
] as const;

export const site = {
  name: "SutraNex",
  url: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  email: process.env.CONTACT_EMAIL,
  whatsapp: process.env.WHATSAPP_NUMBER?.replace(/\D/g, ""),
  socials: [
    { name: "LinkedIn", url: process.env.LINKEDIN_URL },
    { name: "Instagram", url: process.env.INSTAGRAM_URL },
  ],
  description: "SutraNex designs and develops websites, 3D experiences, online stores, and custom business software, with SEO, AEO, GEO, and performance marketing.",
};

export function inquiryPath(kind: "package" | "service", id: string) {
  return `/?${new URLSearchParams({ [kind]: id })}#project-inquiry`;
}

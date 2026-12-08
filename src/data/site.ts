export const navigation = [
  ["Home", "home"], ["About", "about"], ["Services", "services"], ["Work", "work"], ["Contact", "contact"],
] as const;

export const site = {
  url: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  email: process.env.CONTACT_EMAIL,
  whatsapp: process.env.WHATSAPP_NUMBER?.replace(/\D/g, ""),
  socials: [
    { name: "LinkedIn", url: process.env.LINKEDIN_URL },
    { name: "Instagram", url: process.env.INSTAGRAM_URL },
  ],
  description: "SutraNex is a technology and digital growth agency building modern websites, custom software, and digital strategies that move businesses forward.",
};

import type { Answer } from "./services";

export const packages = [
  {
    id: "launch",
    title: "Website Launch",
    scope: "Up to 10 pages",
    description: "A responsive business website for introducing your offer and capturing inquiries.",
    included: ["Web design and development", "Responsive layouts for desktop and mobile"],
    hosting: ["Website hosting for 1 year", "1 domain for 1 year"],
    relatedServices: ["website-development"],
    theme: "neutral",
  },
  {
    id: "commerce",
    title: "Content & Commerce",
    scope: "Up to 24 pages",
    description: "A bigger site your team can edit, with the essentials for getting an online store off the ground.",
    included: ["Responsive web design and development", "Content management system (CMS)", "Starter e-commerce setup"],
    hosting: ["Website hosting for 1 year", "1 domain for 1 year"],
    relatedServices: ["cms-development", "ecommerce-development"],
    theme: "violet",
  },
  {
    id: "custom",
    title: "Custom Platform",
    scope: "Custom scope",
    description: "A custom website or application built around your product, team, or business workflows.",
    included: ["Custom website or web application", "SaaS, CRM, CMS, and ERP modules as scoped"],
    hosting: ["Frontend hosting for 1 year", "Backend hosting for 1 year", "1 free domain for the first year"],
    relatedServices: ["saas-development", "crm-development", "cms-development", "erp-development"],
    theme: "lime",
  },
] as const;

export const homeAnswers: readonly Answer[] = [
  ["What services does SutraNex offer?", "SutraNex designs and develops websites, 3D web experiences, online stores, and WordPress sites. We also build SaaS, CRM, ERP, and CMS platforms and offer performance marketing, SEO, AEO, and GEO."],
  ["Which website package should I choose?", "Choose Website Launch for up to 10 pages. Choose Content & Commerce for up to 24 pages, a CMS, and a starter e-commerce setup. Choose Custom Platform for a custom website, SaaS product, CRM, CMS, or ERP."],
  ["Are hosting and a domain included in each package?", "Yes. Website Launch and Content & Commerce include website hosting and one domain for one year. Custom Platform includes one year each of frontend and backend hosting, plus one free domain for the first year."],
  ["What determines the project quote?", "The quote depends on the page count, content needs, integrations, and complexity of the features. We agree the build scope, hosting setup, domain availability, and renewal terms before work begins."],
  ["How are SEO, AEO, and GEO different?", "SEO improves search discovery and indexing. AEO makes it easier to find direct answers to specific questions. GEO improves the clarity and evidence behind information that AI-assisted search may draw on."],
];

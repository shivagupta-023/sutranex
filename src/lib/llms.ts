import { homeAnswers, packages } from "@/data/packages";
import { projects } from "@/data/projects";
import { serviceGroups, servicePath, services } from "@/data/services";
import { site } from "@/data/site";
import { resourceUrl } from "@/lib/seo";

// Plain-text maps of the site for AI assistants and answer engines (https://llmstxt.org).

const intro = [
  `# ${site.name}`,
  "",
  `> ${site.description}`,
  "",
  `${site.name} is a ${site.tagline.toLowerCase()} founded by Shiva and Deepanshu. It designs and builds websites, online stores, 3D web experiences, and custom business software (SaaS, CRM, ERP, CMS), produces videos and motion graphics, and helps businesses get found through SEO, answer engine optimization (AEO), generative engine optimization (GEO), and performance marketing.`,
  "",
];

const contact = [
  "## Contact",
  "",
  `- [Start a project](${resourceUrl("/#contact")}): Share your goals and SutraNex will reply with next steps and a quote.`,
  ...(site.email ? [`- Email: ${site.email}`] : []),
  ...(site.whatsapp ? [`- WhatsApp: +${site.whatsapp}`] : []),
  ...site.socials.flatMap(({ name, url }) => (url ? [`- ${name}: ${url}`] : [])),
  "",
];

export function llmsIndex() {
  return [
    ...intro,
    "## Services",
    "",
    ...serviceGroups.flatMap((group) => [
      `### ${group.title}`,
      "",
      ...services
        .filter((service) => service.group === group.id)
        .map((service) => `- [${service.title}](${resourceUrl(servicePath(service.id))}): ${service.description}`),
      "",
    ]),
    "## Website packages",
    "",
    ...packages.map((plan) => `- [${plan.title}](${resourceUrl(`/#package-${plan.id}`)}): ${plan.scope}. ${plan.description}`),
    "",
    "## Work",
    "",
    ...projects.map((project) => `- [${project.title}](${resourceUrl(`/work/${project.slug}`)}): ${project.label}, ${project.category}. ${project.description}`),
    "",
    ...contact,
    "## Optional",
    "",
    `- [Full content for AI assistants](${resourceUrl("/llms-full.txt")}): Every service with deliverables and FAQs, package details, projects, and company information.`,
    `- [Frequently asked questions](${resourceUrl("/#faq")}): Answers about services, packages, hosting, timelines, and quotes.`,
    "",
  ].join("\n");
}

export function llmsFull() {
  return [
    ...intro,
    "## About SutraNex",
    "",
    `- Founders: Shiva (Founder & Developer) and Deepanshu (Co-Founder).`,
    `- What SutraNex does: ${site.description}`,
    `- Approach: Discover the business and audience, agree scope and creative direction, design, build and test across devices, then launch and keep improving.`,
    `- Website: ${resourceUrl("/")}`,
    "",
    "## Services",
    "",
    ...serviceGroups.flatMap((group) => [
      `### ${group.title}`,
      "",
      group.description,
      "",
      ...services
        .filter((service) => service.group === group.id)
        .flatMap((service) => [
          `#### ${service.title}`,
          "",
          `URL: ${resourceUrl(servicePath(service.id))}`,
          "",
          service.summary,
          "",
          `Best for: ${service.bestFor}`,
          "",
          "What is included:",
          ...service.deliverables.map(([title, description]) => `- ${title}: ${description}`),
          "",
          "Questions and answers:",
          ...service.answers.flatMap(([question, answer]) => [`- Q: ${question}`, `  A: ${answer}`]),
          "",
        ]),
    ]),
    "## Website packages",
    "",
    "Every package includes first-year hosting and a domain. Quotes depend on page count, content, integrations, and feature complexity.",
    "",
    ...packages.flatMap((plan) => [
      `### ${plan.title} (${plan.scope})`,
      "",
      plan.description,
      "",
      ...plan.included.map((item) => `- ${item}`),
      ...plan.hosting.map((item) => `- ${item}`),
      "",
    ]),
    "## Work",
    "",
    ...projects.flatMap((project) => [
      `### ${project.title}`,
      "",
      `URL: ${resourceUrl(`/work/${project.slug}`)}`,
      `Type: ${project.label}. Category: ${project.category}. Technologies: ${project.technologies.join(", ")}.`,
      "",
      `${project.description} ${project.approach}`,
      "",
      ...project.answers.flatMap(([question, answer]) => [`- Q: ${question}`, `  A: ${answer}`]),
      "",
    ]),
    "## Frequently asked questions",
    "",
    ...homeAnswers.flatMap(([question, answer]) => [`### ${question}`, "", answer, ""]),
    ...contact,
  ].join("\n");
}

export function textResponse(body: string) {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

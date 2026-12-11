import type { Answer } from "./services";

export type ProjectLabel = "Personal Project" | "Independent Client Project" | "Previous Professional Work" | "Concept Project";

type Project = {
  slug: string;
  title: string;
  category: string;
  label: ProjectLabel;
  image: string;
  alt: string;
  technologies: string[];
  description: string;
  approach: string;
  answers: readonly Answer[];
  liveUrl?: string;
  detailsUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "forma", title: "Forma", category: "Architecture portfolio", label: "Concept Project",
    image: "/images/forma.webp", alt: "Cantilevered concrete gallery in monochrome",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    description: "An editorial website concept for an architecture practice, with a gallery-led approach to presenting spaces.",
    approach: "Large photographs and a restrained typographic hierarchy give each space room to breathe. The proposed project index would let visitors move between overview, photography, and project notes without leaving the collection.",
    answers: [
      ["What is the Forma project?", "Forma is a concept website for an architecture practice. It explores an editorial, gallery-led way to present buildings and spaces online."],
      ["Which technologies were used for Forma?", "Forma was designed for Next.js with TypeScript and Tailwind CSS, a stack that supports fast pages and easy content updates."],
      ["Can SutraNex build a similar portfolio website for my studio?", "Yes. SutraNex designs portfolio and studio websites around your projects and photography. Share your work and goals to discuss the scope."],
    ],
  },
  {
    slug: "orbit", title: "Orbit", category: "Digital storefront", label: "Concept Project",
    image: "/images/orbit.webp", alt: "Translucent lavender glass spheres",
    technologies: ["React", "TypeScript", "GSAP"],
    description: "A storefront concept exploring how a small product collection can feel tactile and easy to browse.",
    approach: "The concept pairs generous product photography with concise product information. The proposed motion system uses subtle shifts in depth to connect the collection and product views.",
    answers: [
      ["What is the Orbit project?", "Orbit is a concept storefront that explores how a small product collection can feel tactile and easy to browse online."],
      ["Which technologies were used for Orbit?", "Orbit was designed with React and TypeScript, with GSAP for the motion that connects the collection and product views."],
      ["Can SutraNex build an online store like Orbit?", "Yes. SutraNex builds e-commerce storefronts with product catalogs, checkout, and motion where it helps customers browse. Share your products to discuss the scope."],
    ],
  },
];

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
  },
  {
    slug: "orbit", title: "Orbit", category: "Digital storefront", label: "Concept Project",
    image: "/images/orbit.webp", alt: "Translucent lavender glass spheres",
    technologies: ["React", "TypeScript", "GSAP"],
    description: "A storefront concept exploring how a small product collection can feel tactile and easy to browse.",
    approach: "The concept pairs generous product photography with concise product information. The proposed motion system uses subtle shifts in depth to connect the collection and product views.",
  },
];

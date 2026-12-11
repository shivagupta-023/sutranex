import {
  Blocks, Box, Clapperboard, Cloud, Film, Layers3, Megaphone, MessageSquareQuote, PanelsTopLeft,
  Presentation, Rotate3d, Search, Shapes, ShoppingBag, Smartphone, Sparkles, Target, UsersRound, Workflow, type LucideIcon,
} from "lucide-react";

export const serviceGroups = [
  { id: "web", title: "Web & commerce", description: "Websites, online stores, and interactive experiences." },
  { id: "software", title: "Business software", description: "Applications that connect teams, data, and workflows." },
  { id: "growth", title: "Marketing & search", description: "Paid campaigns and visibility in search and AI answers." },
  { id: "video", title: "Video & motion", description: "Brand films, edits, animation, and short-form content." },
] as const;

export type ServiceGroup = (typeof serviceGroups)[number]["id"];
export type Answer = readonly [question: string, answer: string];

export type Service = {
  id: string;
  group: ServiceGroup;
  title: string;
  icon: LucideIcon;
  description: string;
  summary: string;
  bestFor: string;
  deliverables: readonly (readonly [title: string, description: string])[];
  answers: readonly Answer[];
};

export const services: readonly Service[] = [
  {
    id: "website-development",
    group: "web",
    title: "Web Design & Development",
    icon: PanelsTopLeft,
    description: "Custom, responsive websites built to turn visits into inquiries.",
    summary: "SutraNex designs and develops responsive business websites that explain your offer and make it easy for visitors to get in touch. We plan the pages and content around what customers need to know, then build and test the site across devices.",
    bestFor: "Service businesses, established brands, and teams replacing a dated website.",
    deliverables: [
      ["Page structure", "Map your main pages, navigation, and contact paths around the questions customers ask."],
      ["Design and development", "Create a visual system and build the responsive pages, forms, and integrations in scope."],
      ["Launch checks", "Verify key journeys, mobile layouts, metadata, and page performance before release."],
    ],
    answers: [
      ["Can SutraNex redesign an existing website?", "Yes. We review the current site, identify pages and content worth keeping, and plan redirects where URLs change."],
      ["Do I need a CMS for a business website?", "A CMS is useful when your team needs to update pages or publish regularly. A simpler site can make sense when the content changes infrequently."],
      ["How long does a business website take to build?", "The timeline depends on the number of pages, how ready your content is, and any integrations. We agree a schedule with clear milestones before work begins."],
      ["Will my website be mobile-friendly and fast?", "Yes. Every page is designed for phones, tablets, and desktops, and we check layouts, forms, and loading performance before launch."],
    ],
  },
  {
    id: "3d-websites",
    group: "web",
    title: "3D Websites",
    icon: Box,
    description: "Interactive 3D scenes, product views, and scroll-led storytelling.",
    summary: "A 3D website uses real-time graphics or rendered media to help people explore a product, space, or brand. SutraNex designs the interaction around what visitors need to see, with mobile and reduced-motion alternatives planned alongside it.",
    bestFor: "Product launches, portfolios, and brands that need to demonstrate form, material, or interaction.",
    deliverables: [
      ["Interaction design", "Storyboard what the visitor can rotate, reveal, or control and where the experience should guide them."],
      ["Optimized 3D scenes", "Prepare models, textures, and lighting for browser rendering with a budget for download and GPU cost."],
      ["Accessible alternatives", "Use a poster or lighter presentation where real-time 3D is unavailable, with text and essential actions kept accessible."],
    ],
    answers: [
      ["Does a 3D website work on phones?", "Yes, when the scene is designed for touch and mobile hardware. We adapt scene complexity and use a lighter alternative where appropriate."],
      ["What 3D assets should I provide?", "A product model is useful if you have one. Reference photos, dimensions, and material details help us scope the work when a model still needs to be made."],
      ["Will a 3D website slow down my site?", "It can if it is not planned carefully. We budget model size, textures, and GPU cost, load 3D only where it adds value, and keep a lighter fallback ready."],
      ["Is a 3D website good for SEO?", "Yes, when the important text stays in regular HTML. We keep headings, descriptions, and links crawlable alongside the 3D scene."],
    ],
  },
  {
    id: "ecommerce-development",
    group: "web",
    title: "E-commerce Development",
    icon: ShoppingBag,
    description: "Storefronts with clear catalogs, product pages, and checkout flows.",
    summary: "SutraNex builds online stores around how customers find products, compare options, and complete checkout. We scope the storefront alongside the catalog, payment, shipping, and inventory requirements that affect day-to-day operations.",
    bestFor: "Brands launching a first store and merchants improving an existing buying journey.",
    deliverables: [
      ["Storefront and catalog", "Plan categories, product pages, variants, and the content customers need to make a decision."],
      ["Checkout configuration", "Connect the agreed payment and shipping options and test the purchase flow on desktop and mobile."],
      ["Store handover", "Document how the team will manage products, orders, and routine store updates."],
    ],
    answers: [
      ["Can I launch a small store first?", "Yes. The Content & Commerce package supports a starter store. Confirm the catalog, payment and shipping requirements with us before choosing a scope."],
      ["Can you move my existing catalog?", "Catalog migration can be included. We review the source data, product variants, images, and URL changes to estimate the work."],
      ["Which payment options can my store accept?", "Common options include cards, UPI, wallets, and cash on delivery, depending on the payment provider you choose. We confirm the provider and setup during scoping."],
      ["Can I manage products and orders myself?", "Yes. We set up the store so your team can add products, update stock, and manage orders, and we walk you through the routine tasks at handover."],
    ],
  },
  {
    id: "wordpress",
    group: "web",
    title: "WordPress Development",
    icon: Blocks,
    description: "Editable WordPress websites with tailored layouts and publishing workflows.",
    summary: "SutraNex builds WordPress websites so teams can maintain pages and publish content using familiar editing tools. We match the theme, editor, and plugins to the project and plan for updates, backups, and performance.",
    bestFor: "Content-led sites, service businesses, and teams that already work in WordPress.",
    deliverables: [
      ["Themes and reusable blocks", "Build layouts and reusable sections that keep new pages consistent with the design."],
      ["Content migration", "Map content, redirects, and media before moving material from an existing site where in scope."],
      ["Maintenance handover", "Show editors how to publish safely and document the site's dependencies and update routine."],
    ],
    answers: [
      ["Can my team edit the site without code?", "Yes. We set up editable content and reusable sections for common changes. Custom functionality may still need a developer."],
      ["Can you keep my current WordPress content?", "Usually. We audit the current theme, plugins, and content first to determine what can move cleanly and what needs rebuilding."],
      ["Is WordPress secure?", "WordPress can be kept secure with regular updates, reliable plugins, strong logins, and backups. We set these up and document the update routine for your team."],
      ["Can you speed up a slow WordPress site?", "Often, yes. We review the theme, plugins, images, and hosting to find what slows the site down, then prioritise the fixes with the most impact."],
    ],
  },
  {
    id: "saas-development",
    group: "software",
    title: "SaaS Development",
    icon: Cloud,
    description: "Subscription-ready web apps, dashboards, and product workflows.",
    summary: "SutraNex builds software-as-a-service products that customers can use in a browser. We start with the core workflow and scope account management, permissions, data and subscriptions around how the product will operate.",
    bestFor: "Founders bringing a product to market and teams extending an existing SaaS platform.",
    deliverables: [
      ["Product scope", "Translate the core user journey into a buildable release with clear acceptance criteria."],
      ["Application development", "Build the agreed screens, APIs, account flows, and integrations with maintainable code."],
      ["Release setup", "Plan deployment, environment configuration, and operational handover for the application."],
    ],
    answers: [
      ["Can you build a SaaS MVP first?", "Yes. We identify the smallest complete workflow customers can use, then scope the features needed to release it and learn from it."],
      ["Can SaaS billing be included?", "Billing integrations can be scoped. The design depends on the provider, billing model, account structure, and access rules you need."],
      ["Which technology do you use for SaaS products?", "We choose the stack around the product's needs and the team that will maintain it, commonly modern web frameworks with a managed database and cloud hosting."],
      ["Who owns the code and data?", "You do. The agreed source code, data, and accounts belong to your business, and we hand over access and documentation at the end of the project."],
    ],
  },
  {
    id: "crm-development",
    group: "software",
    title: "CRM Development",
    icon: UsersRound,
    description: "Lead management, sales pipelines, and customer records in one place.",
    summary: "A customer relationship management system connects leads, contacts, and follow-up activity. SutraNex builds CRM workflows around how your team qualifies inquiries, tracks opportunities, and manages customer information.",
    bestFor: "Sales teams coordinating leads and follow-ups across spreadsheets or disconnected tools.",
    deliverables: [
      ["Data model and pipeline", "Define the records, sales stages, owners, and information needed at each step."],
      ["Intake and follow-up", "Connect agreed lead sources, assignment rules, and reminders to reduce manual handoffs."],
      ["Permissions and reporting", "Define who can access or edit records and which pipeline views the team needs."],
    ],
    answers: [
      ["Can leads from our website enter the CRM?", "Yes, if the form and CRM integration are in scope. We agree where leads should go, how they are assigned, and how duplicates are handled."],
      ["When is a custom CRM worthwhile?", "A custom CRM is worth considering when existing tools cannot support a critical workflow or integration. Start by identifying what needs to change and what already works."],
      ["Can a custom CRM work on mobile?", "Yes. We can design key screens, such as lead lists and follow-up reminders, to work well on phones for teams that work on the move."],
      ["Can you migrate data from spreadsheets or another CRM?", "Yes. We review the existing data, clean up duplicates where agreed, map fields to the new CRM, and test the import before going live."],
    ],
  },
  {
    id: "erp-development",
    group: "software",
    title: "ERP Development",
    icon: Workflow,
    description: "Operations software for inventory, approvals, reporting, and handoffs.",
    summary: "Enterprise resource planning software connects operational processes and their data. SutraNex scopes ERP modules around specific workflows such as inventory, orders, and approvals, with attention to data ownership and reporting.",
    bestFor: "Businesses consolidating operational data or replacing manual handoffs between teams.",
    deliverables: [
      ["Workflow mapping", "Document how orders, inventory, or approvals move today and where information gets duplicated."],
      ["Modules and integrations", "Build the agreed modules, roles, and interfaces between the systems involved."],
      ["Migration and rollout", "Plan how records move, how exceptions are handled, and how each team begins using the new workflow."],
    ],
    answers: [
      ["Can an ERP project start with one module?", "Yes. Start with a well-defined workflow, such as inventory or approvals, then identify the data it shares with other modules before expanding."],
      ["Can an ERP connect to existing tools?", "Integrations can be scoped. We review available APIs, ownership of key records, and how errors and reconciliation should be handled."],
      ["How is a custom ERP different from ready-made software?", "Ready-made ERP software expects you to follow its process. A custom ERP is built around how your business already works, covering only the modules you need."],
      ["How do you keep business data secure?", "We use role-based access, secure hosting, encrypted connections, and regular backups, and agree who can view or change each type of record."],
    ],
  },
  {
    id: "cms-development",
    group: "software",
    title: "CMS Development",
    icon: Layers3,
    description: "Content models and editing tools built for your publishing team.",
    summary: "A content management system gives editors a way to maintain pages and publish updates. SutraNex designs CMS models, permissions, and editorial workflows around who manages content and where it is displayed.",
    bestFor: "Teams managing repeatable content such as resources, case studies, product information, or landing pages.",
    deliverables: [
      ["Content modeling", "Define the fields, relationships, and reusable types editors will work with."],
      ["Editing and publishing", "Set up practical editor views, preview flows, and permission levels based on the team’s needs."],
      ["Integration and handover", "Connect the CMS to the site or application and document common publishing tasks."],
    ],
    answers: [
      ["What is a headless CMS?", "A headless CMS manages content separately from the website or app that displays it. It can suit teams that publish the same content to multiple interfaces."],
      ["Does the Content & Commerce package include a CMS?", "Yes. Content & Commerce includes a CMS, a starter e-commerce setup, and up to 24 pages."],
      ["Can editors preview content before publishing?", "Yes. We can set up preview and draft workflows so editors see exactly how a page will look before it goes live."],
      ["Which CMS should I choose?", "It depends on who edits content, how often, and where it is displayed. We compare options such as WordPress and headless CMS platforms against your needs before recommending one."],
    ],
  },
  {
    id: "performance-marketing",
    group: "growth",
    title: "Performance Marketing",
    icon: Target,
    description: "Paid campaigns and landing pages tied to measurable business goals.",
    summary: "SutraNex plans performance marketing around a measurable action, such as a qualified inquiry or sale. The work can connect campaign strategy, landing pages, and conversion tracking so teams can make more informed budget decisions.",
    bestFor: "Businesses that want to understand which paid campaigns generate leads or sales.",
    deliverables: [
      ["Campaign planning", "Define the audience, offer, channels, and conversion goals before spending."],
      ["Landing page alignment", "Bring the campaign message and landing page together around the action the visitor should take."],
      ["Measurement", "Define tracking events and reporting around conversion quality, volume, and cost."],
    ],
    answers: [
      ["Is ad spend part of the service?", "The scope and media budget are agreed separately. Ad spend is the amount paid to the advertising platform."],
      ["What should I measure first?", "Start with a reliable event that represents a valuable action. Where possible, connect lead or sales quality to the campaign that brought the visitor."],
      ["Which platforms do you run ads on?", "We plan campaigns on the platforms where your customers spend time, commonly Google and Meta (Facebook and Instagram), based on your goals and budget."],
      ["How soon can I expect results from ads?", "Campaigns usually need a learning period to gather data. We review early signals, adjust targeting and creative, and report on the results that matter to your business."],
    ],
  },
  {
    id: "seo",
    group: "growth",
    title: "Search Engine Optimization",
    icon: Search,
    description: "Technical, on-page, and local SEO for sustainable search visibility.",
    summary: "SutraNex helps businesses improve search visibility through technical SEO, useful page content, and better internal linking. We look for issues in how pages are crawled, indexed, and understood, then prioritize changes against your goals.",
    bestFor: "Businesses launching a site, migrating content, or looking to reach more relevant searchers.",
    deliverables: [
      ["Technical review", "Check crawl paths, indexing signals, redirects, duplicate URLs, and page performance."],
      ["On-page and local SEO", "Improve titles, page structure, and internal links. Where relevant, review local landing pages and business profile information."],
      ["Search measurement", "Define a baseline and track indexing, relevant queries, and actions that matter to the business."],
    ],
    answers: [
      ["Can SEO guarantee a ranking?", "Search rankings depend on many factors, including relevance, competition, and indexing. We can identify and improve the issues within your control."],
      ["How do I prepare for a site migration?", "Inventory important pages, map old URLs to their replacements, and verify redirects, canonical URLs, and sitemaps before and after launch."],
      ["How long does SEO take to show results?", "SEO builds over time. Technical fixes can help quickly, while content and authority improvements usually take several months to show steady gains."],
      ["Do you offer local SEO for businesses in one city?", "Yes. We improve local landing pages, business profile information, and location signals so nearby customers can find you more easily."],
    ],
  },
  {
    id: "aeo",
    group: "growth",
    title: "Answer Engine Optimization",
    icon: MessageSquareQuote,
    description: "Direct answers and clearer content for question-led discovery.",
    summary: "Answer Engine Optimization (AEO) makes it easier for readers and answer systems to find a direct response on a page. SutraNex pairs real audience questions with concise answers, the context needed to understand them, and links to the relevant next step.",
    bestFor: "Service sites explaining how an offer works, what it includes, and who it is for.",
    deliverables: [
      ["Question research", "Identify the questions prospects ask when they compare options, plan a project, or evaluate cost and scope."],
      ["Answer-led page edits", "Put the answer close to the question, then add examples, limits, and supporting detail where useful."],
      ["Content validation", "Review that answers match the actual offering and that related pages are linked with descriptive text."],
    ],
    answers: [
      ["What is the difference between AEO and SEO?", "SEO improves how pages are discovered and understood in search. AEO focuses on how clearly a page answers specific questions. The same page can benefit from both."],
      ["Do all pages need an FAQ?", "Add questions when they help readers make a decision. On some pages the clearest answer belongs in the introduction, a comparison, or the main service description."],
      ["Which questions should my website answer?", "Start with the questions customers ask before they buy, such as cost factors, timelines, process, and comparisons. We research these and map them to the right pages."],
      ["Does AEO help with voice search?", "Yes. Clear, direct answers close to the question make it easier for voice assistants and answer engines to use your content."],
    ],
  },
  {
    id: "geo",
    group: "growth",
    title: "Generative Engine Optimization",
    icon: Sparkles,
    description: "Clear, well-supported content for discovery in AI-generated search.",
    summary: "Generative Engine Optimization (GEO) improves how clearly AI-assisted search can understand a site's content. SutraNex focuses on crawlable pages, accurate entity information, and specific claims that readers and systems can verify.",
    bestFor: "Teams whose buyers compare services using AI-assisted search and want their online information to be easier to understand.",
    deliverables: [
      ["Entity and content review", "Check that your business name, services, and key details are described consistently across important pages."],
      ["Evidence and context", "Improve pages with specific explanations, examples, and trustworthy references where they substantiate a claim."],
      ["Visibility tracking", "Monitor indexing and the available AI-search reports after publication, where the platform supports them."],
    ],
    answers: [
      ["Does GEO replace technical SEO?", "No. The work builds on accessible, crawlable pages and accurate content. Clear facts, original detail, and indexability are useful for search and AI-assisted discovery."],
      ["Can SutraNex guarantee AI citations?", "Citation and inclusion decisions belong to each platform. We can improve page clarity and discoverability and monitor available visibility signals over time."],
      ["Which AI search tools does GEO focus on?", "GEO improves content clarity for AI-assisted search in general, including tools such as Google AI Overviews, ChatGPT search, and Perplexity."],
      ["What is an llms.txt file?", "An llms.txt file is a plain-text summary of a website with links to its key pages. It gives AI tools a clear map of your services and information."],
    ],
  },
  {
    id: "video-production",
    group: "video",
    title: "Video Production",
    icon: Clapperboard,
    description: "Brand films, product shoots, and corporate videos planned from script to final cut.",
    summary: "SutraNex plans and produces videos that explain your business, product, or story. We start with the message and where the video will be shown, then handle the script, shoot plan, and edit around that purpose.",
    bestFor: "Brands that need a company film, product video, testimonial, or launch video.",
    deliverables: [
      ["Concept and script", "Define the audience, key message, and call to action, then write the script and shot list."],
      ["Shoot planning", "Plan locations, people on camera, product setup, and the shots needed for each format."],
      ["Final delivery", "Deliver the edited video in the sizes and formats needed for your website, social channels, or ads."],
    ],
    answers: [
      ["Where can the shoot happen?", "Shoot locations depend on the project. We agree the location, crew, and schedule while scoping the work."],
      ["Can one shoot cover several videos?", "Yes. Planning the shot list in advance lets one shoot provide a main video plus shorter cuts for social media and ads."],
      ["How long does a video project take?", "It depends on scripting, the shoot schedule, and the number of edits and versions. We agree a timeline with milestones before production starts."],
      ["Do you provide scriptwriting and voiceover?", "Yes. We can write the script, arrange a voiceover, and plan on-screen text so the message is clear even with the sound off."],
    ],
  },
  {
    id: "video-editing",
    group: "video",
    title: "Video Editing & Post-Production",
    icon: Film,
    description: "Editing, color grading, sound, subtitles, and captions for your raw footage.",
    summary: "SutraNex edits raw footage into finished videos with a clear structure and pace. Post-production can include color correction, sound cleanup, music, subtitles, titles, and versions resized for different platforms.",
    bestFor: "Creators, coaches, and businesses that record their own footage and need it edited consistently.",
    deliverables: [
      ["Story edit", "Select the strongest takes and structure the video so the main point arrives quickly."],
      ["Color, sound, and graphics", "Balance color and audio, add music, titles, lower thirds, and branded elements."],
      ["Captions and versions", "Add subtitles and export versions for landscape, square, and vertical formats."],
    ],
    answers: [
      ["How should I send my footage?", "Share the original files through a cloud drive link. Original files keep more quality than footage sent through chat apps."],
      ["Can you edit videos every month?", "Yes. A recurring editing plan can cover an agreed number of videos per month with a consistent style."],
      ["How many revisions are included?", "The number of revision rounds is agreed in the scope before work starts, so both sides know what to expect."],
      ["Can you add subtitles in different languages?", "Yes. We can add subtitles in English, Hindi, and other languages your audience uses."],
    ],
  },
  {
    id: "motion-graphics",
    group: "video",
    title: "Motion Graphics",
    icon: Shapes,
    description: "Animated logos, kinetic typography, and branded graphics that move.",
    summary: "Motion graphics use animated shapes, type, and illustration to make information easier to follow. SutraNex designs motion that fits your brand, from logo animations and intros to animated data and social posts.",
    bestFor: "Brands that want recognizable intros, animated social posts, or information explained visually.",
    deliverables: [
      ["Style frames", "Design key frames that set the colors, type, and visual style before animation begins."],
      ["Animation", "Animate logos, titles, icons, and transitions with timing that matches the voiceover or music."],
      ["Brand motion kit", "Deliver reusable intros, outros, and lower thirds for future videos."],
    ],
    answers: [
      ["What files do you need for a logo animation?", "A vector logo file, such as SVG, AI, or PDF, works best. We can rebuild a logo if only an image is available."],
      ["Can motion graphics be used on a website?", "Yes. Animations can be exported as lightweight video or web-ready formats for use in hero sections and product pages."],
      ["How long should a logo animation be?", "Most logo animations work well between 3 and 8 seconds, long enough to feel polished without delaying the main content."],
      ["Can I get my animation in different formats?", "Yes. We export in the formats you need, such as MP4 for social media, transparent video for editing, or lightweight files for websites."],
    ],
  },
  {
    id: "3d-animation",
    group: "video",
    title: "3D Product Animation",
    icon: Rotate3d,
    description: "Photorealistic 3D renders and animations that show products from every angle.",
    summary: "3D product animation shows form, materials, and features in ways that can be hard to film. SutraNex models and animates products for launch videos, exploded views, and website visuals, using one asset across several formats.",
    bestFor: "Product brands, manufacturers, and launches where the product is not yet available to film.",
    deliverables: [
      ["3D modeling and materials", "Build or prepare the product model with accurate materials, colors, and lighting."],
      ["Animation and renders", "Animate rotations, exploded views, and feature highlights, plus still renders for listings."],
      ["Web and ad formats", "Export the animation for ads and social media, and reuse the model on a 3D website where planned."],
    ],
    answers: [
      ["Do I need a 3D model already?", "No. CAD files help, but we can model products from photos, dimensions, and reference images."],
      ["Can the same model be used on my website?", "Yes. The model can be optimized for real-time display on a 3D website or product viewer."],
      ["What is an exploded view animation?", "An exploded view separates a product into its parts to show how it is built and how components fit together. It is useful for technical and premium products."],
      ["Can I also get still images from the 3D model?", "Yes. The same model can produce high-resolution renders for product listings, ads, and packaging."],
    ],
  },
  {
    id: "explainer-videos",
    group: "video",
    title: "Explainer Videos",
    icon: Presentation,
    description: "Short animated or live-action videos that explain a product or service clearly.",
    summary: "An explainer video tells people what you do, how it works, and why it matters in a short format. SutraNex writes the script, records or sources the voiceover, and creates animation or screen recordings around the message.",
    bestFor: "SaaS products, apps, and services that take a few sentences to understand.",
    deliverables: [
      ["Script and storyboard", "Write a short script and storyboard each scene before production begins."],
      ["Voiceover and animation", "Produce the voiceover and animate the scenes, product screens, or illustrations."],
      ["Website and sales use", "Deliver versions for your website, sales decks, onboarding, and social channels."],
    ],
    answers: [
      ["How long should an explainer video be?", "Many explainers work well between 60 and 90 seconds. Shorter cuts can be made for ads and social posts."],
      ["Can it be made in Hindi or other languages?", "Yes. Voiceover and subtitles can be produced in the languages your customers use."],
      ["Animated or live-action explainer: which is better?", "Animation suits abstract ideas and software products, while live action builds trust with real people and places. We recommend a style based on your message and audience."],
      ["Where should I use an explainer video?", "Common places include your homepage, product pages, sales presentations, onboarding emails, and ads."],
    ],
  },
  {
    id: "reels-shorts",
    group: "video",
    title: "Reels & Short-Form Content",
    icon: Smartphone,
    description: "Instagram Reels, YouTube Shorts, and vertical videos made for social feeds.",
    summary: "Short-form video helps people discover your brand in social feeds. SutraNex plans content ideas, hooks, and formats, then edits vertical videos with captions, music, and branding for a consistent posting schedule.",
    bestFor: "Businesses and personal brands that want to post regular video content on Instagram and YouTube.",
    deliverables: [
      ["Content plan", "Build a monthly calendar of ideas, hooks, and formats around your audience and offers."],
      ["Vertical editing", "Edit fast-paced vertical videos with captions, music, transitions, and branded elements."],
      ["Covers and captions", "Prepare thumbnails, cover frames, and post captions ready for publishing."],
    ],
    answers: [
      ["How many reels should a business post?", "Consistency matters more than volume. Start with a number you can sustain each week, then adjust based on what performs."],
      ["Can you film the reels as well?", "Filming can be included in the scope, or we can guide your team to record footage on a phone."],
      ["What makes a reel perform well?", "A strong hook in the first seconds, a clear single idea, captions, and a consistent posting rhythm. We plan and edit around these points."],
      ["Can the same video be used on Instagram and YouTube?", "Yes. We export vertical versions sized for Instagram Reels and YouTube Shorts, with captions and covers for each platform."],
    ],
  },
  {
    id: "video-ads",
    group: "video",
    title: "Video Ad Creatives",
    icon: Megaphone,
    description: "Performance-focused video ads for Meta, YouTube, and other paid channels.",
    summary: "Video ad creatives are built to stop the scroll and lead to a measurable action. SutraNex produces ad variations with different hooks, offers, and formats so campaigns can test which creative brings better results.",
    bestFor: "Businesses running paid campaigns that need fresh creative to test and scale.",
    deliverables: [
      ["Hook and angle testing", "Write several opening hooks and message angles for each offer."],
      ["Ad variations", "Produce versions in the aspect ratios and lengths required by each ad platform."],
      ["Creative reporting", "Review which creatives perform with your campaign data and plan the next round."],
    ],
    answers: [
      ["Is ad spend included?", "No. Creative production is scoped separately from the media budget paid to the advertising platform."],
      ["How many ad versions should we test?", "Testing a few distinct hooks or angles usually teaches more than many small variations of the same idea."],
      ["Which video ad length works best?", "Short ads of around 6 to 30 seconds suit most social placements, while longer formats can work for retargeting. We create lengths matched to each placement."],
      ["Do you write the ad scripts?", "Yes. We write hooks, scripts, and on-screen text for each ad angle, then produce the variations for testing."],
    ],
  },
];

export function servicePath(id: string) {
  return `/services/${id}`;
}

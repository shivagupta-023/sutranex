import { StructuredData } from "@/components/StructuredData";
import { homeAnswers, packages } from "@/data/packages";
import { serviceGroups, servicePath, services } from "@/data/services";
import { site } from "@/data/site";
import { homeTitle, organizationId, pageMetadata, resourceUrl, websiteId } from "@/lib/seo";
import { Animation } from "@/components/Animation";
import { WhyUs, Process, Founder } from "@/components/Approach";
import { Contact, Footer } from "@/components/Contact";
import { Hero, Marquee } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Portfolio } from "@/components/Portfolio";
import { About } from "@/components/Studio";
import { Services } from "@/components/Services";
import { Packages } from "@/components/Packages";
import { Faq } from "@/components/Faq";

export const metadata = pageMetadata({ title: homeTitle, description: site.description, path: "/" });

export default function Home() {
  return (
    <>
      <StructuredData data={{
        "@graph": [
          {
            "@type": "Organization",
            "@id": organizationId,
            name: site.name,
            url: resourceUrl("/"),
            description: site.description,
            logo: resourceUrl("/brand/sutranex-mark.png"),
            founder: [{ "@type": "Person", name: "Shiva" }, { "@type": "Person", name: "Deepanshu" }],
            slogan: "Building digital experiences. Accelerating business growth.",
            knowsAbout: [...services.map(({ title }) => title), "SEO", "Answer Engine Optimization", "Generative Engine Optimization"],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "SutraNex services",
              itemListElement: serviceGroups.map((group) => ({
                "@type": "OfferCatalog",
                name: group.title,
                description: group.description,
                itemListElement: services.filter((service) => service.group === group.id).map(({ id, title, description }) => ({
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: title, description, url: resourceUrl(servicePath(id)) },
                })),
              })),
            },
            ...((site.email || site.whatsapp) && {
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "sales",
                email: site.email || undefined,
                telephone: site.whatsapp ? `+${site.whatsapp}` : undefined,
                availableLanguage: ["English", "Hindi"],
              },
            }),
            email: site.email || undefined,
            sameAs: site.socials.flatMap(({ url }) => url ? [url] : []),
          },
          {
            "@type": "WebSite",
            "@id": websiteId,
            url: resourceUrl("/"),
            name: site.name,
            description: site.description,
            inLanguage: "en-IN",
            publisher: { "@id": organizationId },
          },
          {
            "@type": "WebPage",
            "@id": resourceUrl("/#webpage"),
            url: resourceUrl("/"),
            name: homeTitle,
            description: site.description,
            isPartOf: { "@id": websiteId },
            about: { "@id": organizationId },
            primaryImageOfPage: resourceUrl("/images/og-sutranex.jpg"),
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "#home p"] },
          },
          {
            "@type": "ItemList",
            name: "SutraNex services",
            itemListElement: services.map(({ id, title, description }, index) => ({
              "@type": "ListItem", position: index + 1, name: title, description, url: resourceUrl(servicePath(id)),
            })),
          },
          {
            "@type": "ItemList",
            name: "SutraNex website packages",
            itemListElement: packages.map((plan, index) => ({
              "@type": "ListItem", position: index + 1, name: plan.title,
              description: [plan.scope, ...plan.included, ...plan.hosting].join(". "),
              url: resourceUrl(`/#package-${plan.id}`),
            })),
          },
          {
            "@type": "FAQPage",
            "@id": resourceUrl("/#faq"),
            mainEntity: homeAnswers.map(([question, answer]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          },
        ],
      }} />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Packages />
        <Portfolio />
        <WhyUs />
        <Process />
        <Founder />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Animation />
    </>
  );
}

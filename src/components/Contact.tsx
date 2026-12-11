import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { navigation, site } from "@/data/site";
import { serviceGroups, services } from "@/data/services";
import { packages } from "@/data/packages";
import { ProjectInquiry } from "./ProjectInquiry";
import { Action, Eyebrow, Wordmark } from "./ui";

const emailLink = site.email ? `mailto:${site.email}` : undefined;
const whatsappLink = site.whatsapp ? `https://wa.me/${site.whatsapp}` : undefined;
const serviceOptions = services.map(({ id, title }) => ({ id, title }));
const packageOptions = packages.map(({ id, title }) => ({ id, title }));

export function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-[#171033] py-16 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_32%,#6944df_0%,#3c2386_25%,transparent_64%)] [animation:contact-light_12s_ease-in-out_infinite_alternate] motion-reduce:animate-none" />
      <div className="shell grid gap-6 md:gap-9 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:gap-10 xl:gap-16">
        <div data-reveal className="min-w-0">
          <div className="mb-3.5 text-acid md:mb-6"><Eyebrow>Contact</Eyebrow></div>
          <h2 className="section-title max-w-[13ch] uppercase">Let’s build something that matters.</h2>
          <p className="mt-4 max-w-[37ch] text-base md:mt-6 md:text-lg leading-relaxed text-paper/85">Have an idea, a business, or a project in mind? Let’s turn it into something exceptional.</p>
          <div className="mt-5 max-md:[&>a]:w-full max-md:[&>a]:justify-between md:mt-8"><Action href="#project-inquiry" solid>Start Your Project</Action></div>
          <div id="contact-options" tabIndex={-1} className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-paper/85 md:mt-9 md:gap-x-8 md:gap-y-3">
            {emailLink ? <a href={emailLink} className="inline-flex items-center gap-2 hover:text-acid"><Mail aria-hidden="true" className="size-4" />{site.email}</a> : <span className="inline-flex items-center gap-2"><Mail aria-hidden="true" className="size-4" />Email coming soon</span>}
            {whatsappLink ? <a href={whatsappLink} className="inline-flex items-center gap-2 hover:text-acid"><MessageCircle aria-hidden="true" className="size-4" />WhatsApp</a> : <span className="inline-flex items-center gap-2"><MessageCircle aria-hidden="true" className="size-4" />WhatsApp coming soon</span>}
          </div>
        </div>
        <ProjectInquiry email={site.email} whatsapp={site.whatsapp} services={serviceOptions} packages={packageOptions} />
      </div>
    </section>
  );
}

const footerLink = "inline-flex min-h-10 items-center py-1.5 text-sm text-muted transition-colors hover:text-acid md:min-h-0 md:py-1";

export function Footer({ home = true }: { home?: boolean }) {
  const socials = site.socials.filter(({ url }) => !!url);
  const sectionHref = (id: string) => `${home ? "" : "/"}#${id}`;

  return (
    <footer className="border-t border-white/12 pt-12 md:pt-16">
      <div className="shell">
        <div className="grid gap-y-6 pb-8 md:grid-cols-[1.4fr_.75fr_1.2fr_1fr] md:gap-7 md:pb-10">
          <div className="min-w-0">
            <Wordmark href={sectionHref("home")} />
            <p className="mt-3 max-w-[30ch] md:mt-4 md:max-w-[27ch] text-sm leading-relaxed text-muted">Technology and digital growth for businesses moving forward.</p>
          </div>
          <nav aria-label="Footer navigation" className="min-w-0 max-md:border-t max-md:border-white/12 max-md:pt-4">
            <p className="mb-2 text-sm font-semibold">Explore</p>
            <ul className="grid grid-cols-2 gap-x-4 md:block">{navigation.map(([name, id]) => <li key={id}><Link className={footerLink} href={sectionHref(id)} prefetch={false}>{name}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Services links" className="min-w-0 max-md:border-t max-md:border-white/12 max-md:pt-4">
            <p className="mb-2 text-sm font-semibold">Services</p>
            <ul className="grid grid-cols-2 gap-x-4 md:block">{serviceGroups.map(({ title, id }) => <li key={id}><Link className={footerLink} href={sectionHref(`services-${id}`)} prefetch={false}>{title}</Link></li>)}</ul>
          </nav>
          <div className="min-w-0">
            <p className="mb-2 text-sm font-semibold">Get in touch</p>
            {emailLink ? <a className={`${footerLink} break-all`} href={emailLink}>{site.email}</a> : <Link className={footerLink} href={sectionHref("contact-options")} prefetch={false}>Contact options</Link>}
            {socials.length > 0 && <ul aria-label="Social profiles">{socials.map(({ name, url }) => (
              <li key={name}><a href={url} className={`${footerLink} inline-flex items-center gap-1`}>{name}<ArrowUpRight aria-hidden="true" className="size-3.5" /></a></li>
            ))}</ul>}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 py-5 font-mono text-xs text-muted">
          <p>© {new Date().getFullYear()} SutraNex<span className="text-acid">.</span></p>
          <Link href={home ? "#home" : "#main"} className="inline-flex items-center gap-1 hover:text-acid">Back to top <ArrowUpRight aria-hidden="true" className="size-3.5" /></Link>
        </div>
      </div>
    </footer>
  );
}

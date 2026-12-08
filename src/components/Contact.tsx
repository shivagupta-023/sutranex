import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { navigation, site } from "@/data/site";
import { services } from "@/data/services";
import { ProjectInquiry } from "./ProjectInquiry";
import { Action, Eyebrow, Wordmark } from "./ui";

const emailLink = site.email ? `mailto:${site.email}` : undefined;
const whatsappLink = site.whatsapp ? `https://wa.me/${site.whatsapp}` : undefined;

export function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-[#171033] py-22 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_32%,#6944df_0%,#3c2386_25%,transparent_64%)] [animation:contact-light_12s_ease-in-out_infinite_alternate] motion-reduce:animate-none" />
      <div className="shell grid gap-9 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:gap-10 xl:gap-16">
        <div data-reveal className="min-w-0">
          <div className="mb-6 text-acid"><Eyebrow>Contact</Eyebrow></div>
          <h2 className="section-title max-w-[13ch] uppercase">Let’s build something that matters.</h2>
          <p className="mt-6 max-w-[37ch] text-lg leading-relaxed text-paper/85">Have an idea, a business, or a project in mind? Let’s turn it into something exceptional.</p>
          <div className="mt-8"><Action href="#project-inquiry" solid>Start Your Project</Action></div>
          <div id="contact-options" tabIndex={-1} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-paper/85">
            {emailLink ? <a href={emailLink} className="inline-flex items-center gap-2 hover:text-acid"><Mail aria-hidden="true" className="size-4" />{site.email}</a> : <span className="inline-flex items-center gap-2"><Mail aria-hidden="true" className="size-4" />Email coming soon</span>}
            {whatsappLink ? <a href={whatsappLink} className="inline-flex items-center gap-2 hover:text-acid"><MessageCircle aria-hidden="true" className="size-4" />WhatsApp</a> : <span className="inline-flex items-center gap-2"><MessageCircle aria-hidden="true" className="size-4" />WhatsApp coming soon</span>}
          </div>
        </div>
        <ProjectInquiry email={site.email} whatsapp={site.whatsapp} services={services.map(({ title }) => title)} />
      </div>
    </section>
  );
}

const footerLink = "inline-block w-fit py-1 text-sm text-muted transition-colors hover:text-acid";

export function Footer() {
  const socials = site.socials.filter(({ url }) => !!url);

  return (
    <footer className="border-t border-white/12 pt-12 md:pt-16">
      <div className="shell">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 pb-10 md:grid-cols-[1.4fr_.75fr_1.2fr_1fr] md:gap-7">
          <div className="col-span-2 md:col-span-1">
            <Wordmark />
            <p className="mt-4 max-w-[27ch] text-sm leading-relaxed text-muted">Technology and digital growth for businesses moving forward.</p>
          </div>
          <nav aria-label="Footer navigation">
            <p className="mb-2 text-sm font-semibold">Explore</p>
            <ul>{navigation.map(([name, id]) => <li key={id}><a className={footerLink} href={`#${id}`}>{name}</a></li>)}</ul>
          </nav>
          <nav aria-label="Services links">
            <p className="mb-2 text-sm font-semibold">Services</p>
            <ul>{services.map(({ title, id }) => <li key={id}><a className={footerLink} href={`#${id}`}>{title}</a></li>)}</ul>
          </nav>
          <div className="col-span-2 md:col-span-1">
            <p className="mb-2 text-sm font-semibold">Get in touch</p>
            {emailLink ? <a className={`${footerLink} break-all`} href={emailLink}>{site.email}</a> : <a className={footerLink} href="#contact-options">Contact options</a>}
            {socials.length > 0 && <ul aria-label="Social profiles">{socials.map(({ name, url }) => (
              <li key={name}><a href={url} className={`${footerLink} inline-flex items-center gap-1`}>{name}<ArrowUpRight aria-hidden="true" className="size-3.5" /></a></li>
            ))}</ul>}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 py-5 font-mono text-xs text-muted">
          <p>© {new Date().getFullYear()} SutraNex<span className="text-acid">.</span></p>
          <a href="#home" className="inline-flex items-center gap-1 hover:text-acid">Back to top <ArrowUpRight aria-hidden="true" className="size-3.5" /></a>
        </div>
      </div>
    </footer>
  );
}

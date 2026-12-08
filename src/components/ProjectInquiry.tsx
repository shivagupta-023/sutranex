"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";

type Inquiry = { name: string; company: string; phone: string; email: string; service: string; details: string };
type InquiryOptions = { email?: string; whatsapp?: string; services: readonly string[] };

const initialInquiry: Inquiry = { name: "", company: "", phone: "", email: "", service: "", details: "" };
const fieldStyle = "mt-1.5 w-full min-w-0 rounded-xl border border-white/15 bg-ink/25 px-3.5 py-2.5 text-base text-white placeholder:text-white/50 outline-none transition-colors focus-visible:border-acid focus-visible:outline-none sm:text-sm";
const glassSurface = "border border-white/30 bg-[#15102b]/15 bg-[linear-gradient(150deg,#ffffff38,#ffffff08_54%,#bda7ff18)] shadow-[inset_0_1px_0_#ffffff52,0_22px_70px_#05050550] backdrop-blur-[18px] backdrop-saturate-150";
let shownInDocument = false;

function InquiryForm({
  options,
  inquiry,
  update,
}: {
  options: InquiryOptions;
  inquiry: Inquiry;
  update: (field: keyof Inquiry, value: string) => void;
}) {
  const [prepared, setPrepared] = useState("");
  const [status, setStatus] = useState("");
  const method = options.email ? "email" : options.whatsapp ? "whatsapp" : undefined;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = inquiry.name.trim();
    const company = inquiry.company.trim();
    const phone = inquiry.phone.trim();
    const details = inquiry.details.trim();
    if (!name || !phone || !details) {
      setStatus("Enter your name, phone number, and a short description of your project.");
      return;
    }

    const subject = "SutraNex project inquiry";
    const message = [
      `Name: ${name}`,
      ...(company ? [`Company: ${company}`] : []),
      `Phone: ${phone}`,
      `Email: ${inquiry.email.trim()}`,
      ...(inquiry.service ? [`Service: ${inquiry.service}`] : []),
      "",
      details,
    ].join("\n");
    const encoded = encodeURIComponent(message);
    setStatus("");

    if (method === "email") {
      window.location.assign(`mailto:${options.email}?subject=${encodeURIComponent(subject)}&body=${encoded}`);
    } else if (method === "whatsapp") {
      window.location.assign(`https://wa.me/${options.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${message}`)}`);
    } else {
      setPrepared(message);
    }
  }

  async function copyInquiry() {
    try {
      await navigator.clipboard.writeText(prepared);
      setStatus("Inquiry copied.");
    } catch {
      setStatus("Select the draft to copy it.");
    }
  }

  return (
    <form method="post" onSubmit={submit} onChange={() => { setPrepared(""); setStatus(""); }} className="grid gap-3.5">
      <div className="grid gap-3.5 min-[420px]:grid-cols-2">
        <label className="min-w-0 text-sm font-medium">
          Name
          <input className={fieldStyle} name="name" autoComplete="name" placeholder="Your name" maxLength={80} required value={inquiry.name} onChange={(event) => update("name", event.target.value)} />
        </label>
        <label className="min-w-0 text-sm font-medium">
          Company name <span className="font-normal text-white/60">(optional)</span>
          <input className={fieldStyle} name="company" autoComplete="organization" placeholder="Your company" maxLength={120} value={inquiry.company} onChange={(event) => update("company", event.target.value)} />
        </label>
        <label className="min-w-0 text-sm font-medium">
          Phone number
          <input className={fieldStyle} name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" maxLength={32} required value={inquiry.phone} onChange={(event) => update("phone", event.target.value)} />
        </label>
        <label className="min-w-0 text-sm font-medium">
          Email
          <input className={fieldStyle} name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required value={inquiry.email} onChange={(event) => update("email", event.target.value)} />
        </label>
      </div>
      <label className="min-w-0 text-sm font-medium">
        Services <span className="font-normal text-white/60">(optional)</span>
        <span className="relative block">
          <select className={`${fieldStyle} appearance-none pr-9 [color-scheme:dark]`} name="service" value={inquiry.service} onChange={(event) => update("service", event.target.value)}>
            <option value="">Select a service</option>
            {options.services.map((service) => <option key={service} value={service}>{service}</option>)}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-[35%] text-white/65" />
        </span>
      </label>
      <label className="min-w-0 text-sm font-medium">
        Project details
        <textarea className={`${fieldStyle} block min-h-22 resize-y`} name="details" rows={3} maxLength={900} placeholder="What would you like to build?" required value={inquiry.details} onChange={(event) => update("details", event.target.value)} />
      </label>
      <button type="submit" className="mt-1 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-acid px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white">
        {method === "email" ? "Continue to email" : method === "whatsapp" ? "Continue on WhatsApp" : "Prepare inquiry"}
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </button>
      {prepared && (
        <div className="grid gap-2.5 rounded-xl border border-white/15 bg-ink/30 p-3.5">
          <p className="text-sm text-white/85">Contact details are coming soon. You can copy your inquiry to keep it.</p>
          <textarea aria-label="Inquiry draft" className={`${fieldStyle} mt-0 block min-h-24`} rows={4} readOnly value={prepared} />
          <button type="button" onClick={copyInquiry} className="w-fit cursor-pointer rounded-full border border-white/25 px-3.5 py-2 text-sm font-medium hover:bg-white/10">Copy inquiry</button>
        </div>
      )}
      {status && <p role="status" className="text-sm text-white/85">{status}</p>}
    </form>
  );
}

export function ProjectInquiry(options: InquiryOptions) {
  const [inquiry, setInquiry] = useState(initialInquiry);
  const inline = useRef<HTMLDivElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const started = useRef(false);

  function update(field: keyof Inquiry, value: string) {
    started.current = true;
    setInquiry((current) => ({ ...current, [field]: value }));
  }

  useEffect(() => {
    let elapsed = false;
    let intro: Element | null = null;

    function openDialog() {
      const dialog = modal.current;
      if (!dialog) return false;
      if (!dialog.open) dialog.showModal();
      shownInDocument = true;
      return true;
    }

    function openOnRequest(event: Event) {
      if (openDialog()) event.preventDefault();
    }

    function showWhenReady() {
      if (!elapsed || !modal.current || shownInDocument || document.hidden) return;
      if (started.current || inline.current?.contains(document.activeElement)) return;

      intro = document.querySelector("[data-brand-intro]");
      if (intro && getComputedStyle(intro).display !== "none" && getComputedStyle(intro).visibility !== "hidden") {
        intro.addEventListener("animationend", afterIntro);
        return;
      }

      openDialog();
    }

    function afterIntro(event: Event) {
      if (event.target !== intro) return;
      intro?.removeEventListener("animationend", afterIntro);
      requestAnimationFrame(showWhenReady);
    }

    const dialog = modal.current;
    const navigation = performance.getEntriesByType("navigation")[0];
    const elapsedSinceEntry = navigation && new URL(navigation.name).pathname === "/" ? performance.now() : 0;
    const timer = window.setTimeout(() => {
      elapsed = true;
      showWhenReady();
    }, Math.max(0, 6000 - elapsedSinceEntry));
    document.addEventListener("visibilitychange", showWhenReady);
    window.addEventListener("sutranex:open-inquiry", openOnRequest);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", showWhenReady);
      window.removeEventListener("sutranex:open-inquiry", openOnRequest);
      intro?.removeEventListener("animationend", afterIntro);
      if (dialog?.open) dialog.close();
    };
  }, []);

  return (
    <>
      <div ref={inline} id="project-inquiry" tabIndex={-1} className={`${glassSurface} scroll-mt-28 rounded-[1.75rem] p-5 sm:p-7 lg:p-8`}>
        <h3 className="mb-5 text-2xl font-semibold tracking-[-.045em] md:text-3xl">Tell us about your project.</h3>
        <InquiryForm options={options} inquiry={inquiry} update={update} />
      </div>

      <dialog
        ref={modal}
        aria-labelledby="inquiry-popup-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className={`${glassSurface} fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[31rem] overflow-y-auto overscroll-contain rounded-[2rem] p-0 text-paper open:animate-[inquiry-enter_260ms_cubic-bezier(.2,.7,.2,1)_both] motion-reduce:animate-none backdrop:bg-black/15`}
      >
        <div className="relative p-5 sm:p-7">
          <button type="button" aria-label="Close project inquiry" onClick={() => modal.current?.close()} className="absolute top-4 right-4 grid size-11 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 transition-colors hover:bg-white/20" autoFocus>
            <X aria-hidden="true" className="size-5" />
          </button>
          <h2 id="inquiry-popup-title" className="mt-1 mb-5 max-w-[15ch] pr-4 text-[clamp(1.55rem,5.4vw,2rem)] leading-tight font-semibold tracking-[-.045em]">Tell us about your project.</h2>
          <InquiryForm options={options} inquiry={inquiry} update={update} />
        </div>
      </dialog>
    </>
  );
}

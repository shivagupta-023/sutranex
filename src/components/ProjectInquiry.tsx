"use client";

import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { InquiryServicePicker } from "./InquiryServicePicker";

type Inquiry = { name: string; company: string; phone: string; email: string; service: string; details: string };
type InquiryChoice = { id: string; title: string };
type InquiryOptions = { email?: string; whatsapp?: string; services: readonly InquiryChoice[]; packages: readonly InquiryChoice[] };

function selectedTopic(params: Pick<URLSearchParams, "get">, options: InquiryOptions) {
  const plan = options.packages.find(({ id }) => id === params.get("package"));
  const service = options.services.find(({ id }) => id === params.get("service"));
  return plan ? { label: "Package", title: plan.title } : service ? { label: "Service", title: service.title } : undefined;
}

function InquiryTopic({ options }: { options: InquiryOptions }) {
  const topic = selectedTopic(useSearchParams(), options);
  if (!topic) return null;

  return (
    <p className="w-fit rounded-full border border-white/20 bg-ink/25 px-3 py-1.5 text-xs text-paper/85">
      {topic.label}: <span className="font-semibold text-white">{topic.title}</span>
    </p>
  );
}

const initialInquiry: Inquiry = { name: "", company: "", phone: "", email: "", service: "", details: "" };
const fieldStyle = "mt-1.5 w-full min-w-0 min-h-11 rounded-xl border border-white/15 bg-ink/25 px-3.5 py-2.5 text-base text-white placeholder:text-white/50 outline-none transition-colors focus-visible:border-acid focus-visible:outline-none lg:text-sm";
const glassSurface = "border border-white/30 bg-[#15102b]/15 bg-[linear-gradient(150deg,#ffffff38,#ffffff08_54%,#bda7ff18)] shadow-[inset_0_1px_0_#ffffff52,0_22px_70px_#05050550] backdrop-blur-[18px] backdrop-saturate-150";
let shownInDocument = false;

function closeInquiry(dialog: HTMLDialogElement | null) {
  if (!dialog?.open || dialog.hasAttribute("data-closing")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    dialog.close();
    return;
  }
  dialog.dataset.closing = "";
}

function InquiryForm({
  options,
  inquiry,
  update,
  compact = false,
}: {
  options: InquiryOptions;
  inquiry: Inquiry;
  update: (field: keyof Inquiry, value: string) => void;
  compact?: boolean;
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
    const topic = selectedTopic(new URLSearchParams(window.location.search), options);
    const service = inquiry.service || (topic?.label === "Service" ? topic.title : "");
    const message = [
      `Name: ${name}`,
      ...(company ? [`Company: ${company}`] : []),
      `Phone: ${phone}`,
      `Email: ${inquiry.email.trim()}`,
      ...(topic?.label === "Package" ? [`Package: ${topic.title}`] : []),
      ...(service ? [`Service: ${service}`] : []),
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

  function clearDraft() {
    setPrepared("");
    setStatus("");
  }

  return (
    <form data-compact-inquiry={compact || undefined} method="post" onSubmit={submit} onChange={clearDraft} className={`grid min-w-0 ${compact ? "gap-2.5 sm:gap-3.5" : "gap-3.5"}`}>
      {!compact && <Suspense fallback={null}><InquiryTopic options={options} /></Suspense>}
      <div data-inquiry-fields="" className={`grid min-w-0 ${compact ? "grid-cols-2 gap-x-2 gap-y-2.5 sm:gap-3.5" : "gap-3.5 sm:grid-cols-2"}`}>
        <label className="flex min-w-0 flex-col justify-end text-sm font-medium">
          Name
          <input className={fieldStyle} name="name" autoComplete="name" placeholder="Your name" maxLength={80} required value={inquiry.name} onChange={(event) => update("name", event.target.value)} />
        </label>
        <label className="flex min-w-0 flex-col justify-end text-sm font-medium">
          <span>Company name <span className="text-xs font-normal text-white/60">(optional)</span></span>
          <input className={fieldStyle} name="company" autoComplete="organization" placeholder="Your company" maxLength={120} value={inquiry.company} onChange={(event) => update("company", event.target.value)} />
        </label>
        <label className="flex min-w-0 flex-col justify-end text-sm font-medium">
          Phone number
          <input className={fieldStyle} name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" maxLength={32} required value={inquiry.phone} onChange={(event) => update("phone", event.target.value)} />
        </label>
        <label className="flex min-w-0 flex-col justify-end text-sm font-medium">
          Email
          <input className={fieldStyle} name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required value={inquiry.email} onChange={(event) => update("email", event.target.value)} />
        </label>
      </div>
      <InquiryServicePicker
        services={options.services.map(({ title }) => title)}
        value={inquiry.service}
        onSelect={(value) => { update("service", value); clearDraft(); }}
      />
      <label className="min-w-0 text-sm font-medium">
        Project details
        <textarea className={`${fieldStyle} block resize-y ${compact ? "h-16 min-h-14 sm:h-22" : "min-h-22"}`} name="details" rows={compact ? 2 : 3} maxLength={900} placeholder="What would you like to build?" required value={inquiry.details} onChange={(event) => update("details", event.target.value)} />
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

    const viewport = window.visualViewport;
    let viewportFrame = 0;

    function updateDialogViewport() {
      const dialog = modal.current;
      if (!dialog?.open || !viewport) return;

      dialog.style.setProperty("--inquiry-viewport-top", `${viewport.offsetTop}px`);
      dialog.style.setProperty("--inquiry-viewport-height", `${viewport.height}px`);
      cancelAnimationFrame(viewportFrame);
      viewportFrame = requestAnimationFrame(() => {
        if (!dialog.open || !(document.activeElement instanceof HTMLElement)) return;
        const field = document.activeElement;
        if (!dialog.contains(field) || !field.matches("input, textarea")) return;
        const bounds = dialog.getBoundingClientRect();
        const fieldBounds = field.getBoundingClientRect();
        if (fieldBounds.bottom > bounds.bottom - 12) dialog.scrollTop += fieldBounds.bottom - bounds.bottom + 12;
        else if (fieldBounds.top < bounds.top + 12) dialog.scrollTop += fieldBounds.top - bounds.top - 12;
      });
    }

    function openDialog() {
      const dialog = modal.current;
      if (!dialog) return false;
      if (!dialog.open) {
        dialog.showModal();
        updateDialogViewport();
      }
      shownInDocument = true;
      return true;
    }

    function openOnRequest(event: Event) {
      if (openDialog()) event.preventDefault();
    }

    function showWhenReady() {
      if (!elapsed || !modal.current || shownInDocument || document.hidden) return;
      if (started.current || window.location.hash === "#project-inquiry" || inline.current?.contains(document.activeElement)) return;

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
    }, Math.max(0, 30_000 - elapsedSinceEntry));
    document.addEventListener("visibilitychange", showWhenReady);
    viewport?.addEventListener("resize", updateDialogViewport);
    viewport?.addEventListener("scroll", updateDialogViewport);
    window.addEventListener("sutranex:open-inquiry", openOnRequest);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(viewportFrame);
      viewport?.removeEventListener("resize", updateDialogViewport);
      viewport?.removeEventListener("scroll", updateDialogViewport);
      document.removeEventListener("visibilitychange", showWhenReady);
      window.removeEventListener("sutranex:open-inquiry", openOnRequest);
      intro?.removeEventListener("animationend", afterIntro);
      if (dialog?.open) dialog.close();
    };
  }, []);

  return (
    <>
      <div ref={inline} id="project-inquiry" tabIndex={-1} className={`${glassSurface} min-w-0 scroll-mt-28 rounded-[1.75rem] p-4 min-[375px]:p-5 sm:p-7 lg:p-8`}>
        <h3 className="mb-5 text-2xl font-semibold tracking-[-.045em] md:text-3xl">Tell us about your project.</h3>
        <InquiryForm options={options} inquiry={inquiry} update={update} />
      </div>

      <dialog
        ref={modal}
        aria-labelledby="inquiry-popup-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeInquiry(event.currentTarget);
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeInquiry(event.currentTarget);
        }}
        onAnimationEnd={(event) => {
          if (event.target !== event.currentTarget || event.animationName !== "inquiry-exit") return;
          delete event.currentTarget.dataset.closing;
          event.currentTarget.close();
        }}
        className={`${glassSurface} inquiry-dialog fixed inset-x-0 mx-auto w-[calc(100%-1.5rem)] max-w-[31rem] overflow-y-auto overscroll-contain rounded-[1.75rem] p-0 text-paper sm:w-[calc(100%-2rem)] sm:rounded-[2rem] open:animate-[inquiry-enter_260ms_cubic-bezier(.2,.7,.2,1)_both] motion-reduce:animate-none backdrop:bg-black/15`}
      >
        <div className="inquiry-popup-content relative p-4 min-[375px]:p-5 sm:p-7">
          <button type="button" aria-label="Close project inquiry" onClick={() => closeInquiry(modal.current)} className="absolute top-4 right-4 grid size-11 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 transition-colors hover:bg-white/20" autoFocus>
            <X aria-hidden="true" className="size-5" />
          </button>
          <h2 id="inquiry-popup-title" className="mt-1 mb-3 max-w-[17ch] pr-3 text-[clamp(1.25rem,5vw,2rem)] sm:mb-5 sm:max-w-[15ch] leading-tight font-semibold tracking-[-.045em]">Tell us about your project.</h2>
          <InquiryForm options={options} inquiry={inquiry} update={update} compact />
        </div>
      </dialog>
    </>
  );
}

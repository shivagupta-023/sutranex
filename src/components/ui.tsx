import Image from "next/image";
import Link from "next/link";
import type { MouseEventHandler } from "react";
import { ArrowUpRight } from "lucide-react";

export function Wordmark({ href = "#home" }: { href?: string }) {
  return (
    <Link href={href} prefetch={false} className="inline-flex items-center gap-2.5 text-[1.45rem] font-semibold tracking-[-.06em]">
      <Image src="/brand/sutranex-mark.png" alt="" width={32} height={32} className="shrink-0" unoptimized />
      <span>SutraNex<span aria-hidden="true" className="text-acid">.</span></span>
    </Link>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[.15em]">
      <span aria-hidden="true" className="size-2 shrink-0 bg-current" />{children}
    </p>
  );
}

export function Action({ href, children, solid = false, onClick, opensDialog }: {
  href: string;
  children: React.ReactNode;
  solid?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  opensDialog?: boolean;
}) {
  const ActionLink = href.startsWith("/") && !href.startsWith("//") ? Link : "a";

  return (
    <ActionLink href={href} onClick={onClick} aria-haspopup={opensDialog ? "dialog" : undefined} data-magnetic className={`group inline-flex min-h-12 w-fit items-center gap-5 rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${solid ? "border-acid bg-acid text-ink hover:border-white hover:bg-white" : "border-white/30 text-paper hover:border-white hover:bg-white/10"}`}>
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </ActionLink>
  );
}

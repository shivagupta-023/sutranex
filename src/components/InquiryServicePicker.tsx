"use client";

import { useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export function InquiryServicePicker({
  services,
  value,
  onSelect,
}: {
  services: readonly string[];
  value: string;
  onSelect: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div
      className="min-w-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          event.stopPropagation();
          close();
        }
      }}
    >
      <p id={`${id}-label`} className="text-sm font-medium">Services <span className="font-normal text-white/60">(optional)</span></p>
      <input type="hidden" name="service" value={value} />
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-options`}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => setOpen(!open)}
        className="mt-1.5 flex min-h-11 w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-xl border border-white/15 bg-ink/25 px-3.5 py-2.5 text-left text-base text-white transition-colors aria-expanded:border-white/35 lg:text-sm"
      >
        <span id={`${id}-value`}>{value || "Select a service"}</span>
        <ChevronDown aria-hidden="true" className={`size-4 shrink-0 text-white/65 transition-transform duration-250 ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id={`${id}-options`}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="mt-2 max-h-42 overflow-y-auto rounded-xl border border-white/15 bg-ink/55 p-1 overscroll-contain">
            {["", ...services].map((service) => (
              <li key={service}>
                <button
                  type="button"
                  aria-pressed={service === value}
                  onClick={() => { onSelect(service); close(); }}
                  className="flex min-h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-left text-sm hover:bg-white/10 focus-visible:outline-offset-[-2px] aria-pressed:text-acid"
                >
                  {service || "No service selected"}
                  {service === value && <Check aria-hidden="true" className="size-4 shrink-0" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

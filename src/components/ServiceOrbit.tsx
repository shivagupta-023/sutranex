import Image from "next/image";
import type { CSSProperties } from "react";
import type { Service } from "@/data/services";
import { HeroKnot } from "./HeroKnot";
import { TiltStage } from "./TiltStage";

const rings = [
  { size: "58%", tilt: "rotateX(72deg) rotateY(-14deg)", duration: "9s", delay: "0s" },
  { size: "78%", tilt: "rotateX(70deg) rotateY(22deg)", duration: "14s", delay: "-4s" },
  { size: "96%", tilt: "rotateX(76deg) rotateY(-4deg)", duration: "22s", delay: "-9s" },
];

const chipPlaces = [
  "top-[11%] left-[2%] sm:left-[4%]",
  "top-[38%] right-0 sm:right-[1%]",
  "bottom-[12%] left-[7%] sm:left-[10%]",
];

const sparks = [
  ["16%", "22%", "0s"], ["82%", "18%", "-2s"], ["74%", "84%", "-4s"], ["22%", "76%", "-1s"], ["50%", "6%", "-3s"], ["92%", "56%", "-5s"],
];

/** Animated, three-dimensional hero visual for a service page. */
export function ServiceOrbit({ service }: { service: Service }) {
  const Icon = service.icon;
  const showKnot = service.id === "3d-websites";

  return (
    <div data-hero-enter aria-hidden="true" className="pointer-events-none relative isolate mx-auto aspect-square w-full max-w-[22rem] [perspective:1100px] sm:max-w-[28rem] lg:max-w-[36rem]">
      <div className="absolute inset-[10%] -z-10 rounded-full bg-[radial-gradient(circle,var(--service-accent),transparent_68%)] opacity-[.16] blur-2xl [animation:orbit-breathe_5s_ease-in-out_infinite_alternate]" />
      {sparks.map(([left, top, delay]) => (
        <span key={left + top} className="absolute size-1 rounded-full bg-[var(--service-accent)] opacity-60 shadow-[0_0_10px_var(--service-accent)] [animation:orbit-spark_6s_ease-in-out_infinite]" style={{ left, top, animationDelay: delay }} />
      ))}

      <TiltStage className="absolute inset-0" strength={12}>
        {/* Orbits: each ring sits on a tilted plane and carries a glowing satellite. */}
        {rings.map(({ size, tilt, duration, delay }) => (
          <div key={size} className="absolute top-1/2 left-1/2 aspect-square [transform-style:preserve-3d]" style={{ width: size, transform: `translate(-50%, -50%) ${tilt}` }}>
            <div className="absolute inset-0 rounded-full border border-[var(--service-accent)]/25 [transform-style:preserve-3d] [animation:orbit-spin_linear_infinite]" style={{ animationDuration: duration, animationDelay: delay } as CSSProperties}>
              <span className="absolute top-1/2 -left-1 size-2 -translate-y-1/2 rounded-full bg-[var(--service-accent)] shadow-[0_0_16px_3px_var(--service-accent)]" />
              <span className="absolute top-1/2 -right-[3px] size-1.5 -translate-y-1/2 rounded-full bg-white/70" />
            </div>
          </div>
        ))}

        {/* Core */}
        {showKnot ? (
          <div className="absolute inset-[6%] [transform:translateZ(40px)]">
            <HeroKnot />
            <Image src="/images/hero.webp" alt="" fill sizes="(min-width: 1024px) 36rem, 80vw" preload className="object-contain mix-blend-screen transition-opacity duration-300 peer-data-[ready=true]:opacity-0 [mask-image:radial-gradient(ellipse_at_center,black_48%,transparent_71%)]" />
          </div>
        ) : (
          <div className="absolute top-1/2 left-1/2 size-[34%] [transform-style:preserve-3d] [animation:orbit-core_7s_ease-in-out_infinite_alternate]">
            <div className="absolute inset-0 rounded-[28%] border border-[var(--service-accent)]/15 bg-[var(--service-accent)]/[.06] [transform:translateZ(-36px)_rotate(-12deg)]" />
            <div className="absolute inset-0 rounded-[28%] border border-[var(--service-accent)]/25 bg-[var(--service-accent)]/[.08] [transform:translateZ(-18px)_rotate(10deg)]" />
            <div className="absolute inset-0 grid place-items-center overflow-hidden rounded-[28%] border border-white/20 bg-[linear-gradient(145deg,#2a2440,#121019_70%)] text-[var(--service-accent)] shadow-[inset_0_1px_0_#ffffff2e,0_30px_60px_-20px_#000,0_0_60px_-18px_var(--service-accent)]">
              <span className="absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-linear-to-r from-transparent via-white/14 to-transparent [animation:orbit-sheen_4.5s_ease-in-out_infinite]" />
              <Icon className="relative size-[46%]" strokeWidth={1.3} />
            </div>
          </div>
        )}

        {/* Deliverables floating in front of the scene */}
        {service.deliverables.slice(0, 3).map(([title], index) => (
          <div key={title} className={`absolute ${chipPlaces[index]} [transform:translateZ(70px)]`}>
            <span className="flex items-center gap-2 rounded-full border border-white/14 bg-[#16131f]/90 px-3 py-1.5 text-[.68rem] font-medium whitespace-nowrap text-paper shadow-[0_14px_30px_-12px_#000] [animation:orbit-chip_5s_ease-in-out_infinite_alternate] sm:px-3.5 sm:py-2 sm:text-xs" style={{ animationDelay: `${index * -1.6}s` }}>
              <span className="size-1.5 rounded-full bg-[var(--service-accent)] shadow-[0_0_8px_var(--service-accent)]" />
              {title}
            </span>
          </div>
        ))}
      </TiltStage>
    </div>
  );
}

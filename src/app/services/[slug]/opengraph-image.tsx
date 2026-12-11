import { ImageResponse } from "next/og";
import { serviceGroups, services } from "@/data/services";

export const alt = "SutraNex service";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const accents: Record<string, string> = { web: "#ddfc5d", software: "#bfb0ff", growth: "#83e6ff", video: "#ffab76" };

export function generateStaticParams() {
  return services.map(({ id }) => ({ slug: id }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find(({ id }) => id === slug) ?? services[0];
  const group = serviceGroups.find(({ id }) => id === service.group);
  const accent = accents[service.group] ?? "#ddfc5d";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#08080a", color: "#f5f4f0", position: "relative" }}>
        <div style={{ position: "absolute", top: -260, right: -200, width: 760, height: 760, borderRadius: 9999, background: `radial-gradient(circle, ${accent}44, transparent 65%)`, display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700, letterSpacing: -2 }}>
            SutraNex<span style={{ color: "#ddfc5d" }}>.</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: accent }}>
            <div style={{ width: 14, height: 14, background: accent, display: "flex" }} />
            {group?.title ?? "Services"}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: service.title.length > 26 ? 76 : 96, fontWeight: 700, lineHeight: 1, letterSpacing: -4 }}>
            {service.title}<span style={{ color: accent }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, lineHeight: 1.35, color: "#a1a1aa", maxWidth: 940 }}>{service.description}</div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {service.deliverables.map(([title]) => (
            <div key={title} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 22px", borderRadius: 999, border: "1px solid #ffffff26", background: "#16131f", fontSize: 22 }}>
              <div style={{ width: 10, height: 10, borderRadius: 999, background: accent, display: "flex" }} />
              {title}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}

"use client";
import { useState } from "react";
import Link from "next/link";
import type { houses as H } from "@/data/houses";

type Houses = typeof H;

function fmtSqft(s: string): string {
  return /^[\d,]+$/.test(s.trim()) ? `${s} sq ft` : s;
}

function specs(h: (Houses)[number]): string {
  const parts: string[] = [];
  if (h.beds) parts.push(`${h.beds} bd`);
  if (h.sleeps) parts.push(`Sleeps ${h.sleeps}`);
  if (h.baths) parts.push(`${h.baths} ba`);
  if (h.sqft) parts.push(fmtSqft(h.sqft));
  return parts.join(" · ");
}

function HouseSection({ list }: { list: Houses }) {
  const sorted = [...list].sort(
    (a, b) => Number(b.photos.length > 0) - Number(a.photos.length > 0)
  );
  return (
    <section className="flex flex-col gap-2.5">
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger">
        {sorted.map((h) => (
          <li key={h.slug}>
            <Link
              href={`/houses/${h.slug}`}
              className="card-quiet group block overflow-hidden"
            >
              {h.photos.length > 0 ? (
                <div className="overflow-hidden rounded-t-[12px]">
                  <img
                    src={h.photos[0]}
                    alt={h.name}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              ) : (
                <div
                  className="w-full aspect-[4/3] flex items-center justify-center rounded-t-[12px]"
                  style={{ background: "var(--background)" }}
                >
                  <span className="label">Photos on request</span>
                </div>
              )}
              <div className="flex flex-col gap-1 px-4 py-3.5 sm:px-5 sm:py-4">
                <span className="display text-lg sm:text-xl font-medium break-words leading-tight">
                  {h.name}
                </span>
                <span className="text-sm text-muted leading-snug">
                  {[h.neighborhood, specs(h)].filter(Boolean).join(" · ")}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}


export function HouseTabs({ la, coachella, hamptons }: { la: Houses; coachella: Houses; hamptons: Houses }) {
  const [tab, setTab] = useState<"la" | "coachella" | "hamptons">("la");
  const tabs = [
    { id: "la" as const, label: "LA", n: la.length },
    ...(coachella.length ? [{ id: "coachella" as const, label: "Coachella", n: coachella.length }] : []),
    { id: "hamptons" as const, label: "Hamptons", n: hamptons.length },
  ];
  return (
    <div className="flex flex-col gap-4">
      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className="label px-4 py-2 rounded-full transition-colors"
            style={{
              border: "1px solid var(--hairline)",
              background: tab === t.id ? "var(--foreground)" : "transparent",
              color: tab === t.id ? "var(--background)" : "var(--muted)",
              cursor: "pointer",
            }}
          >
            {t.label} · {String(t.n).padStart(2, "0")}
          </button>
        ))}
      </div>
      {tab === "coachella" && (
        <p className="text-sm text-muted">Coachella 2027. Dates and event details are confirmed separately.</p>
      )}
      <HouseSection list={tab === "la" ? la : tab === "coachella" ? coachella : hamptons} />
    </div>
  );
}

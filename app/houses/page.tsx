import Link from "next/link";
import type { Metadata } from "next";
import { houses } from "@/data/houses";
import { Monogram } from "../components/Monogram";

export const metadata: Metadata = {
  title: "Houses & Mansions by FLAIR",
  description:
    "Private homes and estates that FLAIR can offer for dinners, shoots and events.",
  openGraph: {
    title: "Houses & Mansions by FLAIR",
    description:
      "Private homes and estates that FLAIR can offer for dinners, shoots and events.",
    type: "website",
    siteName: "Sam's HQ",
    url: "https://samfreeman.org/houses",
  },
};

function fmtSqft(s: string): string {
  return /^[\d,]+$/.test(s.trim()) ? `${s} sq ft` : s;
}

function specs(h: (typeof houses)[number]): string {
  const parts: string[] = [];
  if (h.beds) parts.push(`${h.beds} bd`);
  if (h.baths) parts.push(`${h.baths} ba`);
  if (h.sqft) parts.push(fmtSqft(h.sqft));
  return parts.join(" · ");
}

function HouseSection({
  title,
  list,
}: {
  title: string;
  list: typeof houses;
}) {
  const sorted = [...list].sort(
    (a, b) => Number(b.photos.length > 0) - Number(a.photos.length > 0)
  );
  return (
    <section className="flex flex-col gap-2.5">
      <div className="flex items-baseline justify-between">
        <div className="label">{title}</div>
        <div className="label" style={{ color: "var(--subtle)" }}>
          {String(sorted.length).padStart(2, "0")}
        </div>
      </div>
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

export default function HousesPage() {
  const la = houses.filter((h) => h.city === "Los Angeles");
  const hamptons = houses.filter((h) => h.city === "Hamptons");

  return (
    <div className="flex flex-col flex-1 items-center w-full">
      <main className="w-full max-w-3xl px-6 sm:px-10 py-8 sm:py-10 flex flex-col gap-5 sm:gap-7">
        {/* Top bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 fade-up">
          <Monogram />
          <nav className="label flex items-center gap-2 flex-wrap min-w-0" aria-label="Breadcrumb">
            <Link href="/" style={{ color: "var(--muted)" }} className="hover:text-foreground transition-colors">
              HQ
            </Link>
            <span aria-hidden style={{ color: "var(--subtle)" }}>·</span>
            <Link href="/flair" style={{ color: "var(--muted)" }} className="hover:text-foreground transition-colors">
              FLAIR
            </Link>
            <span aria-hidden style={{ color: "var(--subtle)" }}>·</span>
            <Link href="/flair/special-projects/concierge" style={{ color: "var(--muted)" }} className="hover:text-foreground transition-colors">
              Concierge
            </Link>
            <span aria-hidden style={{ color: "var(--subtle)" }}>·</span>
            <span style={{ color: "var(--foreground)" }}>Houses</span>
          </nav>
        </div>

        {/* Hero */}
        <header className="flex flex-col gap-4 fade-up" style={{ animationDelay: "80ms" }}>
          <h1 className="display text-[36px] sm:text-[44px] md:text-[52px] font-medium text-foreground break-words">
            Houses &amp; Mansions
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-xl leading-relaxed">
            Private homes and estates that FLAIR can offer for dinners, shoots
            and events. Tap a house to see its photos. Ask us for addresses,
            availability and rates.
          </p>
        </header>

        <HouseSection title="Los Angeles" list={la} />
        <HouseSection title="The Hamptons" list={hamptons} />

        <footer
          className="pt-4 flex items-center justify-between text-xs"
          style={{ borderTop: "1px solid var(--hairline)", color: "var(--subtle)" }}
        >
          <Link href="/flair/special-projects/concierge" className="label hover:text-foreground transition-colors">
            ← Back to FLAIR Concierge
          </Link>
          <span className="label">houses</span>
        </footer>
      </main>
    </div>
  );
}

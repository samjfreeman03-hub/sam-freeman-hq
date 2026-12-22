import Link from "next/link";
import type { Metadata } from "next";
import { getCoachellaHouses } from "./coachella";
import { houses } from "@/data/houses";
import { HouseTabs, type HouseLocation } from "./HouseTabs";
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

export default async function HousesPage({ searchParams }: PageProps<"/houses">) {
  const [{ location }, coachella] = await Promise.all([searchParams, getCoachellaHouses()]);
  const tab: HouseLocation = location === "hamptons" || (location === "coachella" && coachella.length > 0)
    ? location
    : "la";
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

        <HouseTabs la={la} coachella={coachella} hamptons={hamptons} tab={tab} />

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

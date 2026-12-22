import Link from "next/link";
import { festivalUseLabels, type houses as H } from "@/data/houses";

type Houses = typeof H;
export type HouseLocation = "la" | "coachella" | "hamptons";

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

function HouseSection({ list, title }: { list: Houses; title?: string }) {
  const sorted = [...list].sort(
    (a, b) => Number(b.photos.length > 0 && !b.referencePhotos) - Number(a.photos.length > 0 && !a.referencePhotos)
  );
  return (
    <section className="flex flex-col gap-2.5">
      {title && <h2 className="display text-xl font-medium">{title}</h2>}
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
                    alt={h.referencePhotos ? `${h.name} reference photo` : h.name}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              ) : !h.festivalUse ? (
                <div
                  className="w-full aspect-[4/3] flex items-center justify-center rounded-t-[12px]"
                  style={{ background: "var(--background)" }}
                >
                  <span className="label">Photos on request</span>
                </div>
              ) : null}
              <div className="flex flex-col gap-1 px-4 py-3.5 sm:px-5 sm:py-4">
                <span className="display text-lg sm:text-xl font-medium break-words leading-tight">
                  {h.name}
                </span>
                <span className="text-sm text-muted leading-snug">
                  {[h.neighborhood, specs(h)].filter(Boolean).join(" · ")}
                </span>
                {h.festivalUse && <span className="text-sm text-muted leading-snug">{festivalUseLabels[h.festivalUse]}</span>}
                {h.referencePhotos && <span className="label mt-1">Reference photos · Current condition unverified</span>}
                {h.festivalUse && !h.photos.length && <span className="label mt-1">Details on request</span>}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}


function CoachellaSections({ list }: { list: Houses }) {
  if (!list.some((h) => h.festivalUse)) return <HouseSection list={list} />;
  const existing = list.filter((h) => !h.festivalUse);
  const stays = list.filter((h) => h.festivalUse === "stay-and-event");
  const events = list.filter((h) => h.festivalUse === "event-only" || h.festivalUse === "event-option");
  const inquire = list.filter((h) => h.festivalUse === "use-to-confirm" || h.festivalUse === "land-inquiry");
  return <>
    {existing.length > 0 && <HouseSection list={existing} title="Existing listings" />}
    {stays.length > 0 && <HouseSection list={stays} title="Stays + events" />}
    {events.length > 0 && <HouseSection list={events} title="Event spaces" />}
    {inquire.length > 0 && <HouseSection list={inquire} title="Use to confirm" />}
  </>;
}

export function HouseTabs({ la, coachella, hamptons, tab }: { la: Houses; coachella: Houses; hamptons: Houses; tab: HouseLocation }) {
  const tabs = [
    { id: "la" as const, label: "LA", n: la.length },
    ...(coachella.length ? [{ id: "coachella" as const, label: "Coachella", n: coachella.length }] : []),
    { id: "hamptons" as const, label: "Hamptons", n: hamptons.length },
  ];
  return (
    <div className="flex flex-col gap-4">
      <nav aria-label="House locations" className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link
            key={t.id}
            href={{ pathname: "/houses", query: { location: t.id } }}
            aria-current={tab === t.id ? "page" : undefined}
            prefetch={false}
            scroll={false}
            className="label px-4 py-2 rounded-full transition-colors"
            style={{
              border: "1px solid var(--hairline)",
              background: tab === t.id ? "var(--foreground)" : "transparent",
              color: tab === t.id ? "var(--background)" : "var(--muted)",
              cursor: "pointer",
            }}
          >
            {t.label} · {String(t.n).padStart(2, "0")}
          </Link>
        ))}
      </nav>
      {tab === "coachella" ? <>
        <p className="text-sm text-muted">Coachella 2027. Dates and event details are confirmed separately.</p>
        <CoachellaSections list={coachella} />
      </> : <HouseSection list={tab === "la" ? la : hamptons} />}
    </div>
  );
}

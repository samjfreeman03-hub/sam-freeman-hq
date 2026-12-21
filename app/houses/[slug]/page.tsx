import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCoachellaHouses } from "../coachella";
import { readGalleryMedia } from "../gallery-media";
import { festivalUseLabels, houses } from "@/data/houses";
import { Monogram } from "../../components/Monogram";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/houses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const house = houses.find((h) => h.slug === slug) ??
    (await getCoachellaHouses()).find((h) => h.slug === slug);
  if (!house) return { title: "Not found" };
  return {
    title: house.name,
    ...(house.city === "Coachella" ? { robots: { index: false, follow: false } } : {}),
    description: house.style ?? house.neighborhood ?? "FLAIR Houses & Mansions",
    openGraph: {
      title: house.name,
      description: house.style ?? house.neighborhood,
      type: "website",
      siteName: "Sam's HQ",
      url: `https://samfreeman.org/houses/${house.slug}`,
    },
  };
}

export default async function HousePage({
  params,
}: PageProps<"/houses/[slug]">) {
  const { slug } = await params;
  const house = houses.find((h) => h.slug === slug) ??
    (await getCoachellaHouses()).find((h) => h.slug === slug);
  if (!house) notFound();

  const additionalMedia = house.city === "Coachella"
    ? readGalleryMedia(process.env.COACHELLA_MEDIA_ADDITIONS_JSON, house.slug)
    : undefined;
  const photos = [...new Set([...house.photos, ...(additionalMedia?.photos ?? [])])];

  const specs: string[] = [];
  if (house.beds) specs.push(`${house.beds} bedrooms`);
  if (house.bedCount) specs.push(`${house.bedCount} beds`);
  if (house.sleeps) specs.push(`Sleeps ${house.sleeps}`);
  if (house.festivalUse) specs.push(festivalUseLabels[house.festivalUse]);
  else if (house.eventsAllowed) specs.push("Events allowed");
  if (house.baths) specs.push(`${house.baths} baths`);
  if (house.sqft) specs.push(/^[\d,]+$/.test(house.sqft.trim()) ? `${house.sqft} sq ft` : house.sqft);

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
            <Link href="/houses" style={{ color: "var(--muted)" }} className="hover:text-foreground transition-colors">
              Houses
            </Link>
            <span aria-hidden style={{ color: "var(--subtle)" }}>·</span>
            <span style={{ color: "var(--foreground)" }}>{house.name}</span>
          </nav>
        </div>

        {/* Hero */}
        <header className="flex flex-col gap-3 fade-up" style={{ animationDelay: "80ms" }}>
          <h1 className="display text-[32px] sm:text-[40px] md:text-[48px] font-medium text-foreground break-words leading-[1.05]">
            {house.name}
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-xl leading-relaxed">
            {[
              house.neighborhood,
              specs.length > 0 ? specs.join(" · ") : null,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          {house.style && (
            <p className="text-sm text-muted max-w-xl leading-relaxed">{house.style}</p>
          )}
          {house.amenities && (
            <p className="text-sm text-muted max-w-xl leading-relaxed">{house.amenities}</p>
          )}
          <p className="text-xs" style={{ color: "var(--subtle)" }}>
            {house.festivalUse
              ? "Ask FLAIR to confirm available dates, rates and permitted uses."
              : "Ask FLAIR for the address, availability and rates."}
          </p>
        </header>

        {additionalMedia?.walkthrough && (
          <section aria-label={`${house.name} video walkthrough`} className="flex flex-col gap-2.5">
            <h2 className="label">Video walkthrough</h2>
            <video aria-label={`${house.name} walkthrough`} controls playsInline preload="none"
              width="960" height="540" className="w-full aspect-video rounded-[12px] bg-black">
              <source src={additionalMedia.walkthrough} type="video/mp4" />
              <a href={additionalMedia.walkthrough}>Open the walkthrough video</a>
            </video>
          </section>
        )}

        {/* Gallery */}
        {photos.length > 0 && (
          <section aria-label={house.referencePhotos ? "Reference photos" : undefined} className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between">
              {house.referencePhotos ? <h2 className="label">Reference photos</h2> : <div className="label">Photos</div>}
              <div className="label" style={{ color: "var(--subtle)" }}>
                {String(photos.length).padStart(2, "0")}
              </div>
            </div>
            {house.referencePhotos && (
              <p className="rounded-lg border px-3 py-2 text-sm leading-relaxed text-foreground" style={{ borderColor: "var(--hairline)" }}>
                These photos may show buildings or amenities that are no longer present. Current condition and availability have not been verified.
              </p>
            )}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger">
              {photos.map((p, i) => (
                <li key={p} className="card-quiet overflow-hidden">
                  <img
                    src={p}
                    alt={`${house.name} - ${house.referencePhotos ? "reference photo" : "photo"} ${i + 1}`}
                    loading="lazy"
                    className={`w-full aspect-[4/3] rounded-[12px] ${house.referencePhotos ? "object-contain" : "object-cover"}`}
                  />
                </li>
              ))}
            </ul>
          </section>
        )}

        <footer
          className="pt-4 flex items-center justify-between text-xs"
          style={{ borderTop: "1px solid var(--hairline)", color: "var(--subtle)" }}
        >
          <Link href="/houses" className="label hover:text-foreground transition-colors">
            ← Back to houses
          </Link>
          <span className="label">{house.slug}</span>
        </footer>
      </main>
    </div>
  );
}

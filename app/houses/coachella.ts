import { headers } from "next/headers";
import { festivalUseLabels, type House } from "@/data/houses";
import { readGalleryMedia } from "./gallery-media";

export async function getCoachellaHouses(): Promise<House[]> {
  const host = (await headers()).get("host")?.toLowerCase();
  const localPreview = process.env.NODE_ENV === "development" && host === "localhost:3000";
  if (!localPreview && host !== "samfreeman.org" && host !== "www.samfreeman.org") return [];
  const existing = parseHouses(process.env.COACHELLA_HOUSES_JSON);
  const expansion = readExpansion(process.env.COACHELLA_EXPANSION_JSON);
  const additions = parseHouses(process.env.COACHELLA_ADDITIONAL_HOUSES_JSON).concat(expansion.houses);
  const galleries = readExpansion(process.env.COACHELLA_GALLERY_SERIES_JSON).series;
  const slugs = new Set(existing.map((house) => house.slug));
  return existing.concat(additions.filter((house) => {
    if (!house.festivalUse || slugs.has(house.slug)) return false;
    slugs.add(house.slug);
    return true;
  })).map((listed) => {
    const extra = [
      ...expandSeries(expansion.series[listed.slug]),
      ...expandSeries(galleries[listed.slug]),
    ];
    const house = extra.length
      ? { ...listed, photos: [...new Set([...listed.photos, ...extra])] }
      : listed;
    if (house.photos.length) return house;
    const reference = readGalleryMedia(process.env.COACHELLA_REFERENCE_MEDIA_JSON, house.slug);
    if (!reference?.photos.length) return house;
    return { ...house, photos: reference.photos, referencePhotos: true };
  });
}

// Compact form for long, numbered galleries: [url prefix, first, last] per slug
// expands to prefix01.jpg, prefix02.jpg and so on.
function readExpansion(raw: string | undefined): { houses: House[]; series: Record<string, unknown> } {
  try {
    const data = JSON.parse(raw || "{}") as { houses?: unknown; series?: Record<string, unknown> };
    return { houses: parseHouses(JSON.stringify(data.houses ?? [])), series: data.series ?? {} };
  } catch {
    return { houses: [], series: {} };
  }
}

function expandSeries(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const [prefix, from, to, ...skip] = value;
  if (typeof prefix !== "string" || !/^https:\/\/[^\s?#@]+$/.test(prefix) ||
    !Number.isInteger(from) || !Number.isInteger(to) || from < 1 || to < from || to > 99) return [];
  return Array.from({ length: to - from + 1 }, (_, i) => from + i)
    .filter((n) => !skip.includes(n))
    .map((n) => `${prefix}${String(n).padStart(2, "0")}.jpg`);
}

function parseHouses(raw: string | undefined): House[] {
  if (!raw) return [];
  try {
    const records = JSON.parse(raw) as House[];
    if (!Array.isArray(records) || !records.every((h) =>
      h.city === "Coachella" && /^coachella-[a-z0-9-]+$/.test(h.slug) &&
      typeof h.name === "string" && (h.festivalUse === undefined ||
        (typeof h.festivalUse === "string" && Object.hasOwn(festivalUseLabels, h.festivalUse))) &&
      Array.isArray(h.photos) && h.photos.every((photo) => {
        const url = new URL(photo);
        return url.protocol === "https:" && !url.username && !url.password &&
          !url.search && !url.hash && /\.jpe?g$/i.test(url.pathname);
      })
    )) return [];
    return records;
  } catch {
    return [];
  }
}

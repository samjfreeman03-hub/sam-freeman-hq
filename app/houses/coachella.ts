import { headers } from "next/headers";
import { festivalUseLabels, type House } from "@/data/houses";
import { readGalleryMedia } from "./gallery-media";

export async function getCoachellaHouses(): Promise<House[]> {
  const host = (await headers()).get("host")?.toLowerCase();
  const localPreview = process.env.NODE_ENV === "development" && host === "localhost:3000";
  if (!localPreview && host !== "samfreeman.org" && host !== "www.samfreeman.org") return [];
  const existing = parseHouses(process.env.COACHELLA_HOUSES_JSON);
  const additions = parseHouses(process.env.COACHELLA_ADDITIONAL_HOUSES_JSON);
  const slugs = new Set(existing.map((house) => house.slug));
  return existing.concat(additions.filter((house) => {
    if (!house.festivalUse || slugs.has(house.slug)) return false;
    slugs.add(house.slug);
    return true;
  })).map((house) => {
    if (house.photos.length) return house;
    const reference = readGalleryMedia(process.env.COACHELLA_REFERENCE_MEDIA_JSON, house.slug);
    if (!reference?.photos.length) return house;
    return { ...house, photos: reference.photos, referencePhotos: true };
  });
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

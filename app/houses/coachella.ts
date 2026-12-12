import { headers } from "next/headers";
import type { House } from "@/data/houses";

export async function getCoachellaHouses(): Promise<House[]> {
  const host = (await headers()).get("host")?.toLowerCase();
  const localPreview = process.env.NODE_ENV === "development" && host === "localhost:3000";
  if (!localPreview && host !== "samfreeman.org" && host !== "www.samfreeman.org") return [];
  const raw = process.env.COACHELLA_HOUSES_JSON;
  if (!raw) return [];
  try {
    const records = JSON.parse(raw) as House[];
    if (!Array.isArray(records) || !records.every((h) =>
      h.city === "Coachella" && /^coachella-[a-z0-9-]+$/.test(h.slug) &&
      typeof h.name === "string" && Array.isArray(h.photos) && h.photos.every((photo) => {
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

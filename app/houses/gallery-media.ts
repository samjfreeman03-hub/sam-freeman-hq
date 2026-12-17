type GalleryMedia = { photos: string[]; walkthrough?: string };

function mediaUrl(value: unknown, extension: RegExp): value is string {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password &&
      !url.search && !url.hash && extension.test(url.pathname);
  } catch {
    return false;
  }
}

export function readGalleryMedia(raw: string | undefined, slug: string): GalleryMedia | undefined {
  if (!raw || !/^coachella-[a-z0-9-]+$/.test(slug)) return;
  try {
    const bySlug = JSON.parse(raw);
    if (!bySlug || !Object.hasOwn(bySlug, slug)) return;
    const media = bySlug[slug];
    if (!media || !Array.isArray(media.photos) ||
        !media.photos.every((photo: unknown) => mediaUrl(photo, /\.jpe?g$/i))) return;
    return {
      photos: media.photos,
      walkthrough: mediaUrl(media.walkthrough, /\.mp4$/i) ? media.walkthrough : undefined,
    };
  } catch {
    return;
  }
}

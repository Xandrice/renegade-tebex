import { stripHtml } from "./format";
import type { TebexPackage } from "./tebex-types";

/** Price before the sale, and the saving as a whole percent. Null when nothing is discounted. */
export function getDiscount(pkg: TebexPackage) {
  const discount = pkg.discount ?? 0;
  if (discount <= 0) return null;

  const original = pkg.total_price + discount;
  return { original, percent: Math.round((discount / original) * 100) };
}

export function getPackageImages(pkg: TebexPackage): string[] {
  const media = (pkg.media ?? []).filter((m) => m.type === "image").map((m) => m.url);
  return [...new Set([pkg.image, ...media].filter((url): url is string => Boolean(url)))];
}

const YOUTUBE_ID =
  /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^\s"'<>]*&(?:amp;)?)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/;

/** First YouTube video found in the package media or its description. */
export function getYouTubeId(pkg: TebexPackage): string | null {
  for (const item of pkg.media ?? []) {
    const id = item.url.match(YOUTUBE_ID)?.[1];
    if (id) return id;
  }
  return pkg.description.match(YOUTUBE_ID)?.[1] ?? null;
}

export function matchesSearch(pkg: TebexPackage, query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return (
    pkg.name.toLowerCase().includes(needle) ||
    stripHtml(pkg.description).toLowerCase().includes(needle)
  );
}

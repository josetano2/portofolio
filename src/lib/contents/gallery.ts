import type { ImageMetadata } from "astro";

/** Asia as dots, one SVG path per country (Natural Earth outlines, Mercator). */
export { default as asia } from "./asia-dots.json";
export const MAP = { west: 26, north: 48, width: 124, height: 65.93 };

interface Place {
  name: { en: string; ja: string };
  country: string; // as spelled in asia-dots.json, lights up when the place is open
  lat: number;
  lon: number;
  labelLeft?: boolean; // for neighbours whose labels would collide
}

// The key is the photo folder: src/lib/images/Gallery/<key>/
const places: Record<string, Place> = {
  tokyo: { name: { en: "Tokyo", ja: "東京" }, country: "Japan", lat: 35.68, lon: 139.69 },
  kyoto: { name: { en: "Kyoto", ja: "京都" }, country: "Japan", lat: 35.01, lon: 135.77, labelLeft: true },
  seoul: { name: { en: "Seoul", ja: "ソウル" }, country: "South Korea", lat: 37.57, lon: 126.98, labelLeft: true },
  bangkok: { name: { en: "Bangkok", ja: "バンコク" }, country: "Thailand", lat: 13.76, lon: 100.5, labelLeft: true },
  "kuala-lumpur": { name: { en: "Kuala Lumpur", ja: "クアラルンプール" }, country: "Malaysia", lat: 3.14, lon: 101.69, labelLeft: true },
  singapore: { name: { en: "Singapore", ja: "シンガポール" }, country: "Singapore", lat: 1.35, lon: 103.82 },
  jakarta: { name: { en: "Jakarta", ja: "ジャカルタ" }, country: "Indonesia", lat: -6.2, lon: 106.85, labelLeft: true },
  bali: { name: { en: "Bali", ja: "バリ島" }, country: "Indonesia", lat: -8.41, lon: 115.19 },
};

const files = import.meta.glob<{ default: ImageMetadata }>(
  "../images/Gallery/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}",
  { eager: true },
);

const photos: Record<string, ImageMetadata[]> = {};
for (const path of Object.keys(files).sort(new Intl.Collator("en", { numeric: true }).compare)) {
  const folder = path.split("/").at(-2)!;
  if (!places[folder]) throw new Error(`Add "${folder}" to places in gallery.ts, or rename its photo folder`);
  (photos[folder] ??= []).push(files[path].default);
}

const mercator = (lat: number) =>
  (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;

/** Places with their position on the map from 0 to 1. Empty ones only show while developing. */
export const galleryPlaces = Object.entries(places)
  .map(([id, place]) => {
    const x = (place.lon - MAP.west) / MAP.width;
    const y = (mercator(MAP.north) - mercator(place.lat)) / MAP.height;
    if (!(x > 0 && x < 1 && y > 0 && y < 1)) throw new Error(`"${id}" is outside the map, check its lat and lon`);
    return { id, ...place, x, y, photos: photos[id] ?? [] };
  })
  .filter((place) => place.photos.length || import.meta.env.DEV);

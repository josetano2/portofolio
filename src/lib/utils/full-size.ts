import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

/**
 * The picture for the lightbox, at most 1920px wide.
 * Reading src.width directly makes Astro publish the original file too, with the
 * GPS data of the photo. The hidden clone, which Astro uses itself, does not.
 */
export const fullSize = (src: ImageMetadata) => {
  const { width } = (src as ImageMetadata & { clone?: ImageMetadata }).clone ?? src;
  return getImage({ src, width: Math.min(width, 1920) });
};

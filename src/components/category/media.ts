import type { MediaAsset } from "@/types";

/** Thumbnail image for any media kind (null = none available). */
export function posterOf(m: MediaAsset): string | null {
  switch (m.kind) {
    case "image":
      return m.src;
    case "youtube":
      return m.poster ?? `https://i.ytimg.com/vi/${m.id}/hqdefault.jpg`;
    default:
      return m.poster ?? null;
  }
}

export const isVideo = (m: MediaAsset) => m.kind !== "image";
export const isVertical = (m: MediaAsset) => m.kind !== "image" && !!m.vertical;

/** width / height as a number. */
export function aspectOf(m: MediaAsset): number {
  if (m.kind === "image") return m.width / m.height;
  return m.vertical ? 9 / 16 : 16 / 9;
}

/** Anchor id for a project section heading. */
export const sectionId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

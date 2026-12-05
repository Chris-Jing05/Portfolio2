import type { Video } from "@/types";

/* -------------------------------------------------------------------------- */
/*  SHORT-FORM VIDEOS ("Made to Move")                                         */
/*  🎬 To add a video:                                                         */
/*     1. Export as MP4 (H.264), 9:16, ideally < 15 MB.                        */
/*     2. Put it in /public/videos/ e.g. /public/videos/product-ad.mp4         */
/*     3. Set `src: "/videos/product-ad.mp4"` below.                           */
/*     4. Optional: add a poster frame image and set `poster`.                 */
/*  Or set `externalUrl` to a TikTok / Instagram / YouTube link instead.       */
/*  Videos never autoplay with sound — playback starts only on click.         */
/* -------------------------------------------------------------------------- */

export const videos: Video[] = [
  {
    id: "cinematic-product-ad",
    title: "[Cinematic Product Ad]",
    category: "Cinematic Product Advertisement",
    duration: "0:30",
    poster: null,
    src: null,
    externalUrl: null,
    description: "[Placeholder] Moody product cinematography with a single hero message.",
  },
  {
    id: "fashion-lookbook",
    title: "[Fashion Lookbook]",
    category: "Fashion Lookbook",
    duration: "0:24",
    poster: null,
    src: null,
    externalUrl: null,
    description: "[Placeholder] Fast-cut lookbook edit synced to music.",
  },
  {
    id: "ugc-ad",
    title: "[UGC-Style Ad]",
    category: "UGC-Style Advertisement",
    duration: "0:18",
    poster: null,
    src: null,
    externalUrl: null,
    description: "[Placeholder] Creator-style talking-head ad with a native feel.",
  },
  {
    id: "lifestyle-reel",
    title: "[Lifestyle Reel]",
    category: "Lifestyle Reel",
    duration: "0:15",
    poster: null,
    src: null,
    externalUrl: null,
    description: "[Placeholder] A day-in-the-life reel built around a brand moment.",
  },
  {
    id: "motion-graphics",
    title: "[Motion Graphics]",
    category: "Motion Graphics",
    duration: "0:12",
    poster: null,
    src: null,
    externalUrl: null,
    description: "[Placeholder] Kinetic typography and animated brand elements.",
  },
  {
    id: "product-explainer",
    title: "[Product Explainer]",
    category: "Product Explainer",
    duration: "0:45",
    poster: null,
    src: null,
    externalUrl: null,
    description: "[Placeholder] Feature walkthrough with on-screen captions.",
  },
];

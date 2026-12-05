import type { Category } from "@/types";

/* -------------------------------------------------------------------------- */
/*  HOMEPAGE SECTIONS                                                          */
/*  🖼 Put square thumbnails in /public/images/ and set `thumbnail`.           */
/* -------------------------------------------------------------------------- */

export const categories: Category[] = [
  {
    title: "UI / UX & Graphic Design",
    description: "Website mockups, logo designs, graphic designs and more.",
    href: "/ui-ux",
    thumbnail: "/images/thumbnails/ui-ux.jpg",
  },
  {
    title: "Video & Social Media",
    description: "Short-form content and social media videos I made for marketing purposes.",
    href: "/content-creation",
    thumbnail: "/images/thumbnails/content-creation.jpg",
  },
  {
    title: "Web Development",
    description: "Websites and web apps I've designed and built.",
    href: "/web-development",
    thumbnail: "/images/thumbnails/web-development.jpg",
    thumbnailPosition: "center 22%", // keep the poster title in view
  },
];

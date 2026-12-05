import type { Profile } from "@/types";

/* -------------------------------------------------------------------------- */
/*  PERSONAL INFORMATION                                                       */
/*  ✏️  Replace every [BRACKETED] value below with your own details.           */
/*  Everything on the site (nav, hero, about, contact, footer, SEO) reads      */
/*  from this single file.                                                     */
/* -------------------------------------------------------------------------- */

export const profile: Profile = {
  name: "Chris Jing",
  wordmark: "Chris Jing", // e.g. "Alex Chen" or "A—C Studio"
  role: "Digital Marketing & Creative Content",
  // ✏️ Shown under your name on the homepage.
  roles: ["Web Developer", "Marketing and Social Media Creator", "UI/UX Designer"],
  // ✏️ Short about-me paragraph (2–3 sentences).
  about:
    "Hi, I'm Chris, a student at Carleton University. I love designing interfaces, making graphics, video content, and building websites. I love turning ideas into work that looks good and connects with people.",
  email: "chrisjing28@gmail.com",
  location: "[CITY, COUNTRY]",
  university: "Carleton University",
  degree: "[DEGREE, e.g. BCom — Marketing]",
  graduation: "[EXPECTED GRADUATION, e.g. 2027]",
  availability: "Open to internships from [MONTH YEAR]",
  isAvailable: true,

  bio: [
    "I'm Chris Jing, a university student interested in the intersection of creativity, technology and human behaviour.",
    "My work combines visual storytelling, digital design, social media strategy and analytical thinking to create meaningful digital experiences.",
    "I'm particularly interested in helping brands communicate their ideas, build communities and develop content that resonates with their audiences.",
  ],

  professionalInterests: [
    "Social media strategy",
    "Brand storytelling",
    "Short-form video",
    "Consumer insights",
  ],
  personalInterests: ["[Interest 01]", "[Interest 02]", "[Interest 03]", "[Interest 04]"],

  // ✏️ Replace the URLs and handles. Remove any line you don't use.
  socials: [
    { label: "LinkedIn", handle: "/in/chris-jing05", href: "https://www.linkedin.com/in/chris-jing05/" },
    { label: "GitHub", handle: "Chris-Jing05", href: "https://github.com/Chris-Jing05" },
  ],

  // ✏️ Drop your CV into /public/resume/ and keep this filename (or update it).
  resumePath: "/resume/resume.pdf",

  // ✏️ Set to e.g. "/images/portrait.jpg" once you've added your photo to /public/images/
  portrait: "/images/headshot.jpg",
  // ✏️ Hero media. Use heroVideo for a showreel (muted autoplay loop), or heroImage for a photo.
  heroImage: null,
  heroVideo: null,

  // ✏️ Your production URL (used in sitemap + social previews).
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.vercel.app",

  seo: {
    title: "Chris Jing — Digital Marketing & Creative Portfolio",
    description:
      "Portfolio of Chris Jing, a multidisciplinary creative working across content creation, social media strategy, brand design and marketing analytics.",
  },
};

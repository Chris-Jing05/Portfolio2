/* -------------------------------------------------------------------------- */
/*  Shared content types. Edit the data in /src/data — not here — unless you   */
/*  want to add new fields.                                                    */
/* -------------------------------------------------------------------------- */

export type SocialLink = {
  label: string;
  /** Short handle shown next to the label, e.g. "@yourname" */
  handle: string;
  href: string;
};

export type Profile = {
  name: string;
  /** Short wordmark used in the nav and footer */
  wordmark: string;
  role: string;
  /** Shown under your name, joined with " | " */
  roles: string[];
  /** Short about-me paragraph shown on the homepage */
  about: string;
  email: string;
  location: string;
  university: string;
  degree: string;
  graduation: string;
  availability: string;
  /** Toggles the green "available" dot in the footer / hero */
  isAvailable: boolean;
  bio: string[];
  professionalInterests: string[];
  personalInterests: string[];
  socials: SocialLink[];
  /** Path inside /public, e.g. "/resume/resume.pdf" */
  resumePath: string;
  /** Leave as null to show a CSS placeholder */
  portrait: string | null;
  /** Hero media: an image path, an MP4 path, or null for the placeholder */
  heroImage: string | null;
  heroVideo: string | null;
  siteUrl: string;
  seo: { title: string; description: string };
};

export type FilterTag =
  | "Content Creation"
  | "Graphic Design"
  | "Social Media"
  | "Brand Strategy"
  | "Web Design"
  | "Analytics";

export type Metric = {
  label: string;
  /** e.g. "[0]" or "120K". For concept projects this is a target/KPI. */
  value: string;
  note?: string;
};

export type MediaItem = {
  /** Image path in /public or null for placeholder */
  src: string | null;
  alt: string;
  caption?: string;
  /** Aspect ratio as "w/h", e.g. "4/5" */
  ratio?: string;
  kind?: "image" | "video";
};

export type CalendarRow = {
  week: string;
  focus: string;
  platform: string;
  format: string;
};

export type CaseStudy = {
  intro: string;
  overview: {
    background: string;
    objective: string;
    audience: string;
    scope: string;
    role: string;
    tools: string[];
  };
  challenge: string;
  research: {
    audience: string;
    competitors: string;
    pillars: string[];
    creativeDirection: string;
    objectives: string[];
  };
  identity: {
    palette: { name: string; hex: string }[];
    typography: { display: string; body: string; note: string };
    moodboard: MediaItem[];
    guidelines: string[];
  };
  execution: MediaItem[];
  campaign: {
    calendar: CalendarRow[];
    platforms: string[];
    distribution: string;
    ctas: string[];
  };
  results: Metric[];
  learnings: string[];
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  skills: string[];
  deliverables: string[];
  tags: FilterTag[];
  /** Thumbnail / cover image path, or null for placeholder */
  cover: string | null;
  /** Tone used for the CSS placeholder when cover is null */
  tone: "light" | "dark" | "accent" | "stone";
  /**
   * true = self-initiated / concept project. The case study will show
   * "Proposed KPIs" instead of claiming real results.
   */
  isConcept: boolean;
  caseStudy: CaseStudy;
};

export type Video = {
  id: string;
  title: string;
  category: string;
  duration: string;
  /** Poster image in /public, or null for placeholder */
  poster: string | null;
  /** Local MP4 in /public/videos, e.g. "/videos/product-ad.mp4" */
  src: string | null;
  /** Optional external link (TikTok, Instagram, YouTube, Vimeo) */
  externalUrl: string | null;
  description: string;
};

export type DesignAsset = {
  id: string;
  title: string;
  type: string;
  description: string;
  src: string | null;
  /** Aspect ratio "w/h" — mixed ratios create the masonry rhythm */
  ratio: string;
  tone: "light" | "dark" | "accent" | "stone";
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type StrategyBlock = {
  number: string;
  title: string;
  summary: string;
  points: string[];
};

export type DashboardSeries = {
  id: string;
  label: string;
  /** Headline figure — placeholder */
  value: string;
  change: string;
  type: "line" | "bar";
  data: number[];
};

export type Category = {
  title: string;
  description: string;
  href: string;
  /** Square thumbnail in /public, or null for placeholder */
  thumbnail: string | null;
  /** Which part of a non-square thumbnail to keep, as CSS object-position (default "center") */
  thumbnailPosition?: string;
};

/** One piece of media in a category gallery. */
export type MediaAsset =
  /** JPG, PNG, WebP or GIF. Set width/height to the file's real pixel size. src null = placeholder. */
  | { kind: "image"; src: string | null; alt: string; width: number; height: number; /** Which part to keep in square tiles, e.g. "right" */ position?: string }
  /** MP4 or WebM in /public. src null = placeholder. */
  | { kind: "video"; src: string | null; poster?: string; alt: string; vertical?: boolean }
  /** YouTube video ID, e.g. "dQw4w9WgXcQ" (the part after watch?v= or shorts/) */
  | { kind: "youtube"; id: string; alt: string; vertical?: boolean; poster?: string }
  /** Vimeo video ID, e.g. "76979871". Vimeo needs a poster image for the thumbnail. */
  | { kind: "vimeo"; id: string; alt: string; vertical?: boolean; poster?: string };

export type GalleryProject = {
  id: string;
  title: string;
  description?: string;
  /** Optional label shown above the title, e.g. "Mobile App" */
  type?: string;
  tools?: string[];
  link?: { label: string; href: string };
  /** GitHub repository URL, shown as a button beside `link` */
  repo?: string;
  /** First item is the cover. Every item can be browsed in the lightbox. Leave empty when using `sections`. */
  media: MediaAsset[];
  /** Thumbnail on the category page (defaults to the first media item) */
  cover?: MediaAsset;
  /** Extra rows of thumbnails under the cover. `square` crops every tile to the same size (2 per row). */
  rows?: { title: string; media: MediaAsset[]; square?: boolean }[];
  /** Longer write-up shown at the top of the project page */
  notes?: { title: string; body: string }[];
  /** When present, the project gets its own page (/category/id) showing these sections */
  sections?: { title: string; media: MediaAsset[] }[];
  /** Image only: no visible text. `title` is still read by screen readers. */
  imageOnly?: boolean;
  /** Show beside the other small pieces in its group instead of full width */
  small?: boolean;
  /** Heading this project sits under on the category page */
  group?: string;
};

export type CategorySlug = "ui-ux" | "content-creation" | "web-development";

export type CategoryPage = {
  slug: CategorySlug;
  title: string;
  intro: string;
  instruction: string;
  overview: string[];
  projects: GalleryProject[];
};

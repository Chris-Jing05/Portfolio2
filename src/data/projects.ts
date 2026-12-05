import type { CaseStudy, MediaItem, Project } from "@/types";

/* -------------------------------------------------------------------------- */
/*  PROJECTS & CASE STUDIES                                                    */
/*                                                                             */
/*  ✏️  To add a project: copy one object in the `projects` array, give it a   */
/*      unique `slug` (used in the URL /work/<slug>) and edit the content.     */
/*  🖼  Images: put files in /public/images/projects/<slug>/ and set `cover`   */
/*      (and any `src` inside caseStudy) to e.g.                               */
/*      "/images/projects/streetwear/cover.jpg". `null` = CSS placeholder.     */
/*  ⚠️  `isConcept: true` means the project is self-initiated / speculative.   */
/*      Results are then presented as *proposed KPIs*, not achieved numbers.  */
/*      Only set it to false and add real numbers if they are genuine.        */
/* -------------------------------------------------------------------------- */

/** Builds N placeholder media slots — replace with real assets. */
const slots = (label: string, ratios: string[]): MediaItem[] =>
  ratios.map((ratio, i) => ({
    src: null,
    alt: `${label} — placeholder ${i + 1}`,
    caption: `${label} ${String(i + 1).padStart(2, "0")}`,
    ratio,
  }));

/** Shared placeholder case-study scaffolding. Override fields per project. */
const baseCaseStudy = (name: string, overrides: Partial<CaseStudy>): CaseStudy => ({
  intro: `[Placeholder] A one-paragraph introduction to ${name}: what it is, who it was for and the idea that drives it.`,
  overview: {
    background: "[Placeholder] Describe the brand or context — who they are, where they are today and why this project exists.",
    objective: "[Placeholder] The core business objective, e.g. increase awareness among a new audience segment ahead of a launch.",
    audience: "[Placeholder] Primary audience — age range, interests, platforms they use and what they care about.",
    scope: "[Placeholder] What was in scope: deliverables, channels and timeframe.",
    role: "[Placeholder] Your role — e.g. Creative lead, content producer, strategist (solo / team of X).",
    tools: ["Figma", "CapCut", "Photoshop", "Notion"],
  },
  challenge:
    "[Placeholder] Explain the marketing or design problem. What made it difficult? What was the gap between where the brand was and where it needed to be?",
  research: {
    audience: "[Placeholder] Key audience insights — surveys, social listening, comment analysis or interviews.",
    competitors: "[Placeholder] What 3–5 competitors do well and where the white space is.",
    pillars: ["[Pillar 01]", "[Pillar 02]", "[Pillar 03]", "[Pillar 04]"],
    creativeDirection: "[Placeholder] The creative idea in one or two sentences, plus the mood and visual references behind it.",
    objectives: ["[Objective 01 — awareness]", "[Objective 02 — engagement]", "[Objective 03 — conversion]"],
  },
  identity: {
    palette: [
      { name: "Ink", hex: "#171717" },
      { name: "Paper", hex: "#F5F4F0" },
      { name: "Signal", hex: "#C8F560" },
      { name: "Stone", hex: "#B8B2A7" },
    ],
    typography: { display: "Inter Tight", body: "Inter", note: "[Placeholder] Why these typefaces suit the brand." },
    moodboard: slots("Moodboard", ["1/1", "4/5", "1/1", "3/4", "4/5", "1/1"]),
    guidelines: [
      "[Placeholder] Logo usage & clear space",
      "[Placeholder] Photography direction",
      "[Placeholder] Tone of voice",
      "[Placeholder] Layout & grid rules",
    ],
  },
  execution: slots("Campaign asset", ["4/5", "9/16", "4/5", "16/10", "1/1", "9/16"]),
  campaign: {
    calendar: [
      { week: "Week 01", focus: "Teaser", platform: "Instagram / TikTok", format: "Reels + Stories" },
      { week: "Week 02", focus: "Launch", platform: "Instagram", format: "Carousel + Reel" },
      { week: "Week 03", focus: "Community", platform: "TikTok", format: "UGC-style video" },
      { week: "Week 04", focus: "Conversion", platform: "Instagram / Email", format: "Offer graphics" },
    ],
    platforms: ["Instagram", "TikTok", "[Platform]"],
    distribution: "[Placeholder] How content is distributed — organic cadence, creator seeding, paid boosts, email.",
    ctas: ["[CTA 01 — Shop the drop]", "[CTA 02 — Join the waitlist]", "[CTA 03 — Save this post]"],
  },
  results: [
    { label: "Total reach", value: "[ 00K ]", note: "Target" },
    { label: "Engagement rate", value: "[ 0.0% ]", note: "Target" },
    { label: "Video views", value: "[ 00K ]", note: "Target" },
    { label: "Follower growth", value: "[ +000 ]", note: "Target" },
    { label: "Website visits", value: "[ 0,000 ]", note: "Target" },
    { label: "Conversions", value: "[ 000 ]", note: "Target" },
  ],
  learnings: [
    "[Placeholder] What you expect to learn or validate.",
    "[Placeholder] What you would test next.",
    "[Placeholder] What you would do differently.",
  ],
  ...overrides,
});

export const projects: Project[] = [
  {
    slug: "streetwear-collection-campaign",
    number: "01",
    title: "Streetwear Collection Campaign",
    category: "Fashion Marketing & Creative Direction",
    year: "2025",
    description:
      "[Placeholder] A launch campaign for a capsule streetwear drop — from lookbook to short-form video and a social-first launch plan.",
    skills: ["Creative Direction", "Video", "Brand Identity"],
    deliverables: [
      "Short-form promotional videos",
      "Fashion lookbook",
      "Social media graphics",
      "Product launch strategy",
      "Brand identity",
    ],
    tags: ["Content Creation", "Graphic Design", "Brand Strategy"],
    cover: null, // ✏️ e.g. "/images/projects/streetwear/cover.jpg"
    tone: "dark",
    isConcept: true,
    caseStudy: baseCaseStudy("the Streetwear Collection Campaign", {
      identity: {
        palette: [
          { name: "Asphalt", hex: "#1C1C1C" },
          { name: "Concrete", hex: "#C9C5BD" },
          { name: "Signal", hex: "#C8F560" },
          { name: "Bone", hex: "#EDE8DE" },
        ],
        typography: { display: "[Display typeface]", body: "[Body typeface]", note: "[Placeholder] Condensed, loud headlines paired with a utilitarian sans." },
        moodboard: slots("Moodboard", ["1/1", "4/5", "1/1", "3/4", "4/5", "1/1"]),
        guidelines: ["[Placeholder] Logo lock-ups", "[Placeholder] Street photography direction", "[Placeholder] Tone of voice", "[Placeholder] Drop-day graphics system"],
      },
    }),
  },
  {
    slug: "cafe-lifestyle-campaign",
    number: "02",
    title: "Café & Lifestyle Campaign",
    category: "Content Creation & Social Media",
    year: "2025",
    description:
      "[Placeholder] Seasonal content for an independent café — product photography, Reels and a content calendar built around community.",
    skills: ["Photography", "Reels", "Content Calendar"],
    deliverables: [
      "Product photography",
      "Instagram Reels",
      "Seasonal promotional graphics",
      "Content calendar",
      "Audience engagement strategy",
    ],
    tags: ["Content Creation", "Social Media"],
    cover: null,
    tone: "stone",
    isConcept: true,
    caseStudy: baseCaseStudy("the Café & Lifestyle Campaign", {}),
  },
  {
    slug: "wellness-brand-launch",
    number: "03",
    title: "Wellness Brand Launch",
    category: "Brand Strategy & Community Marketing",
    year: "2025",
    description:
      "[Placeholder] A community-led launch for a wellness brand, combining educational content, events and short-form video.",
    skills: ["Brand Strategy", "Community", "Carousels"],
    deliverables: [
      "Launch campaign",
      "Educational carousels",
      "Event promotional graphics",
      "Community engagement strategy",
      "Short-form videos",
    ],
    tags: ["Brand Strategy", "Social Media", "Graphic Design"],
    cover: null,
    tone: "accent",
    isConcept: true,
    caseStudy: baseCaseStudy("the Wellness Brand Launch", {}),
  },
  {
    slug: "digital-product-launch",
    number: "04",
    title: "Digital Product Launch",
    category: "Product Marketing & Web Design",
    year: "2024",
    description:
      "[Placeholder] Go-to-market assets for a digital product — a landing page, demo videos and a user acquisition plan.",
    skills: ["Landing Page", "Product Video", "Acquisition"],
    deliverables: [
      "Landing page",
      "Product demonstration videos",
      "Feature announcement graphics",
      "User acquisition strategy",
    ],
    tags: ["Web Design", "Brand Strategy", "Content Creation"],
    cover: null,
    tone: "light",
    isConcept: true,
    caseStudy: baseCaseStudy("the Digital Product Launch", {
      overview: {
        background: "[Placeholder] The product, its stage and the market it is entering.",
        objective: "[Placeholder] e.g. Drive sign-ups for an early-access waitlist.",
        audience: "[Placeholder] Early adopters — who they are and where they discover new tools.",
        scope: "[Placeholder] Landing page, 3 demo videos, launch graphics, acquisition plan.",
        role: "[Placeholder] Product marketer & web designer.",
        tools: ["Figma", "Framer / Next.js", "After Effects", "Google Analytics"],
      },
    }),
  },
  {
    slug: "social-media-growth-project",
    number: "05",
    title: "Social Media Growth Project",
    category: "Social Media Strategy & Analytics",
    year: "2024",
    description:
      "[Placeholder] A structured growth experiment: audience research, content strategy and a dashboard to track what actually works.",
    skills: ["Strategy", "Audience Research", "Analytics"],
    deliverables: [
      "Content strategy",
      "Audience research",
      "Social media performance analysis",
      "Growth experiments",
      "Analytics dashboard",
    ],
    tags: ["Social Media", "Analytics"],
    cover: null,
    tone: "dark",
    isConcept: true,
    caseStudy: baseCaseStudy("the Social Media Growth Project", {
      overview: {
        background: "[Placeholder] The account or brand, starting point and why growth mattered.",
        objective: "[Placeholder] e.g. Identify which content formats drive saves and follows.",
        audience: "[Placeholder] Who the account serves.",
        scope: "[Placeholder] 8-week test-and-learn programme.",
        role: "[Placeholder] Strategist & analyst.",
        tools: ["Meta Business Suite", "Excel", "Power BI", "Notion"],
      },
    }),
  },
  {
    slug: "graphic-design-collection",
    number: "06",
    title: "Graphic Design Collection",
    category: "Visual Design & Branding",
    year: "2024",
    description:
      "[Placeholder] A body of visual work — posters, social ads, type experiments and identity concepts.",
    skills: ["Typography", "Identity", "Posters"],
    deliverables: [
      "Posters",
      "Social media advertisements",
      "Typography experiments",
      "Brand identity concepts",
      "Promotional graphics",
    ],
    tags: ["Graphic Design", "Brand Strategy"],
    cover: null,
    tone: "stone",
    isConcept: true,
    caseStudy: baseCaseStudy("the Graphic Design Collection", {}),
  },
];

export const filterTags = [
  "All",
  "Content Creation",
  "Graphic Design",
  "Social Media",
  "Brand Strategy",
  "Web Design",
  "Analytics",
] as const;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

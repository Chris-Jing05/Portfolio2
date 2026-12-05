import type { CategoryPage, CategorySlug, MediaAsset } from "@/types";

/* -------------------------------------------------------------------------- */
/*  CATEGORY PAGES  (/ui-ux, /content-creation, /web-development)              */
/*                                                                             */
/*  🖼 Images (JPG / PNG / WebP / GIF): put files in /public/images/<page>/    */
/*     and set src, e.g. "/images/ui-ux/climbing-gym/home.png". Set width/height to    */
/*     the image's real pixel size so it displays at its true shape.          */
/*  🎬 Videos (MP4 / WebM): put files in /public/videos/ and set src.          */
/*     Add vertical: true for 9:16 TikTok / Reels clips.                       */
/*  ▶️ YouTube / Vimeo: use { kind: "youtube", id: "VIDEO_ID", alt: "..." }    */
/*     (Vimeo also needs a poster image).                                      */
/*  📄 Projects with `sections` get their own page, e.g. /ui-ux/climbing-gym.  */
/*     Replace img("...") with { kind: "image", src, alt, width, height };     */
/*     alt is also the caption. Add or remove entries freely.                  */
/*  The first item in `media` is the cover; visitors can browse all of them.  */
/* -------------------------------------------------------------------------- */

const img = (alt: string, width = 1600, height = 900): MediaAsset => ({ kind: "image", src: null, alt, width, height });

const saltConcrete: MediaAsset = { kind: "image", src: "/images/ui-ux/clothing-store/mockup-home.png", alt: "Home page mockup", width: 1440, height: 1452 };

const chalkAndCrimp: MediaAsset = { kind: "image", src: "/images/ui-ux/climbing-gym/mockup-home.png", alt: "Home page mockup", width: 1440, height: 1820 };

export const categoryPages: CategoryPage[] = [
  {
    slug: "ui-ux",
    title: "UI / UX & Graphic Design",
    intro: "Some designs I made for school and simply as a hobby.",
    instruction: "Click on the projects to explore them in more detail.",
    overview: ["Website mockups", "Wireframes", "Graphic designs"],
    projects: [
      {
        id: "clothing-store",
        group: "UI / UX",
        title: "Salt Concrete",
        type: "Clothing Store",
        description: "Salt Concrete is a made-up streetwear label rooted in 90s skate and surf culture.",
        tools: ["Adobe Photoshop", "Adobe Illustrator"],
        notes: [
          {
            title: "General Design Rationale",
            body: "Salt Concrete is a made-up streetwear label rooted in 90s skate and surf culture. I wanted the site to feel like a skate zine, not a typical online store. A cream paper-toned background, thick black borders and tall condensed headlines give it a printed, handmade feel. A scrolling news ticker, round price stickers and numbered product cards add to the zine look. Red is the main accent colour across the interface, drawing the eye to key elements like the hero panel and the “Add to Bag” button.",
          },
          {
            title: "How it stands out",
            body: "Many streetwear sites are minimal and nearly empty. This one has a personality of its own while staying easy to shop. The filter chips, colour dots that recolour the product and a size-aware “Add to Bag” button make the zine-style layout fun to use, not just to look at.",
          },
        ],
        cover: saltConcrete,
        media: [],
        sections: [
          {
            title: "Mockups",
            media: [
              saltConcrete,
              { kind: "image", src: "/images/ui-ux/clothing-store/mockup-collection.png", alt: "Collection page mockup", width: 1440, height: 1240 },
              { kind: "image", src: "/images/ui-ux/clothing-store/mockup-product.png", alt: "Product page mockup", width: 1440, height: 1102 },
            ],
          },
          {
            title: "Wireframes",
            media: [
              { kind: "image", src: "/images/ui-ux/clothing-store/wireframe-home.png", alt: "Home page wireframe", width: 1440, height: 1420 },
              { kind: "image", src: "/images/ui-ux/clothing-store/wireframe-collection.png", alt: "Collection page wireframe", width: 1440, height: 1240 },
              { kind: "image", src: "/images/ui-ux/clothing-store/wireframe-product.png", alt: "Product page wireframe", width: 1440, height: 1100 },
            ],
          },
        ],
      },
      {
        id: "climbing-gym",
        group: "UI / UX",
        title: "Chalk & Crimp",
        type: "Rock Climbing Gym",
        description: "The main goal of this site is to turn curious visitors into first-time climbers.",
        tools: ["Adobe Photoshop", "Adobe Illustrator"],
        notes: [
          {
            title: "General Design Rationale",
            body: "The main goal of this site is to turn curious visitors into first-time climbers. The colour palette comes straight from the gym itself: chalk white, granite black, and the bright colours of climbing holds, which also double as the route-grade legend. A live “how busy is it” badge and a weekly class schedule answer the two questions new climbers ask most: “Is it crowded?” and “When can I go?”",
          },
          {
            title: "How it stands out",
            body: "The booking page breaks a complicated task into four simple steps: session, time, details and confirmation. A summary card updates as you choose, so you always know what you're booking and what it costs. The wireframe makes the waiver a required checkbox in the details step, so it's taken care of before the booking is confirmed. The result feels friendly to beginners without losing the bold, energetic feel of climbing.",
          },
        ],
        cover: chalkAndCrimp,
        media: [],
        sections: [
          {
            title: "Mockups",
            media: [
              chalkAndCrimp,
              { kind: "image", src: "/images/ui-ux/climbing-gym/mockup-memberships.png", alt: "Memberships page mockup", width: 1440, height: 1384 },
              { kind: "image", src: "/images/ui-ux/climbing-gym/mockup-booking.png", alt: "Booking page mockup", width: 1440, height: 1000 },
            ],
          },
          {
            title: "Wireframes",
            media: [
              { kind: "image", src: "/images/ui-ux/climbing-gym/wireframe-home.png", alt: "Home page wireframe", width: 1440, height: 1769 },
              { kind: "image", src: "/images/ui-ux/climbing-gym/wireframe-memberships.png", alt: "Memberships page wireframe", width: 1440, height: 1300 },
              { kind: "image", src: "/images/ui-ux/climbing-gym/wireframe-booking.png", alt: "Booking page wireframe", width: 1440, height: 1000 },
            ],
          },
        ],
      },
      // Image-only designs: no text. small: true puts them side by side. Set src/width/height like the other images.
      {
        id: "design-1",
        group: "UI / UX",
        imageOnly: true,
        title: "Reel Diary mobile app screens",
        description: "",
        media: [{ kind: "image", src: "/images/ui-ux/graphic-design/reel-diary.jpg", alt: "Reel Diary mobile app screens", width: 1920, height: 1080 }],
      },
      {
        id: "design-2",
        group: "Graphic Design",
        imageOnly: true,
        title: "Sleep series social media carousel",
        description: "",
        media: [{ kind: "image", src: "/images/ui-ux/graphic-design/sleep-series.png", alt: "Sleep series social media carousel", width: 1600, height: 900 }],
      },
      {
        id: "ledge-session",
        group: "Graphic Design",
        imageOnly: true,
        small: true,
        title: "Salt Soc. Ledge Session poster",
        description: "",
        media: [{ kind: "image", src: "/images/ui-ux/graphic-design/ledge-session.jpg", alt: "Salt Soc. Ledge Session poster", width: 1600, height: 2000 }],
      },
      {
        id: "rain-circuit",
        group: "Graphic Design",
        imageOnly: true,
        small: true,
        title: "Salt Soc. Rain Circuit graphic",
        description: "",
        media: [{ kind: "image", src: "/images/ui-ux/graphic-design/rain-circuit.png", alt: "Salt Soc. Rain Circuit graphic", width: 800, height: 1000 }],
      },
      {
        id: "deck-emblem",
        group: "Graphic Design",
        imageOnly: true,
        small: true,
        title: "Salt Concrete deck emblem logo",
        description: "",
        media: [{ kind: "image", src: "/images/ui-ux/graphic-design/deck-emblem.png", alt: "Salt Concrete deck emblem logo", width: 1280, height: 720 }],
      },
    ],
  },
  {
    slug: "content-creation",
    title: "Video & Social Media",
    intro: "Short-form content and social media videos I made for marketing purposes.",
    instruction: "Click on the projects to watch them.",
    overview: ["TikToks & Reels", "Promotional videos", "Photo editing"],
    projects: [
      {
        id: "reels",
        title: "Short-Form Videos",
        media: [
          { kind: "video", src: "/videos/sauna-cold-plunge.mp4", poster: "/images/content-creation/sauna-cold-plunge.jpg", alt: "Sauna and cold plunge video", vertical: true },
          { kind: "video", src: "/videos/sludge-content.mp4", poster: "/images/content-creation/sludge-content.jpg", alt: "Sludge content video", vertical: true },
          { kind: "video", src: "/videos/dune-recap.mp4", poster: "/images/content-creation/dune-recap.jpg", alt: "Dune recap video", vertical: true },
        ],
      },
      {
        id: "promo-video",
        title: "Matcha Promo Video",
        description: "Commercial I scripted, directed and edited with 3 classmates for a group project. We made a commercial for a local matcha pop-up in downtown Ottawa.",
        media: [{ kind: "video", src: "/videos/matcha-promo.mp4", poster: "/images/content-creation/matcha-promo.jpg", alt: "Matcha promo video" }],
        rows: [
          {
            title: "Storyboard",
            media: [
              { kind: "image", src: "/images/content-creation/matcha-storyboard-1.png", alt: "Matcha storyboard, page 1", width: 1854, height: 2400 },
              { kind: "image", src: "/images/content-creation/matcha-storyboard-2.png", alt: "Matcha storyboard, page 2", width: 1854, height: 2400 },
              { kind: "image", src: "/images/content-creation/matcha-storyboard-3.png", alt: "Matcha storyboard, page 3", width: 1854, height: 2400 },
            ],
          },
          {
            title: "Photo Editing",
            square: true,
            media: [
              { kind: "image", src: "/images/content-creation/matcha-tin.jpg", alt: "Matcha tin, powder and hot latte", width: 2000, height: 1131, position: "right" },
              { kind: "image", src: "/images/content-creation/matcha-flat-lay.jpg", alt: "Matcha bowl, whisk and scoop from above", width: 1932, height: 1932 },
              { kind: "image", src: "/images/content-creation/iced-matcha.jpg", alt: "Layered iced matcha latte", width: 1600, height: 2000, position: "bottom" },
              { kind: "image", src: "/images/content-creation/matcha-pour.jpg", alt: "Milk pouring into iced matcha", width: 1131, height: 2000, position: "50% 41%" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    intro: "Websites and web apps I've designed and built.",
    instruction: "Click on the projects to explore them in more detail.",
    overview: ["Responsive websites", "Web apps", "Front-end development"],
    projects: [
      {
        id: "myanime",
        title: "MyAnime",
        type: "Web App",
        description:
          "A full-stack anime tracking and recommendation platform. Search anime through the AniList API, organise watch lists, get personalised recommendations, and join clubs, write reviews and follow friends' activity.",
        tools: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Redis", "Tailwind"],
        // Add link: { label: "Open Project", href: "https://..." } once it's redeployed.
        repo: "https://github.com/Chris-Jing05/MyAnime",
        media: [{ kind: "image", src: "/images/web-development/myanime.jpg", alt: "MyAnime logo", width: 1600, height: 863 }],
        rows: [
          {
            title: "UI Mockups",
            media: [
              { kind: "image", src: "/images/web-development/myanime-browse.jpg", alt: "MyAnime browse page mockup", width: 1600, height: 1000 },
              { kind: "image", src: "/images/web-development/myanime-detail.jpg", alt: "MyAnime anime detail page mockup", width: 1600, height: 1000 },
            ],
          },
        ],
      },
      {
        id: "lockin",
        title: "LockIn",
        type: "Web App + Chrome Extension",
        description:
          "A productivity blocker that shuts out distracting sites like Instagram, TikTok and Netflix while keeping educational resources open. It uses AI to sort YouTube videos into educational or entertainment, and syncs with a web dashboard that tracks focus streaks and blocking stats.",
        tools: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "OpenAI API", "Chrome Extension"],
        // Add link: { label: "Open Project", href: "https://..." } once it's deployed.
        repo: "https://github.com/Chris-Jing05/LockIn",
        media: [{ kind: "image", src: "/images/web-development/lockin.jpg", alt: "LockIn logo", width: 1600, height: 863 }],
      },
      {
        id: "autotrack",
        title: "AutoTrack",
        type: "Web App",
        description:
          "An AI-powered expense tracker that reads receipts and emails for you. OCR and NLP pull out the vendor, amount, date and category, and a dashboard turns your spending into charts and insights like \"You spent 20% more on dining this month.\"",
        tools: ["Next.js", "TypeScript", "FastAPI", "Python", "Hugging Face", "Supabase"],
        // Add link: { label: "Open Project", href: "https://..." } once it's deployed.
        repo: "https://github.com/Chris-Jing05/AutoTrack",
        media: [{ kind: "image", src: "/images/web-development/autotrack.jpg", alt: "AutoTrack logo", width: 1600, height: 863 }],
        rows: [
          {
            title: "UI Mockups",
            media: [
              { kind: "image", src: "/images/web-development/autotrack-dashboard.jpg", alt: "AutoTrack dashboard mockup", width: 1600, height: 1000 },
              { kind: "image", src: "/images/web-development/autotrack-upload.jpg", alt: "AutoTrack receipt upload mockup", width: 1600, height: 1000 },
            ],
          },
        ],
      },
      {
        id: "articles-of-dune",
        title: "Articles of Dune",
        type: "Website",
        description:
          "A multi-page fan site exploring the history, characters and story behind Frank Herbert's Dune, plus its film adaptations and the author himself. Built from scratch with a video hero, image slideshows and scroll animations.",
        tools: ["HTML", "CSS", "JavaScript"],
        link: { label: "Open Project", href: "/projects/articles-of-dune/index.html" },
        repo: "https://github.com/Chris-Jing05/ArticlesOfDune",
        media: [{ kind: "image", src: "/images/web-development/articles-of-dune.jpg", alt: "Articles of Dune homepage", width: 1600, height: 863 }],
      },
    ],
  },
];

export const getCategoryPage = (slug: string) => categoryPages.find((c) => c.slug === (slug as CategorySlug));

/** Projects in a category that have their own page. */
export const projectPages = (page: CategoryPage) => page.projects.filter((p) => p.sections?.length);

export const getProjectPage = (slug: string, id: string) => {
  const page = getCategoryPage(slug);
  const project = page && projectPages(page).find((p) => p.id === id);
  return page && project ? { page, project } : undefined;
};

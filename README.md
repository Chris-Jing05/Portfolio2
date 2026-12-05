# Creative Portfolio — Digital Marketing & Content

An editorial, typography-led portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** and **Lucide React**.

All copy, images, videos and numbers are **placeholders**. Everything you need to edit lives in `src/data/`.

---

## 1. Install & run locally

Requires Node.js 18.18+ (20 or 22 recommended).

```bash
npm install          # install dependencies
npm run dev          # start dev server → http://localhost:3000
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build (also lints & type-checks) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

---

## 2. Where everything lives

```
src/
  app/                 routes: / , /work , /work/[slug], sitemap, robots, OG image, favicon
  components/          one file per section (Hero, FeaturedWork, VideoShowcase, …)
    case-study/        reusable case-study template
    ui/                small building blocks (Reveal, Placeholder, Media, Dialog…)
  data/                ← EDIT THESE
    profile.ts         name, email, socials, bio, university, resume path, hero/portrait
    projects.ts        projects + full case-study content
    videos.ts          short-form videos
    designs.ts         graphic design gallery
    skills.ts          skills and software/tools
    strategy.ts        strategy blocks + (illustrative) dashboard data
  types/index.ts       content types
public/
  images/              your images
  videos/              your MP4 files
  resume/resume.pdf    your CV (placeholder included)
```

---

## 3. Update your personal information

Open **`src/data/profile.ts`** and replace every `[BRACKETED]` value: name, wordmark, email, location, university, degree, availability, bio, interests and social links. The nav, hero, about, contact, footer and SEO metadata all read from this file.

Also replace the letter in `src/app/icon.svg` (the favicon) with your initial.

## 4. Replace placeholder images

Any image field set to `null` renders a labelled CSS placeholder. To use a real image:

1. Add the file under `public/images/…` (JPG/WebP, ~2000px on the long edge is plenty).
2. Set the path in the data file, **without** `public`:

```ts
// src/data/projects.ts
cover: "/images/projects/streetwear/cover.jpg",

// src/data/profile.ts
portrait: "/images/portrait.jpg",
heroImage: "/images/hero.jpg",
```

Images are served through `next/image`, so they're automatically resized, lazy-loaded and converted to modern formats. In `designs.ts` and case-study media, keep `ratio` (e.g. `"4/5"`) matching the image so the masonry layout stays balanced.

## 5. Upload videos

1. Export as **MP4 (H.264)**, 9:16, ideally under ~15 MB (compress with HandBrake if needed).
2. Put it in `public/videos/`, e.g. `public/videos/product-ad.mp4`.
3. In `src/data/videos.ts` set `src: "/videos/product-ad.mp4"`, plus an optional `poster` image.
4. Or link a TikTok / Instagram / YouTube post via `externalUrl` — a "Watch on platform" link appears in the modal.

Videos only play when clicked, with native controls — nothing autoplays with sound. For a hero showreel, set `heroVideo` in `profile.ts` (plays muted and looped).

> Vercel's free tier is fine for a handful of short clips. For many or large videos, host them on a CDN (Cloudinary, Mux, Bunny) and use the full URL as `src`.

## 6. Add a new project

1. In `src/data/projects.ts`, copy an existing object in the `projects` array.
2. Give it a unique `slug` (URL becomes `/work/<slug>`) and the next `number`.
3. Edit `title`, `category`, `year`, `description`, `skills`, `deliverables` and `tags` (the tags drive the filter buttons).
4. Fill in `caseStudy` — it starts from `baseCaseStudy(...)`, so you can override only the fields you need.
5. **`isConcept`**: leave `true` for self-initiated/speculative work — the case study will show *Proposed KPIs* and *Expected learning outcomes*. Only set `false` and enter real numbers in `results` if they are genuine.

The case-study page, `/work` index, "Next project" link and sitemap update automatically.

## 7. Add your resume

Replace `public/resume/resume.pdf` with your CV, keeping the same filename (or change `resumePath` in `profile.ts`). All "Resume" buttons download it.

## 8. Configure the contact form

Without configuration the form runs in **demo mode**: it shows a clear notice and, on submit, opens the visitor's email app with the message pre-filled.

To receive messages directly, use a form service such as [Formspree](https://formspree.io):

1. Create a form and copy its endpoint (e.g. `https://formspree.io/f/abcdwxyz`).
2. Create `.env.local` (see `.env.example`):

   ```
   NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/abcdwxyz
   ```

3. Restart `npm run dev`. On Vercel, add the same variable under **Project → Settings → Environment Variables** and redeploy.

The form POSTs JSON (`name`, `email`, `subject`, `message`), which works with Formspree, Getform, Basin and similar.

## 9. Analytics dashboard

The dashboard in *Beyond the Visuals* is labelled **"Illustrative placeholder data — not real results."** Replace the numbers in `src/data/strategy.ts` with real data from your own projects, or keep the label.

## 10. Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository — the Next.js preset is detected automatically.
3. Add environment variables:
   - `NEXT_PUBLIC_SITE_URL` — your final URL (e.g. `https://yourname.vercel.app`), used by the sitemap and social previews.
   - `NEXT_PUBLIC_FORM_ENDPOINT` — optional, see above.
4. Deploy. Each push to `main` redeploys automatically.

---

### Design notes

- Palette: `#F5F4F0` paper · `#171717` ink · `#737373` muted · `#C8F560` accent · `#D9D9D9` lines. Tokens live in `src/app/globals.css` (`@theme`).
- Typefaces: Inter Tight (display) and Inter (body), self-hosted via `next/font`.
- All animations respect the OS **reduce motion** setting.

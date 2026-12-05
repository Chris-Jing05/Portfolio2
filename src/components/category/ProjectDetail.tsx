"use client";

import { useState } from "react";
import type { GalleryProject } from "@/types";
import { MediaLightbox } from "./MediaLightbox";
import { MediaThumb } from "./MediaThumb";
import { sectionId } from "./media";

/** Every section of a project shown large; any image opens the lightbox. */
export function ProjectDetail({ project }: { project: GalleryProject }) {
  const [open, setOpen] = useState<number | null>(null);

  const sections = project.sections ?? [];
  const media = sections.flatMap((s) => s.media);
  const full = { ...project, media };
  const items = media.map((m, indexInProject) => ({ media: m, project: full, indexInProject }));
  const starts = sections.map((_, i) => sections.slice(0, i).reduce((n, s) => n + s.media.length, 0));

  return (
    <>
      <div className="space-y-24 md:space-y-32">
        {sections.map((section, s) => (
          <section key={section.title} id={sectionId(section.title)} aria-labelledby={`${sectionId(section.title)}-title`} className="scroll-mt-8">
            <h2 id={`${sectionId(section.title)}-title`} className="mb-10 border-b border-white/15 pb-4 text-sm tracking-[0.25em] text-white/70 uppercase">
              {section.title}
            </h2>
            <div className="space-y-12 md:space-y-16">
              {section.media.map((m, i) => (
                <figure key={i}>
                  <button type="button" onClick={() => setOpen(starts[s] + i)} className="group block w-full cursor-zoom-in" aria-label={`Open ${m.alt}`}>
                    <MediaThumb media={m} sizes="(min-width:1024px) 70vw, 100vw" />
                  </button>
                  <figcaption className="mt-3 text-sm text-white/60">{m.alt}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>
      <MediaLightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </>
  );
}

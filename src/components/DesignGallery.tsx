"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { useState } from "react";
import { designs } from "@/data/designs";
import { ratio } from "@/lib/utils";
import { SectionHeading } from "./ui/SectionHeading";
import { Placeholder } from "./ui/Placeholder";
import { Reveal } from "./ui/Reveal";
import { Lightbox } from "./Lightbox";

export function DesignGallery() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <section id="design" className="container-x py-24 md:py-40" aria-label="Graphic design gallery">
      <SectionHeading
        title="Design in Detail"
        index="03"
        intro="Posters, carousels, ads and identity systems — the craft behind the campaigns. Select any piece to view it full screen."
      />

      {/* CSS columns give a true masonry flow while keeping DOM order for keyboard users. */}
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 md:gap-6">
        {designs.map((d, i) => (
          <li key={d.id} className="mb-4 break-inside-avoid md:mb-6">
            <Reveal delay={(i % 3) * 0.08}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group block w-full text-left"
                aria-label={`Open ${d.title} in full screen`}
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: ratio(d.ratio) }}>
                  <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                    {d.src ? (
                      <Image src={d.src} alt={d.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                    ) : (
                      <Placeholder tone={d.tone} label={d.title} />
                    )}
                  </div>
                  <span className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center bg-paper text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Plus className="h-4 w-4" aria-hidden />
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="text-sm font-medium">{d.title}</span>
                  <span className="eyebrow text-muted">{d.type}</span>
                </div>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Lightbox items={designs} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </section>
  );
}

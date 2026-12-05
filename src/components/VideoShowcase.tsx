"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { useRef, useState } from "react";
import { videos } from "@/data/videos";
import type { Video } from "@/types";
import { SectionHeading } from "./ui/SectionHeading";
import { Placeholder } from "./ui/Placeholder";
import { Reveal } from "./ui/Reveal";
import { VideoModal } from "./VideoModal";

const tones = ["dark", "stone", "light", "accent", "dark", "stone"] as const;

export function VideoShowcase() {
  const [active, setActive] = useState<Video | null>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const amount = card ? card.getBoundingClientRect().width + 16 : 320;
    track.scrollBy({ left: amount * dir, behavior: "smooth" });
  };

  return (
    <section id="videos" className="on-dark bg-ink py-24 text-paper md:py-40" aria-label="Short-form video showreel">
      <div className="container-x">
        <SectionHeading
          dark
          title="Made to Move"
          index="02"
          intro="Short-form content designed to capture attention, tell stories and connect with audiences."
        />
        <div className="mb-6 flex items-center justify-between">
          <p className="eyebrow text-white/50">Vertical · 9:16 · Sound on click</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => scrollBy(-1)} aria-label="Scroll videos left" className="inline-flex h-11 w-11 items-center justify-center border border-white/25 transition-colors hover:border-accent hover:text-accent">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => scrollBy(1)} aria-label="Scroll videos right" className="inline-flex h-11 w-11 items-center justify-center border border-white/25 transition-colors hover:border-accent hover:text-accent">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <Reveal>
        <ul
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-[max(1rem,calc((100vw-1440px)/2+3rem))] pb-4 md:px-[max(3rem,calc((100vw-1440px)/2+3rem))]"
        >
          {videos.map((video, i) => (
            <li key={video.id} className="w-[72vw] shrink-0 snap-start sm:w-[44vw] md:w-[30vw] lg:w-[22vw] xl:w-[300px]">
              <button
                type="button"
                onClick={() => setActive(video)}
                className="group block w-full text-left"
                aria-label={`Play ${video.title}, ${video.duration}`}
              >
                <div className="relative aspect-[9/16] overflow-hidden bg-ink-soft">
                  <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                    {video.poster ? (
                      <Image src={video.poster} alt="" fill sizes="(min-width:1280px) 300px, (min-width:768px) 30vw, 72vw" className="object-cover" />
                    ) : (
                      <Placeholder tone={tones[i % tones.length]} showGrid={false} />
                    )}
                  </div>
                  <span className="eyebrow absolute top-3 left-3 bg-ink/80 px-2 py-1 text-[0.6rem] text-paper">{video.duration}</span>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-paper/90 text-ink transition-all duration-500 group-hover:scale-110 group-hover:bg-accent">
                      <Play className="ml-1 h-5 w-5 fill-current" aria-hidden />
                    </span>
                  </span>
                  <span className="eyebrow absolute right-3 bottom-3 left-3 text-[0.6rem] text-white/80 mix-blend-difference">
                    {String(i + 1).padStart(2, "0")} / {String(videos.length).padStart(2, "0")}
                  </span>
                </div>
                <p className="eyebrow mt-4 text-accent">{video.category}</p>
                <h3 className="text-display mt-1 text-xl tracking-[-0.02em]">{video.title}</h3>
              </button>
            </li>
          ))}
        </ul>
      </Reveal>

      <VideoModal video={active} onClose={() => setActive(null)} />
    </section>
  );
}

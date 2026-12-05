"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { ButtonLink } from "./ui/Button";
import { Placeholder } from "./ui/Placeholder";

const headline = ["Creating content.", "Building brands.", "Connecting audiences."];
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section id="top" ref={ref} className="relative pt-28 md:pt-36" aria-labelledby="hero-heading">
      <div className="container-x">
        <motion.p
          className="eyebrow mb-8 flex items-center gap-3 text-muted md:mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-80" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8fcc1f]" />
          </span>
          Available for internships &amp; creative opportunities
        </motion.p>

        <h1 id="hero-heading" className="text-display text-[clamp(3rem,10.5vw,10.5rem)]">
          {headline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease }}
              >
                {i === 2 ? (
                  <>
                    Connecting <span className="italic font-light text-muted">audiences.</span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 md:mt-16 md:grid-cols-12 md:gap-6">
          <motion.p
            className="max-w-xl text-lg leading-relaxed text-ink/80 md:col-span-6 md:text-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
          >
            I&apos;m {profile.name}, a multidisciplinary creative exploring the intersection of digital
            marketing, visual storytelling, design and data-driven strategy.
          </motion.p>
          <motion.div
            className="flex flex-wrap items-start gap-3 md:col-span-6 md:justify-end"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease }}
          >
            <ButtonLink href="/#work" icon={<ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />}>
              Explore My Work
            </ButtonLink>
            <ButtonLink href="/#contact" variant="outline">
              Get In Touch
            </ButtonLink>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="container-x mt-10 flex items-center justify-between md:mt-14">
        <a href="#work" className="eyebrow group flex items-center gap-3 text-muted hover:text-ink">
          <span className="relative flex h-10 w-6 justify-center overflow-hidden rounded-full border border-line">
            <motion.span
              aria-hidden
              className="mt-2 h-2 w-px bg-ink"
              animate={reduce ? undefined : { y: [0, 14, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          Scroll
          <ArrowDown aria-hidden className="h-3.5 w-3.5" />
        </a>
        <span className="eyebrow hidden text-muted sm:block">{profile.location} — Portfolio {new Date().getFullYear()}</span>
      </div>

      {/* Hero media — ✏️ set profile.heroImage or profile.heroVideo in src/data/profile.ts */}
      <div className="container-x mt-6">
        <motion.div
          className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/10] md:aspect-[21/9]"
          initial={{ clipPath: "inset(10% 6% 0% 6%)", opacity: 0 }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.4, ease }}
        >
          <motion.div className="absolute inset-0" style={reduce ? undefined : { y: mediaY, scale: mediaScale }}>
            {profile.heroVideo ? (
              <video
                className="h-full w-full object-cover"
                src={profile.heroVideo}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Showreel"
              />
            ) : profile.heroImage ? (
              <Image src={profile.heroImage} alt={`${profile.name} — featured work`} fill priority sizes="100vw" className="object-cover" />
            ) : (
              <Placeholder tone="dark" label="Hero image / showreel — replace via profile.heroImage or profile.heroVideo" />
            )}
          </motion.div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white md:p-6">
            <span className="eyebrow">Featured — [Campaign name]</span>
            <span className="eyebrow">(Showreel)</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

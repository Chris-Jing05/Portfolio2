"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { Media } from "./ui/Media";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      // Offset every second card on desktop for an asymmetric editorial rhythm.
      className={index % 2 === 1 ? "md:mt-32" : undefined}
    >
      <Link href={`/work/${project.slug}`} className="group block" aria-label={`${project.title} — view case study`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-stone">
          <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
            <Media
              src={project.cover}
              alt={`${project.title} cover`}
              label={`Project cover — ${project.title}`}
              tone={project.tone}
            />
          </div>
          <span className="eyebrow absolute top-4 left-4 bg-paper px-2 py-1 text-ink">{project.number}</span>
          <span
            aria-hidden
            className="absolute right-4 bottom-4 flex h-12 w-12 items-center justify-center bg-accent text-ink opacity-0 transition-all duration-500 group-hover:opacity-100 max-md:opacity-100"
          >
            <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-6 border-t border-line pt-4">
          <div>
            <h3 className="text-display text-2xl tracking-[-0.03em] md:text-3xl">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                {project.title}
              </span>
            </h3>
            <p className="mt-1 text-sm text-muted">{project.category}</p>
          </div>
          <span className="eyebrow shrink-0 pt-2 text-muted">{project.year}</span>
        </div>
        <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-ink/75">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1" aria-label="Skills">
          {project.skills.map((s) => (
            <li key={s} className="eyebrow text-muted">
              {s}
            </li>
          ))}
        </ul>
      </Link>
    </motion.article>
  );
}

"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { filterTags, projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./ui/SectionHeading";
import { ButtonLink } from "./ui/Button";

type Filter = (typeof filterTags)[number];

export function FeaturedWork({
  showIndexLink = true,
  headingTitle = "Selected Work",
}: {
  showIndexLink?: boolean;
  headingTitle?: string;
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter))),
    [filter],
  );

  return (
    <section id="work" className="container-x py-24 md:py-40" aria-label="Selected work">
      <SectionHeading
        title={headingTitle}
        index="01"
        intro="Campaigns, content and brand projects across fashion, lifestyle, wellness and tech. Each one has a full case study."
      />

      <LayoutGroup>
        <div role="group" aria-label="Filter projects by category" className="no-scrollbar -mx-4 mb-12 flex gap-2 overflow-x-auto px-4 md:mx-0 md:mb-16 md:flex-wrap md:px-0">
          {filterTags.map((tag) => {
            const active = tag === filter;
            const count = tag === "All" ? projects.length : projects.filter((p) => p.tags.includes(tag)).length;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tag)}
                className={cn(
                  "relative inline-flex min-h-11 shrink-0 items-center gap-2 border px-4 text-sm transition-colors duration-300",
                  active ? "border-ink text-paper" : "border-line text-ink hover:border-ink",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-0 bg-ink"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{tag}</span>
                <sup className={cn("relative text-[0.6rem]", active ? "text-accent" : "text-muted")}>{count}</sup>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-x-12 md:gap-y-12 lg:gap-x-20">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} project{visible.length === 1 ? "" : "s"}
        </p>
      </LayoutGroup>

      {showIndexLink && (
        <div className="mt-20 flex justify-center md:mt-28">
          <ButtonLink href="/work" variant="outline">
            View all case studies
          </ButtonLink>
        </div>
      )}
    </section>
  );
}

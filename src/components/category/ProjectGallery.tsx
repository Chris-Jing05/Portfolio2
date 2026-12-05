"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import type { GalleryProject } from "@/types";
import { GitHubIcon } from "@/components/icons";
import { MediaLightbox, type LightboxItem } from "./MediaLightbox";
import { MediaThumb } from "./MediaThumb";
import { aspectOf, isVertical, isVideo } from "./media";

type Group = { title?: string; projects: GalleryProject[] };

/**
 * Large exhibition of projects under optional group headings. Projects with
 * `sections` link to their own page; any other media opens the lightbox.
 */
export function ProjectGallery({ projects, basePath }: { projects: GalleryProject[]; basePath: string }) {
  const [open, setOpen] = useState<number | null>(null);

  // Every media item on the page, in order, so the lightbox can browse them all.
  const { items, startOf } = useMemo(() => {
    const items: LightboxItem[] = [];
    const startOf: Record<string, number> = {};
    for (const project of projects) {
      startOf[project.id] = items.length;
      const media = [...project.media, ...(project.rows ?? []).flatMap((r) => r.media)];
      const full = { ...project, media };
      media.forEach((m, indexInProject) => items.push({ media: m, project: full, indexInProject }));
    }
    return { items, startOf };
  }, [projects]);

  const groups: Group[] = [];
  for (const project of projects) {
    const group = groups.find((g) => g.title === project.group);
    if (group) group.projects.push(project);
    else groups.push({ title: project.group, projects: [project] });
  }

  const renderProject = (project: GalleryProject, compact: boolean, grouped: boolean) => {
    const Title = grouped ? "h3" : "h2";
    const start = startOf[project.id];
    const videos = project.media.length > 1 && project.media.every(isVideo);
    const reels = videos && project.media.every(isVertical);
    const cover = project.cover ?? project.media[0];
    const href = project.sections?.length ? `${basePath}/${project.id}` : null;
    const extra = project.media.length - 1;

    return (
      <article key={project.id} {...(project.imageOnly ? { "aria-label": project.title } : { "aria-labelledby": `${project.id}-title` })}>
        {href && cover ? (
          <Link href={href} className="group relative block w-full" aria-label={`View ${project.title}`}>
            <MediaThumb media={cover} sizes="(min-width:1024px) 70vw, 100vw" />
            <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-xs tracking-[0.15em] text-white backdrop-blur">
              VIEW PROJECT
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        ) : videos ? (
          <ul className={`grid gap-4 md:gap-6 ${reels ? "grid-cols-2 md:grid-cols-3" : "md:grid-cols-2"}`}>
            {project.media.map((m, i) => (
              <li key={i}>
                <button type="button" onClick={() => setOpen(start + i)} className="group block w-full" aria-label={`Play ${m.alt}`}>
                  <MediaThumb media={m} sizes={reels ? "(min-width:1024px) 25vw, 50vw" : "(min-width:768px) 40vw, 100vw"} />
                </button>
              </li>
            ))}
          </ul>
        ) : cover ? (
          <button
            type="button"
            onClick={() => setOpen(start)}
            className="group relative block w-full"
            aria-label={`Open ${project.title}${extra > 0 ? `, ${extra + 1} items` : ""}`}
          >
            <MediaThumb media={cover} sizes={compact ? "(min-width:768px) 40vw, 100vw" : "(min-width:1024px) 70vw, 100vw"} />
            {extra > 0 && (
              <span className="absolute right-4 bottom-4 rounded-full bg-black/70 px-3 py-1.5 text-xs tracking-[0.15em] text-white backdrop-blur">
                +{extra} MORE
              </span>
            )}
          </button>
        ) : null}

        {!project.imageOnly && (
        <div className="mt-6 max-w-2xl">
          {project.type && <p className="text-xs tracking-[0.25em] text-white/45 uppercase">{project.type}</p>}
          <Title id={`${project.id}-title`} className={`mt-2 font-display font-semibold tracking-wide ${compact ? "text-xl" : "text-2xl md:text-3xl"}`}>
            {project.title}
          </Title>
          {project.description && <p className="mt-3 leading-relaxed text-white/70">{project.description}</p>}
          {project.tools && project.tools.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tools used">
              {project.tools.map((t) => (
                <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/65">
                  {t}
                </li>
              ))}
            </ul>
          )}
          {(project.link || project.repo) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-2 bg-white px-5 text-sm font-medium tracking-tight text-black transition-colors hover:bg-white/80"
                >
                  {project.link.label}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-white/30 px-5 text-sm font-medium tracking-tight text-white transition-colors hover:border-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub Repository
                </a>
              )}
            </div>
          )}
        </div>
        )}
        {project.rows?.map((row, r) => {
        const rowStart = start + project.media.length + project.rows!.slice(0, r).reduce((n, x) => n + x.media.length, 0);
        return (
          <div key={row.title} className="mt-10">
            <p className="mb-4 text-sm tracking-[0.25em] text-white/70 uppercase">{row.title}</p>
            <ul className={row.square ? "grid grid-cols-2 gap-4 md:gap-6" : `grid gap-6 ${row.media.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
              {row.media.map((m, i) => (
                <li key={i}>
                  <button type="button" onClick={() => setOpen(rowStart + i)} className="group block w-full cursor-zoom-in" aria-label={`Open ${m.alt}`}>
                    <MediaThumb media={m} square={row.square} sizes={row.square ? "(min-width:1024px) 36vw, 50vw" : "(min-width:768px) 33vw, 100vw"} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </article>
    );
  };

  return (
    <>
      <div className="space-y-24 md:space-y-32">
        {groups.map((group) => {
          const large = group.projects.filter((p) => !p.small);
          const small = group.projects.filter((p) => p.small);
          const list = (
            <div className="space-y-24 md:space-y-32">
              {large.map((p) => renderProject(p, false, !!group.title))}
              {small.length > 0 && (
                // Widths follow each image's shape, so the row lines up at one height without cropping.
                <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-6">
                  {small.map((p) => (
                    <div key={p.id} className="min-w-0 md:basis-0" style={{ flexGrow: p.media[0] ? aspectOf(p.media[0]) : 1 }}>
                      {renderProject(p, true, !!group.title)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
          if (!group.title) return <div key="ungrouped">{list}</div>;
          return (
            <section key={group.title} aria-label={group.title}>
              <h2 className="mb-10 border-b border-white/15 pb-4 text-sm tracking-[0.25em] text-white/70 uppercase">{group.title}</h2>
              {list}
            </section>
          );
        })}
      </div>

      <MediaLightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </>
  );
}

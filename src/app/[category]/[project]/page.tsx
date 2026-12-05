import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { CategoryShell } from "@/components/category/CategoryShell";
import { ProjectDetail } from "@/components/category/ProjectDetail";
import { sectionId } from "@/components/category/media";
import { categoryPages, getProjectPage, projectPages } from "@/data/gallery";

type Props = { params: Promise<{ category: string; project: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryPages.flatMap((c) => projectPages(c).map((p) => ({ category: c.slug, project: p.id })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, project } = await params;
  const found = getProjectPage(category, project);
  return found ? { title: found.project.title, description: found.project.description } : {};
}

export default async function ProjectRoute({ params }: Props) {
  const { category, project: id } = await params;
  const found = getProjectPage(category, id);
  if (!found) notFound();
  const { page, project } = found;

  const all = projectPages(page);
  const next = all[(all.indexOf(project) + 1) % all.length];

  return (
    <CategoryShell
      back={{ label: `Back to ${page.title}`, href: `/${page.slug}` }}
      sidebar={
        <>
          {project.type && <p className="mt-8 text-xs tracking-[0.25em] text-white/60 uppercase">{project.type}</p>}
          <h1 className="mt-3 font-display text-4xl leading-[1.15] font-bold tracking-[0.04em] break-words">{project.title}</h1>
          {/* With notes, the write-up in the main column replaces the short description. */}
          {!project.notes && <p className="mt-6 text-lg leading-relaxed tracking-wide text-white/80">{project.description}</p>}
          {project.tools && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools used">
              {project.tools.map((t) => (
                <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/65">
                  {t}
                </li>
              ))}
            </ul>
          )}
          <nav aria-label="Project sections" className="mt-8">
            <ul className="tracking-wide text-white/80">
              {project.sections?.map((s) => (
                <li key={s.title}>
                  <a href={`#${sectionId(s.title)}`} className="inline-flex min-h-11 items-center transition-colors hover:text-pink">
                    – {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      }
    >
      {project.notes && (
        <div className="mb-20 grid gap-10 md:mb-28 xl:grid-cols-2 xl:gap-16">
          {project.notes.map((n) => (
            <section key={n.title}>
              <h2 className="font-display text-2xl font-semibold tracking-wide">{n.title}</h2>
              <p className="mt-4 max-w-[65ch] leading-relaxed text-white/75">{n.body}</p>
            </section>
          ))}
        </div>
      )}
      <ProjectDetail project={project} />
      {next !== project && (
        <Link href={`/${page.slug}/${next.id}`} className="group mt-24 flex items-center justify-between gap-6 border-t border-white/15 pt-8 md:mt-32">
          <span>
            <span className="block text-xs tracking-[0.25em] text-white/60 uppercase">Next project</span>
            <span className="mt-2 block font-display text-2xl font-semibold tracking-wide md:text-3xl">{next.title}</span>
          </span>
          <ArrowRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      )}
    </CategoryShell>
  );
}

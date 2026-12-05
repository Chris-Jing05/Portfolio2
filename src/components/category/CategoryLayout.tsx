import type { CategoryPage } from "@/types";
import { CategoryShell } from "./CategoryShell";
import { ProjectGallery } from "./ProjectGallery";

export function CategoryLayout({ page }: { page: CategoryPage }) {
  return (
    <CategoryShell
      back={{ label: "Back to home", href: "/" }}
      sidebar={
        <>
          <h1 className="mt-8 font-display text-4xl leading-[1.15] font-bold tracking-[0.08em] break-words sm:text-5xl lg:text-[clamp(1.75rem,2.5vw,3rem)]">{page.title}</h1>

          <p className="mt-8 text-lg leading-relaxed tracking-wide text-white/80">{page.intro}</p>
          <p className="mt-6 leading-relaxed tracking-wide text-white/60 italic">{page.instruction}</p>

          <div className="mt-8">
            <p className="tracking-wide text-white/80">These include:</p>
            <ul className="mt-2 space-y-1.5 tracking-wide text-white/70">
              {page.overview.map((o) => (
                <li key={o}>– {o}</li>
              ))}
            </ul>
          </div>
        </>
      }
    >
      <ProjectGallery projects={page.projects} basePath={`/${page.slug}`} />
    </CategoryShell>
  );
}

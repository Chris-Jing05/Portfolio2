import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import type { MediaItem, Project } from "@/types";
import { ratio } from "@/lib/utils";
import { Media } from "../ui/Media";
import { Reveal, RevealImage, RevealLines } from "../ui/Reveal";
import { Parallax } from "../ui/Parallax";

/* -------------------------------------------------------------------------- */
/*  Reusable case-study template. All content comes from src/data/projects.ts */
/* -------------------------------------------------------------------------- */

function Block({
  index,
  title,
  children,
  aside,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="container-x py-16 md:py-24" aria-labelledby={`cs-${index}`}>
      <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow text-muted">{index}</p>
          <h2 id={`cs-${index}`} className="text-display mt-3 text-[clamp(2rem,4vw,3.5rem)]">
            {title}
          </h2>
          {aside}
        </div>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}

function MediaGrid({ items, tone }: { items: MediaItem[]; tone: Project["tone"] }) {
  return (
    <ul className="columns-1 gap-4 sm:columns-2 md:gap-6">
      {items.map((m, i) => (
        <li key={i} className="mb-4 break-inside-avoid md:mb-6">
          <RevealImage>
            <figure>
              <div className="relative overflow-hidden" style={{ aspectRatio: ratio(m.ratio) }}>
                <Media src={m.src} alt={m.alt} label={m.caption} tone={i % 2 ? "light" : tone} sizes="(min-width:640px) 33vw, 100vw" />
              </div>
              {m.caption && <figcaption className="eyebrow mt-2 text-muted">{m.caption}</figcaption>}
            </figure>
          </RevealImage>
        </li>
      ))}
    </ul>
  );
}

function Prose({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line py-5 first:pt-0">
      <h3 className="eyebrow mb-2 text-muted">{label}</h3>
      <div className="text-lg leading-relaxed text-ink/85">{children}</div>
    </div>
  );
}

export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const cs = project.caseStudy;

  return (
    <article>
      {/* ---------- Hero ---------- */}
      <header className="pt-28 md:pt-36">
        <div className="container-x">
          <Link href="/work" className="eyebrow inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> All work
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="eyebrow">Project {project.number}</span>
            <span className="eyebrow text-muted">{project.category}</span>
            <span className="eyebrow text-muted">{project.year}</span>
            {project.isConcept && (
              <span className="eyebrow bg-accent px-2 py-1 text-ink">Concept project</span>
            )}
          </div>
          <RevealLines as="h1" lines={[project.title]} className="text-display mt-6 text-[clamp(3rem,9vw,9rem)]" />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/80 md:text-xl">{cs.intro}</p>
          </Reveal>
        </div>
        <div className="container-x mt-12 md:mt-16">
          <Parallax className="aspect-[4/5] sm:aspect-[16/9]" strength={50}>
            <Media
              src={project.cover}
              alt={`${project.title} cover image`}
              label={`Cover image — ${project.title}`}
              tone={project.tone}
              sizes="100vw"
              priority
            />
          </Parallax>
        </div>
      </header>

      {/* ---------- Overview ---------- */}
      <Block
        index="01"
        title="Overview"
        aside={
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="eyebrow text-muted">My role</dt>
              <dd className="mt-1">{cs.overview.role}</dd>
            </div>
            <div>
              <dt className="eyebrow text-muted">Tools</dt>
              <dd className="mt-1">{cs.overview.tools.join(", ")}</dd>
            </div>
            <div>
              <dt className="eyebrow text-muted">Deliverables</dt>
              <dd className="mt-1">
                <ul>
                  {project.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        }
      >
        <Prose label="Background">{cs.overview.background}</Prose>
        <Prose label="Business objective">{cs.overview.objective}</Prose>
        <Prose label="Target audience">{cs.overview.audience}</Prose>
        <Prose label="Project scope">{cs.overview.scope}</Prose>
      </Block>

      {/* ---------- Challenge ---------- */}
      <section className="bg-ink py-20 text-paper md:py-32" aria-labelledby="cs-challenge">
        <div className="container-x grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow text-white/50">02</p>
            <h2 id="cs-challenge" className="text-display mt-3 text-[clamp(2rem,4vw,3.5rem)]">
              The Challenge
            </h2>
          </div>
          <Reveal className="md:col-span-8">
            <p className="text-display text-[clamp(1.5rem,3.2vw,2.75rem)] leading-[1.12] tracking-[-0.03em]">
              {cs.challenge}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Research & Strategy ---------- */}
      <Block index="03" title="Research & Strategy">
        <Prose label="Audience research">{cs.research.audience}</Prose>
        <Prose label="Competitor analysis">{cs.research.competitors}</Prose>
        <Prose label="Creative direction">{cs.research.creativeDirection}</Prose>
        <div className="grid gap-8 pt-8 sm:grid-cols-2">
          <div>
            <h3 className="eyebrow mb-4 text-muted">Content pillars</h3>
            <ol className="space-y-2">
              {cs.research.pillars.map((p, i) => (
                <li key={p} className="flex gap-4 border-b border-line pb-2">
                  <span className="eyebrow pt-1 text-muted">0{i + 1}</span>
                  {p}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="eyebrow mb-4 text-muted">Campaign objectives</h3>
            <ul className="space-y-2">
              {cs.research.objectives.map((o) => (
                <li key={o} className="border-b border-line pb-2">
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Block>

      {/* ---------- Visual Identity ---------- */}
      <Block index="04" title="Visual Identity">
        <h3 className="eyebrow mb-4 text-muted">Colour palette</h3>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cs.identity.palette.map((c) => (
            <li key={c.hex}>
              <div className="aspect-square border border-line" style={{ background: c.hex }} />
              <p className="mt-2 text-sm font-medium">{c.name}</p>
              <p className="text-xs text-muted uppercase">{c.hex}</p>
            </li>
          ))}
        </ul>

        <h3 className="eyebrow mt-12 mb-4 text-muted">Typography</h3>
        <div className="grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
          <div>
            <p className="text-display text-7xl">Aa</p>
            <p className="mt-2 text-sm">Display — {cs.identity.typography.display}</p>
          </div>
          <div>
            <p className="text-7xl font-normal tracking-tight">Aa</p>
            <p className="mt-2 text-sm">Body — {cs.identity.typography.body}</p>
          </div>
          <p className="text-sm text-muted sm:col-span-2">{cs.identity.typography.note}</p>
        </div>

        <h3 className="eyebrow mt-12 mb-4 text-muted">Moodboard</h3>
        <MediaGrid items={cs.identity.moodboard} tone={project.tone} />

        <h3 className="eyebrow mt-8 mb-4 text-muted">Brand guidelines</h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {cs.identity.guidelines.map((g) => (
            <li key={g} className="border-b border-line pb-2">
              {g}
            </li>
          ))}
        </ul>
      </Block>

      {/* ---------- Creative Execution ---------- */}
      <Block index="05" title="Creative Execution" aside={<p className="mt-6 text-sm text-muted">Images, graphics, short-form videos, social mockups, web designs and campaign assets.</p>}>
        <MediaGrid items={cs.execution} tone={project.tone} />
      </Block>

      {/* ---------- Campaign Strategy ---------- */}
      <Block index="06" title="Campaign Strategy">
        <h3 className="eyebrow mb-4 text-muted">Content calendar</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink">
                {["Week", "Focus", "Platform", "Format"].map((h) => (
                  <th key={h} scope="col" className="eyebrow py-3 pr-4 font-medium text-muted">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cs.campaign.calendar.map((r) => (
                <tr key={r.week} className="border-b border-line">
                  <td className="py-3 pr-4 font-medium">{r.week}</td>
                  <td className="py-3 pr-4">{r.focus}</td>
                  <td className="py-3 pr-4">{r.platform}</td>
                  <td className="py-3 pr-4">{r.format}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="eyebrow mb-3 text-muted">Platform selection</h3>
            <ul className="flex flex-wrap gap-2">
              {cs.campaign.platforms.map((p) => (
                <li key={p} className="border border-line px-3 py-1.5 text-sm">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow mb-3 text-muted">Calls to action</h3>
            <ul className="space-y-1">
              {cs.campaign.ctas.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10">
          <Prose label="Distribution strategy">{cs.campaign.distribution}</Prose>
        </div>
      </Block>

      {/* ---------- Results & Learnings ---------- */}
      <Block
        index="07"
        title={project.isConcept ? "Proposed KPIs & Learnings" : "Results & Learnings"}
        aside={
          project.isConcept ? (
            <p className="mt-6 inline-flex items-start gap-2 bg-accent px-3 py-2 text-xs font-medium">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              Concept project — figures are proposed targets, not achieved results.
            </p>
          ) : null
        }
      >
        <dl className="grid grid-cols-2 border-t border-l border-line md:grid-cols-3">
          {cs.results.map((m) => (
            <div key={m.label} className="border-r border-b border-line p-4 md:p-6">
              <dt className="eyebrow text-muted">{m.label}</dt>
              <dd className="text-display mt-4 text-[clamp(1.75rem,3.5vw,3rem)] tracking-[-0.03em]">{m.value}</dd>
              {m.note && <dd className="mt-1 text-xs text-muted">{project.isConcept ? "Proposed target" : m.note}</dd>}
            </div>
          ))}
        </dl>
        <h3 className="eyebrow mt-12 mb-4 text-muted">{project.isConcept ? "Expected learning outcomes" : "Key learnings"}</h3>
        <ol className="space-y-3">
          {cs.learnings.map((l, i) => (
            <li key={i} className="flex gap-4 border-b border-line pb-3 text-lg">
              <span className="eyebrow pt-1.5 text-muted">0{i + 1}</span>
              {l}
            </li>
          ))}
        </ol>
      </Block>

      {/* ---------- Next project ---------- */}
      <nav aria-label="Next project" className="on-dark bg-ink text-paper">
        <Link href={`/work/${next.slug}`} className="group container-x block py-20 md:py-32">
          <p className="eyebrow text-white/50">Next project — {next.number}</p>
          <div className="mt-6 flex items-end justify-between gap-6">
            <span className="text-display text-[clamp(2.5rem,8vw,8rem)] transition-colors group-hover:text-accent">
              {next.title}
            </span>
            <ArrowUpRight
              className="h-12 w-12 shrink-0 transition-transform duration-500 group-hover:rotate-45 md:h-20 md:w-20"
              aria-hidden
            />
          </div>
          <p className="mt-4 text-white/60">{next.category}</p>
        </Link>
      </nav>
    </article>
  );
}

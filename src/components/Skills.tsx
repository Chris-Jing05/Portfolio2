import { skillGroups, tools } from "@/data/skills";
import { Reveal } from "./ui/Reveal";

export function Skills() {
  return (
    <section id="skills" className="container-x pb-24 md:pb-40" aria-labelledby="skills-heading">
      <div className="mb-10 flex items-center justify-between border-t border-line pt-4">
        <h2 id="skills-heading" className="eyebrow text-muted">Skills &amp; Tools</h2>
        <span className="eyebrow text-muted">/ Capabilities</span>
      </div>

      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.06}>
            <h3 className="text-display mb-5 flex items-baseline gap-3 text-2xl tracking-[-0.03em]">
              <span className="eyebrow text-muted">0{i + 1}</span>
              {group.title}
            </h3>
            <ul className="space-y-2.5 border-l border-line pl-4">
              {group.skills.map((s) => (
                <li key={s} className="text-[0.95rem] text-ink/80">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20">
        <h3 className="eyebrow mb-6 text-muted">Software &amp; Tools</h3>
        <ul className="flex flex-wrap gap-x-2 gap-y-3 text-[clamp(1.4rem,3vw,2.5rem)] leading-tight">
          {tools.map((t, i) => (
            <li key={t} className="text-display tracking-[-0.03em]">
              <span className="transition-colors hover:text-muted">{t}</span>
              {i < tools.length - 1 && <span aria-hidden className="ml-2 text-ink/20">/</span>}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

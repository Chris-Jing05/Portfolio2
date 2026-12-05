import { strategyBlocks } from "@/data/strategy";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { AnalyticsDashboard } from "./AnalyticsDashboard";

export function StrategySection() {
  return (
    <section id="strategy" className="border-t border-line bg-stone/60 py-24 md:py-40" aria-label="Marketing strategy and analytics">
      <div className="container-x">
        <SectionHeading
          title="Beyond the Visuals"
          index="04"
          intro="Good creative starts with strategy and ends with measurement. This is how I think about audiences, planning and performance."
        />

        <div className="grid border-t border-ink md:grid-cols-2 lg:grid-cols-4">
          {strategyBlocks.map((block, i) => (
            <Reveal
              key={block.title}
              delay={i * 0.08}
              className="flex flex-col border-b border-line py-8 md:px-6 md:first:pl-0 lg:border-r lg:border-b-0 lg:last:border-r-0"
            >
              <span className="text-display text-6xl text-ink/15">{block.number}</span>
              <h3 className="text-display mt-6 text-2xl tracking-[-0.03em]">{block.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{block.summary}</p>
              <ul className="mt-6 space-y-2">
                {block.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-[0.95rem]">
                    <span aria-hidden className="h-px w-4 bg-ink" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 md:mt-24">
          <AnalyticsDashboard />
        </Reveal>
      </div>
    </section>
  );
}

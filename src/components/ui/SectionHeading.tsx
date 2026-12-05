import { cn } from "@/lib/utils";
import { RevealLines, Reveal } from "./Reveal";

type Props = {
  title: string;
  index: string;
  intro?: string;
  dark?: boolean;
  className?: string;
  id?: string;
};

/** Editorial section header: "Title / 01" with a thin rule and optional intro. */
export function SectionHeading({ title, index, intro, dark, className, id }: Props) {
  return (
    <header className={cn("mb-12 md:mb-20", className)}>
      <div className={cn("mb-8 flex items-center justify-between border-t pt-4", dark ? "border-white/20" : "border-line")}>
        <span className={cn("eyebrow", dark ? "text-white/60" : "text-muted")}>{title}</span>
        <span className={cn("eyebrow", dark ? "text-white/60" : "text-muted")}>/ {index}</span>
      </div>
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <RevealLines
          lines={[title]}
          className="text-display text-[clamp(2.75rem,8vw,7.5rem)] md:col-span-8"
        />
        {intro && (
          <Reveal delay={0.15} className="md:col-span-4">
            <p id={id} className={cn("max-w-sm text-base leading-relaxed md:text-lg", dark ? "text-white/70" : "text-muted")}>
              {intro}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}

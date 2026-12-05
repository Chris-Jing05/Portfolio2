import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  CSS-only placeholder media. Rendered whenever an image/video path is null. */
/*  Shows a subtle grid + label so it's obvious what needs replacing.          */
/* -------------------------------------------------------------------------- */

type Tone = "light" | "dark" | "accent" | "stone";

const tones: Record<Tone, string> = {
  light: "bg-[#ebe9e3] text-ink/50",
  stone: "bg-[#d8d3c8] text-ink/55",
  dark: "bg-ink-soft text-white/45",
  accent: "bg-accent text-ink/60",
};

export function Placeholder({
  label,
  tone = "light",
  className,
  showGrid = true,
}: {
  label?: string;
  tone?: Tone;
  className?: string;
  showGrid?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label ? `Placeholder: ${label}` : "Placeholder image"}
      className={cn("relative flex h-full w-full items-end overflow-hidden", tones[tone], className)}
    >
      {showGrid && (
        <span
          aria-hidden
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(currentColor 0.5px, transparent 0.5px), linear-gradient(90deg, currentColor 0.5px, transparent 0.5px)",
            backgroundSize: "48px 48px",
          }}
        />
      )}
      {label && (
        <span className="eyebrow relative m-4 max-w-[85%] text-[0.65rem] leading-snug">{label}</span>
      )}
    </div>
  );
}

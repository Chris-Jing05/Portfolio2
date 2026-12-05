import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "accent" | "ghost-dark";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-paper hover:bg-accent hover:text-ink",
  outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
  accent: "bg-accent text-ink hover:bg-paper",
  "ghost-dark": "border border-white/30 text-white hover:border-accent hover:text-accent",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  download?: boolean;
  external?: boolean;
  icon?: React.ReactNode;
};

/** Pill-less, sharp-edged editorial button rendered as a link. */
export function ButtonLink({ href, children, variant = "solid", className, download, external, icon }: Props) {
  const classes = cn(
    "group inline-flex min-h-12 items-center justify-center gap-3 px-6 text-sm font-medium tracking-tight transition-colors duration-300",
    variants[variant],
    className,
  );
  const content = (
    <>
      <span>{children}</span>
      {icon ?? (
        <ArrowUpRight
          aria-hidden
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );
  if (download || external || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        {...(download ? { download: "" } : {})}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

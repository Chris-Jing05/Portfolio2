import Image from "next/image";
import { cn } from "@/lib/utils";
import { Placeholder } from "./Placeholder";

/**
 * Renders an optimised next/image when `src` is set, otherwise a CSS placeholder.
 * The parent controls size/aspect ratio; this fills it.
 */
export function Media({
  src,
  alt,
  label,
  tone = "light",
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
  className,
}: {
  src: string | null;
  alt: string;
  label?: string;
  tone?: "light" | "dark" | "accent" | "stone";
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (!src) return <Placeholder label={label ?? alt} tone={tone} className={className} />;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}

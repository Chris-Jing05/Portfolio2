import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/types";
import { Placeholder } from "./ui/Placeholder";

export function CategoryCard({ category, index }: { category: Category; index: number }) {
  return (
    <article className="grid items-center gap-8 sm:grid-cols-2 sm:gap-10">
      <div>
        <p className="mb-3 font-mono text-sm tracking-[0.2em] text-pink">{String(index + 1).padStart(2, "0")} —</p>
        <h2 className="font-display text-2xl leading-snug font-bold tracking-[0.18em] uppercase">{category.title}</h2>
        <p className="mt-4 text-lg leading-relaxed text-white/75">{category.description}</p>
        <Link
          href={category.href}
          className="mt-8 inline-flex min-h-12 items-center rounded-full border-2 border-white/80 px-12 text-sm tracking-[0.35em] uppercase transition-all duration-300 hover:border-transparent hover:bg-gradient-to-r hover:from-pink hover:to-violet hover:shadow-[0_0_30px_rgba(229,140,192,0.55)]"
          aria-label={`View ${category.title}`}
        >
          View
        </Link>
      </div>
      <Link href={category.href} tabIndex={-1} aria-hidden className="relative isolate block aspect-square transform-gpu overflow-hidden rounded-xl ring-1 ring-white/10 shadow-[0_20px_50px_-15px_rgba(155,61,224,0.5)]">
        {category.thumbnail ? (
          <Image src={category.thumbnail} alt="" fill sizes="(min-width:640px) 320px, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" style={{ objectPosition: category.thumbnailPosition }} />
        ) : (
          <Placeholder tone="dark" label={`${category.title} thumbnail`} />
        )}
      </Link>
    </article>
  );
}

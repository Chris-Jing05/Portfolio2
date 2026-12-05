"use client";

import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark border-t border-white/10 bg-ink text-paper">
      <div className="container-x py-12 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Link href="/#top" className="text-display text-[clamp(2.5rem,7vw,6rem)] leading-none">
              {profile.wordmark}
              <span className="text-accent">.</span>
            </Link>
            <p className="mt-4 flex items-center gap-2 text-sm text-white/60">
              <span className={`h-2 w-2 rounded-full ${profile.isAvailable ? "bg-accent" : "bg-white/30"}`} aria-hidden />
              {profile.isAvailable ? profile.availability : "Not currently available"}
            </p>
          </div>

          <div className="flex flex-col gap-6 md:items-end">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-white/70 hover:text-accent">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
              className="group inline-flex min-h-11 items-center gap-2 text-sm text-white/70 hover:text-accent"
            >
              Back to top
              <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <p>Designed &amp; developed by {profile.name}.</p>
        </div>
      </div>
    </footer>
  );
}

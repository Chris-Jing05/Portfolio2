import Image from "next/image";
import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { categories } from "@/data/categories";
import { Card } from "@/components/Card";
import { CategoryCard } from "@/components/CategoryCard";
import { Placeholder } from "@/components/ui/Placeholder";
import { LinkedInIcon } from "@/components/icons";

export default function HomePage() {
  const linkedin = profile.socials.find((s) => s.label === "LinkedIn");

  return (
    <Card>
      <header className="text-center">
        {/* ✏️ Headshot: set profile.portrait in src/data/profile.ts */}
        <div className="mx-auto w-fit rounded-full bg-gradient-to-br from-[#ffd6ec] via-pink to-violet p-1 shadow-[0_0_60px_rgba(229,140,192,0.45)]">
        {/* isolate + transform-gpu: gives the circle its own layer so Safari clips the photo correctly */}
        <div className="relative isolate h-44 w-44 transform-gpu overflow-hidden rounded-full sm:h-52 sm:w-52">
          {profile.portrait ? (
            <Image
              src={profile.portrait}
              alt={`Headshot of ${profile.name}`}
              width={416}
              height={416}
              priority
              className="block h-full w-full rounded-full object-cover"
            />
          ) : (
            <Placeholder tone="dark" label="Headshot" showGrid={false} />
          )}
        </div>
        </div>
        <h1 className="mt-10 font-display text-3xl font-bold tracking-[0.18em] uppercase sm:text-5xl sm:tracking-[0.3em]">{profile.name}</h1>
        <p className="mt-6 text-lg text-white/85 sm:text-xl">
          {profile.roles.map((r, i) => (
            <span key={r}>
              {i > 0 && <span className="mx-2 text-pink">|</span>}
              {r}
            </span>
          ))}
        </p>
        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-white/65">{profile.about}</p>
      </header>

      {categories.map((c, i) => (
        <section key={c.href}>
          <hr className="divider my-12" />
          <CategoryCard category={c} index={i} />
        </section>
      ))}

      <hr className="divider my-12" />
      <footer className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {linkedin && (
          <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-3 text-white/80 transition-colors hover:text-white">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-all group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-pink group-hover:to-violet"><LinkedInIcon className="h-4 w-4" /></span>
            LinkedIn
          </a>
        )}
        <a href={`mailto:${profile.email}`} className="group inline-flex min-h-11 items-center gap-3 text-white/80 transition-colors hover:text-white">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-all group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-pink group-hover:to-violet"><Mail className="h-4 w-4" aria-hidden /></span>
          {profile.email}
        </a>
      </footer>
    </Card>
  );
}

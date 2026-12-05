import Link from "next/link";
import { ArrowLeft, House, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/icons";

const social = (label: string) => profile.socials.find((s) => s.label === label)?.href;

/** Charcoal page frame: sticky sidebar (back link, content, icon links) and a wide main column. */
export function CategoryShell({ back, sidebar, children }: { back: { label: string; href: string }; sidebar: React.ReactNode; children: React.ReactNode }) {
  const icon = "h-6 w-6";
  const links = [
    { label: "Home", href: "/", internal: true, el: <House className={icon} aria-hidden /> },
    { label: "Email", href: `mailto:${profile.email}`, el: <Mail className={icon} aria-hidden /> },
    { label: "Instagram", href: social("Instagram"), el: <InstagramIcon className={icon} /> },
    { label: "LinkedIn", href: social("LinkedIn"), el: <LinkedInIcon className={icon} /> },
    { label: "GitHub", href: social("GitHub"), el: <GitHubIcon className={icon} /> },
  ].filter((l) => l.href);

  return (
    <div className="min-h-dvh bg-[#1c1c21] text-white lg:grid lg:grid-cols-[minmax(300px,25%)_1fr]">
      <aside className="px-6 pt-10 pb-6 sm:px-10 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:overflow-y-auto lg:py-16 lg:pr-6 lg:pl-12">
        <Link href={back.href} className="inline-flex min-h-11 items-center gap-2 text-sm tracking-[0.15em] text-white/55 uppercase transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {back.label}
        </Link>

        {sidebar}

        <nav aria-label="Contact and social links" className="mt-10 lg:mt-auto lg:pt-10">
          <ul className="-ml-2.5 flex flex-wrap gap-1">
            {links.map((l) => (
              <li key={l.label}>
                {l.internal ? (
                  <Link href={l.href!} aria-label={l.label} className="flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white">
                    {l.el}
                  </Link>
                ) : (
                  <a
                    href={l.href}
                    aria-label={l.label}
                    {...(l.href!.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {l.el}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="px-6 pt-6 pb-24 sm:px-10 lg:py-16 lg:pr-16 lg:pl-8">
        <div className="mx-auto max-w-[1200px]">
          {children}
        </div>
      </main>
    </div>
  );
}

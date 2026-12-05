import Image from "next/image";
import { ArrowDownToLine } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "./ui/SectionHeading";
import { Placeholder } from "./ui/Placeholder";
import { Reveal, RevealImage } from "./ui/Reveal";
import { ButtonLink } from "./ui/Button";

export function About() {
  const details = [
    { label: "University", value: profile.university },
    { label: "Degree", value: profile.degree },
    { label: "Graduating", value: profile.graduation },
    { label: "Location", value: profile.location },
    { label: "Availability", value: profile.availability },
  ];

  return (
    <section id="about" className="container-x py-24 md:py-40" aria-label="About">
      <SectionHeading title="A Little About Me" index="05" />

      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        {/* ✏️ Portrait: set profile.portrait in src/data/profile.ts */}
        <RevealImage className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden md:sticky md:top-28">
            {profile.portrait ? (
              <Image src={profile.portrait} alt={`Portrait of ${profile.name}`} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
            ) : (
              <Placeholder tone="stone" label="Portrait — replace via profile.portrait" />
            )}
          </div>
        </RevealImage>

        <div className="md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="text-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.03em]">
              {profile.bio[0]}
            </p>
          </Reveal>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/75">
            {profile.bio.slice(1).map((p, i) => (
              <Reveal key={i} delay={0.08 * (i + 1)}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <dl className="mt-12 border-t border-ink">
              {details.map((d) => (
                <div key={d.label} className="grid grid-cols-3 gap-4 border-b border-line py-4">
                  <dt className="eyebrow pt-1 text-muted">{d.label}</dt>
                  <dd className="col-span-2">{d.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <Reveal>
              <h3 className="eyebrow mb-4 text-muted">Professional interests</h3>
              <ul className="space-y-1.5">
                {profile.professionalInterests.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="eyebrow mb-4 text-muted">Outside of work</h3>
              <ul className="space-y-1.5">
                {profile.personalInterests.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="mt-12">
            <ButtonLink href={profile.resumePath} download icon={<ArrowDownToLine aria-hidden className="h-4 w-4" />}>
              Download Resume
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

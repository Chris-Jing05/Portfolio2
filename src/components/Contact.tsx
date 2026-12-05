"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Check, Copy } from "lucide-react";
import { profile } from "@/data/profile";
import { ContactForm } from "./ContactForm";
import { RevealLines, Reveal } from "./ui/Reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Fallback for older browsers / insecure contexts.
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="on-dark bg-ink py-24 text-paper md:py-40" aria-label="Contact">
      <div className="container-x">
        <div className="mb-12 flex items-center justify-between border-t border-white/20 pt-4">
          <span className="eyebrow text-white/60">Contact</span>
          <span className="eyebrow text-white/60">/ 06</span>
        </div>

        <RevealLines
          as="h2"
          lines={["Let's make", "something worth", "sharing."]}
          className="text-display text-[clamp(3rem,10vw,10rem)]"
        />

        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-white/70">
                I&apos;m currently open to internships, creative collaborations and opportunities in digital marketing,
                content creation and brand strategy.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <p className="eyebrow mb-3 text-white/50">Email</p>
              <div className="flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="text-display text-[clamp(1.5rem,3vw,2.25rem)] tracking-[-0.03em] break-all hover:text-accent">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  className="relative inline-flex min-h-11 items-center gap-2 border border-white/25 px-3 text-sm transition-colors hover:border-accent hover:text-accent"
                  aria-label={copied ? "Email copied" : "Copy email address"}
                >
                  {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={copied ? "y" : "n"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                      {copied ? "Copied" : "Copy"}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
              <p role="status" aria-live="polite" className="sr-only">
                {copied ? "Email address copied to clipboard" : ""}
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10">
              <p className="eyebrow mb-3 text-white/50">Elsewhere</p>
              <ul className="border-t border-white/15">
                {profile.socials.map((s) => (
                  <li key={s.label} className="border-b border-white/15">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-14 items-center justify-between gap-4 py-3"
                    >
                      <span className="text-lg">{s.label}</span>
                      <span className="flex items-center gap-3 text-sm text-white/50 group-hover:text-accent">
                        {s.handle}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                      </span>
                    </a>
                  </li>
                ))}
                <li className="border-b border-white/15">
                  <a href={profile.resumePath} download className="group flex min-h-14 items-center justify-between gap-4 py-3">
                    <span className="text-lg">Resume</span>
                    <span className="flex items-center gap-3 text-sm text-white/50 group-hover:text-accent">
                      PDF <ArrowDownToLine className="h-4 w-4" aria-hidden />
                    </span>
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

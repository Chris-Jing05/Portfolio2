"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const links = [
  { id: "top", label: "Home", href: "/#top" },
  { id: "work", label: "Work", href: "/#work" },
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

type SectionId = (typeof links)[number]["id"];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<SectionId>("top");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Track which homepage section is in view for the animated indicator.
  useEffect(() => {
    if (!isHome) return;
    const ids: SectionId[] = ["top", "work", "about", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock scroll, close on Esc, trap focus.
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && menuRef.current) {
        const items = [toggle, ...menuRef.current.querySelectorAll<HTMLElement>("a")].filter(
          Boolean,
        ) as HTMLElement[];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const currentId: SectionId | null = isHome ? active : pathname.startsWith("/work") ? "work" : null;
  const dark = open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500",
        scrolled && !open ? "border-b border-line bg-paper/90 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between md:h-20">
        <Link
          href="/#top"
          className={cn("text-display relative z-10 text-lg tracking-[-0.03em] md:text-xl", dark && "text-paper")}
          onClick={() => setOpen(false)}
        >
          {profile.wordmark}
          <span className="text-accent">.</span>
        </Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.id}>
              <Link
                href={link.href}
                aria-current={currentId === link.id ? "true" : undefined}
                className="relative inline-flex h-10 items-center px-4 text-sm font-medium"
              >
                {currentId === link.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-4 bottom-1.5 h-px bg-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {link.label}
              </Link>
            </li>
          ))}
          <li className="ml-3">
            <a
              href={profile.resumePath}
              download
              className="inline-flex h-10 items-center gap-2 bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-accent hover:text-ink"
            >
              Resume <ArrowDownToLine aria-hidden className="h-3.5 w-3.5" />
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          ref={toggleRef}
          type="button"
          className={cn("relative z-10 -mr-2 inline-flex h-11 w-11 items-center justify-center md:hidden", dark && "text-paper")}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="on-dark fixed inset-0 flex flex-col bg-ink px-4 pt-24 pb-10 text-paper md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-1 flex-col gap-2">
              {[...links, { id: "resume", label: "Resume", href: profile.resumePath }].map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                  className="border-b border-white/10"
                >
                  {link.id === "resume" ? (
                    <a
                      href={link.href}
                      download
                      onClick={() => setOpen(false)}
                      className="text-display flex items-baseline justify-between py-4 text-5xl"
                    >
                      {link.label}
                      <span className="eyebrow text-white/40">0{i + 1}</span>
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-display flex items-baseline justify-between py-4 text-5xl"
                    >
                      {link.label}
                      <span className="eyebrow text-white/40">0{i + 1}</span>
                    </Link>
                  )}
                </motion.li>
              ))}
            </ul>
            <p className="eyebrow flex items-center gap-2 text-white/60">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
              {profile.availability}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

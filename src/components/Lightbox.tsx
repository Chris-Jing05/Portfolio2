"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { DesignAsset } from "@/types";
import { ratio } from "@/lib/utils";
import { Dialog } from "./ui/Dialog";
import { Placeholder } from "./ui/Placeholder";

export function Lightbox({
  items,
  index,
  onClose,
  onChange,
}: {
  items: DesignAsset[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const item = index !== null ? items[index] : null;
  const go = (dir: 1 | -1) => {
    if (index === null) return;
    onChange((index + dir + items.length) % items.length);
  };

  return (
    <Dialog
      open={item !== null}
      onClose={onClose}
      label={item ? `${item.title} — image ${index! + 1} of ${items.length}` : "Image viewer"}
      className="flex h-full w-full max-w-6xl flex-col text-paper"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {item && (
        <>
          <div className="flex items-center justify-between gap-4 pb-4">
            <span className="eyebrow text-white/60" aria-live="polite">
              {String(index! + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              data-autofocus
              aria-label="Close viewer"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/30 hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center">
            <div
              key={item.id}
              className="relative max-h-full w-auto max-w-full"
              style={{ aspectRatio: ratio(item.ratio), height: "100%" }}
            >
              {item.src ? (
                <Image src={item.src} alt={item.title} fill sizes="90vw" className="object-contain" />
              ) : (
                <Placeholder tone={item.tone} label={`${item.title} — replace in src/data/designs.ts`} />
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-4 border-t border-white/15 pt-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-accent">{item.type}</p>
              <h3 className="text-display mt-1 text-2xl md:text-3xl">{item.title}</h3>
              <p className="mt-1 max-w-xl text-sm text-white/70">{item.description}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="inline-flex h-12 w-12 items-center justify-center border border-white/30 hover:border-accent hover:text-accent">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className="inline-flex h-12 w-12 items-center justify-center border border-white/30 hover:border-accent hover:text-accent">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </>
      )}
    </Dialog>
  );
}

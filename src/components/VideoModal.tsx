"use client";

import { ArrowUpRight, X } from "lucide-react";
import type { Video } from "@/types";
import { Dialog } from "./ui/Dialog";
import { Placeholder } from "./ui/Placeholder";

export function VideoModal({ video, onClose }: { video: Video | null; onClose: () => void }) {
  return (
    <Dialog open={!!video} onClose={onClose} label={video ? `Video: ${video.title}` : "Video"} className="w-full max-w-[min(420px,100%)]">
      {video && (
        <div className="text-paper">
          <div className="mb-3 flex items-center justify-between gap-4">
            <div>
              <p className="eyebrow text-accent">{video.category}</p>
              <h3 className="text-display mt-1 text-2xl">{video.title}</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              data-autofocus
              aria-label="Close video"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/30 hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto aspect-[9/16] max-h-[72vh] w-full overflow-hidden bg-ink-soft">
            {video.src ? (
              // Plays only when the viewer presses play — never autoplays with sound.
              <video
                className="h-full w-full object-cover"
                src={video.src}
                poster={video.poster ?? undefined}
                controls
                playsInline
                preload="metadata"
              >
                Your browser does not support HTML5 video.
              </video>
            ) : (
              <div className="flex h-full flex-col">
                <Placeholder tone="dark" label={`Add an MP4 at /public/videos/ and set src for "${video.id}" in src/data/videos.ts`} />
              </div>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between gap-4 text-sm text-white/70">
            <p>{video.description}</p>
            <span className="eyebrow shrink-0">{video.duration}</span>
          </div>
          {video.externalUrl && (
            <a
              href={video.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-accent underline-offset-4 hover:underline"
            >
              Watch on platform <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          )}
        </div>
      )}
    </Dialog>
  );
}

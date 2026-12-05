"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";
import type { GalleryProject, MediaAsset } from "@/types";
import { Dialog } from "@/components/ui/Dialog";
import { Placeholder } from "@/components/ui/Placeholder";
import { aspectOf } from "./media";

export type LightboxItem = {
  media: MediaAsset;
  project: GalleryProject;
  /** Position of this media within its project (0-based) */
  indexInProject: number;
};

const ZOOM = 2.5;
const SWIPE_PX = 50;

type Zoom = { on: boolean; originX: number; originY: number };
const NO_ZOOM: Zoom = { on: false, originX: 50, originY: 50 };

export function MediaLightbox({
  items,
  index,
  onClose,
  onChange,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const [zoom, setZoom] = useState<Zoom>(NO_ZOOM);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const gesture = useRef<{ x: number; y: number; panX: number; panY: number; moved: boolean; zoomable: HTMLElement | null; onBackdrop: boolean } | null>(null);
  const lastTap = useRef(0);

  const item = index !== null ? items[index] : null;
  const isImage = item?.media.kind === "image";

  const resetZoom = () => {
    setZoom(NO_ZOOM);
    setPan({ x: 0, y: 0 });
  };
  const go = (dir: 1 | -1) => {
    if (index === null) return;
    resetZoom();
    onChange((index + dir + items.length) % items.length);
  };
  const close = () => {
    resetZoom();
    onClose();
  };
  const toggleZoomAt = (clientX?: number, clientY?: number, el?: HTMLElement | null) => {
    if (!isImage) return;
    if (zoom.on) return resetZoom();
    let originX = 50;
    let originY = 50;
    if (el && clientX !== undefined && clientY !== undefined) {
      const r = el.getBoundingClientRect();
      originX = ((clientX - r.left) / r.width) * 100;
      originY = ((clientY - r.top) / r.height) * 100;
    }
    setZoom({ on: true, originX, originY });
  };

  /* ---- Pointer: swipe to navigate, drag to pan, double-tap to zoom ---- */
  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("video, iframe, button, a")) return;
    // Remember the pressed element now: pointer capture re-targets later events to the stage.
    const target = e.target as HTMLElement;
    gesture.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
      moved: false,
      zoomable: target.closest<HTMLElement>("[data-zoomable]"),
      onBackdrop: target.dataset.backdrop !== undefined,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const g = gesture.current;
    if (!g) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) g.moved = true;
    if (zoom.on) setPan({ x: g.panX + dx, y: g.panY + dy });
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const g = gesture.current;
    gesture.current = null;
    if (!g) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;

    if (!zoom.on && Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      go(dx < 0 ? 1 : -1);
      return;
    }
    if (!g.moved && g.onBackdrop) {
      // A plain tap on the empty area around the media closes the viewer.
      close();
      return;
    }
    if (!g.moved) {
      const now = Date.now();
      if (now - lastTap.current < 300 && g.zoomable) {
        lastTap.current = 0;
        toggleZoomAt(e.clientX, e.clientY, g.zoomable);
      } else {
        lastTap.current = now;
      }
    }
  };

  const label = item
    ? `${item.project.title} — ${item.media.alt}, ${index! + 1} of ${items.length}`
    : "Media viewer";
  const projectCount = item?.project.media.length ?? 0;

  return (
    <Dialog
      open={item !== null}
      onClose={close}
      label={label}
      overlayClassName="bg-black/85 backdrop-blur-sm"
      className="flex h-full w-full flex-col text-white"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        else if (e.key === "ArrowLeft") go(-1);
        else if ((e.key === "+" || e.key === "=") && !zoom.on) toggleZoomAt();
        else if ((e.key === "-" || e.key === "0") && zoom.on) resetZoom();
      }}
    >
      {item && (
        <>
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 pb-3">
            <span className="text-sm tracking-[0.2em] text-white/60 tabular-nums" aria-live="polite">
              {index! + 1} / {items.length}
            </span>
            <div className="flex items-center gap-2">
              {isImage && (
                <IconButton label={zoom.on ? "Zoom out" : "Zoom in"} onClick={() => (zoom.on ? resetZoom() : toggleZoomAt())}>
                  {zoom.on ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
                </IconButton>
              )}
              <IconButton label="Close viewer" onClick={close} autoFocus>
                <X className="h-6 w-6" />
              </IconButton>
            </div>
          </div>

          {/* Stage */}
          <div
            data-backdrop
            className="relative flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden select-none"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (gesture.current = null)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={index}
                data-backdrop
                className="flex h-full w-full items-center justify-center px-12 md:px-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <MediaView media={item.media} zoom={zoom} pan={pan} />
              </motion.div>
            </AnimatePresence>

            {items.length > 1 && (
              <>
                <IconButton label="Previous" onClick={() => go(-1)} className="absolute top-1/2 left-0 -translate-y-1/2">
                  <ChevronLeft className="h-9 w-9" strokeWidth={1.25} />
                </IconButton>
                <IconButton label="Next" onClick={() => go(1)} className="absolute top-1/2 right-0 -translate-y-1/2">
                  <ChevronRight className="h-9 w-9" strokeWidth={1.25} />
                </IconButton>
              </>
            )}
          </div>

          {/* Caption */}
          <div className="pt-3 text-center">
            {!item.project.imageOnly && <p className="font-medium">{item.project.title}</p>}
            {projectCount > 1 && (
              <p className="mt-1 text-sm text-white/55">
                {item.indexInProject + 1} of {projectCount} in this project
              </p>
            )}
          </div>
        </>
      )}
    </Dialog>
  );
}

function MediaView({ media, zoom, pan }: { media: MediaAsset; zoom: Zoom; pan: { x: number; y: number } }) {
  const ratio = aspectOf(media);
  // A box that fits the stage while keeping the media's aspect ratio.
  const fitBox: React.CSSProperties = { aspectRatio: ratio, width: `min(100%, calc(76dvh * ${ratio}))` };

  if (media.kind === "image") {
    const transform: React.CSSProperties = {
      transform: zoom.on ? `translate(${pan.x}px, ${pan.y}px) scale(${ZOOM})` : undefined,
      transformOrigin: `${zoom.originX}% ${zoom.originY}%`,
      // No easing while dragging, so panning follows the finger exactly.
      transition: zoom.on && (pan.x || pan.y) ? "none" : "transform 0.3s ease",
      cursor: zoom.on ? "grab" : "zoom-in",
    };
    if (!media.src) {
      return (
        <div data-zoomable className="relative" style={{ ...fitBox, ...transform }}>
          <Placeholder tone="dark" label={`${media.alt} — add the image in src/data/gallery.ts`} />
        </div>
      );
    }
    return (
      <Image
        data-zoomable
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        sizes="100vw"
        quality={90}
        priority
        draggable={false}
        className="h-auto max-h-full w-auto max-w-full object-contain"
        style={transform}
      />
    );
  }

  const frame = "relative overflow-hidden bg-black shadow-2xl";
  if (media.kind === "video") {
    return (
      <div className={frame} style={fitBox}>
        {media.src ? (
          <video src={media.src} poster={media.poster} controls autoPlay playsInline className="h-full w-full">
            Your browser does not support HTML5 video.
          </video>
        ) : (
          <Placeholder tone="dark" label={`${media.alt} — add an MP4/WebM in src/data/gallery.ts`} />
        )}
      </div>
    );
  }

  const src =
    media.kind === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1&rel=0&playsinline=1`
      : `https://player.vimeo.com/video/${media.id}?autoplay=1`;
  return (
    <div className={frame} style={fitBox}>
      <iframe
        src={src}
        title={media.alt}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}

function IconButton({
  label,
  onClick,
  children,
  className = "",
  autoFocus,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  autoFocus?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      data-autofocus={autoFocus ? "" : undefined}
      className={`z-10 inline-flex h-12 w-12 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white ${className}`}
    >
      {children}
    </button>
  );
}

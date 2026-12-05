import Image from "next/image";
import { Play } from "lucide-react";
import type { MediaAsset } from "@/types";
import { Placeholder } from "@/components/ui/Placeholder";
import { aspectOf, isVideo, posterOf } from "./media";

/** Gallery preview for one media item. Images keep their real shape unless `square`. */
export function MediaThumb({ media, sizes, square }: { media: MediaAsset; sizes: string; square?: boolean }) {
  const poster = posterOf(media);

  let content: React.ReactNode;
  if (media.kind === "image" && media.src) {
    content = (
      <Image
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        sizes={sizes}
        quality={90}
        className={`w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] ${square ? "aspect-square object-cover" : "h-auto"}`}
        style={square ? { objectPosition: media.position } : undefined}
      />
    );
  } else {
    let inner: React.ReactNode;
    if (poster) {
      inner = <Image src={poster} alt={media.alt} fill sizes={sizes} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" />;
    } else if (media.kind === "video" && media.src) {
      // No poster: show the first frame of the video itself.
      inner = <video src={`${media.src}#t=0.1`} muted playsInline preload="metadata" aria-hidden className="h-full w-full object-cover" />;
    } else {
      inner = <Placeholder tone="dark" label={media.alt} />;
    }
    content = (
      <div className="relative w-full" style={{ aspectRatio: aspectOf(media) }}>
        {inner}
      </div>
    );
  }

  return (
    <span className="relative block overflow-hidden">
      {content}
      {isVideo(media) && (
        <span aria-hidden className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-[#1c1c21] shadow-lg transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-6 w-6 fill-current" />
          </span>
        </span>
      )}
    </span>
  );
}

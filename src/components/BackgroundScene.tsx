"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { categoryPages } from "@/data/gallery";

const charcoalRoutes = new Set<string>(categoryPages.map((c) => c.slug));

/** Fixed lavender → pink → violet backdrop with soft diagonal folds and grain. Fades in after the page content on first load. */
export function BackgroundScene() {
  // Start only once the app is running, so the page content (whose fade needs JS) always appears first.
  // The wrapper stays mounted across navigations, so the fade-in plays once per visit, not on every page change.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div aria-hidden data-ready={ready || undefined} className="intro-bg pointer-events-none fixed inset-0 -z-10">
      <Scene />
    </div>
  );
}

function Scene() {
  // Category and project pages are plain charcoal; drawing it here avoids a pink flash during the page fade-in.
  if (charcoalRoutes.has(usePathname().split("/")[1])) {
    return <div className="absolute inset-0 bg-[#1c1c21]" />;
  }
  return (
    <div className="absolute inset-0 overflow-hidden bg-scene">
      {/* Diagonal folds */}
      <span className="fold left-[-30vw] w-[70vw] bg-[linear-gradient(90deg,rgba(255,255,255,0.35),rgba(255,255,255,0))]" />
      <span className="fold left-[5vw] w-[60vw] bg-[linear-gradient(90deg,rgba(255,235,245,0.22),rgba(255,255,255,0))]" />
      <span className="fold left-[40vw] w-[70vw] bg-[linear-gradient(90deg,rgba(214,110,160,0.45),rgba(200,96,160,0))]" />
      {/* Violet hills along the bottom */}
      <span className="absolute -bottom-[25vh] -left-[10vw] h-[55vh] w-[80vw] rounded-[50%] bg-[#8b2be0]/70 blur-3xl" />
      <span className="absolute -right-[10vw] -bottom-[20vh] h-[50vh] w-[70vw] rounded-[50%] bg-[#a636d4]/60 blur-3xl" />
      {/* Grain */}
      <span className="grain absolute inset-0 opacity-[0.12] mix-blend-overlay" />
    </div>
  );
}

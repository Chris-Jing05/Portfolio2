import { cn } from "@/lib/utils";

/** The single centered dark card every page sits in. */
export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="min-h-dvh px-4 py-10 sm:py-16">
      <div className={cn("mx-auto w-full max-w-3xl rounded-3xl border border-white/10 bg-[#17121f]/80 px-6 shadow-[0_30px_80px_-20px_rgba(70,10,110,0.6)] backdrop-blur-xl py-12 sm:px-12 sm:py-16", className)}>
        {children}
      </div>
    </div>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { BackgroundScene } from "@/components/BackgroundScene";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: profile.seo.title, template: `%s — ${profile.name}` },
  description: profile.seo.description,
  openGraph: {
    type: "website",
    title: profile.seo.title,
    description: profile.seo.description,
    siteName: profile.name,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title: profile.seo.title, description: profile.seo.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#c464a4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>
        <BackgroundScene />
        <MotionProvider>
          <main id="main">{children}</main>
        </MotionProvider>
      </body>
    </html>
  );
}

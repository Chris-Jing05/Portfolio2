import type { Metadata } from "next";
import { FeaturedWork } from "@/components/FeaturedWork";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies in content creation, social media, brand strategy, web design and analytics.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="pt-16 md:pt-20">
      <FeaturedWork showIndexLink={false} headingTitle="All Work" />
    </div>
  );
}

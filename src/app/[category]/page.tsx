import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryLayout } from "@/components/category/CategoryLayout";
import { categoryPages, getCategoryPage } from "@/data/gallery";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryPages.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getCategoryPage((await params).category);
  return page ? { title: page.title, description: page.intro } : {};
}

export default async function CategoryRoute({ params }: Props) {
  const page = getCategoryPage((await params).category);
  if (!page) notFound();
  return <CategoryLayout page={page} />;
}

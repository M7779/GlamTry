import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isValidCategory, getCategoryInfo, getProductsByCategory } from "@/data";
import { CategoryTryOnClient } from "./category-try-on-client";
import type { ProductCategory } from "@/data";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return [
    { category: "beauty" },
    { category: "eyewear" },
    { category: "fashion" },
    { category: "accessories" },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!isValidCategory(category)) return {};

  const info = getCategoryInfo(category as ProductCategory);
  const count = getProductsByCategory(category as ProductCategory).length;

  return {
    title: `${info?.title} Try-On — ${count} products`,
    description: `Try on ${count} ${info?.title.toLowerCase()} products virtually with GlamTry's AI-powered real-time face tracking.`,
  };
}

export default async function CategoryTryOnPage({ params }: Props) {
  const { category } = await params;

  if (!isValidCategory(category)) {
    notFound();
  }

  return <CategoryTryOnClient category={category as ProductCategory} />;
}

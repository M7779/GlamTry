import Link from "next/link";
import Image from "next/image";
import { Sparkles, Glasses, Shirt, Watch, ArrowRight, Camera } from "lucide-react";
import { getProductsByCategory, getFeaturedProducts } from "@/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Demo",
  description:
    "Try GlamTry's virtual try-on demo — beauty, eyewear, fashion & accessories.",
};

const categoryMeta = [
  {
    slug: "beauty",
    title: "Beauty",
    description: "Try lipstick, foundation & makeup shades in real-time",
    icon: Sparkles,
    gradient: "from-pink-500 to-rose-500",
    bgGradient: "from-pink-50 to-rose-50",
    image: "/products/beauty/catalog-hero.png",
  },
  {
    slug: "eyewear",
    title: "Eyewear",
    description: "Find your perfect sunglasses & glasses frame",
    icon: Glasses,
    gradient: "from-violet-500 to-purple-500",
    bgGradient: "from-violet-50 to-purple-50",
    image: "/products/eyewear/catalog-hero.png",
  },
  {
    slug: "fashion",
    title: "Fashion",
    description: "See how tops, kurtas & dresses look on you",
    icon: Shirt,
    gradient: "from-fuchsia-500 to-pink-500",
    bgGradient: "from-fuchsia-50 to-pink-50",
    image: "/products/fashion/catalog-hero.png",
  },
  {
    slug: "accessories",
    title: "Accessories",
    description: "Try earrings, necklaces & watches virtually",
    icon: Watch,
    gradient: "from-purple-500 to-indigo-500",
    bgGradient: "from-purple-50 to-indigo-50",
    image: "/products/accessories/catalog-hero.png",
  },
] as const;

export default function DemoPage() {
  const totalProducts =
    getProductsByCategory("beauty").length +
    getProductsByCategory("eyewear").length +
    getProductsByCategory("accessories").filter((p) => p.tryOnMeta.placementAnchor === "ear").length;

  const featuredCount = getFeaturedProducts().length;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
      {/* Header */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 border border-primary-100 px-4 py-1.5 text-sm font-medium text-primary mb-5">
          <Sparkles className="h-4 w-4" />
          {totalProducts} products · {featuredCount} featured
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Choose a{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Category
          </span>
        </h1>
        <p className="text-lg text-foreground-muted max-w-xl mx-auto">
          Select a category to launch the live virtual try-on experience. All
          you need is a camera!
        </p>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoryMeta
          .filter((cat) => cat.slug !== "fashion")
          .map((cat) => {
            let count = getProductsByCategory(cat.slug as "beauty" | "eyewear" | "fashion" | "accessories").length;
            if (cat.slug === "accessories") {
              count = getProductsByCategory("accessories").filter((p) => p.tryOnMeta.placementAnchor === "ear").length;
            }
            return (
              <Link
                key={cat.slug}
                href={`/demo/${cat.slug}`}
                className="group relative rounded-3xl border border-border-light bg-white overflow-hidden hover:shadow-xl hover:border-primary-light/30 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image banner */}
                <div className={`relative h-44 bg-gradient-to-br ${cat.bgGradient} overflow-hidden`}>
                  <Image
                    src={cat.image}
                    alt={`${cat.title} products`}
                    fill
                    className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                  {/* Icon badge */}
                  <div className={`absolute top-4 left-4 h-11 w-11 rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center shadow-lg`}>
                    <cat.icon className="h-5 w-5 text-white" />
                  </div>

                  {/* Product count pill */}
                  <div className="absolute top-4 right-4 rounded-full bg-black/40 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white">
                    {count} products
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-1">{cat.title}</h2>
                  <p className="text-sm text-foreground-muted leading-relaxed mb-4">
                    {cat.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all duration-200">
                    Launch Try-On
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
      </div>

      {/* Info banner */}
      <div className="mt-10 rounded-2xl bg-primary-50 border border-primary-100 px-6 py-5 flex items-start gap-4">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0 mt-0.5">
          <Camera className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-foreground mb-0.5">
            Camera Required
          </p>
          <p className="text-sm text-foreground-muted">
            GlamTry uses your device camera for real-time AI try-on. You&apos;ll
            be asked for permission when you enter a try-on experience. No
            video is stored or transmitted.
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/data";
import type { Product, BeautyProduct, AccessoryProduct } from "@/data";
import { Check } from "lucide-react";

interface ProductCardProps {
  product: Product;
  isSelected: boolean;
  onSelect: (id: string) => void;
  index?: number;
}

/** Renders the category-specific try-on metadata badge */
function TryOnBadge({ product }: { product: Product }) {
  if (product.category === "beauty") {
    const b = product as BeautyProduct;
    return (
      <div className="flex items-center gap-1.5">
        <div
          className="h-4 w-4 rounded-full border border-white/50 shadow-sm"
          style={{ backgroundColor: b.tryOnMeta.hexColor }}
        />
        <span className="text-xs text-foreground-muted capitalize">
          {b.tryOnMeta.finish} · {b.tryOnMeta.shadeName}
        </span>
      </div>
    );
  }

  if (product.category === "eyewear") {
    return (
      <span className="text-xs text-foreground-muted capitalize">
        {(product as import("@/data").EyewearProduct).tryOnMeta.frameStyle} frame
      </span>
    );
  }

  if (product.category === "fashion") {
    const variants = (product as import("@/data").FashionProduct).tryOnMeta.colorVariants;
    return (
      <div className="flex items-center gap-1">
        {variants.slice(0, 4).map((v) => (
          <div
            key={v.name}
            className="h-3.5 w-3.5 rounded-full border border-border-light"
            title={v.name}
            style={{ backgroundColor: v.hexColor }}
          />
        ))}
        {variants.length > 4 && (
          <span className="text-xs text-foreground-subtle">+{variants.length - 4}</span>
        )}
      </div>
    );
  }

  if (product.category === "accessories") {
    const a = product as AccessoryProduct;
    return (
      <span className="text-xs text-foreground-muted capitalize">
        {a.tryOnMeta.accessoryType} · {a.tryOnMeta.placementAnchor} anchor
      </span>
    );
  }

  return null;
}

/** Fallback placeholder when product image is missing */
function ProductImageFallback({
  category,
  name,
}: {
  category: string;
  name: string;
}) {
  const gradients: Record<string, string> = {
    beauty: "from-pink-100 to-rose-100",
    eyewear: "from-violet-100 to-purple-100",
    fashion: "from-fuchsia-100 to-pink-100",
    accessories: "from-purple-100 to-indigo-100",
  };
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div
      className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${gradients[category] ?? "from-gray-100 to-gray-200"}`}
    >
      <span className="text-2xl font-bold text-foreground-muted/40">{initials}</span>
    </div>
  );
}

export function ProductCard({ product, isSelected, onSelect, index = 0 }: ProductCardProps) {
  const heroImage =
    product.category === "beauty"
      ? "/products/beauty/catalog-hero.png"
      : product.category === "eyewear"
      ? "/products/eyewear/catalog-hero.png"
      : product.category === "fashion"
      ? "/products/fashion/catalog-hero.png"
      : "/products/accessories/catalog-hero.png";

  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      onClick={() => onSelect(product.id)}
      className={cn(
        "group relative w-full text-left rounded-2xl border transition-all duration-200 overflow-hidden cursor-pointer",
        isSelected
          ? "border-primary ring-2 ring-primary/20 shadow-md"
          : "border-border-light hover:border-primary-light/50 hover:shadow-md"
      )}
    >
      {/* Product Image */}
      <div className="relative aspect-[4/3] bg-background-alt overflow-hidden">
        <Image
          src={heroImage}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onError={() => {}}
        />

        {/* Featured badge */}
        {product.isFeatured && (
          <div className="absolute top-2 left-2 rounded-full bg-gradient-to-r from-primary to-accent px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
            Featured
          </div>
        )}

        {/* Selected overlay */}
        {isSelected && (
          <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center shadow-lg">
              <Check className="h-4 w-4 text-white" />
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 bg-white">
        <p className="text-[11px] font-semibold text-primary uppercase tracking-wider mb-1">
          {product.brand}
        </p>
        <h3 className="text-sm font-bold text-foreground leading-snug mb-1.5 line-clamp-2">
          {product.name}
        </h3>

        {/* Try-on metadata */}
        <div className="mb-3">
          <TryOnBadge product={product} />
        </div>

        <p className="text-sm font-bold text-foreground">
          {formatPrice(product.price)}
        </p>
      </div>
    </motion.button>
  );
}

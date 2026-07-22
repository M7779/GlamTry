"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProductCard } from "./product-card";
import type { Product } from "@/data";

interface ProductPickerProps {
  products: Product[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  /** Grid or horizontal scroll layout */
  layout?: "grid" | "scroll";
}

export function ProductPicker({
  products,
  selectedId,
  onSelect,
  layout = "grid",
}: ProductPickerProps) {
  if (layout === "scroll") {
    return (
      <div className="relative">
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none">
          {products.map((product, i) => (
            <div key={product.id} className="w-44 shrink-0 snap-start">
              <ProductCard
                product={product}
                isSelected={selectedId === product.id}
                onSelect={onSelect}
                index={i}
              />
            </div>
          ))}
        </div>
        {/* Fade-right indicator */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-2 w-8 bg-gradient-to-l from-white to-transparent" />
      </div>
    );
  }

  return (
    <AnimatePresence>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {products.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            isSelected={selectedId === product.id}
            onSelect={onSelect}
            index={i}
          />
        ))}
      </div>
    </AnimatePresence>
  );
}

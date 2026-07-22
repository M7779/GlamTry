"use client";

import React, { useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductPicker } from "@/components/try-on/product-picker";
import { FaceTryOn } from "@/components/try-on/face-try-on";
import { OverlayTryOn } from "@/components/try-on/overlay-try-on";
import {
  getProductsByCategory,
  getCategoryInfo,
  formatPrice,
  type ProductCategory,
  type Product,
  type BeautyProduct,
  type EyewearProduct,
  type FashionProduct,
  type AccessoryProduct,
} from "@/data";

interface CategoryTryOnClientProps {
  category: ProductCategory;
}

// ── Try-on engine routing ────────────────────────────────────────────────────────

/**
 * Decides which engine renders a product:
 * - FaceTryOn: beauty, eyewear, ear-worn accessories (jhumkas, studs)
 * - OverlayTryOn: fashion, wrist/neck accessories (watches, necklaces)
 */
function getTryOnEngine(
  category: ProductCategory,
  product: Product | null
): "face" | "overlay" {
  if (category === "beauty" || category === "eyewear") return "face";
  if (category === "fashion") return "overlay";
  if (category === "accessories" && product) {
    const a = product as AccessoryProduct;
    return a.tryOnMeta.placementAnchor === "ear" ? "face" : "overlay";
  }
  return "face";
}

// ── Product detail sub-components ────────────────────────────────────────────────

function TryOnDetail({ product }: { product: Product }) {
  if (product.category === "beauty") {
    const b = product as BeautyProduct;
    return (
      <div className="flex items-center gap-2">
        <div
          className="h-6 w-6 rounded-full border-2 border-white shadow-md"
          style={{ backgroundColor: b.tryOnMeta.hexColor }}
        />
        <div>
          <p className="text-xs font-semibold text-foreground">{b.tryOnMeta.shadeName}</p>
          <p className="text-[11px] text-foreground-muted capitalize">
            {b.tryOnMeta.finish} finish
          </p>
        </div>
      </div>
    );
  }

  if (product.category === "eyewear") {
    const e = product as EyewearProduct;
    return (
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {e.tryOnMeta.frameColorVariants.map((v) => (
            <div
              key={v.name}
              className="h-4 w-4 rounded-full border border-border-light shadow"
              title={v.name}
              style={{ backgroundColor: v.hexColor }}
            />
          ))}
        </div>
        <span className="text-xs text-foreground-muted capitalize">
          {e.tryOnMeta.frameStyle} · {e.tryOnMeta.frameColorVariants.length} colors
        </span>
      </div>
    );
  }

  if (product.category === "fashion") {
    const f = product as FashionProduct;
    return (
      <div className="flex items-center gap-1.5 flex-wrap">
        {f.tryOnMeta.colorVariants.map((v) => (
          <div
            key={v.name}
            className="flex items-center gap-1 rounded-full border border-border-light bg-white px-2 py-0.5"
          >
            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: v.hexColor }} />
            <span className="text-[10px] text-foreground-muted">{v.name}</span>
          </div>
        ))}
      </div>
    );
  }

  if (product.category === "accessories") {
    const a = product as AccessoryProduct;
    return (
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {a.tryOnMeta.imageVariants.map((v) => (
            <div
              key={v.name}
              className="h-4 w-4 rounded-full border border-border-light shadow"
              title={v.name}
              style={{ backgroundColor: v.hexColor }}
            />
          ))}
        </div>
        <span className="text-xs text-foreground-muted capitalize">
          {a.tryOnMeta.accessoryType} · {a.tryOnMeta.placementAnchor} anchor
        </span>
      </div>
    );
  }

  return null;
}

// ── Inner component (reads searchParams, needs Suspense in parent) ────────────────

function CategoryTryOnInner({ category }: CategoryTryOnClientProps) {
  let rawProducts = getProductsByCategory(category);
  const products = category === "accessories" 
    ? (rawProducts as AccessoryProduct[]).filter((p) => p.tryOnMeta.placementAnchor === "ear")
    : rawProducts;
  const info = getCategoryInfo(category);
  const [selectedId, setSelectedId] = useState<string | null>(products[0]?.id ?? null);

  const searchParams = useSearchParams();
  const isDemoMode = searchParams?.get("demo") === "1";
  const testFaceUrl = isDemoMode ? "/test-face.png" : undefined;
  const testBodyUrl = isDemoMode ? "/samples/model-fullbody.jpg" : undefined;
  const testWristUrl = isDemoMode ? "/samples/model-wrist.jpg" : undefined;

  const selectedProduct = products.find((p) => p.id === selectedId) ?? null;
  const engine = getTryOnEngine(category, selectedProduct);

  // For overlay: pick the right demo photo based on anchor type
  const overlayTestUrl = isDemoMode
    ? category === "fashion"
      ? testBodyUrl
      : selectedProduct
        ? (selectedProduct as AccessoryProduct).tryOnMeta?.placementAnchor === "wrist"
          ? testWristUrl
          : testBodyUrl // neck — upper body
        : testBodyUrl
    : undefined;

  const handleSelect = useCallback((id: string | null) => setSelectedId(id), []);

  return (
    <div className="min-h-screen bg-background">
      {/* ── Sticky page header ── */}
      <div className="border-b border-border-light bg-white sticky top-16 z-30">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/demo">
              <Button variant="ghost" size="sm" className="gap-1.5 -ml-2">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">All Categories</span>
              </Button>
            </Link>
            <div className="h-5 w-px bg-border-light" />
            <h1 className="text-sm font-bold text-foreground">{info?.title} Try-On</h1>
            <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary">
              {products.length} products
            </span>
          </div>

          {/* Engine badge */}
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-background-alt border border-border-light px-3 py-1 text-[11px] font-medium text-foreground-muted">
            <span
              className={`h-1.5 w-1.5 rounded-full ${engine === "face" ? "bg-green-400" : "bg-violet-400"}`}
            />
            {engine === "face" ? "Face AR" : "2D Overlay"}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* ── Left: Try-On Engine (3/5 cols) ── */}
          <div className="lg:col-span-3">
            <div className="sticky top-28">

              {/* Render the appropriate engine */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${category}-${engine}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  {engine === "face" && selectedProduct ? (
                    <FaceTryOn
                      category={category as "beauty" | "eyewear" | "accessories"}
                      product={selectedProduct as BeautyProduct | EyewearProduct | AccessoryProduct}
                      testImageUrl={testFaceUrl}
                    />
                  ) : engine === "overlay" && selectedProduct ? (
                    <OverlayTryOn
                      category={category as "fashion" | "accessories"}
                      product={selectedProduct as FashionProduct | AccessoryProduct}
                      testImageUrl={overlayTestUrl}
                    />
                  ) : null}
                </motion.div>
              </AnimatePresence>

              {/* Product info card */}
              <AnimatePresence mode="wait">
                {selectedProduct && (
                  <motion.div
                    key={selectedProduct.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="mt-4 rounded-2xl border border-border-light bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-semibold text-primary uppercase tracking-wider mb-0.5">
                          {selectedProduct.brand}
                        </p>
                        <h2 className="text-sm font-bold text-foreground mb-2 leading-snug">
                          {selectedProduct.name}
                        </h2>
                        <TryOnDetail product={selectedProduct} />
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-base font-bold text-foreground">
                          {formatPrice(selectedProduct.price)}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-foreground-muted leading-relaxed border-t border-border-light pt-3">
                      {selectedProduct.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ── Right: Product Picker (2/5 cols) ── */}
          <div className="lg:col-span-2">
            <div className="mb-3 flex items-center gap-2">
              <h2 className="text-sm font-bold text-foreground">Choose a Product</h2>
              <Info className="h-3.5 w-3.5 text-foreground-subtle" />
            </div>
            <ProductPicker
              products={products}
              selectedId={selectedId}
              onSelect={handleSelect}
              layout="grid"
            />
          </div>

        </div>
      </div>
    </div>
  );
}

// ── Public export with Suspense wrapper ──────────────────────────────────────────

export function CategoryTryOnClient({ category }: CategoryTryOnClientProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      }
    >
      <CategoryTryOnInner category={category} />
    </Suspense>
  );
}

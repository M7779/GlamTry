/**
 * GlamTry Product Catalog — Data Access Layer
 *
 * Aggregates all category modules and provides typed helper functions
 * for consuming product data from components.
 */

import type {
  Product,
  ProductCategory,
  BeautyProduct,
  EyewearProduct,
  FashionProduct,
  AccessoryProduct,
  CategoryInfo,
} from "./types";

import { beautyProducts } from "./beauty";
import { eyewearProducts } from "./eyewear";
import { fashionProducts } from "./fashion";
import { accessoryProducts } from "./accessories";

// Re-export all types for convenience
export type {
  Product,
  ProductCategory,
  BeautyProduct,
  EyewearProduct,
  FashionProduct,
  AccessoryProduct,
  CategoryInfo,
} from "./types";

// ── Aggregated catalog ──

/** All products across every category */
export const allProducts: Product[] = [
  ...beautyProducts,
  ...eyewearProducts,
  ...fashionProducts,
  ...accessoryProducts,
];

// ── Category metadata ──

export const categories: CategoryInfo[] = [
  {
    key: "beauty",
    title: "Beauty",
    description: "Lipstick, foundation & makeup try-on with precise lip tracking",
    iconName: "Sparkles",
    gradient: "from-pink-500 to-rose-500",
    productCount: beautyProducts.length,
  },
  {
    key: "eyewear",
    title: "Eyewear",
    description: "Sunglasses & glasses fitted to your face shape in real-time",
    iconName: "Glasses",
    gradient: "from-violet-500 to-purple-500",
    productCount: eyewearProducts.length,
  },
  {
    key: "fashion",
    title: "Fashion",
    description: "See how tops, kurtas & dresses look on you with body detection",
    iconName: "Shirt",
    gradient: "from-fuchsia-500 to-pink-500",
    productCount: fashionProducts.length,
  },
  {
    key: "accessories",
    title: "Accessories",
    description: "Try earrings, necklaces & watches placed with landmark precision",
    iconName: "Watch",
    gradient: "from-purple-500 to-indigo-500",
    productCount: accessoryProducts.length,
  },
];

// ── Data access helpers ──

/**
 * Get all products for a specific category.
 * Returns properly typed arrays based on the category.
 */
export function getProductsByCategory(category: "beauty"): BeautyProduct[];
export function getProductsByCategory(category: "eyewear"): EyewearProduct[];
export function getProductsByCategory(category: "fashion"): FashionProduct[];
export function getProductsByCategory(category: "accessories"): AccessoryProduct[];
export function getProductsByCategory(category: ProductCategory): Product[];
export function getProductsByCategory(category: ProductCategory): Product[] {
  switch (category) {
    case "beauty":
      return beautyProducts;
    case "eyewear":
      return eyewearProducts;
    case "fashion":
      return fashionProducts;
    case "accessories":
      return accessoryProducts;
  }
}

/**
 * Get a single product by its ID.
 * Returns `undefined` if not found.
 */
export function getProductById(id: string): Product | undefined {
  return allProducts.find((p) => p.id === id);
}

/**
 * Get a product by ID with guaranteed type narrowing.
 * Throws if the product is not found.
 */
export function getProductByIdOrThrow(id: string): Product {
  const product = getProductById(id);
  if (!product) {
    throw new Error(`Product not found: ${id}`);
  }
  return product;
}

/**
 * Get only featured products, optionally filtered by category.
 */
export function getFeaturedProducts(category?: ProductCategory): Product[] {
  const source = category ? getProductsByCategory(category) : allProducts;
  return source.filter((p) => p.isFeatured);
}

/**
 * Get category metadata by key.
 */
export function getCategoryInfo(key: ProductCategory): CategoryInfo | undefined {
  return categories.find((c) => c.key === key);
}

/**
 * Validate that a string is a valid ProductCategory.
 */
export function isValidCategory(value: string): value is ProductCategory {
  return ["beauty", "eyewear", "fashion", "accessories"].includes(value);
}

/**
 * Format a PKR price for display.
 * e.g., 4290 → "PKR 4,290"
 */
export function formatPrice(price: number): string {
  return `PKR ${price.toLocaleString("en-PK")}`;
}

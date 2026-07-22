// ── GlamTry Product Catalog Types ──

/** Base product fields shared across all categories */
export interface ProductBase {
  id: string;
  name: string;
  brand: string;
  price: number; // PKR
  category: ProductCategory;
  description: string;
  images: ProductImage[];
  isFeatured?: boolean;
}

export type ProductCategory = "beauty" | "eyewear" | "fashion" | "accessories";

export interface ProductImage {
  url: string;
  alt: string;
  /** e.g., "front", "side", "worn", "flatlay", "swatch" */
  variant: string;
}

// ── Category-specific metadata ──

export interface BeautyProduct extends ProductBase {
  category: "beauty";
  tryOnMeta: {
    shadeName: string;
    /** Hex color for lip fill */
    hexColor: string;
    finish: "matte" | "glossy" | "satin";
    /** Opacity for the overlay blend (0–1) */
    opacity?: number;
  };
}

export interface EyewearProduct extends ProductBase {
  category: "eyewear";
  tryOnMeta: {
    frameStyle: "aviator" | "wayfarer" | "round" | "cat-eye" | "sport" | "rectangle" | "browline";
    /** Hex color of the lens tint */
    lensTintHex: string;
    /** Transparency of the lens (0 = clear, 1 = opaque) */
    lensTintOpacity: number;
    frameColorVariants: FrameVariant[];
    /** PNG overlay image path for the frame */
    overlayImage: string;
  };
}

export interface FrameVariant {
  name: string;
  hexColor: string;
  overlayImage: string;
}

export interface FashionProduct extends ProductBase {
  category: "fashion";
  tryOnMeta: {
    garmentType: "top" | "dress" | "kurta" | "kurti";
    colorVariants: FashionColorVariant[];
  };
}

export interface FashionColorVariant {
  name: string;
  hexColor: string;
  /** Flat-lay product photography */
  flatlayImage: string;
  /** Pre-cut transparent overlay for 2D try-on */
  overlayImage: string;
}

export interface AccessoryProduct extends ProductBase {
  category: "accessories";
  tryOnMeta: {
    accessoryType: "earrings" | "necklace" | "watch" | "bracelet";
    /** Which face/body landmark group to anchor to */
    placementAnchor: "ear" | "neck" | "wrist";
    /** Whether to render on both sides (e.g., earrings) */
    bilateral?: boolean;
    imageVariants: AccessoryVariant[];
  };
}

export interface AccessoryVariant {
  name: string;
  hexColor: string;
  overlayImage: string;
}

/** Union type for any product */
export type Product = BeautyProduct | EyewearProduct | FashionProduct | AccessoryProduct;

/** Category display metadata */
export interface CategoryInfo {
  key: ProductCategory;
  title: string;
  description: string;
  iconName: string;
  gradient: string;
  productCount: number;
}

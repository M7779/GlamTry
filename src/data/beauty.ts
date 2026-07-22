import type { BeautyProduct } from "./types";

/**
 * Beauty / Lipstick catalog
 * 6 products from popular Pakistani cosmetics brands
 * Overlay technique: lip landmark polygon fill with color blending
 */
export const beautyProducts: BeautyProduct[] = [
  {
    id: "beauty-001",
    name: "Velvet Matte Lipstick — Rose Petal",
    brand: "Medora",
    price: 650,
    category: "beauty",
    description:
      "A dusty rose matte lipstick with velvety long-wear formula. Perfect for everyday wear with a soft, natural finish.",
    isFeatured: true,
    images: [
      {
        url: "/products/beauty/medora-rose-petal.webp",
        alt: "Medora Velvet Matte Rose Petal lipstick tube",
        variant: "front",
      },
      {
        url: "/products/beauty/medora-rose-petal-swatch.webp",
        alt: "Rose Petal lip swatch",
        variant: "swatch",
      },
    ],
    tryOnMeta: {
      shadeName: "Rose Petal",
      hexColor: "#C44569",
      finish: "matte",
      opacity: 0.55,
    },
  },
  {
    id: "beauty-002",
    name: "Velvet Matte Lipstick — Berry Wine",
    brand: "Medora",
    price: 650,
    category: "beauty",
    description:
      "A deep berry shade with matte finish. Rich pigmentation that lasts through the day.",
    images: [
      {
        url: "/products/beauty/medora-berry-wine.webp",
        alt: "Medora Velvet Matte Berry Wine lipstick tube",
        variant: "front",
      },
      {
        url: "/products/beauty/medora-berry-wine-swatch.webp",
        alt: "Berry Wine lip swatch",
        variant: "swatch",
      },
    ],
    tryOnMeta: {
      shadeName: "Berry Wine",
      hexColor: "#722F37",
      finish: "matte",
      opacity: 0.6,
    },
  },
  {
    id: "beauty-003",
    name: "Matte Luxe Lip Color — Nude Blush",
    brand: "Sweet Touch",
    price: 895,
    category: "beauty",
    description:
      "A neutral nude-pink shade in a creamy matte formula. The go-to shade for a polished, subtle lip.",
    isFeatured: true,
    images: [
      {
        url: "/products/beauty/sweettouch-nude-blush.webp",
        alt: "Sweet Touch Matte Luxe Nude Blush lipstick",
        variant: "front",
      },
      {
        url: "/products/beauty/sweettouch-nude-blush-swatch.webp",
        alt: "Nude Blush lip swatch",
        variant: "swatch",
      },
    ],
    tryOnMeta: {
      shadeName: "Nude Blush",
      hexColor: "#D4A59A",
      finish: "satin",
      opacity: 0.45,
    },
  },
  {
    id: "beauty-004",
    name: "Matte Luxe Lip Color — Coral Sunset",
    brand: "Sweet Touch",
    price: 895,
    category: "beauty",
    description:
      "A warm coral shade with a modern matte texture. Brings warmth and energy to any look.",
    images: [
      {
        url: "/products/beauty/sweettouch-coral-sunset.webp",
        alt: "Sweet Touch Matte Luxe Coral Sunset lipstick",
        variant: "front",
      },
      {
        url: "/products/beauty/sweettouch-coral-sunset-swatch.webp",
        alt: "Coral Sunset lip swatch",
        variant: "swatch",
      },
    ],
    tryOnMeta: {
      shadeName: "Coral Sunset",
      hexColor: "#E8734A",
      finish: "satin",
      opacity: 0.5,
    },
  },
  {
    id: "beauty-005",
    name: "Silk Finish Lipstick — Crimson",
    brand: "J.",
    price: 1250,
    category: "beauty",
    description:
      "A classic true red with a high-shine glossy finish. Statement-making color with a luxurious silk texture.",
    isFeatured: true,
    images: [
      {
        url: "/products/beauty/j-crimson.webp",
        alt: "J. Silk Finish Crimson lipstick",
        variant: "front",
      },
      {
        url: "/products/beauty/j-crimson-swatch.webp",
        alt: "Crimson lip swatch",
        variant: "swatch",
      },
    ],
    tryOnMeta: {
      shadeName: "Crimson",
      hexColor: "#DC143C",
      finish: "glossy",
      opacity: 0.6,
    },
  },
  {
    id: "beauty-006",
    name: "Silk Finish Lipstick — Plum Orchid",
    brand: "J.",
    price: 1250,
    category: "beauty",
    description:
      "A sophisticated plum shade with glossy finish. Deep, romantic color for evening occasions.",
    images: [
      {
        url: "/products/beauty/j-plum-orchid.webp",
        alt: "J. Silk Finish Plum Orchid lipstick",
        variant: "front",
      },
      {
        url: "/products/beauty/j-plum-orchid-swatch.webp",
        alt: "Plum Orchid lip swatch",
        variant: "swatch",
      },
    ],
    tryOnMeta: {
      shadeName: "Plum Orchid",
      hexColor: "#8B3A6F",
      finish: "glossy",
      opacity: 0.55,
    },
  },
];

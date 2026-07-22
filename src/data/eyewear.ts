import type { EyewearProduct } from "./types";

/**
 * Eyewear catalog
 * 4 products — sunglasses & prescription frames
 * Overlay technique: frame PNG anchored to eye bridge + temple landmarks
 */
export const eyewearProducts: EyewearProduct[] = [
  {
    id: "eyewear-001",
    name: "Harry",
    brand: "Eye Watch Store",
    price: 2500, // placeholder
    category: "eyewear",
    description: "Classic round metal frame spectacles with clear lenses.",
    isFeatured: true,
    images: [
      {
        url: "/products/eyewear/eyewatchstore-harry.png",
        alt: "Eye Watch Store Harry Round Spectacles",
        variant: "front",
      },
    ],
    tryOnMeta: {
      frameStyle: "round",
      lensTintHex: "#FFFFFF",
      lensTintOpacity: 0.05,
      overlayImage: "/products/eyewear/eyewatchstore-harry.png",
      frameColorVariants: [
        {
          name: "Black",
          hexColor: "#111111",
          overlayImage: "/products/eyewear/eyewatchstore-harry.png",
        },
      ],
    },
  },
  {
    id: "eyewear-002",
    name: "Barbie",
    brand: "GlassHut",
    price: 3500, // placeholder
    category: "eyewear",
    description: "Translucent round frame with pink mirror lenses.",
    isFeatured: true,
    images: [
      {
        url: "/products/eyewear/glasshut-barbie.png",
        alt: "GlassHut Barbie Round Sunglasses",
        variant: "front",
      },
    ],
    tryOnMeta: {
      frameStyle: "round",
      lensTintHex: "#FF69B4",
      lensTintOpacity: 0.6,
      overlayImage: "/products/eyewear/glasshut-barbie.png",
      frameColorVariants: [
        {
          name: "Pink Mirror",
          hexColor: "#FFB6C1",
          overlayImage: "/products/eyewear/glasshut-barbie.png",
        },
      ],
    },
  },
  {
    id: "eyewear-003",
    name: "Bold",
    brand: "Cougar",
    price: 1999, // placeholder
    category: "eyewear",
    description: "Thick acetate wayfarer sunglasses with dark tinted lenses.",
    isFeatured: true,
    images: [
      {
        url: "/products/eyewear/cougar-bold.png",
        alt: "Cougar Bold Wayfarer Sunglasses",
        variant: "front",
      },
    ],
    tryOnMeta: {
      frameStyle: "wayfarer",
      lensTintHex: "#222222",
      lensTintOpacity: 0.8,
      overlayImage: "/products/eyewear/cougar-bold.png",
      frameColorVariants: [
        {
          name: "Black",
          hexColor: "#333333",
          overlayImage: "/products/eyewear/cougar-bold.png",
        },
      ],
    },
  },
  {
    id: "eyewear-004",
    name: "Squared Bold",
    brand: "Optics Mart",
    price: 2999, // placeholder
    category: "eyewear",
    description: "Large square frame spectacles with clear lenses.",
    images: [
      {
        url: "/products/eyewear/opticsmart-squaredbold.png",
        alt: "Optics Mart Squared Bold Spectacles",
        variant: "front",
      },
    ],
    tryOnMeta: {
      frameStyle: "rectangle",
      lensTintHex: "#FFFFFF",
      lensTintOpacity: 0.05,
      overlayImage: "/products/eyewear/opticsmart-squaredbold.png",
      frameColorVariants: [
        {
          name: "Black",
          hexColor: "#1A1A2E",
          overlayImage: "/products/eyewear/opticsmart-squaredbold.png",
        },
      ],
    },
  },
];

import type { AccessoryProduct } from "./types";

/**
 * Accessories catalog — earrings, necklaces, watches
 * 6 products with placement anchor metadata
 * Overlay technique: PNG anchored to ear/neck/wrist landmarks
 */
export const accessoryProducts: AccessoryProduct[] = [
  {
    id: "acc-001",
    name: "Gold Jhumka Earrings",
    brand: "Rang Ja",
    price: 1890,
    category: "accessories",
    description:
      "Traditional gold-plated jhumka earrings with filigree detailing and pearl drops. A Pakistani bridal classic.",
    isFeatured: true,
    images: [
      {
        url: "/products/accessories/rangja-jhumka-gold.webp",
        alt: "Rang Ja Gold Jhumka Earrings",
        variant: "front",
      },
      {
        url: "/products/accessories/rangja-jhumka-gold-worn.webp",
        alt: "Gold Jhumka Earrings worn view",
        variant: "worn",
      },
    ],
    tryOnMeta: {
      accessoryType: "earrings",
      placementAnchor: "ear",
      bilateral: true,
      imageVariants: [
        {
          name: "Gold",
          hexColor: "#D4AF37",
          overlayImage: "/products/accessories/overlays/jhumka-gold.png",
        },
        {
          name: "Antique Gold",
          hexColor: "#B8860B",
          overlayImage: "/products/accessories/overlays/jhumka-antique.png",
        },
      ],
    },
  },
  {
    id: "acc-002",
    name: "Pearl Drop Studs",
    brand: "Ideas",
    price: 990,
    category: "accessories",
    description:
      "Elegant pearl drop stud earrings with a minimalist silver setting. Versatile enough for office and evening wear.",
    images: [
      {
        url: "/products/accessories/ideas-pearl-silver.webp",
        alt: "Ideas Pearl Drop Studs in silver",
        variant: "front",
      },
    ],
    tryOnMeta: {
      accessoryType: "earrings",
      placementAnchor: "ear",
      bilateral: true,
      imageVariants: [
        {
          name: "Silver / Pearl",
          hexColor: "#E8E0D8",
          overlayImage: "/products/accessories/overlays/pearl-studs-silver.png",
        },
        {
          name: "Gold / Pearl",
          hexColor: "#D4AF37",
          overlayImage: "/products/accessories/overlays/pearl-studs-gold.png",
        },
      ],
    },
  },
  {
    id: "acc-003",
    name: "Kundan Necklace Set",
    brand: "Rang Ja",
    price: 4590,
    category: "accessories",
    description:
      "Statement Kundan polki necklace with colorful glass stones and gold-plated chain. Includes matching earrings.",
    isFeatured: true,
    images: [
      {
        url: "/products/accessories/rangja-kundan-multi.webp",
        alt: "Rang Ja Kundan Necklace Set",
        variant: "front",
      },
      {
        url: "/products/accessories/rangja-kundan-multi-worn.webp",
        alt: "Kundan Necklace Set worn view",
        variant: "worn",
      },
    ],
    tryOnMeta: {
      accessoryType: "necklace",
      placementAnchor: "neck",
      imageVariants: [
        {
          name: "Multi / Gold",
          hexColor: "#D4AF37",
          overlayImage: "/products/accessories/overlays/kundan-multi.png",
        },
        {
          name: "Emerald / Gold",
          hexColor: "#046307",
          overlayImage: "/products/accessories/overlays/kundan-emerald.png",
        },
      ],
    },
  },
  {
    id: "acc-004",
    name: "Delicate Chain Necklace",
    brand: "Limelight",
    price: 1490,
    category: "accessories",
    description:
      "Minimalist gold-plated chain necklace with a tiny pendant. Stackable design for layered looks.",
    images: [
      {
        url: "/products/accessories/limelight-chain-gold.webp",
        alt: "Limelight Delicate Chain Necklace in gold",
        variant: "front",
      },
    ],
    tryOnMeta: {
      accessoryType: "necklace",
      placementAnchor: "neck",
      imageVariants: [
        {
          name: "Gold",
          hexColor: "#D4AF37",
          overlayImage: "/products/accessories/overlays/chain-gold.png",
        },
        {
          name: "Silver",
          hexColor: "#C0C0C0",
          overlayImage: "/products/accessories/overlays/chain-silver.png",
        },
        {
          name: "Rose Gold",
          hexColor: "#B76E79",
          overlayImage: "/products/accessories/overlays/chain-rosegold.png",
        },
      ],
    },
  },
  {
    id: "acc-005",
    name: "Classic Watch — Rose Gold",
    brand: "Naviforce",
    price: 5990,
    category: "accessories",
    description:
      "Rose gold analog watch with a mesh bracelet band and white dial. Water-resistant to 30m.",
    isFeatured: true,
    images: [
      {
        url: "/products/accessories/naviforce-rosegold.webp",
        alt: "Naviforce Classic Watch in rose gold",
        variant: "front",
      },
      {
        url: "/products/accessories/naviforce-rosegold-side.webp",
        alt: "Watch side profile",
        variant: "side",
      },
    ],
    tryOnMeta: {
      accessoryType: "watch",
      placementAnchor: "wrist",
      imageVariants: [
        {
          name: "Rose Gold",
          hexColor: "#B76E79",
          overlayImage: "/products/accessories/overlays/watch-rosegold.png",
        },
        {
          name: "Silver",
          hexColor: "#C0C0C0",
          overlayImage: "/products/accessories/overlays/watch-silver.png",
        },
        {
          name: "Black",
          hexColor: "#2D2D2D",
          overlayImage: "/products/accessories/overlays/watch-black.png",
        },
      ],
    },
  },
  {
    id: "acc-006",
    name: "Leather Strap Watch — Tan",
    brand: "Naviforce",
    price: 4490,
    category: "accessories",
    description:
      "Classic analog watch with genuine leather strap and minimalist blue dial. A daily essential.",
    images: [
      {
        url: "/products/accessories/naviforce-tan-leather.webp",
        alt: "Naviforce Leather Strap Watch in tan",
        variant: "front",
      },
    ],
    tryOnMeta: {
      accessoryType: "watch",
      placementAnchor: "wrist",
      imageVariants: [
        {
          name: "Tan",
          hexColor: "#C68E5B",
          overlayImage: "/products/accessories/overlays/watch-tan.png",
        },
        {
          name: "Dark Brown",
          hexColor: "#5C3317",
          overlayImage: "/products/accessories/overlays/watch-brown.png",
        },
      ],
    },
  },
];

import type { FashionProduct } from "./types";

/**
 * Fashion catalog — tops, kurtas, dresses
 * 5 products from Pakistani fashion brands
 * Overlay technique: garment PNG positioned on shoulder/torso landmarks
 */
export const fashionProducts: FashionProduct[] = [
  {
    id: "fashion-001",
    name: "Embroidered Lawn Kurta",
    brand: "Khaadi",
    price: 4290,
    category: "fashion",
    description:
      "Lightweight embroidered lawn kurta with delicate thread-work on the neckline. Perfect for summer casual wear.",
    isFeatured: true,
    images: [
      {
        url: "/products/fashion/khaadi-lawn-green.webp",
        alt: "Khaadi Embroidered Lawn Kurta in sage green",
        variant: "front",
      },
      {
        url: "/products/fashion/khaadi-lawn-green-back.webp",
        alt: "Khaadi Lawn Kurta back view",
        variant: "back",
      },
    ],
    tryOnMeta: {
      garmentType: "kurta",
      colorVariants: [
        {
          name: "Sage Green",
          hexColor: "#8FAE7E",
          flatlayImage: "/products/fashion/flatlay/khaadi-lawn-green.webp",
          overlayImage: "/products/fashion/overlays/khaadi-lawn-green.png",
        },
        {
          name: "Dusty Rose",
          hexColor: "#D4A59A",
          flatlayImage: "/products/fashion/flatlay/khaadi-lawn-rose.webp",
          overlayImage: "/products/fashion/overlays/khaadi-lawn-rose.png",
        },
        {
          name: "Sky Blue",
          hexColor: "#87CEEB",
          flatlayImage: "/products/fashion/flatlay/khaadi-lawn-blue.webp",
          overlayImage: "/products/fashion/overlays/khaadi-lawn-blue.png",
        },
      ],
    },
  },
  {
    id: "fashion-002",
    name: "Printed Chiffon Top",
    brand: "Sapphire",
    price: 2990,
    category: "fashion",
    description:
      "Floral printed chiffon top with a relaxed silhouette. Flowy fabric with subtle floral motifs.",
    isFeatured: true,
    images: [
      {
        url: "/products/fashion/sapphire-chiffon-ivory.webp",
        alt: "Sapphire Printed Chiffon Top in ivory floral",
        variant: "front",
      },
    ],
    tryOnMeta: {
      garmentType: "top",
      colorVariants: [
        {
          name: "Ivory Floral",
          hexColor: "#F5F0E8",
          flatlayImage: "/products/fashion/flatlay/sapphire-chiffon-ivory.webp",
          overlayImage: "/products/fashion/overlays/sapphire-chiffon-ivory.png",
        },
        {
          name: "Black Floral",
          hexColor: "#2D2D2D",
          flatlayImage: "/products/fashion/flatlay/sapphire-chiffon-black.webp",
          overlayImage: "/products/fashion/overlays/sapphire-chiffon-black.png",
        },
      ],
    },
  },
  {
    id: "fashion-003",
    name: "Block Print Cotton Kurti",
    brand: "Gul Ahmed",
    price: 3490,
    category: "fashion",
    description:
      "Hand block-printed cotton kurti with traditional geometric patterns. Comfortable everyday wear.",
    images: [
      {
        url: "/products/fashion/gulahmed-block-rust.webp",
        alt: "Gul Ahmed Block Print Kurti in rust",
        variant: "front",
      },
    ],
    tryOnMeta: {
      garmentType: "kurti",
      colorVariants: [
        {
          name: "Rust",
          hexColor: "#B7410E",
          flatlayImage: "/products/fashion/flatlay/gulahmed-block-rust.webp",
          overlayImage: "/products/fashion/overlays/gulahmed-block-rust.png",
        },
        {
          name: "Indigo",
          hexColor: "#3F4FA3",
          flatlayImage: "/products/fashion/flatlay/gulahmed-block-indigo.webp",
          overlayImage: "/products/fashion/overlays/gulahmed-block-indigo.png",
        },
        {
          name: "Olive",
          hexColor: "#6B7B3A",
          flatlayImage: "/products/fashion/flatlay/gulahmed-block-olive.webp",
          overlayImage: "/products/fashion/overlays/gulahmed-block-olive.png",
        },
      ],
    },
  },
  {
    id: "fashion-004",
    name: "Silk Evening Dress",
    brand: "Maria B",
    price: 12900,
    category: "fashion",
    description:
      "Luxurious silk evening dress with embellished bodice and flowing skirt. Designed for formal occasions.",
    isFeatured: true,
    images: [
      {
        url: "/products/fashion/mariab-silk-emerald.webp",
        alt: "Maria B Silk Evening Dress in emerald",
        variant: "front",
      },
      {
        url: "/products/fashion/mariab-silk-emerald-detail.webp",
        alt: "Embellishment detail view",
        variant: "detail",
      },
    ],
    tryOnMeta: {
      garmentType: "dress",
      colorVariants: [
        {
          name: "Emerald",
          hexColor: "#046307",
          flatlayImage: "/products/fashion/flatlay/mariab-silk-emerald.webp",
          overlayImage: "/products/fashion/overlays/mariab-silk-emerald.png",
        },
        {
          name: "Burgundy",
          hexColor: "#722F37",
          flatlayImage: "/products/fashion/flatlay/mariab-silk-burgundy.webp",
          overlayImage: "/products/fashion/overlays/mariab-silk-burgundy.png",
        },
      ],
    },
  },
  {
    id: "fashion-005",
    name: "Casual Peplum Top",
    brand: "Limelight",
    price: 2290,
    category: "fashion",
    description:
      "A versatile peplum top in solid cotton-blend fabric. Flattering silhouette with gathered waist detail.",
    images: [
      {
        url: "/products/fashion/limelight-peplum-mauve.webp",
        alt: "Limelight Casual Peplum Top in mauve",
        variant: "front",
      },
    ],
    tryOnMeta: {
      garmentType: "top",
      colorVariants: [
        {
          name: "Mauve",
          hexColor: "#C9A0C9",
          flatlayImage: "/products/fashion/flatlay/limelight-peplum-mauve.webp",
          overlayImage: "/products/fashion/overlays/limelight-peplum-mauve.png",
        },
        {
          name: "White",
          hexColor: "#F8F8F8",
          flatlayImage: "/products/fashion/flatlay/limelight-peplum-white.webp",
          overlayImage: "/products/fashion/overlays/limelight-peplum-white.png",
        },
        {
          name: "Teal",
          hexColor: "#367588",
          flatlayImage: "/products/fashion/flatlay/limelight-peplum-teal.webp",
          overlayImage: "/products/fashion/overlays/limelight-peplum-teal.png",
        },
      ],
    },
  },
];

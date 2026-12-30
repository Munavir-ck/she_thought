export type Category = "Anarkali Sets" | "Kurti Sets" | "Irani Kaftan" | "Shirt Dresses" | "Polka Dot Dresses";
export type ColorMedia = { dressImage: string; modelImage?: string; detailImages?: string[]; sizes?: string[]; soldOut?: boolean; comingSoon?: boolean };
export type Piece = {
  id: string;
  name: string;
  category: Category;
  price?: number;
  mrp?: number;
  colors: string[];
  sizes: string[];
  variants: Record<string, ColorMedia>;
  soldOut?: boolean;
  comingSoon?: boolean;
  description?: string;
  highlights?: string[];
  note?: string;
  pin: { x: number; y: number }; // Percentages of the entire 600 × 1200 image.
};
export type Look = { name: string; model: string; runway?: boolean; cutout?: boolean; pieces: Piece[] };

export const swatches: Record<string, string> = {
  "Sage Green": "#7f8f82",
  "Rose Pink": "#cf6d7a",
  Sand: "#d3bd9c",
  Cocoa: "#5f391e",
  "Dusty Mauve": "#cd757d",
  "Olive Moss": "#7d8b1a",
  "Slate Blue": "#4b6182",
  "Ash Slate": "#6d7480",
  "Powder Blue": "#a5bac2",
  Emerald: "#164530",
  Wine: "#811328",
  Lavender: "#b99bac",
  Blush: "#efb4b2",
  "Blossom Pink": "#e898c8",
  Navy: "#1b2436",
  Burgundy: "#784557",
  Blue: "#4265aa",
  Yellow: "#e2c835", Lilac: "#c397b9", Coral: "#e16b60",
  Onyx: "#1f1e1d",
};
const apparel = ["XS", "S", "M", "L", "XL"];
const guideSizes = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];
const iraniKaftanCopy = {
  price: 799,
  mrp: 999,
  sizes: ["Free Size"],
  description: "✨ Irani Kaftan ✨\nEffortless comfort with a timeless vibe 🤍",
  highlights: [
    "Premium soft fabric",
    "Relaxed & flowy fit",
    "Classic stripe design",
    "Free size",
  ],
  note: "Perfect for casual outings & everyday wear.",
};

// Illustrative measurements in centimeters until studio sizing is available.
export const sizing = {
  apparel: { labels: ["Size", "Bust", "Waist", "Hips"], sizes: guideSizes,
    measurements: [[80,62,88],[84,66,92],[90,72,98],[96,78,104],[102,84,110],[108,90,116],[114,96,122]] },
};

export const looks: Look[] = [
  {
    name: "Floral Anarkali", model: "/looks/anarkali-sage-model.webp",
    pieces: [
      {
        id: "anarkali-sage", name: "Floral Dupatta Anarkali Set", category: "Anarkali Sets", price: 2399, mrp: 2599,
        colors: ["Sage Green", "Rose Pink"], sizes: ["L", "XL", "XXL", "3XL"],
        description: "✨ Premium Anarkali Set ✨\nA beautiful blend of elegance and traditional charm! 🤍",
        highlights: [
          "Elegant panel cut design with long churidhar sleeves",
          "Fabric: Zathori silk",
          "Full-length, flowy silhouette",
          "Floral multicolour printed dupatta",
          "Elegant and comfortable fit",
          "Perfect for festive occasions, party wear, family gatherings, and special moments!",
        ],
        note: "Colour may vary slightly due to lighting and screen settings.",
        pin: { x: 52, y: 42 },
        variants: {
          "Sage Green": {
            dressImage: "/looks/anarkali-sage-detail.webp",
            modelImage: "/looks/anarkali-sage-model.webp",
            detailImages: ["/looks/anarkali-sage-editorial-1.webp", "/looks/anarkali-sage-detail.webp"],
            sizes: ["L", "XXL"],
          },
          "Rose Pink": {
            dressImage: "/looks/anarkali-rose-detail.webp",
            modelImage: "/looks/anarkali-rose-model.webp",
            sizes: ["XL", "3XL"],
            detailImages: [
              "/looks/anarkali-rose-editorial-1.webp",
              "/looks/anarkali-rose-detail.webp",
            ],
          },
        },
      },
    ],
  },
  {
    name: "Embroidered Kurti", model: "/looks/kurti-cocoa-runway.webp",
    pieces: [
      {
        id: "kurti-sand", name: "Embroidered Kurti Palazzo Set", category: "Kurti Sets", price: 1899, mrp: 2199,
        colors: ["Cocoa", "Sand", "Dusty Mauve", "Olive Moss"], sizes: ["Free Size"],
        description: "Effortless everyday elegance ✨",
        highlights: [
          "Soft textured 3-piece paneled kurti set",
          "Delicate tonal lace on the V-slit neckline",
          "Charming white floral lace border at the bottom",
          "Matching lace-edged dupatta",
          "Breathable off-white straight pants",
        ],
        pin: { x: 52, y: 44 },
        variants: {
          Sand: {
            dressImage: "/looks/kurti-sand-flatlay.webp",
            detailImages: ["/looks/kurti-sand-flatlay.webp"],
          },
          Cocoa: {
            dressImage: "/looks/kurti-cocoa-flatlay.webp",
            modelImage: "/looks/kurti-cocoa-runway.webp",
            detailImages: [
              "/looks/kurti-cocoa-editorial-3.webp",
              "/looks/kurti-cocoa-flatlay.webp",
            ],
          },
          "Dusty Mauve": {
            dressImage: "/looks/kurti-mauve-flatlay.webp",
            detailImages: ["/looks/kurti-mauve-flatlay.webp"],
          },
          "Olive Moss": {
            dressImage: "/looks/kurti-olive-flatlay.webp",
            detailImages: ["/looks/kurti-olive-flatlay.webp", "/looks/kurti-olive-detail-1.webp"],
          },
        },
      },
    ],
  },
  {
    name: "Bold Stripe Irani", model: "/looks/onyx-stripe-dress-model.webp",
    pieces: [
      {
        id: "onyx-stripe-dress", name: "Bold Black Stripe Irani Kaftan", category: "Irani Kaftan",
        ...iraniKaftanCopy,
        colors: ["Onyx"],
        pin: { x: 50, y: 42 },
        variants: {
          Onyx: {
            dressImage: "/looks/onyx-stripe-dress.webp",
            modelImage: "/looks/onyx-stripe-dress-model.webp",
            detailImages: [
              "/looks/onyx-irani-editorial-1.webp",
              "/looks/onyx-irani-editorial-2.webp",
            ],
          },
        },
      },
    ],
  },
  {
    name: "Irani Kaftan", model: "/looks/navy-irani-model.webp", runway: false, cutout: true,
    pieces: [
      {
        id: "navy-irani-kaftan", name: "Striped Irani Kaftan", category: "Irani Kaftan",
        ...iraniKaftanCopy,
        colors: ["Navy", "Slate Blue"],
        pin: { x: 50, y: 42 },
        variants: {
          Navy: {
            dressImage: "/looks/navy-pinstripe-dress.webp",
            modelImage: "/looks/navy-irani-model.webp",
            detailImages: [
              "/looks/navy-irani-editorial-1.webp",
              "/looks/navy-irani-editorial-2.webp",
              "/looks/navy-irani-editorial-3.webp",
            ],
          },
          "Slate Blue": { dressImage: "/looks/slate-stripe-dress.webp", modelImage: "/looks/slate-stripe-dress-model.webp" },
        },
      },
    ],
  },
  {
    name: "Coastal Pinstripe", model: "/looks/navy-pinstripe-dress-model.webp",
    pieces: [
      {
        id: "navy-pinstripe-dress", name: "Pinstripe Shirt Dress", category: "Shirt Dresses", price: 799, mrp: 999,
        colors: ["Navy", "Burgundy", "Blue"], sizes: apparel,
        description: "✨ Striped Kaftan ✨\nA perfect blend of comfort & effortless style 🤍",
        highlights: [
          "Flowy, graceful 58-length striped kaftan — perfect for everyday wear or a casual outing",
          "Length: 58 inches",
        ],
        note: "Comfortable · Stylish · Easy to Wear 💫",
        pin: { x: 50, y: 42 },
        variants: {
          Navy: {
            dressImage: "/looks/navy-pinstripe-detail-1.webp",
            modelImage: "/looks/navy-pinstripe-dress-model.webp",
            detailImages: [
              "/looks/navy-pinstripe-detail-1.webp",
              "/looks/navy-pinstripe-detail-2.webp",
              "/looks/navy-pinstripe-detail-3.webp",
              "/looks/navy-pinstripe-detail-4.webp",
            ],
          },
          Burgundy: {
            dressImage: "/looks/burgundy-pinstripe-editorial.webp",
            detailImages: [
              "/looks/burgundy-pinstripe-editorial.webp",
              "/looks/burgundy-pinstripe-detail-1.webp",
            ],
          },
          Blue: {
            dressImage: "/looks/blue-pinstripe-model.webp",
            modelImage: "/looks/blue-pinstripe-model.webp",
            detailImages: ["/looks/blue-pinstripe-detail-1.webp"],
          },
        },
      },
    ],
  },
  {
    name: "Polka Dot", model: "/looks/dot-coral-model.webp",
    pieces: [{
      id: "polka-dot-maxi", name: "Polka Dot Lace-Back Maxi", category: "Polka Dot Dresses", price: 999, mrp: 1599,
      sizes: ["Free Size (up to XXL)"], colors: ["Coral", "Lilac", "Yellow"],
      description: "✨ Dotted Gown ✨\nSimple · Elegant · Beautiful\nA soft & stylish dotted gown perfect for everyday looks and special moments 🤍",
      highlights: [
        "Free Size — fits up to XXL",
        "Comfortable & elegant fit",
      ],
      pin: { x: 50, y: 38 },
      variants: {
        Yellow: {
          dressImage: "/looks/dot-yellow-editorial.webp",
          detailImages: ["/looks/dot-yellow-editorial.webp"],
        },
        Lilac: {
          dressImage: "/looks/dot-lilac-detail-1.webp",
          modelImage: "/looks/dot-lilac-model.webp",
          detailImages: [
            "/looks/dot-lilac-detail-1.webp",
            "/looks/dot-lilac-detail-2.webp",
          ],
        },
        Coral: {
          dressImage: "/looks/dot-coral-editorial-1.webp",
          modelImage: "/looks/dot-coral-model.webp",
          detailImages: [
            "/looks/dot-coral-editorial-1.webp",
            "/looks/dot-coral-detail-1.webp",
            "/looks/dot-coral-detail-2.webp",
          ],
        },
      },
    }],
  },
  {
    name: "Blossom Pinstripe", model: "/looks/pink-pinstripe-editorial.webp", runway: false,
    pieces: [{
      id: "pink-pinstripe-dress", name: "Pink Pinstripe Keyhole Dress", category: "Shirt Dresses", price: 799, mrp: 999,
      sizes: ["Free Size"], colors: ["Blossom Pink"], pin: { x: 50, y: 42 },
      variants: {
        "Blossom Pink": {
          dressImage: "/looks/pink-pinstripe-editorial.webp",
          modelImage: "/looks/pink-pinstripe-rail.webp",
          detailImages: ["/looks/pink-pinstripe-editorial.webp", "/looks/pink-pinstripe-rail.webp"],
        },
      },
    }],
  },
  {
    name: "Sunbeam Pinstripe", model: "/looks/yellow-pinstripe-1.webp", runway: false,
    pieces: [{
      id: "yellow-pinstripe-dress", name: "Yellow Pinstripe Shirt Dress", category: "Shirt Dresses",
      sizes: apparel, colors: ["Yellow"], soldOut: true, pin: { x: 50, y: 42 },
      variants: {
        Yellow: {
          dressImage: "/looks/yellow-pinstripe-1.webp",
          modelImage: "/looks/yellow-pinstripe-2.webp",
          detailImages: [
            "/looks/yellow-pinstripe-1.webp",
            "/looks/yellow-pinstripe-2.webp",
            "/looks/yellow-pinstripe-3.webp",
          ],
        },
      },
    }],
  },
  {
    name: "Periwinkle Pinstripe", model: "/looks/lavender-pinstripe-1.webp", runway: false,
    pieces: [{
      id: "lavender-pinstripe-dress", name: "Lavender Pinstripe Shirt Dress", category: "Shirt Dresses",
      sizes: apparel, colors: ["Lavender"], soldOut: true, pin: { x: 50, y: 42 },
      variants: {
        Lavender: {
          dressImage: "/looks/lavender-pinstripe-1.webp",
          modelImage: "/looks/lavender-pinstripe-2.webp",
          detailImages: [
            "/looks/lavender-pinstripe-1.webp",
            "/looks/lavender-pinstripe-2.webp",
            "/looks/lavender-pinstripe-3.webp",
          ],
        },
      },
    }],
  },
  {
    name: "Fine Pinstripe Irani", model: "/looks/ash-pinstripe-irani.webp", runway: false,
    pieces: [{
      id: "ash-pinstripe-irani", name: "Fine Pinstripe Cuffed Irani Dress", category: "Irani Kaftan", price: 799, mrp: 999,
      sizes: ["Free Size"], colors: ["Ash Slate"], pin: { x: 50, y: 42 },
      variants: {
        "Ash Slate": {
          dressImage: "/looks/ash-pinstripe-irani.webp",
          modelImage: "/looks/ash-pinstripe-irani.webp",
          detailImages: ["/looks/ash-pinstripe-irani.webp"],
        },
      },
    }],
  },
];

export const runwayLooks = looks.filter(l => l.runway !== false);
export const products = looks.flatMap(look => look.pieces);
export const productById = Object.fromEntries(products.map(p => [p.id, p]));
const mediaFor = (piece: Piece, color?: string) => piece.variants[color ?? piece.colors[0]] ?? piece.variants[piece.colors[0]];
export const sizesFor = (piece: Piece, color?: string) => mediaFor(piece, color).sizes ?? piece.sizes;
export const isSoldOut = (piece: Piece, color?: string) => Boolean(piece.soldOut || mediaFor(piece, color).soldOut);
export const isComingSoon = (piece: Piece, color?: string) =>
  Boolean(!isSoldOut(piece, color) && (piece.comingSoon || mediaFor(piece, color).comingSoon));
export const dressImage = (piece: Piece, color?: string) => mediaFor(piece, color).dressImage;
export const hasCutout = (piece: Piece, color?: string) => {
  const look = looks.find(l => l.pieces.includes(piece));
  return Boolean((look?.cutout ?? look?.runway !== false) && mediaFor(piece, color).modelImage);
};
export const modelImage = (piece: Piece, color?: string) => mediaFor(piece, color).modelImage ?? mediaFor(piece, color).dressImage;
export const runwayImage = (look: Look, color?: string) => (look.pieces[0] && mediaFor(look.pieces[0], color).modelImage) ?? look.model;
export const productImage = (piece: Piece, color?: string) => dressImage(piece, color);
export const galleryImages = (piece: Piece, color?: string) => {
  const m = mediaFor(piece, color);
  const ordered = !hasCutout(piece, color)
    ? [...(m.detailImages ?? []), m.dressImage, ...(m.modelImage ? [m.modelImage] : [])]
    : [m.modelImage!, ...(m.detailImages ?? []), m.dressImage];
  return Array.from(new Set(ordered));
};
export const whatsappNumber = "917587927991";
export const money = (price: number) => "₹" + price.toLocaleString("en-IN");
export const number = (n: number) => String(n).padStart(2, "0");

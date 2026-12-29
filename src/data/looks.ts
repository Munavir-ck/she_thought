export type Category = "Anarkali Sets" | "Kurti Sets" | "Irani" | "Shirt Dresses" | "Polka Dot Dresses" | "Partywear";
export type ColorMedia = { dressImage: string; modelImage: string; detailImages?: string[]; soldOut?: boolean; comingSoon?: boolean };
export type Piece = {
  id: string;
  name: string;
  category: Category;
  price: number;
  colors: string[];
  sizes: string[];
  variants: Record<string, ColorMedia>;
  soldOut?: boolean;
  comingSoon?: boolean;
  pin: { x: number; y: number }; // Percentages of the entire 600 × 1200 image.
};
export type Look = { name: string; model: string; runway?: boolean; pieces: Piece[] };

export const swatches: Record<string, string> = {
  "Sage Green": "#7f8f82",
  "Rose Pink": "#cf6d7a",
  Sand: "#ecceac",
  Cocoa: "#935035",
  "Dusty Mauve": "#cd757d",
  "Olive Moss": "#b7af30",
  "Slate Blue": "#4b6182",
  "Powder Blue": "#a5bac2",
  Emerald: "#164530",
  Wine: "#811328",
  Lavender: "#b99bac",
  Blush: "#efb4b2",
  Navy: "#1b2436",
  Burgundy: "#784557",
  Blue: "#4265aa",
  Yellow: "#e2c835", Lilac: "#c397b9", Coral: "#e16b60",
  Onyx: "#1f1e1d",
};
const apparel = ["XS", "S", "M", "L", "XL"];

// Illustrative measurements in centimeters until studio sizing is available.
export const sizing = {
  apparel: { labels: ["Size", "Bust", "Waist", "Hips"], sizes: apparel,
    measurements: [[80,62,88],[84,66,92],[90,72,98],[96,78,104],[102,84,110]] },
};

export const looks: Look[] = [
  {
    name: "Floral Anarkali", model: "/looks/anarkali-sage-model.webp",
    pieces: [
      {
        id: "anarkali-sage", name: "Floral Dupatta Anarkali Set", category: "Anarkali Sets", price: 165,
        colors: ["Sage Green", "Rose Pink"], sizes: apparel, pin: { x: 52, y: 42 },
        variants: {
          "Sage Green": { dressImage: "/looks/anarkali-sage-detail.webp", modelImage: "/looks/anarkali-sage-model.webp" },
          "Rose Pink": { dressImage: "/looks/anarkali-rose-detail.webp", modelImage: "/looks/anarkali-rose-model.webp" },
        },
      },
    ],
  },
  {
    name: "Embroidered Kurti", model: "/looks/kurti-sand-runway.webp",
    pieces: [
      {
        id: "kurti-sand", name: "Embroidered Kurti Palazzo Set", category: "Kurti Sets", price: 135,
        colors: ["Sand", "Cocoa", "Dusty Mauve", "Olive Moss"], sizes: apparel, pin: { x: 52, y: 44 },
        variants: {
          Sand: {
            dressImage: "/looks/kurti-sand.webp",
            modelImage: "/looks/kurti-sand-runway.webp",
            detailImages: ["/looks/kurti-sand-flatlay.webp", "/looks/kurti-sand-closeup-1.webp", "/looks/kurti-sand-closeup-2.webp"],
          },
          Cocoa: {
            dressImage: "/looks/kurti-cocoa.webp",
            modelImage: "/looks/kurti-cocoa-runway.webp",
            detailImages: ["/looks/kurti-cocoa-flatlay.webp"],
          },
          "Dusty Mauve": {
            dressImage: "/looks/kurti-mauve.webp",
            modelImage: "/looks/kurti-mauve-runway.webp",
            detailImages: ["/looks/kurti-mauve-flatlay.webp"],
          },
          "Olive Moss": {
            dressImage: "/looks/kurti-olive.webp",
            modelImage: "/looks/kurti-olive-runway.webp",
            detailImages: ["/looks/kurti-olive-flatlay.webp"],
          },
        },
      },
    ],
  },
  {
    name: "Irani Stripe", model: "/looks/onyx-stripe-dress-model.webp",
    pieces: [
      {
        id: "onyx-stripe-dress", name: "Striped Cuffed Irani Dress", category: "Irani", price: 145,
        colors: ["Onyx", "Slate Blue", "Navy"], sizes: apparel, pin: { x: 50, y: 42 },
        variants: {
          Navy: { dressImage: "/looks/navy-pinstripe-dress.webp", modelImage: "/looks/navy-irani-model.webp" },
          Onyx: { dressImage: "/looks/onyx-stripe-dress.webp", modelImage: "/looks/onyx-stripe-dress-model.webp" },
          "Slate Blue": { dressImage: "/looks/slate-stripe-dress.webp", modelImage: "/looks/slate-stripe-dress-model.webp" },
        },
      },
    ],
  },
  {
    name: "Coastal Pinstripe", model: "/looks/navy-pinstripe-dress-model.webp",
    pieces: [
      {
        id: "navy-pinstripe-dress", name: "Pinstripe Shirt Dress", category: "Shirt Dresses", price: 145,
        colors: ["Navy", "Burgundy", "Blue"], sizes: apparel, pin: { x: 50, y: 42 },
        variants: {
          Navy: {
            dressImage: "/looks/navy-pinstripe-dress-model.webp",
            modelImage: "/looks/navy-pinstripe-dress-model.webp",
            detailImages: [
              "/looks/navy-pinstripe-detail-1.webp",
              "/looks/navy-pinstripe-detail-2.webp",
              "/looks/navy-pinstripe-detail-3.webp",
            ],
          },
          Burgundy: { dressImage: "/looks/burgundy-pinstripe.webp", modelImage: "/looks/burgundy-pinstripe-model.webp", comingSoon: true },
          Blue: { dressImage: "/looks/blue-pinstripe.webp", modelImage: "/looks/blue-pinstripe-model.webp", comingSoon: true },
        },
      },
    ],
  },
  {
    name: "Polka Dot", model: "/looks/dot-yellow-model.webp",
    pieces: [{
      id: "polka-dot-maxi", name: "Polka Dot Lace-Back Maxi", category: "Polka Dot Dresses",
      price: 145, sizes: apparel, colors: ["Yellow", "Lilac", "Coral"], pin: { x: 50, y: 38 },
      variants: {
        Yellow: { dressImage: "/looks/dot-yellow.webp", modelImage: "/looks/dot-yellow-model.webp", comingSoon: true },
        Lilac: {
          dressImage: "/looks/dot-lilac.webp",
          modelImage: "/looks/dot-lilac-model.webp",
          detailImages: ["/looks/dot-lilac-detail-1.webp"],
        },
        Coral: {
          dressImage: "/looks/dot-coral.webp",
          modelImage: "/looks/dot-coral-model.webp",
          detailImages: ["/looks/dot-coral-detail-1.webp", "/looks/dot-coral-detail-2.webp"],
        },
      },
    }],
  },
  {
    name: "Golden Bloom", model: "/looks/party-powder-model.webp",
    pieces: [{
      id: "golden-bloom-gown", name: "Gold Embroidered Gown", category: "Partywear",
      price: 145, sizes: apparel, colors: ["Powder Blue", "Emerald", "Wine", "Lavender", "Blush"],
      comingSoon: true, pin: { x: 46, y: 37 },
      variants: {
        "Powder Blue": { dressImage: "/looks/party-powder.webp", modelImage: "/looks/party-powder-model.webp" },
        Emerald: { dressImage: "/looks/party-emerald.webp", modelImage: "/looks/party-emerald-model.webp" },
        Wine: { dressImage: "/looks/party-wine.webp", modelImage: "/looks/party-wine-model.webp" },
        Lavender: { dressImage: "/looks/party-lavender.webp", modelImage: "/looks/party-lavender-model.webp" },
        Blush: { dressImage: "/looks/party-blush.webp", modelImage: "/looks/party-blush-model.webp" },
      },
    }],
  },
  {
    name: "Sunbeam Pinstripe", model: "/looks/yellow-pinstripe-1.webp", runway: false,
    pieces: [{
      id: "yellow-pinstripe-dress", name: "Yellow Pinstripe Shirt Dress", category: "Shirt Dresses",
      price: 145, sizes: apparel, colors: ["Yellow"], soldOut: true, pin: { x: 50, y: 42 },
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
      price: 145, sizes: apparel, colors: ["Lavender"], soldOut: true, pin: { x: 50, y: 42 },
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
];

export const runwayLooks = looks.filter(l => l.runway !== false);
export const products = looks.flatMap(look => look.pieces);
export const productById = Object.fromEntries(products.map(p => [p.id, p]));
const mediaFor = (piece: Piece, color?: string) => piece.variants[color ?? piece.colors[0]] ?? piece.variants[piece.colors[0]];
export const isSoldOut = (piece: Piece, color?: string) => Boolean(piece.soldOut || mediaFor(piece, color).soldOut);
export const isComingSoon = (piece: Piece, color?: string) =>
  Boolean(!isSoldOut(piece, color) && (piece.comingSoon || mediaFor(piece, color).comingSoon));
export const dressImage = (piece: Piece, color?: string) => mediaFor(piece, color).dressImage;
export const modelImage = (piece: Piece, color?: string) => mediaFor(piece, color).modelImage;
export const productImage = (piece: Piece, color?: string) => dressImage(piece, color);
export const galleryImages = (piece: Piece, color?: string) => {
  const m = mediaFor(piece, color);
  const look = looks.find(l => l.pieces.includes(piece));
  const ordered = look?.runway === false
    ? [...(m.detailImages ?? []), m.dressImage, m.modelImage]
    : [m.modelImage, ...(m.detailImages ?? []), m.dressImage];
  return Array.from(new Set(ordered));
};
export const whatsappNumber = ""; // Add your WhatsApp number with country code, digits only (e.g. "919876543210").
export const money = (price: number) => "$" + price.toLocaleString("en-US");
export const number = (n: number) => String(n).padStart(2, "0");

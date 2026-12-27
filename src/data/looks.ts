export type Category = "Anarkali Sets" | "Kurti Sets" | "Irani" | "Shirt Dresses" | "Polka Dot Dresses" | "Partywear";
export type ColorMedia = { dressImage: string; modelImage: string };
export type Piece = {
  id: string;
  name: string;
  category: Category;
  price: number;
  colors: string[];
  sizes: string[];
  variants: Record<string, ColorMedia>;
  pin: { x: number; y: number }; // Percentages of the entire 600 × 1200 image.
};
export type Look = { name: string; model: string; pieces: Piece[] };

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
          Sand: { dressImage: "/looks/kurti-sand.webp", modelImage: "/looks/kurti-sand-runway.webp" },
          Cocoa: { dressImage: "/looks/kurti-cocoa.webp", modelImage: "/looks/kurti-cocoa-runway.webp" },
          "Dusty Mauve": { dressImage: "/looks/kurti-mauve.webp", modelImage: "/looks/kurti-mauve-runway.webp" },
          "Olive Moss": { dressImage: "/looks/kurti-olive.webp", modelImage: "/looks/kurti-olive-runway.webp" },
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
          Navy: { dressImage: "/looks/navy-pinstripe-dress-model.webp", modelImage: "/looks/navy-pinstripe-dress-model.webp" },
          Burgundy: { dressImage: "/looks/burgundy-pinstripe.webp", modelImage: "/looks/burgundy-pinstripe-model.webp" },
          Blue: { dressImage: "/looks/blue-pinstripe.webp", modelImage: "/looks/blue-pinstripe-model.webp" },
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
        Yellow: { dressImage: "/looks/dot-yellow.webp", modelImage: "/looks/dot-yellow-model.webp" },
        Lilac: { dressImage: "/looks/dot-lilac.webp", modelImage: "/looks/dot-lilac-model.webp" },
        Coral: { dressImage: "/looks/dot-coral.webp", modelImage: "/looks/dot-coral-model.webp" },
      },
    }],
  },
  {
    name: "Golden Bloom", model: "/looks/party-powder-model.webp",
    pieces: [{
      id: "golden-bloom-gown", name: "Gold Embroidered Gown", category: "Partywear",
      price: 145, sizes: apparel, colors: ["Powder Blue", "Emerald", "Wine", "Lavender", "Blush"],
      pin: { x: 46, y: 37 },
      variants: {
        "Powder Blue": { dressImage: "/looks/party-powder.webp", modelImage: "/looks/party-powder-model.webp" },
        Emerald: { dressImage: "/looks/party-emerald.webp", modelImage: "/looks/party-emerald-model.webp" },
        Wine: { dressImage: "/looks/party-wine.webp", modelImage: "/looks/party-wine-model.webp" },
        Lavender: { dressImage: "/looks/party-lavender.webp", modelImage: "/looks/party-lavender-model.webp" },
        Blush: { dressImage: "/looks/party-blush.webp", modelImage: "/looks/party-blush-model.webp" },
      },
    }],
  },
];

export const products = looks.flatMap(look => look.pieces);
export const productById = Object.fromEntries(products.map(p => [p.id, p]));
const mediaFor = (piece: Piece, color?: string) => piece.variants[color ?? piece.colors[0]] ?? piece.variants[piece.colors[0]];
export const dressImage = (piece: Piece, color?: string) => mediaFor(piece, color).dressImage;
export const modelImage = (piece: Piece, color?: string) => mediaFor(piece, color).modelImage;
export const productImage = (piece: Piece, color?: string) => dressImage(piece, color);
export const whatsappNumber = ""; // Add your WhatsApp number with country code, digits only (e.g. "919876543210").
export const money = (price: number) => "$" + price.toLocaleString("en-US");
export const number = (n: number) => String(n).padStart(2, "0");

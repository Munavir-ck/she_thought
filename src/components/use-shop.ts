import { useEffect, useState } from "react";
import { isComingSoon, isSoldOut, productById, sizesFor, type Piece } from "@/data/looks";

export type Variant = { id: string; color: string; size: string };
export type Line = Variant & { quantity: number };
type Store = { bag: Line[]; wishlist: string[] };
const key = "favora.shop.v1";
const empty: Store = { bag: [], wishlist: [] };
export const variantKey = (v: Variant) => [v.id, v.color, v.size].join("/");

function read(): Store {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? "null");
    return {
      bag: data.bag.filter((line: Line) => {
        const p = productById[line.id];
        return p && sizesFor(p, line.color).includes(line.size) && p.colors.includes(line.color)
          && !isSoldOut(p, line.color)
          && !isComingSoon(p, line.color)
          && Number.isSafeInteger(line.quantity) && line.quantity > 0;
      }),
      wishlist: data.wishlist.filter((id: string) => Object.hasOwn(productById, id)),
    };
  } catch { return empty; }
}

export function useShop() {
  const [store, setStore] = useState<Store | null>(null);
  const [choices, setChoices] = useState<Record<string, Variant>>({});
  const { bag, wishlist } = store ?? empty;
  useEffect(() => {
    // Read only after hydration so server and initial client counts agree.
    const refresh = () => setStore(read());
    refresh();
    const sync = (event: StorageEvent) => { if (event.key === key) refresh(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    if (!store) return;
    try {
      const serialized = JSON.stringify(store);
      if (serialized !== localStorage.getItem(key)) localStorage.setItem(key, serialized);
    } catch { /* Keep the in-memory bag if storage is disabled. */ }
  }, [store]);

  function selection(p: Piece): Variant {
    const base = choices[p.id] ?? { id: p.id, color: p.colors[0], size: "" };
    const avail = sizesFor(p, base.color);
    const size = avail.length === 1 ? avail[0] : (avail.includes(base.size) ? base.size : "");
    return { ...base, size };
  }
  function choose(p: Piece, change: Partial<Pick<Variant, "color" | "size">>) {
    const prev = selection(p);
    const nextColor = change.color ?? prev.color;
    const avail = sizesFor(p, nextColor);
    const rawSize = change.size !== undefined ? change.size : prev.size;
    const nextSize = avail.length === 1 ? avail[0] : (avail.includes(rawSize) ? rawSize : "");
    setChoices({ ...choices, [p.id]: { ...prev, ...change, color: nextColor, size: nextSize } });
  }
  function save(id: string) {
    setStore({ bag, wishlist: wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist, id] });
  }
  function add(items: Piece[]) {
    const next = [...bag];
    for (const piece of items) {
      const v = selection(piece);
      if (!v.size || !sizesFor(piece, v.color).includes(v.size) || isSoldOut(piece, v.color) || isComingSoon(piece, v.color)) return;
      const i = next.findIndex(line => variantKey(line) === variantKey(v));
      if (i < 0) next.push({ ...v, quantity: 1 });
      else next[i] = { ...next[i], quantity: next[i].quantity + 1 };
    }
    setStore({ bag: next, wishlist });
  }
  function quantity(item: Line, quantity: number) {
    setStore({
      bag: bag.map(line => line === item ? { ...line, quantity } : line).filter(line => line.quantity > 0),
      wishlist,
    });
  }
  return { bag, wishlist, count: bag.reduce((n, item) => n + item.quantity, 0),
    selection, choose, save, add, quantity };
}
export type Shop = ReturnType<typeof useShop>;

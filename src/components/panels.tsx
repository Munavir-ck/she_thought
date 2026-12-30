import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown, Heart, MessageCircle, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { dressImage, galleryImages, hasCutout as pieceHasCutout, isComingSoon, isSoldOut, looks, modelImage, money, number, productById, productImage, products, runwayLooks, sizesFor, swatches, sizing, whatsappNumber, type Piece } from "@/data/looks";
import { variantKey, type Shop } from "./use-shop";

type Listing = "Dresses" | "Wishlist";
export type Panel =
  | { kind: "look"; look: number; piece: number; from?: Listing }
  | { kind: Listing | "Bag" | "All dresses" | "Menu" };

type Props = {
  panel: Panel | null;
  shop: Shop;
  change: (panel: Panel | null) => void;
  navigate: (i: number) => void;
};
type OpenProps = Props & { panel: Panel };

export function Panels(props: Props) {
  return <AnimatePresence>
    {props.panel && <Drawer {...props} panel={props.panel} />}
  </AnimatePresence>;
}

function Drawer({ panel, change, shop, navigate }: OpenProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const less = useReducedMotion();
  const { kind } = panel;
  const title = kind === "look" ? looks[panel.look].name : kind === "Bag" ? "Shopping bag" : kind;
  const from = kind === "look" ? panel.from : undefined;
  const close = () => change(null);
  useEffect(() => {
    const el = dialog.current!;
    const old = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = old;
    };
  }, []);

  return <dialog ref={dialog} aria-labelledby="panel-title" onCancel={e => { e.preventDefault(); close(); }}>
    <motion.div className="scrim" onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
    <motion.div className="drawer flex flex-col" initial={{ x: less ? 0 : "100%" }} animate={{ x: 0 }}
      exit={{ x: less ? 0 : "100%", opacity: less ? 0 : 1 }}
      transition={{ duration: less ? 0 : .44, ease: [.22, .75, .22, 1] }}>
      <div className="drawer-head flex items-center justify-between gap-3">
        {from && <button className="icon" onClick={() => change({ kind: from })} aria-label={`Back to ${from}`}><ArrowLeft /></button>}
        <div className="flex-1">
          <p className="label">{kind === "look"
            ? (() => {
              const p = looks[panel.look].pieces[0];
              const c = shop.selection(p).color;
              const status = isSoldOut(p, c) ? " · Sold out" : isComingSoon(p, c) ? " · Coming soon" : "";
              return looks[panel.look].runway === false
                ? `${p.category}${status}`
                : `Look ${number(runwayLooks.indexOf(looks[panel.look]) + 1)} / ${number(runwayLooks.length)}${status}`;
            })()
            : "SHe THOUGHT"}</p>
          <h2 id="panel-title">{title}{kind === "Bag" && <small> ({shop.count})</small>}</h2>
        </div>
        <button aria-label="Close panel" className="icon" onClick={close}><X /></button>
      </div>
      <motion.div key={kind} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-0 flex flex-col flex-1">
        {kind === "look" && <LookPanel shop={shop} panel={panel} change={change} />}
        {kind === "Bag" && <Bag shop={shop} close={close} />}
        {kind === "Menu" && <div className="scroll menu-list">
          <button onClick={close}>Runway <ArrowRight /></button>
          {(["Dresses", "All dresses", "Wishlist", "Bag"] as const).map(name =>
            <button key={name} onClick={() => change({ kind: name })}>{name} <ArrowRight /></button>)}
        </div>}
        {kind === "All dresses" && <div className="scroll grid grid-cols-2 gap-x-4 gap-y-5">
          {looks.map((l, i) => {
            const p = l.pieces[0];
            const color = shop.selection(p).color;
            const soldOut = isSoldOut(p, color);
            const comingSoon = isComingSoon(p, color);
            const fullPhoto = !pieceHasCutout(p, color);
            const runwayIdx = runwayLooks.indexOf(l);
            return <button className="look-tile relative" key={l.name}
              onClick={() => runwayIdx < 0 || fullPhoto ? change({ kind: "look", look: i, piece: 0 }) : navigate(runwayIdx)}>
              <div className="relative">
                <Image src={fullPhoto ? dressImage(p, color) : modelImage(p, color)} alt=""
                  width={fullPhoto ? 880 : 600} height={fullPhoto ? 1100 : 1200} unoptimized
                  data-photo={fullPhoto ? "true" : undefined} />
                {soldOut && <span className="soldout-badge">Sold out</span>}
                {comingSoon && <span className="comingsoon-badge">Coming soon</span>}
              </div>
              <span>{number(i + 1)}</span> {l.name}
            </button>;
          })}
        </div>}
        {(kind === "Dresses" || kind === "Wishlist") &&
          <ListingPanel kind={kind} shop={shop} change={change} />}
      </motion.div>
    </motion.div>
  </dialog>;
}

function Favorite({ p, shop }: { p: Piece; shop: Shop }) {
  const saved = shop.wishlist.includes(p.id);
  return <button className="icon" aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
    aria-pressed={saved} onClick={() => shop.save(p.id)}>
    <motion.span key={String(saved)} initial={{ scale: .78 }} animate={{ scale: 1 }}>
      <Heart size={19} fill={saved ? "currentColor" : "none"} />
    </motion.span>
  </button>;
}

function Price({ price, mrp }: { price?: number; mrp?: number }) {
  if (price == null) return null;
  return <span className="price-pair">
    <strong className="price-offer">{money(price)}</strong>
    {mrp != null && mrp > price && <s className="price-mrp">{money(mrp)}</s>}
  </span>;
}

function Thumbnail({ p, color }: { p: Piece; color?: string }) {
  const src = productImage(p, color);
  return <Image className="thumb" src={src} alt="" width={800} height={1200} unoptimized
    data-cutout={pieceHasCutout(p, color) && src === modelImage(p, color) ? "true" : undefined} />;
}

function ListingPanel({ kind, shop, change }: Pick<Props, "shop" | "change"> & { kind: Listing }) {
  const list = kind === "Wishlist" ? shop.wishlist.map(id => productById[id]) : products;
  if (!list.length) return <Empty close={() => change(null)} wishlist />;
  return <div className="scroll">
    {list.map(p => {
      const look = looks.findIndex(l => l.pieces.includes(p));
      return <div className="piece-row flex items-center" key={p.id}>
        <button className="flex flex-1 items-center gap-4 text-left" onClick={() =>
          change({ kind: "look", look, piece: looks[look].pieces.indexOf(p), from: kind })}>
          <Thumbnail p={p} />
          <span><span className="label block mb-2">{looks[look].name}</span>{p.name}
            {(p.price != null || isSoldOut(p) || isComingSoon(p)) && (
              <span className="flex items-center gap-2 mt-1">
                <Price price={p.price} mrp={p.mrp} />
                {isSoldOut(p) ? <span className="muted text-xs">{p.price != null ? "· " : ""}Sold out</span> : isComingSoon(p) ? <span className="muted text-xs">{p.price != null ? "· " : ""}Coming soon</span> : null}
              </span>
            )}
          </span>
        </button>
        <Favorite p={p} shop={shop} />
      </div>;
    })}
  </div>;
}

type OrderLine = { name: string; color: string; size: string; quantity: number; price?: number };

function formatOrderMessage(lines: OrderLine[]) {
  const allPriced = lines.every(l => l.price != null);
  const total = allPriced ? lines.reduce((sum, l) => sum + (l.price ?? 0) * l.quantity, 0) : 0;
  const itemBlocks = lines.map(l => [
    `• Product: ${l.name}`,
    `• Colour: ${l.color}`,
    `• Size: ${l.size}`,
    `• Quantity: ${l.quantity}`,
    ...(l.price != null ? [`• Price: ${money(l.price * l.quantity)}`] : []),
  ].join("\n"));
  return [
    "Hello SHETHOUGHT! 🌸",
    "",
    `I'd like to place an order for the following ${lines.length === 1 ? "item" : "items"}:-`,
    "",
    "Order Details:-",
    "",
    itemBlocks.join("\n\n"),
    "",
    ...(allPriced ? [`Total Amount: ${money(total)}`, ""] : []),
    allPriced
      ? "Kindly confirm my order and share the delivery details."
      : "Kindly confirm my order, price, and share the delivery details.",
    "",
    "Thank you! ❤️",
  ].join("\n");
}

function LookPanel({ panel, shop, change }: Pick<Props, "shop" | "change"> & { panel: Extract<Panel, { kind: "look" }> }) {
  const [expanded, expand] = useState(panel.piece);
  const [error, setError] = useState("");
  const container = useRef<HTMLDivElement>(null);
  const [dialog, setDialog] = useState<HTMLDialogElement | null>(null);
  const { pieces } = looks[panel.look];
  const less = useReducedMotion();
  const activePiece = pieces[expanded >= 0 ? expanded : 0];
  const activeColor = shop.selection(activePiece).color;
  const hasCutout = pieceHasCutout(activePiece, activeColor);
  const activeSoldOut = isSoldOut(activePiece, activeColor);
  const activeComingSoon = isComingSoon(activePiece, activeColor);
  const allSoldOut = pieces.every(p => isSoldOut(p, shop.selection(p).color));
  const allComingSoon = !allSoldOut && pieces.every(p => isComingSoon(p, shop.selection(p).color));
  const prebookMsg = [
    "Hello SHETHOUGHT! 🌸",
    "",
    `I'd like to pre-order / get more details about the following ${pieces.length === 1 ? "item" : "items"}:-`,
    "",
    pieces.map(p => {
      const v = shop.selection(p);
      return [
        `• Product: ${p.name}`,
        `• Colour: ${v.color}`,
        `• Size: ${v.size || "To be confirmed"}`,
        ...(p.price != null ? [`• Price: ${money(p.price)}`] : []),
      ].join("\n");
    }).join("\n\n"),
    "",
    "Kindly share availability and delivery details.",
    "",
    "Thank you! ❤️",
  ].join("\n");
  const cleanNumber = whatsappNumber.replace(/\D/g, "");
  const prebookUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(prebookMsg)}`;
  const inquiryMsg = [
    "Hello SHETHOUGHT! 🌸",
    "",
    `I have a question about the following ${pieces.length === 1 ? "item" : "items"}:-`,
    "",
    pieces.map(p => {
      const v = shop.selection(p);
      return [
        `• Product: ${p.name}`,
        `• Colour: ${v.color}`,
        ...(v.size ? [`• Size: ${v.size}`] : []),
      ].join("\n");
    }).join("\n\n"),
    "",
    "Could you please share more details?",
    "",
    "Thank you! ❤️",
  ].join("\n");
  const inquiryUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(inquiryMsg)}`;
  const gallery = galleryImages(activePiece, activeColor);
  const [photoIndex, setPhotoIndex] = useState(0);
  const safePhoto = Math.min(photoIndex, gallery.length - 1);
  const touchStartX = useRef<number | null>(null);
  const stepPhoto = (delta: number) =>
    setPhotoIndex((safePhoto + delta + gallery.length) % gallery.length);

  const related = looks
    .map((look, index) => ({ look, index, piece: look.pieces[0] }))
    .filter(item => item.index !== panel.look)
    .sort((a, b) => {
      const sameA = a.piece.category === activePiece.category ? 0 : 1;
      const sameB = b.piece.category === activePiece.category ? 0 : 1;
      if (sameA !== sameB) return sameA - sameB;
      const soldA = isSoldOut(a.piece) ? 1 : 0;
      const soldB = isSoldOut(b.piece) ? 1 : 0;
      return soldA - soldB;
    })
    .slice(0, 4);

  function openRelated(lookIndex: number) {
    setPhotoIndex(0);
    expand(0);
    setError("");
    container.current?.scrollTo({ top: 0, behavior: less ? "instant" : "smooth" });
    change({ kind: "look", look: lookIndex, piece: 0, from: panel.from });
  }

  function add(items: Piece[]) {
    if (items.some(p => isSoldOut(p, shop.selection(p).color) || isComingSoon(p, shop.selection(p).color))) return;
    const missing = items.find(p => !shop.selection(p).size);
    if (missing) {
      expand(pieces.indexOf(missing));
      setError("Select a size for " + missing.name + ".");
      return;
    }
    shop.add(items);
    change({ kind: "Bag" });
  }

  function buyNow(items: Piece[]) {
    if (items.some(p => isSoldOut(p, shop.selection(p).color) || isComingSoon(p, shop.selection(p).color))) return;
    const missing = items.find(p => !shop.selection(p).size);
    if (missing) {
      expand(pieces.indexOf(missing));
      setError("Select a size for " + missing.name + ".");
      return;
    }
    const orderMsg = formatOrderMessage(items.map(p => {
      const v = shop.selection(p);
      return { name: p.name, color: v.color, size: v.size, quantity: 1, price: p.price };
    }));
    window.open(`https://wa.me/${cleanNumber}?text=${encodeURIComponent(orderMsg)}`, "_blank", "noopener,noreferrer");
  }

  useEffect(() => {
    const parent = container.current?.closest("dialog");
    if (parent) setDialog(parent);
  }, []);

  useEffect(() => {
    if (expanded > 0 || error) {
      const list = container.current;
      const item = list?.querySelectorAll<HTMLElement>(".piece-row")[expanded];
      if (list && item) list.scrollTo({ top: item.offsetTop, behavior: less ? "instant" : "smooth" });
    }
  }, [expanded, less, error]);

  return <>
    {dialog && createPortal(
      <motion.div className="detail-stage" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        exit={{ opacity: 0 }} transition={{ duration: less ? 0 : .32 }}>
        <button className="detail-back flex items-center gap-3" onClick={() => change(null)}>
          <ArrowLeft size={19} /> Back to runway
        </button>
        {hasCutout && safePhoto === 0 && activeComingSoon && (
          <span className="comingsoon-badge detail-stage-badge">Coming soon</span>
        )}
        {hasCutout && safePhoto === 0 ? (
          <motion.div className="detail-model" initial={{ scale: less ? 1 : .88 }} animate={{ scale: 1 }}
            transition={{ duration: .65, ease: [.17, .8, .3, 1] }}>
            <div className="contact" />
            <Image unoptimized draggable={false} width={600} height={1200} src={gallery[0]} alt={`${activePiece.name} — ${activeColor}`} />
            {pieces.map((p, i) =>
              <button key={p.id} className="hotspot" aria-label={`Show ${p.name}`} aria-pressed={expanded === i}
                style={{ left: p.pin.x + "%", top: p.pin.y + "%" }} onClick={() => { setError(""); expand(i); }}>
                <span>{i + 1}</span><em>{p.name}</em>
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div key={gallery[safePhoto]} className="detail-photo"
            initial={{ opacity: less ? 1 : 0, scale: less ? 1 : .98 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: less ? 0 : .28, ease: [.22, .75, .22, 1] }}>
            <Image unoptimized draggable={false} width={880} height={1100} src={gallery[safePhoto]}
              alt={`${activePiece.name} — ${activeColor} detail ${safePhoto}`} />
            {activeSoldOut && <span className="soldout-badge">Sold out</span>}
            {activeComingSoon && <span className="comingsoon-badge">Coming soon</span>}
          </motion.div>
        )}
        {gallery.length > 1 && <>
          <button className="detail-nav prev" aria-label="Previous photo" onClick={() => stepPhoto(-1)}>
            <ArrowLeft size={18} />
          </button>
          <button className="detail-nav next" aria-label="Next photo" onClick={() => stepPhoto(1)}>
            <ArrowRight size={18} />
          </button>
          <div className="detail-thumbs" role="group" aria-label="Product photos">
            {gallery.map((src, idx) => (
              <button key={src} type="button" className="detail-thumb"
                aria-label={`View photo ${idx + 1} of ${gallery.length}`}
                aria-pressed={safePhoto === idx} onClick={() => setPhotoIndex(idx)}>
                <Image src={src} alt="" width={104} height={132} unoptimized draggable={false}
                  data-cutout={hasCutout && idx === 0 ? "true" : undefined} />
              </button>
            ))}
          </div>
        </>}
      </motion.div>, dialog
    )}
    <div className="scroll relative" ref={container}>
      <div className="mobile-gallery">
        <div className="mobile-gallery-main"
          onTouchStart={e => { touchStartX.current = e.touches[0].clientX; }}
          onTouchEnd={e => {
            if (touchStartX.current === null || gallery.length < 2) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 40) stepPhoto(dx < 0 ? 1 : -1);
          }}>
          <Image unoptimized draggable={false} width={880} height={1100} src={gallery[safePhoto]}
            alt={`${activePiece.name} — ${activeColor}`} data-cutout={hasCutout && safePhoto === 0 ? "true" : undefined} />
          {activeSoldOut && <span className="soldout-badge">Sold out</span>}
          {activeComingSoon && <span className="comingsoon-badge">Coming soon</span>}
          {gallery.length > 1 && <>
            <button type="button" className="mobile-gallery-nav prev" aria-label="Previous photo" onClick={() => stepPhoto(-1)}>
              <ArrowLeft size={16} />
            </button>
            <button type="button" className="mobile-gallery-nav next" aria-label="Next photo" onClick={() => stepPhoto(1)}>
              <ArrowRight size={16} />
            </button>
            <span className="mobile-gallery-count" aria-hidden="true">{safePhoto + 1} / {gallery.length}</span>
          </>}
        </div>
        {gallery.length > 1 && (
          <div className="mobile-gallery-thumbs" role="group" aria-label="Product photos">
            {gallery.map((src, idx) => (
              <button key={src} type="button" className="detail-thumb"
                aria-label={`View photo ${idx + 1} of ${gallery.length}`}
                aria-pressed={safePhoto === idx} onClick={() => setPhotoIndex(idx)}>
                <Image src={src} alt="" width={112} height={140} unoptimized draggable={false}
                  data-cutout={hasCutout && idx === 0 ? "true" : undefined} />
              </button>
            ))}
          </div>
        )}
      </div>
      {pieces.map((p, i) => {
        const open = i === expanded;
        const variant = shop.selection(p);
        const pieceSoldOut = isSoldOut(p, variant.color);
        const pieceComingSoon = isComingSoon(p, variant.color);
        const availSizes = sizesFor(p, variant.color);
        return <div className="piece-row" key={p.id}>
          <div className="flex items-center">
            <button className="flex flex-1 gap-4 items-center text-left" aria-expanded={open}
              onClick={() => { setError(""); expand(open ? -1 : i); }}>
              <Thumbnail p={p} color={variant.color} />
              <span className="flex-1">{p.name}
                <span className="block my-1 text-xs muted">{variant.color} · {pieceSoldOut ? "Sold out" : pieceComingSoon ? (variant.size ? `${variant.size} · Coming soon` : "Coming soon · Pre-book") : (variant.size || "Choose size")}</span>
                <Price price={p.price} mrp={p.mrp} />
              </span>
              <ChevronDown size={16} className={open ? "rotate-180" : ""} />
            </button>
            <Favorite p={p} shop={shop} />
          </div>
          {open && <motion.div className="picker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            {pieceComingSoon && (
              <p className="comingsoon-note">
                <strong>Coming soon</strong>
                Available for pre-order. Choose your color and size, then message us on WhatsApp to pre-order or ask for more details.
              </p>
            )}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="mr-2">Color · {variant.color}</span>
              {p.colors.map(c => <button className="swatch" title={c} aria-label={c} aria-pressed={variant.color === c}
                key={c} onClick={() => shop.choose(p, { color: c })}><span style={{ background: swatches[c] }} /></button>)}
            </div>
            {p.description && <p className="piece-desc">{p.description}</p>}
            {p.highlights?.length ? (
              <ul className="piece-points">
                {p.highlights.map(point => <li key={point}>{point}</li>)}
              </ul>
            ) : null}
            {p.note && <p className="piece-note">{p.note}</p>}
            {availSizes.length === 1 && <p className="mt-3 text-xs muted">Size · {availSizes[0]}</p>}
            {availSizes.length > 1 && <fieldset className="mt-3">
              <legend className="float-left leading-8">Size</legend>
              <SizeGuide />
              <div className="flex flex-wrap gap-1.5">
                {availSizes.map(s => <button className="size" disabled={pieceSoldOut} aria-pressed={!pieceSoldOut && variant.size === s} key={s}
                  onClick={() => { shop.choose(p, { size: s }); setError(""); }}>{s}</button>)}
              </div>
            </fieldset>}
            {pieces.length > 1 && <button className="secondary mt-4 w-full" disabled={pieceSoldOut} onClick={() => add([p])}>
              {pieceSoldOut ? "Sold out" : <>Add piece to bag <Plus size={16} /></>}
            </button>}
          </motion.div>}
        </div>;
      })}
      {related.length > 0 && (
        <section className="related" aria-labelledby="related-title">
          <p id="related-title" className="related-title">Related products</p>
          <div className="related-grid">
            {related.map(({ look, index, piece }) => {
              const relColor = shop.selection(piece).color;
              const relSrc = dressImage(piece, relColor);
              const relSoldOut = isSoldOut(piece, relColor);
              const relComingSoon = isComingSoon(piece, relColor);
              return (
                <button key={piece.id} type="button" className="related-card" onClick={() => openRelated(index)}>
                  <span className="related-media">
                    <Image src={relSrc} alt="" width={800} height={1000} unoptimized
                      data-cutout={pieceHasCutout(piece, relColor) && relSrc === modelImage(piece, relColor) ? "true" : undefined} />
                    {relSoldOut && <span className="soldout-badge">Sold out</span>}
                    {relComingSoon && <span className="comingsoon-badge">Coming soon</span>}
                  </span>
                  <span className="related-name">{look.name}</span>
                  <span className="related-cat">{piece.category}</span>
                  <span className="related-price"><Price price={piece.price} mrp={piece.mrp} /></span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
    <div className="drawer-foot">
      {error && <p className="mb-3 text-sm text-red-900" role="alert">{error}</p>}
      <div className="summary">
        <span>{pieces.length === 1 ? pieces[0].name : `Complete the look · ${pieces.length} pieces`}</span>
        {pieces.every(p => p.price != null) && (
          <Price
            price={pieces.reduce((sum, p) => sum + (p.price ?? 0), 0)}
            mrp={pieces.some(p => p.mrp) ? pieces.reduce((sum, p) => sum + (p.mrp ?? p.price ?? 0), 0) : undefined}
          />
        )}
      </div>
      {allSoldOut ? (
        <>
          <button className="primary soldout-btn w-full" disabled>Sold out</button>
          <a className="wa-reach" href={inquiryUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={15} /> Ask on WhatsApp
          </a>
        </>
      ) : allComingSoon ? (
        <a className="primary w-full" href={prebookUrl} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={17} /> Pre-order &amp; details on WhatsApp
        </a>
      ) : (
        <>
          <div className="foot-actions">
            <button type="button" className="secondary" onClick={() => add(pieces)}>
              <ShoppingBag size={15} /> Add to bag
            </button>
            <button type="button" className="primary" onClick={() => buyNow(pieces)}>
              Buy now <ArrowRight size={15} />
            </button>
          </div>
          <a className="wa-reach" href={inquiryUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={15} /> Chat on WhatsApp
          </a>
        </>
      )}
    </div>
  </>;
}

function SizeGuide() {
  const modal = useRef<HTMLDialogElement>(null);
  const [inches, setInches] = useState(false);
  const chart = sizing.apparel;
  return <>
    <button className="block ml-auto mb-2 leading-8 underline underline-offset-4"
      onClick={() => modal.current?.showModal()}>Size Guide</button>
    <dialog ref={modal} className="guide" aria-label="Size Guide" onCancel={e => e.stopPropagation()}
      onClick={e => { if (e.target === modal.current) modal.current.close(); }}>
      <div>
        <div className="flex justify-between items-center">
          <h2>Size Guide</h2>
          <button className="icon" aria-label="Close guide" onClick={() => modal.current?.close()}><X /></button>
        </div>
        <div className="flex gap-2 my-5">
          {["cm", "inches"].map((unit,i) => <button className="size px-4" key={unit}
            aria-pressed={inches === Boolean(i)} onClick={() => setInches(Boolean(i))}>{unit}</button>)}
        </div>
        <table>
          <thead><tr>{chart.labels.map(l => <th key={l}>{l}</th>)}</tr></thead>
          <tbody>{chart.sizes.map((s,i) => <tr key={s}><th scope="row">{s}</th>
            {chart.measurements[i].map((v,j) => <td key={j}>{inches ? (v / 2.54).toFixed(1) : v}</td>)}
          </tr>)}</tbody>
        </table>
        <p className="muted mt-5">Sample body measurements in {inches ? "inches" : "centimeters"}. Fit may vary by style.</p>
      </div>
    </dialog>
  </>;
}

function Empty({ close, wishlist = false }: { close: () => void; wishlist?: boolean }) {
  return <div className="m-auto text-center p-5">
    {wishlist ? <Heart className="mx-auto mb-6" size={34} /> : <ShoppingBag className="mx-auto mb-6" size={34} />}
    <h3>Your {wishlist ? "wishlist" : "bag"} is empty.</h3>
    <button className="secondary mt-6" onClick={close}>Explore the runway <ArrowRight size={17} /></button>
  </div>;
}

function Bag({ shop, close }: { shop: Shop; close: () => void }) {
  if (!shop.bag.length) return <Empty close={close} />;
  const allPriced = shop.bag.every(line => productById[line.id].price != null);
  const total = allPriced ? shop.bag.reduce((sum, line) => sum + line.quantity * (productById[line.id].price ?? 0), 0) : 0;
  const message = formatOrderMessage(shop.bag.map(line => {
    const p = productById[line.id];
    return { name: p.name, color: line.color, size: line.size, quantity: line.quantity, price: p.price };
  }));
  const cleanNumber = whatsappNumber.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  return <>
    <div className="scroll">
      {shop.bag.map(line => {
        const p = productById[line.id];
        return <div className="piece-row flex items-center gap-4" key={variantKey(line)}>
          <Thumbnail p={p} color={line.color} />
          <div className="flex-1">
            <div className="flex justify-between gap-2">
              <span>{p.name}</span>
              {p.price != null && <Price price={p.price * line.quantity} mrp={p.mrp ? p.mrp * line.quantity : undefined} />}
            </div>
            <p className="muted text-xs my-2">{line.color} · {line.size}</p>
            <div className="flex items-center justify-between">
              <div className="quantity flex items-center">
                <button aria-label={`Decrease ${p.name}`} onClick={() => shop.quantity(line, line.quantity - 1)}><Minus size={13} /></button>
                {line.quantity}
                <button aria-label={`Increase ${p.name}`} onClick={() => shop.quantity(line, line.quantity + 1)}><Plus size={13} /></button>
              </div>
              <button className="underline underline-offset-4 text-xs" onClick={() => shop.quantity(line, 0)}>Remove</button>
            </div>
          </div>
        </div>;
      })}
    </div>
    <div className="drawer-foot">
      <div className="summary">{allPriced ? <><span>Total</span><span>{money(total)}</span></> : <><span>Items</span><span>{shop.count}</span></>}</div>
      <a className="primary w-full" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={17} /> Order on WhatsApp
      </a>
      <button className="secondary w-full mt-2.5" onClick={close}>Continue shopping</button>
    </div>
  </>;
}

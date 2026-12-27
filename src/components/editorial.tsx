import Image from "next/image";
import { ArrowRight, ArrowUp, Heart, Plus } from "lucide-react";
import { useState } from "react";
import { looks, money, dressImage, modelImage, swatches, type Category } from "@/data/looks";
import type { Shop } from "./use-shop";
import type { Panel } from "./panels";

type Filter = "All" | Category;
const categories: Category[] = ["Irani", "Kurti Sets", "Anarkali Sets", "Shirt Dresses", "Polka Dot Dresses", "Partywear"];
const filters: Filter[] = ["All", ...categories];
const arrivals = looks.flatMap((lookData, i) =>
  lookData.pieces.map((product, piece) => ({ product, piece, look: i, lookData })));

export function Editorial({change, shop}: {
  change: (p: Panel) => void; shop: Shop;
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const [more, setMore] = useState(false);
  const visible = arrivals.filter(({product}) => filter === "All" || product.category === filter);
  function selectCategory(name: Filter) {
    setFilter(name);
    setMore(false);
  }

  return <>
    <section id="categories" className="arrivals" aria-labelledby="categories-title">
      <div className="collection-head">
        <h2 id="categories-title">Shop by <i>Category</i></h2>
        <a className="category-all" href="#arrivals" onClick={() => selectCategory("All")}>
          All dresses <ArrowRight size={16} />
        </a>
      </div>
      <div className="category-grid">
        {categories.map(name => {
          const item = arrivals.find(({ product }) => product.category === name);
          if (!item) return null;
          return <article key={name}>
            <a className="category-link" href="#arrivals" onClick={() => selectCategory(name)}>
              <Image src={modelImage(item.product)} alt="" width={600} height={1200} unoptimized />
              <h3>{name}</h3>
              <span>View all</span>
            </a>
            {name === "Irani" && <button className="category-quick" aria-label="Quick shop Irani"
              onClick={() => change({kind:"look", look:item.look, piece:item.piece})}>
              <Plus size={18} />
            </button>}
          </article>;
        })}
      </div>
    </section>
    <section className="arrivals" id="arrivals" tabIndex={-1} aria-labelledby="arrivals-title">
      <div className="collection-head">
        <h2 id="arrivals-title">{filter === "All" ? <>All <i>Dresses</i></> : filter}</h2>
        <div className="flex flex-wrap gap-6" role="group" aria-label="Filter dresses">
          {filters.map(name => (
            <button key={name} aria-pressed={filter === name} onClick={() => selectCategory(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
        {visible.slice(0, more ? visible.length : 8).map(({product:p, look, piece, lookData}) => {
          const saved = shop.wishlist.includes(p.id);
          const color = shop.selection(p).color;
          const worn = modelImage(p, color);
          return <article className="arrival relative" key={p.id}>
            <button className="arrival-card text-left w-full" onClick={() => change({kind:"look",look,piece})}>
              <span className="product-stage">
                <Image className="product-photo-img" src={dressImage(p, color)} alt="" unoptimized width={800} height={1000} />
                <Image className="product-hover-img" src={worn} alt="" unoptimized width={600} height={1200} />
              </span>
            </button>
            <div className="arrival-meta">
              <span className="label">{lookData.name}</span>
              <div className="arrival-swatches" role="group" aria-label={`Choose color for ${p.name}`}>
                {p.colors.map(c => (
                  <button key={c} type="button" className="arrival-swatch" title={c} aria-label={`${c} color`}
                    aria-pressed={color === c} onClick={() => shop.choose(p, { color: c })}>
                    <i style={{ background: swatches[c] }} />
                  </button>
                ))}
              </div>
            </div>
            <button className="product-caption w-full text-left" onClick={() => change({kind:"look",look,piece})}>
              <span>{p.name}</span><span>{money(p.price)}</span>
            </button>
            <button className="arrival-wish" aria-pressed={saved}
              aria-label={saved ? "Unsave " + p.name : "Wishlist " + p.name} onClick={() => shop.save(p.id)}>
              <Heart size={16} fill={saved ? "currentColor" : "none"}/>
            </button>
          </article>;
        })}
      </div>
      {visible.length > 8 && <button className="secondary mx-auto mt-10 flex!" onClick={() => setMore(!more)}>
        {more ? "Show fewer" : "View all " + visible.length + " dresses"}
      </button>}
    </section>
    <section className="story" id="story" aria-labelledby="story-title">
      <div className="story-content">
        <p className="eyebrow">Our Story</p>
        <h2 id="story-title">The art of <i>everyday</i></h2>
        <p>Effortless silhouettes from SHe THOUGHT, shaped for graceful everyday and festive wear — from golden hour into evening.</p>
        <a href="#top">Explore the runway</a>
      </div>
      <div className="story-media">
        <Image src="/looks/story-sunset.webp" alt="Woman in pale blue embroidered dress with flowing cream dupatta by the sea at sunset" width={1920} height={1080} unoptimized />
      </div>
    </section>
    <footer>
      <a href="#top" className="wordmark" aria-label="SHe THOUGHT home">
        <Image src="/logo.png" alt="SHe THOUGHT" width={780} height={433} className="brand-logo footer-logo" unoptimized />
      </a>
      <nav aria-label="Footer" className="flex gap-6">
        <a href="#categories">Categories</a><a href="#arrivals">Dresses</a><a href="#story">Our Story</a>
        <button onClick={() => change({kind:"Bag"})}>Shopping bag ({shop.count})</button>
      </nav>
      <a href="#top" className="flex items-center gap-2">Back to top <ArrowUp size={15} /></a>
    </footer>
  </>;
}

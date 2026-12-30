"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Heart, LayoutGrid, Menu, Pause, Play, Plus, ShoppingBag } from "lucide-react";
import { MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import { isComingSoon, isSoldOut, looks, money, number, runwayImage, runwayLooks } from "@/data/looks";
import { useRunway } from "@/components/use-runway";
import { useShop } from "@/components/use-shop";
import { Panels, type Panel } from "@/components/panels";
import { Editorial } from "@/components/editorial";

export default function Home() {
  const [panel, setPanel] = useState<Panel | null>(null);
  const shop = useShop();
  const { index, step, go, paused, reduced, setHover, stage, cursor, bar, events, setPaused } = useRunway(panel !== null);
  const active = runwayLooks[index];
  const dress = active.pieces[0];
  const activeColor = shop.selection(dress).color;
  const dressComingSoon = isComingSoon(dress, activeColor);
  const dressSoldOut = isSoldOut(dress, activeColor);

  function browseDresses() {
    document.getElementById("arrivals")?.scrollIntoView();
  }

  function addDress() {
    if (dressComingSoon || dressSoldOut || !shop.selection(dress).size) return openLook(0);
    shop.add([dress]);
    setPanel({ kind: "Bag" });
  }

  useEffect(() => {
    window.dispatchEvent(new Event("favora:mounted"));
    function navigate(e: KeyboardEvent) {
      if (panel || e.altKey || e.metaKey || e.ctrlKey || e.defaultPrevented ||
          !stage.current || stage.current.getBoundingClientRect().bottom <= 0) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        step(e.key === "ArrowLeft" ? -1 : 1);
        if (e.target instanceof Element && e.target.closest(".performer")) stage.current?.focus({ preventScroll: true });
      }
    }
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, [panel, step, stage]);

  function openLook(piece = 0) {
    setHover(false);
    setPanel({ kind: "look", look: looks.indexOf(active), piece });
  }
  function navigateTo(i: number) {
    setPanel(null);
    go(i);
    stage.current?.focus({ preventScroll: true });
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="storefront" id="top">
        <header className="masthead grid grid-cols-[1fr_auto_1fr] items-center">
          <nav className="desktop-nav flex items-center" aria-label="Main">
            <a className="current" aria-current="page" href="#top">Runway</a>
            <a href="#categories">Categories</a>
            <button onClick={browseDresses}>Dresses</button>
          </nav>
          <button className="menu-button" onClick={() => setPanel({ kind: "Menu" })} aria-label="Open menu"><Menu /></button>
          <a className="wordmark" href="#top" onClick={() => go(0)} aria-label="SHe THOUGHT home">
            <Image src="/logo.png" alt="SHe THOUGHT" width={780} height={433} className="brand-logo" priority unoptimized />
          </a>
          <div className="header-actions flex items-center justify-end">
            <button aria-label={`Wishlist (${shop.wishlist.length})`} onClick={() => setPanel({ kind: "Wishlist" })}>
              <Heart /><span>Wishlist</span><b>{shop.wishlist.length}</b>
            </button>
            <button aria-label={`Bag (${shop.count})`} onClick={() => setPanel({ kind: "Bag" })}>
              <ShoppingBag /><span>Bag</span><b>{shop.count}</b>
            </button>
          </div>
        </header>
        <main id="runway" className="relative flex min-h-0 flex-1 flex-col">
          <div className="intro text-center">
            <p className="eyebrow">New Arrivals</p>
            <h1>Try <i>the</i> Look</h1>
          </div>
          <section aria-label="Shop the runway" aria-roledescription="carousel"
            className="runway relative flex min-h-0 flex-1 flex-col"
            onPointerEnter={e => { if (e.pointerType === "mouse") setHover(true); }}
            onPointerLeave={() => setHover(false)}>
            <div className="stage-wrap">
              <div className="stage" ref={stage} tabIndex={0} role="group"
                aria-label="Swipe or use the left and right arrow keys to change looks" {...events}>
                {runwayLooks.map((look, i) => (
                  <div key={look.name} className="performer" data-current={i === index} aria-hidden={i !== index}>
                    <div className="contact" />
                    <button className="model-button" tabIndex={i === index ? 0 : -1}
                      aria-label={`View ${look.name}`} onClick={() => i === index ? openLook() : go(i)}>
                      <Image src={runwayImage(look, shop.selection(look.pieces[0]).color)} alt="" width={600} height={1200} unoptimized draggable={false}
                        loading="eager" fetchPriority={i === 0 ? "high" : "auto"} />
                    </button>
                    {i === index && look.pieces.map((p, n) => (
                      <button key={p.id} className="hotspot" data-low={p.pin.y > 80} aria-label={`Shop ${p.name}`}
                        style={{ left: p.pin.x + "%", top: p.pin.y + "%" }}
                        onClick={() => openLook(n)}>
                        <span><Plus size={14} /></span>
                        <em>{p.name}{p.price != null && <> <strong>{money(p.price)}</strong></>}</em>
                      </button>
                    ))}
                  </div>
                ))}
                <div ref={cursor} className="runway-cursor" aria-hidden="true" />
              </div>
              <button className="arrow previous" aria-label="Previous look" onClick={() => step(-1)}><ArrowLeft /></button>
              <button className="arrow next" aria-label="Next look" onClick={() => step(1)}><ArrowRight /></button>
            </div>
            <div className="console grid items-center">
              <div className="transport flex items-center">
                {!reduced && <button className="play" aria-label={paused ? "Play runway" : "Pause runway"}
                  onClick={() => setPaused(!paused)}>
                  {paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}
                </button>}
                <span>{number(index + 1)}</span>
                <div className="ticks flex items-center" aria-label="Choose a look">
                  {runwayLooks.map((l, i) => <button className="tick" key={l.name} aria-label={`Look ${i + 1}: ${l.name}`}
                    aria-current={i === index ? "true" : undefined} onClick={() => go(i)}>
                    <span className={i < index || (i === index && (paused || reduced)) ? "filled" : ""}>
                      {i === index && <span ref={bar} />}
                    </span>
                  </button>)}
                </div>
                <span className="muted">{number(runwayLooks.length)}</span>
              </div>
              <div className="look-caption text-center">
                <h2 aria-live="polite" aria-atomic="true"><span key={active.name}>{active.name}</span></h2>
                <button className="primary" onClick={() => openLook()}>Shop the dress <ArrowRight size={18} /></button>
                <button className="complete" aria-label={
                  dressComingSoon ? `Pre-book ${dress.name}${dress.price != null ? ` · ${money(dress.price)}` : ""}`
                    : dressSoldOut ? `${dress.name} is sold out`
                      : `Add ${dress.name}${dress.price != null ? ` · ${money(dress.price)}` : ""} to bag`
                } onClick={addDress}>
                  {dressComingSoon ? `Pre-book · ${dress.name}${dress.price != null ? ` · ${money(dress.price)}` : ""}`
                    : dressSoldOut ? `Sold out · ${dress.name}`
                      : <>{dress.name}{dress.price != null ? ` · ${money(dress.price)}` : ""} <Plus size={14} /></>}
                </button>
              </div>
              <button className="all-looks flex items-center justify-self-end" onClick={() => setPanel({ kind: "All dresses" })}>
                <LayoutGrid size={17} /> All dresses
              </button>
            </div>
          </section>
        </main>
      </div>
      <Editorial shop={shop} change={setPanel} />
      <Panels panel={panel} change={setPanel} shop={shop} navigate={navigateTo} />
    </MotionConfig>
  );
}


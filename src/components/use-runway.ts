import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { runwayLooks } from "@/data/looks";

const count = runwayLooks.length;
const wrap = (n: number) => ((n % count) + count) % count;
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
const perspective = 1500;

// Positions live in continuous look units, including across 06 → 01.
function render(stage: HTMLElement, position: number, width: number, mobile: boolean) {
  for (let i = 0; i < count; i++) {
    const actor = stage.children[i] as HTMLElement;
    const k = wrap(i - position + count / 2) - count / 2;
    const d = Math.abs(k);
    const depth = mobile ? Math.max(0, k) : 1 - Math.cos(d * Math.PI / 4);
    const scale = mobile ? Math.pow(.735, k) : 1 / (1 + .57 * depth);
    const x = mobile ? -.19 + .38 * k - .034 * k * k : .375 * Math.sin(k * Math.PI / 5) * (1 + .045 * depth);
    const z = perspective * (1 - 1 / scale);
    const opacity = mobile ? Math.min(1 + k * 1.35, 1 - depth * .18, 3 - d) : 3 - d * 1.07;
    // Perspective origin is the center of the floor. Compensate horizontal
    // displacement for perspective so the side models keep their lanes.
    actor.style.transform = `translate3d(${x * width / scale}px, ${-depth * (mobile ? 11 : 22)}%, ${z}px)`;
    actor.style.opacity = String(clamp(opacity, 0, 1));
    actor.style.zIndex = String(Math.round(scale * 100));
    actor.style.filter = d < .02 ? "none" : `blur(${(d * (mobile ? .85 : 1.23)).toFixed(1)}px)`;
    actor.style.visibility = opacity <= 0 ? "hidden" : "visible";
    actor.style.pointerEvents = opacity < .4 ? "none" : "auto";
  }
}

type Gesture = {
  id: number; x: number; y: number; start: number; last: number;
  time: number; speed: number; moved: boolean;
};

export function useRunway(blocked: boolean) {
  const stage = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [hidden, setHidden] = useState(false);
  const physics = useRef({ pos: 0, target: 0, velocity: 0, selected: 0 });
  const kick = useRef<() => void>(() => {});
  const gesture = useRef<Gesture | null>(null);
  const ignoreClick = useRef(false);
  const remaining = useRef(5000);

  const move = useCallback((destination: number) => {
    const p = physics.current;
    p.selected = p.target = destination;
    remaining.current = 5000;
    if (bar.current) bar.current.style.transform = "scaleX(0)";
    setIndex(wrap(destination));
    kick.current();
  }, []);

  const step = useCallback((delta: number) => move(physics.current.selected + delta), [move]);
  const go = (i: number) => step(wrap(i - index + count / 2) - count / 2);

  useLayoutEffect(() => {
    const el = stage.current!;
    const p = physics.current;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, width = el.clientWidth;
    const draw = () => render(el, p.pos, width, window.innerWidth <= 749);
    function tick(now: number) {
      frame = 0;
      const dt = Math.min((now - last) / 1000, .034) / 3;
      last = now;
      // Critically damped spring, three small steps per frame for slow devices.
      const stiffness = gesture.current?.moved ? 560 : 95;
      for (let n = 0; n < 3; n++) {
        p.velocity += ((p.target - p.pos) * stiffness - 2 * Math.sqrt(stiffness) * p.velocity) * dt;
        p.pos += p.velocity * dt;
      }
      if (media.matches || (Math.abs(p.target - p.pos) < .0005 && Math.abs(p.velocity) < .005)) {
        p.pos = p.target;
        p.velocity = 0;
        el.removeAttribute("data-moving");
      } else frame = requestAnimationFrame(tick);
      draw();
    }
    kick.current = () => {
      if (!frame) {
        last = performance.now();
        el.setAttribute("data-moving", "");
        frame = requestAnimationFrame(tick);
      }
    };
    function motion() {
      setReduced(media.matches);
      if (media.matches) kick.current();
    }
    function visibility() {
      setHidden(document.hidden);
      if (document.hidden) setHover(false);
    }
    function resize() { width = el.clientWidth; draw(); }
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    media.addEventListener("change", motion);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("resize", resize);
    motion();
    visibility();
    draw();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      media.removeEventListener("change", motion);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  const stopped = paused || reduced || blocked || hover || focus || dragging || hidden;
  useEffect(() => {
    const fill = bar.current!;
    if (stopped) return;
    const start = performance.now();
    const duration = remaining.current;
    const animation = fill.animate([
      { transform: `scaleX(${1 - duration / 5000})` }, { transform: "scaleX(1)" },
    ], { duration, fill: "forwards" });
    const timer = window.setTimeout(() => step(1), duration);
    const current = physics.current.selected;
    const state = physics.current;
    return () => {
      clearTimeout(timer);
      if (state.selected === current) {
        remaining.current = Math.max(0, duration - (performance.now() - start));
        fill.style.transform = `scaleX(${1 - remaining.current / 5000})`;
      }
      animation.cancel();
    };
  }, [stopped, index, step]);

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    ignoreClick.current = false;
    gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY, last: e.clientX,
      start: physics.current.selected, time: e.timeStamp, speed: 0, moved: false };
    setDragging(true);
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (cursor.current && e.pointerType === "mouse") {
      const element = cursor.current;
      const bounds = e.currentTarget.getBoundingClientRect();
      element.style.transform = `translate3d(${e.clientX - bounds.left}px, ${e.clientY - bounds.top}px,0)`;
      element.dataset.mode = g?.moved ? "drag" : (e.target as Element).closest(".hotspot") ? "hide" :
        (e.target as Element).closest(".model-button") ? "view" : "drag";
    }
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    if (!g.moved) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - g.y) * 1.2) return;
      g.moved = ignoreClick.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const dt = e.timeStamp - g.time;
    if (dt > 0) g.speed = .4 * g.speed + .6 * (e.clientX - g.last) / dt;
    g.time = e.timeStamp;
    g.last = e.clientX;
    const mobile = window.innerWidth <= 749;
    const unit = e.currentTarget.clientWidth * (mobile ? .56 : .26);
    const limit = mobile ? 1 : 2;
    physics.current.target = g.start - clamp(dx / unit, -limit, limit);
    kick.current();
  }

  function end(e: ReactPointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    setDragging(false);
    if (!g.moved) return;
    const dx = e.clientX - g.x;
    const speed = e.timeStamp - g.time < 100 ? g.speed : 0;
    const mobile = window.innerWidth <= 749;
    const unit = e.currentTarget.clientWidth * (mobile ? .56 : .26);
    let offset = Math.round((-dx - speed * 155) / unit);
    if (!offset && (Math.abs(speed) > .3 || Math.abs(dx) > (mobile ? 30 : 65))) offset = -Math.sign(dx);
    const limit = mobile ? 1 : 2;
    move(g.start + (e.type === "pointercancel" ? 0 : clamp(offset, -limit, limit)));
  }

  return { stage, cursor, bar, index, step, go, paused, reduced, setPaused, setHover,
    events: {
      onFocus: (e: React.FocusEvent) => setFocus(e.target.matches(":focus-visible")),
      onBlur: () => setFocus(false),
      onPointerDown, onPointerMove, onPointerUp: end, onPointerCancel: end,
      onPointerLeave: (e: ReactPointerEvent<HTMLDivElement>) => {
        if (cursor.current) cursor.current.dataset.mode = "hide";
        if (!gesture.current?.moved) end(e);
      },
      onClickCapture: (e: React.MouseEvent) => {
        if (e.detail && ignoreClick.current) { e.stopPropagation(); ignoreClick.current = false; }
      },
    },
  };
}

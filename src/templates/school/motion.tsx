"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

const noopSubscribe = () => () => {};

/** Current calendar year, read on the client only (null during prerender). */
export function useCurrentYear(): number | null {
  return useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => null,
  );
}

/** Fades/slides children in once they enter the viewport. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  from = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "left" | "right" | "zoom";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setOn(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hidden: Record<string, string> = {
    up: "translate3d(0,40px,0)",
    left: "translate3d(-48px,0,0)",
    right: "translate3d(48px,0,0)",
    zoom: "scale(0.92)",
  };
  const style: CSSProperties = {
    opacity: on ? 1 : 0,
    transform: on ? "none" : hidden[from],
    transition: `opacity 0.9s cubic-bezier(0.16,0.84,0.3,1) ${delay}s, transform 0.9s cubic-bezier(0.16,0.84,0.3,1) ${delay}s`,
  };
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/** Counts up to a value the first time it scrolls into view. */
export function CountUp({ value, suffix = "", duration = 1800 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setN(value));
      return () => cancelAnimationFrame(id);
    }
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setN(Math.round(value * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

/** Window scroll position in px, throttled by rAF. */
export function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setY(window.scrollY);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return y;
}

/** Cycles an index on an interval (for hero slideshows / rotating words). */
export function useCycle(total: number, ms = 4200) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (total < 2) return;
    const id = window.setInterval(() => setI((c) => (c + 1) % total), ms);
    return () => window.clearInterval(id);
  }, [total, ms]);
  return i;
}

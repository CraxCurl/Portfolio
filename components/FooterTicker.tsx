"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { conserveMotion } from "./conserve-motion";

export default function FooterTicker({ children }: { children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState<boolean | null>(null);

  useEffect(() => {
    let inView = false;
    const initiallyPaused = conserveMotion();
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      setPaused(current => current ?? initiallyPaused);
      sync();
    });
    observer.observe(viewport.current!);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const Icon = paused ? Play : Pause;
  return (
    <div ref={viewport} className="relative overflow-hidden border-b-4 border-foreground bg-primary py-3 dark:border-ring">
      <button
        disabled={paused === null}
        type="button"
        aria-label={paused ? "Play footer ticker" : "Pause footer ticker"}
        className="absolute inset-y-0 right-0 z-10 grid w-11 cursor-pointer place-items-center bg-foreground text-background focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amber-400 motion-reduce:hidden"
        onClick={() => setPaused(value => !value)}
      >
        <Icon aria-hidden="true" size={16} fill="currentColor" />
      </button>
      <div className="flex w-max animate-pixel-marquee"
        style={{ animationPlayState: visible && !paused ? "running" : "paused" }}>
        {children}
      </div>
    </div>
  );
}

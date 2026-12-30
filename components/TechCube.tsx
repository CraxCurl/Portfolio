"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Landscape, { PixelSun } from "./Landscape";
import Link from "next/link";

const faces = [
  ["TS", "TypeScript", "Next.js · React", "#60a5fa"],
  ["Py", "Python", "FastAPI · PyTorch", "#facc15"],
  ["JS", "JavaScript", "Node.js · Socket.IO", "#4ade80"],
  ["IoT", "Hardware", "ESP32 · GPS", "#f472b6"],
];

const arrowStyle = "grid size-10 shrink-0 cursor-pointer place-items-center border-2 border-foreground bg-card shadow-[2px_2px_0_var(--foreground)] hover:bg-muted active:translate-y-0.5 active:shadow-none";

export default function TechCube() {
  const [turn, setTurn] = useState(0);
  const start = useRef<number | null>(null);
  const [drag, setDrag] = useState(0);
  const [, name, tools] = faces[((turn % 4) + 4) % 4];
  return (
    <div className="mx-auto w-full max-w-md text-center xl:max-w-none">
      <div className="relative isolate overflow-hidden border-2 border-foreground bg-[#aae1f6] dark:bg-card">
        <PixelSun />
        <div className="absolute inset-x-0 bottom-0 -z-10">
          <Landscape name="home" />
        </div>
        <svg aria-hidden="true" viewBox="0 0 64 8" shapeRendering="crispEdges"
          className="absolute bottom-3 left-1/2 -z-10 w-32 -translate-x-1/2 fill-black/35">
          <path d="M0 3h6V2h8V1h36v1h8v1h6v2h-6v1h-8v1H14V6H6V5H0Z" />
        </svg>
        <div
          aria-hidden="true"
          className="relative grid h-52 pb-8 cursor-grab touch-pan-y place-items-center select-none [perspective:550px] active:cursor-grabbing"
          onPointerDown={event => {
            if (!event.isPrimary || event.button !== 0) return;
            start.current = event.clientX;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={event => {
            if (start.current === null || !event.isPrimary) return;
            setDrag(Math.max(-90, Math.min(90, event.clientX - start.current)));
          }}
          onPointerUp={event => {
            if (start.current === null || !event.isPrimary) return;
            const distance = event.clientX - start.current;
            if (Math.abs(distance) > 28) setTurn(value => value - Math.sign(distance));
          }}
          onLostPointerCapture={() => {
            start.current = null;
            setDrag(0);
          }}
        >
          <div className="relative size-24 transition-transform duration-500 motion-reduce:transition-none"
            style={{ transitionDuration: drag ? "0ms" : undefined, transformStyle: "preserve-3d", transform: `rotateX(-20deg) rotateY(${-24 - turn * 90 + drag}deg)` }}>
            {faces.map(([symbol, , , color], i) => (
              <span key={symbol} className="absolute inset-0 grid place-items-center border-4 border-slate-950 dark:border-background dark:text-background text-2xl text-slate-950 shadow-[inset_-6px_-6px_0_#0002,inset_6px_6px_0_#fff5]"
                style={{ backgroundColor: `light-dark(${color}, var(--${i % 2 ? "secondary" : "primary"}))`, transform: `rotateY(${90 * i}deg) translateZ(3rem)` }}>
                {symbol}
              </span>
            ))}
            <span className="absolute inset-0 grid place-items-center border-4 border-slate-950 bg-slate-200 text-slate-900 dark:border-background dark:bg-foreground dark:text-background [transform:rotateX(90deg)_translateZ(3rem)]">&lt;/&gt;</span>
          </div>
        </div>
      </div>
      <div className="mt-5 flex min-h-16 items-center sm:min-h-11 justify-between gap-2">
        <button type="button" aria-label="Previous technology" className={arrowStyle} onClick={() => setTurn(turn - 1)}>
          <ChevronLeft />
        </button>
        <div aria-live="polite" aria-atomic="true" className="text-[10px] leading-6">
          {name}
          <div className="font-mono text-sm text-balance text-muted-foreground">{tools}</div>
        </div>
        <button type="button" aria-label="Next technology" className={arrowStyle} onClick={() => setTurn(turn + 1)}>
          <ChevronRight />
        </button>
      </div>
      <Link href="/arsenal" className="mt-4 inline-block text-[9px] text-primary hover:underline">Explore all skills →</Link>
    </div>
  );
}

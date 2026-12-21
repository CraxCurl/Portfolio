"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const faces = [
  ["TS", "TypeScript", "Next.js · React", "#60a5fa"],
  ["Py", "Python", "FastAPI · PyTorch", "#facc15"],
  ["JS", "JavaScript", "Node.js · Socket.IO", "#4ade80"],
  ["IoT", "Hardware", "ESP32 · GPS", "#f472b6"],
];

export default function TechCube() {
  const [turn, setTurn] = useState(0);
  const start = useRef<number | null>(null);
  const [drag, setDrag] = useState(0);
  const [, name, tools] = faces[((turn % 4) + 4) % 4];
  return (
    <div className="text-center">
      <div className="flex items-center justify-between">
        <button aria-label="Previous technology" className="cursor-pointer p-2 hover:text-primary" onClick={() => setTurn(turn - 1)}>
          <ChevronLeft />
        </button>
        <div
          aria-hidden="true"
          className="relative grid h-48 flex-1 cursor-grab touch-pan-y place-items-center select-none [perspective:550px] active:cursor-grabbing"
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
          <div className="absolute bottom-1 h-4 w-28 rounded-[50%] bg-slate-950/20 blur-sm dark:blur-none dark:bg-background" />
          <div className="relative size-24 transition-transform duration-500 motion-reduce:transition-none"
            style={{ transitionDuration: drag ? "0ms" : undefined, transformStyle: "preserve-3d", transform: `rotateX(-22deg) rotateY(${-28 - turn * 90 + drag}deg)` }}>
            {faces.map(([symbol, , , color], i) => (
              <span key={symbol} className="absolute inset-0 grid place-items-center border-4 border-slate-950 dark:border-background dark:text-background text-2xl text-slate-950 shadow-[inset_-6px_-6px_0_#0002,inset_6px_6px_0_#fff5]"
                style={{ backgroundColor: `light-dark(${color}, var(--${i % 2 ? "secondary" : "primary"}))`, transform: `rotateY(${90 * i}deg) translateZ(3rem)` }}>
                {symbol}
              </span>
            ))}
            <span className="absolute inset-0 grid place-items-center border-4 border-slate-950 bg-slate-200 text-slate-900 dark:border-background dark:bg-foreground dark:text-background [transform:rotateX(90deg)_translateZ(3rem)]">&lt;/&gt;</span>
          </div>
        </div>
        <button aria-label="Next technology" className="cursor-pointer p-2 hover:text-primary" onClick={() => setTurn(turn + 1)}>
          <ChevronRight />
        </button>
      </div>
      <div aria-live="polite" className="text-[10px] leading-6">
        {name}
        <div className="font-mono text-sm text-muted-foreground">{tools}</div>
      </div>
      <Link href="/arsenal" className="mt-4 inline-block text-[9px] text-primary hover:underline">Explore all skills →</Link>
    </div>
  );
}

"use client";

import { useState } from "react";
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
  const [, name, tools] = faces[((turn % 4) + 4) % 4];
  return (
    <div className="text-center">
      <div className="flex items-center justify-between">
        <button aria-label="Previous technology" className="cursor-pointer p-2 hover:text-primary" onClick={() => setTurn(turn - 1)}>
          <ChevronLeft />
        </button>
        <div aria-hidden="true" className="grid h-48 place-items-center [perspective:550px]">
          <div className="relative size-24 transition-transform duration-500 motion-reduce:transition-none"
            style={{ transformStyle: "preserve-3d", transform: `rotateX(-22deg) rotateY(${-28 - turn * 90}deg)` }}>
            {faces.map(([symbol, , , color], i) => (
              <span key={symbol} className="absolute inset-0 grid place-items-center border-4 border-slate-950 text-2xl text-slate-950 shadow-[inset_-6px_-6px_0_#0002,inset_6px_6px_0_#fff5]"
                style={{ backgroundColor: color, transform: `rotateY(${90 * i}deg) translateZ(3rem)` }}>
                {symbol}
              </span>
            ))}
            <span className="absolute inset-0 grid place-items-center border-4 border-slate-950 bg-slate-200 text-slate-900 [transform:rotateX(90deg)_translateZ(3rem)]">&lt;/&gt;</span>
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

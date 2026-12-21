"use client";

import { useEffect, useRef, useState } from "react";
import { drawBuilder, plans, workTime } from "./builder-art";

const stops = [.24, .78, .52, .18, .71, .36];
const preference = "portfolio-builder";

export default function Builder() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      let saved = null;
      try { saved = localStorage.getItem(preference); } catch {}
      setEnabled(!motion.matches && saved !== "off");
    }
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const surface = canvas.current;
    const ctx = surface?.getContext("2d");
    if (!enabled || !surface || !ctx) return;

    let scale = 2;
    let width = 0;
    let x = 0;
    let direction = 1;
    let destination = 0;
    let job = 0;
    let walking = true;
    let elapsed = 0;
    let distance = 0;
    let clock = 0;
    let previous = 0;
    let request = 0;

    function resize() {
      const oldWidth = width;
      width = document.documentElement.clientWidth;
      scale = surface!.clientWidth / surface!.width;
      x = oldWidth ? x * width / oldWidth : width * .09;
      x = Math.max(16 * scale, Math.min(width - 16 * scale, x));
      destination = width * stops[job % stops.length];
      if (walking) direction = destination >= x ? 1 : -1;
    }

    const frame = (now: number) => {
      request = requestAnimationFrame(frame);
      if (now - previous < 1000 / 30) return;
      const dt = Math.min((now - previous) / 1000, .08);
      previous = now;
      clock += dt;
      const plan = plans[job % plans.length];

      if (walking) {
        const travel = Math.min(Math.abs(destination - x), 62 * scale * dt);
        x += direction * travel;
        distance += travel / scale;
        if (Math.abs(x - destination) < .1) {
          walking = false;
          direction = x < width / 2 ? 1 : -1;
        }
      } else {
        elapsed += dt;
        if (elapsed >= workTime(plan)) {
          walking = true;
          elapsed = 0;
          job++;
          resize();
        }
      }

      const left = Math.round(x - 64 * scale);
      surface.style.transform = `translate3d(${left}px,0,0)`;
      ctx.clearRect(0, 0, 128, 56);
      ctx.save();
      ctx.translate(64, 53);
      ctx.scale(direction, 1);
      drawBuilder(ctx, plan, elapsed, distance * Math.PI / 11, walking, clock);
      ctx.restore();
    };

    resize();
    window.addEventListener("resize", resize);
    request = requestAnimationFrame(frame);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(request);
    };
  }, [enabled]);

  return (
    <>
      {enabled && (
        <canvas ref={canvas} width={128} height={56} aria-hidden="true"
          className="pixelated pointer-events-none fixed bottom-[env(safe-area-inset-bottom)] left-0 z-[105] h-[84px] w-[192px] select-none sm:h-[112px] sm:w-[256px]" />
      )}
      <button type="button" aria-pressed={enabled}
        className="retro cursor-pointer py-2 text-[9px] text-muted-foreground uppercase hover:text-primary"
        onClick={() => {
          try { localStorage.setItem(preference, enabled ? "off" : "on"); } catch {}
          setEnabled(!enabled);
        }}>
        Builder {enabled ? "ON" : "OFF"}
      </button>
    </>
  );
}

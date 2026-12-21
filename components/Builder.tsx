"use client";

import { useEffect, useRef, useState } from "react";
import { drawBuilder, plans, workTime } from "./builder-art";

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

    let scale = 1;
    let span = 0;
    let progress = 0;
    let job = 0;
    let elapsed = 0;
    let distance = 0;
    let previous = 0;
    let request = 0;

    const resize = () => {
      scale = surface.clientWidth / surface.width;
      // Leave room for half the head at each end. Progress survives resizing.
      span = Math.max(1, document.documentElement.clientWidth - 14 * scale);
    };

    const frame = (now: number) => {
      request = requestAnimationFrame(frame);
      if (previous && now - previous < 1000 / 30) return;
      const dt = previous ? Math.min((now - previous) / 1000, .08) : 0;
      previous = now;
      const plan = plans[job % plans.length];
      const heading = job % 2 === 0 ? 1 : -1;

      if (progress < 1) {
        const next = Math.min(1, progress + 82 * scale * dt / span);
        distance += (next - progress) * span / scale;
        progress = next;
      } else {
        elapsed += dt;
        if (elapsed >= workTime(plan)) {
          progress = 0;
          distance = 0;
          elapsed = 0;
          job++;
          return;
        }
      }

      // At the edge, face back into the viewport to place and mine the blocks.
      const walking = progress < 1;
      const direction = walking ? heading : -heading;
      const x = 7 * scale + span * (heading === 1 ? progress : 1 - progress);
      const edgeDistance = Math.min(progress, 1 - progress) * span / scale;
      const stride = Math.sin(distance * Math.PI / 11) * Math.min(1, edgeDistance / 8);
      const left = x - 64 * scale;
      surface.style.transform = `translate3d(${left}px,0,0)`;
      ctx.clearRect(0, 0, 128, 56);
      ctx.save();
      ctx.translate(64, 53);
      ctx.scale(direction, 1);
      drawBuilder(ctx, plan, elapsed, stride, walking);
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
          className="pixelated pointer-events-none fixed bottom-[env(safe-area-inset-bottom)] left-0 z-[105] h-[63px] w-[144px] select-none sm:h-[84px] sm:w-[192px]" />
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

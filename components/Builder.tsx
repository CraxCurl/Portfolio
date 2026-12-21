"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { drawBuilder, plans, workTime } from "./builder-art";
import { setStevePreference, useStevePreference } from "./steve-preference";

export default function Builder() {
  const preference = useStevePreference();
  const label = "retro cursor-pointer py-2 text-[9px] text-muted-foreground uppercase hover:text-primary";
  if (preference === "binned") {
    return <Link href="/contact#steve" className={label}>Steve is away 😢 · Contact</Link>;
  }
  const enabled = preference === "on";
  return (
    <>
      {enabled && <WalkingSteve />}
      <button type="button" aria-pressed={enabled} className={label}
        onClick={() => setStevePreference(enabled ? "off" : "on")}>
        Builder {enabled ? "ON" : "OFF"}
      </button>
    </>
  );
}

function WalkingSteve() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const handle = useRef<HTMLButtonElement>(null);
  const bin = useRef<HTMLDivElement>(null);
  const grab = useRef<{ id: number; x: number; y: number } | null>(null);
  const [held, setHeld] = useState(false);
  const [over, setOver] = useState(false);

  function cancel() {
    grab.current = null;
    if (handle.current) handle.current.style.translate = "";
    setHeld(false);
    setOver(false);
  }

  useEffect(() => {
    if (!held) return;
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") cancel();
      if (event.key === "Delete" && grab.current?.id === -1) {
        event.preventDefault();
        setStevePreference("binned");
      }
    }
    window.addEventListener("keydown", keydown);
    window.addEventListener("blur", cancel);
    window.addEventListener("resize", cancel);
    return () => {
      window.removeEventListener("keydown", keydown);
      window.removeEventListener("blur", cancel);
      window.removeEventListener("resize", cancel);
    };
  }, [held]);

  function nearBin(event: PointerEvent<HTMLButtonElement>) {
    const bounds = bin.current?.getBoundingClientRect();
    if (!bounds) return false;
    const { clientX: x, clientY: y } = event;
    return x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom;
  }

  useEffect(() => {
    const surface = canvas.current;
    const ctx = surface?.getContext("2d");
    const button = handle.current;
    if (!button || !surface || !ctx) return;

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
      if (grab.current) {
        // Keep the construction site out of the dragged sprite.
        ctx.clearRect(0, 0, 128, 56);
        ctx.save();
        ctx.translate(64, 53);
        ctx.scale(job % 2 === 0 ? 1 : -1, 1);
        drawBuilder(ctx, plan, 0, .45, true);
        ctx.restore();
        return;
      }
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
      button.style.transform = `translate3d(${x}px,0,0) translateX(-50%)`;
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
  }, []);

  return (
    <>
      {held && (
        <div aria-hidden="true" className="fixed inset-0 z-[104] cursor-grabbing touch-none bg-black/20 backdrop-blur-sm">
          <div ref={bin}
            className="absolute bottom-[max(6rem,20vh)] left-1/2 grid size-24 -translate-x-1/2 place-items-center">
            <div className={`grid size-16 place-items-center border-4 border-foreground shadow-[4px_4px_var(--foreground)] transition-transform ${over ? "scale-110 bg-red-700 text-white" : "bg-card text-foreground"}`}>
              <Trash2 size={32} strokeWidth={2.5} />
            </div>
            <span className="retro absolute top-full w-max bg-card p-2 text-[9px] text-foreground">
              {over ? "Release 😢" : "Drop here to hide Steve"}
            </span>
          </div>
        </div>
      )}
      <button
        ref={handle}
        type="button"
        aria-label="Grab Steve. Press Enter then Delete to hide, or Escape to cancel."
        aria-pressed={held}
        title="Drag Steve to the bin"
        className="fixed bottom-[env(safe-area-inset-bottom)] left-0 z-[105] h-[54px] w-9 cursor-grab touch-none select-none active:cursor-grabbing sm:h-[70px]"
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0 || grab.current) return;
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          grab.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          setHeld(true);
        }}
        onPointerMove={event => {
          const start = grab.current;
          if (!start || start.id !== event.pointerId) return;
          event.currentTarget.style.translate = `${event.clientX - start.x}px ${event.clientY - start.y}px`;
          setOver(nearBin(event));
        }}
        onPointerUp={event => {
          if (grab.current?.id !== event.pointerId) return;
          if (nearBin(event)) setStevePreference("binned");
          else cancel();
        }}
        onLostPointerCapture={cancel}
        onPointerCancel={cancel}
        onBlur={cancel}
        onClick={event => {
          if (event.detail !== 0) return;
          if (held) return cancel();
          grab.current = { id: -1, x: 0, y: 0 };
          setHeld(true);
        }}
      >
        <canvas ref={canvas} width={128} height={56} aria-hidden="true"
          className="pixelated pointer-events-none absolute bottom-0 left-1/2 h-[63px] w-[144px] max-w-none -translate-x-1/2 sm:h-[84px] sm:w-[192px]" />
      </button>
    </>
  );
}

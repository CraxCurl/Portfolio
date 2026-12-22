"use client";

import { conserveMotion } from "./conserve-motion";
import FlowerHeart, { type Origin } from "./FlowerHeart";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { drawBuilder, drawReturn, plans, returnDuration, workTime } from "./builder-art";
import { bridgeDuration, bridgePose, drawBridge, drawFlowers, giftDuration, giftPose, activityDeck, drawExtra, drawFireflies, extraPose, type Activity } from "./builder-routines";
import { setStevePreference, useStevePreference } from "./steve-preference";

type MotionMode = "reduced" | "economy" | "normal";

export default function Builder() {
  const preference = useStevePreference();
  const [mode, setMode] = useState<MotionMode>("reduced");
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const conserve = conserveMotion();
    const sync = () => setMode(motion.matches ? "reduced" : conserve ? "economy" : "normal");
    motion.addEventListener("change", sync);
    sync();
    return () => motion.removeEventListener("change", sync);
  }, []);
  const label = "retro cursor-pointer py-2 text-[9px] text-muted-foreground uppercase hover:text-primary";
  if (!preference) return null;
  if (preference === "binned") {
    return <Link href="/contact#steve" className={label}>Steve is away 😢 · Contact</Link>;
  }
  const enabled = preference === "on" || preference === "returning";
  return (
    <>
      {preference === "returning" && mode === "normal" ? <ReturningSteve /> : enabled && <WalkingSteve mode={mode} />}
      <button type="button" aria-pressed={enabled} className={label}
        onClick={() => setStevePreference(enabled ? "off" : "on")}>
        Builder {enabled ? "ON" : "OFF"}
      </button>
    </>
  );
}

function ReturningSteve() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) {
      setStevePreference("on");
      return;
    }
    let start: number | undefined;
    let request: number;
    const frame = (now: number) => {
      start ??= now;
      const seconds = (now - start) / 1000;
      if (seconds >= returnDuration) {
        setStevePreference("on");
        return;
      }
      ctx.clearRect(0, 0, 128, 112);
      drawReturn(ctx, seconds);
      request = requestAnimationFrame(frame);
    };
    request = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(request);
  }, []);

  return (
    <canvas ref={canvas} width={128} height={112} aria-hidden="true"
      className="pixelated pointer-events-none fixed bottom-[env(safe-area-inset-bottom)] left-0 z-[105] h-[126px] w-[144px] sm:h-[168px] sm:w-[192px]" />
  );
}

type Placement = { x: number; footerY?: number; roaming?: boolean };
const restingSpot: Placement = { x: 0 };

function WalkingSteve({ mode }: { mode: MotionMode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [heart, setHeart] = useState<Origin | null>(null);
  const handle = useRef<HTMLButtonElement>(null);
  const bin = useRef<HTMLDivElement>(null);
  const grab = useRef<{ id: number; x: number; y: number; offset?: number } | null>(null);
  const [placement, setSpot] = useState<Placement | null>(null);
  // On constrained devices wait for a deliberate drag before running the loop.
  const staticMode = mode === "reduced" || (mode === "economy" && !placement);
  const spot = placement ?? (staticMode ? restingSpot : null);
  const resting = !!spot && (staticMode || !spot.roaming);
  const releaseBottom = useRef<number | null>(null);
  const fall = useRef<Animation | null>(null);
  const [held, setHeld] = useState(false);
  const [over, setOver] = useState(false);

  function drop(event: PointerEvent<HTMLButtonElement>) {
    const start = grab.current;
    if (!start || start.id !== event.pointerId) return;
    if (nearBin(event)) {
      setStevePreference("binned");
      return;
    }
    const button = event.currentTarget;
    const footer = button.closest("footer");
    const { clientX: x, clientY: y } = event;
    if (Math.hypot(x - start.x, y - start.y) <= 4) {
      if (placement && resting && !staticMode) setSpot({ ...placement, roaming: true });
      cancel();
      return;
    }

    // Use the release coordinates even if the last pointermove was coalesced.
    button.style.translate = `${x - start.x}px ${y - start.y + (start.offset ?? 0)}px`;
    const rect = button.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const bounds = footer?.getBoundingClientRect();
    const atEdge = y >= window.innerHeight - button.offsetHeight;
    if (!atEdge && footer && bounds && y >= bounds.top && y <= bounds.bottom) {
      setSpot({
        x: (center - bounds.left - footer.clientLeft) / footer.clientWidth,
        footerY: (rect.top + rect.height / 2 - bounds.top - footer.clientTop) / footer.clientHeight,
      });
    } else {
      releaseBottom.current = rect.bottom;
      setSpot({ x: center / document.documentElement.clientWidth });
    }
    setHeart(null);
    cancel();
  }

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

  useEffect(() => {
    if (!placement || placement.roaming || staticMode || held) return;
    const landing = fall.current;
    // Include the remaining fall without relying on a finish event to wake Steve.
    const duration = Number(landing?.effect?.getComputedTiming().endTime ?? 0);
    const remaining = Math.max(0, duration - Number(landing?.currentTime ?? 0));
    const timer = window.setTimeout(() => {
      if (!grab.current) {
        setSpot(current => current && current === placement ? { ...current, roaming: true } : current);
      }
    }, 3000 + remaining);
    return () => window.clearTimeout(timer);
  }, [placement, staticMode, held]);

  function nearBin(event: PointerEvent<HTMLButtonElement>) {
    const bounds = bin.current?.getBoundingClientRect();
    if (!bounds) return false;
    const { clientX: x, clientY: y } = event;
    return x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom;
  }

  useLayoutEffect(() => {
    const surface = canvas.current;
    const ctx = surface?.getContext("2d");
    const button = handle.current;
    if (!button || !surface || !ctx) return;

    if (spot && resting) {
      button.style.transform = spot.footerY === undefined ? "translateX(-50%)" : "translate(-50%, -50%)";
      surface.style.transform = "";

      const from = releaseBottom.current;
      releaseBottom.current = null;
      const distance = from === null ? 0 : button.getBoundingClientRect().bottom - from;
      const animate = !staticMode && distance > 10;
      const paint = (airborne: boolean) => {
        ctx.clearRect(0, 0, surface.width, surface.height);
        ctx.save();
        ctx.translate(128, 77);
        ctx.scale(spot.x > .5 ? -1 : 1, 1);
        drawBuilder(ctx, plans[0], 0, 0, true, airborne);
        ctx.restore();
      };
      paint(animate);
      if (animate) {
        const bounce = Math.min(12, distance * .07);
        const animation = button.animate([
          { translate: `0 -${distance}px`, easing: "cubic-bezier(.33,0,.67,.33)" },
          { translate: "0 0", offset: .75, easing: "ease-out" },
          { translate: `0 -${bounce}px`, offset: .875, easing: "ease-in" },
          { translate: "0 0" },
        ], { duration: Math.min(850, 32 * Math.sqrt(distance)) });
        fall.current = animation;
        animation.onfinish = () => paint(false);
      }
      return () => {
        fall.current?.cancel();
        fall.current = null;
      };
    }

    const inFooter = spot?.footerY !== undefined;
    const drawActivity = activityDeck();
    let next: Activity = "build";
    let clock = 0;
    let scale = 1;
    let span = 0;
    let phase: Activity | "walk" = "build";
    let start = 0;
    let end = 0;
    let heading = 1;
    let direction = 1;
    let lift = 0;
    let job = Math.floor(Math.random() * plans.length);
    let elapsed = 0;
    let previous = 0;
    let request = 0;

    const resize = () => {
      scale = surface.clientWidth / surface.width;
      const nextSpan = Math.max(1, document.documentElement.clientWidth / scale - 14);
      const remaining = end - start;
      start = span ? start * nextSpan / span : 0;
      span = nextSpan;
      end = Math.max(0, Math.min(span, start + remaining));
    };

    function nextStop() {
      if (start >= span) heading = -1;
      if (start <= 0) heading = 1;
      // Even steps prevent a tiny final bridge against the screen edge.
      const room = heading === 1 ? span - start : start;
      end = room <= 96 ? (heading === 1 ? span : 0) : start + heading * room / Math.ceil(room / 96);
    }

    const frame = (now: number) => {
      request = requestAnimationFrame(frame);
      if (previous && now - previous < 1000 / (mode === "economy" ? 15 : 30)) return;
      const dt = previous ? Math.min((now - previous) / 1000, .08) : 0;
      previous = now;
      const plan = plans[job % plans.length];
      if (grab.current) {
        // Keep the construction site out of the dragged sprite.
        ctx.clearRect(0, 0, surface.width, surface.height);
        ctx.save();
        ctx.translate(128, 77 - lift);
        ctx.scale(direction, 1);
        drawBuilder(ctx, plan, 0, .45, true);
        ctx.restore();
        return;
      }

      elapsed += dt;
      clock += dt;
      const length = Math.abs(end - start);
      const duration = { build: workTime(plan), bridge: bridgeDuration,
        flowers: giftDuration, fish: 5.8, juggle: 5, kite: 6, walk: length / 82 }[phase];
      if (elapsed >= duration) {
        elapsed = 0;
        if (phase === "walk") {
          start = end;
          phase = next;
        } else {
          if (phase === "bridge") start = end;
          next = drawActivity();
          if (next === "build") {
            job = (job + 1 + Math.floor(Math.random() * (plans.length - 1))) % plans.length;
          }
          nextStop();
          phase = next === "bridge" ? "bridge" : "walk";
        }
        return;
      }

      const bridge = phase === "bridge" ? bridgePose(elapsed) : null;
      const progress = bridge?.crossing ?? (phase === "walk" ? elapsed / duration : 0);
      const position = start + (end - start) * progress;
      direction = heading;
      if (bridge?.crossing === 1) direction = -heading;
      if (phase !== "walk" && phase !== "bridge") {
        if (position < 55) direction = 1;
        else if (span - position < 55) direction = -1;
      }

      const x = (7 + position) * scale;
      const stride = Math.sin(progress * Math.PI * 8) * Math.min(1, position / 8, (span - position) / 8);
      // Keep the entire grab target reachable even when Steve is flush left.
      const center = Math.min((span + 14) * scale - 22, Math.max(22, x));
      lift = bridge?.height ?? 0;
      const rise = lift * scale;
      button.style.transform = `translate3d(${center}px,${-rise}px,0) translate(-50%, ${inFooter ? "-50%" : "0"})`;
      surface.style.transform = `translate(${x - center}px, ${rise}px)`;
      ctx.clearRect(0, 0, surface.width, surface.height);
      ctx.save();
      ctx.translate(128, 77);
      if (bridge) {
        ctx.save();
        ctx.scale(heading, 1);
        ctx.translate(-Math.round(length * progress), 0);
        drawBridge(ctx, elapsed, length);
        ctx.restore();
      }
      ctx.scale(direction, 1);
      ctx.translate(0, -lift);
      const gesture = phase === "flowers" ? giftPose(elapsed) : bridge?.gesture ?? extraPose(phase, elapsed);
      if (phase === "build") drawBuilder(ctx, plan, elapsed, 0, false);
      else drawBuilder(ctx, plan, 0, stride, true, false, gesture);
      drawExtra(ctx, phase, elapsed);
      if (document.documentElement.classList.contains("dark")) drawFireflies(ctx, clock);
      if (phase === "flowers") {
        drawFlowers(ctx, elapsed);
        // Trigger once as the hand reaches full extension.
        if (elapsed >= 3 && elapsed - dt < 3) {
          const hand = giftPose(elapsed);
          const ground = surface.getBoundingClientRect().bottom - 3 * scale;
          setHeart({ x: x + direction * (hand.x + 1) * scale, y: ground + (hand.y - 12) * scale });
        }
      }
      ctx.restore();
    };

    resize();
    if (spot) {
      // Convert the clamped drop center back to the walking animation's canvas units.
      const width = document.documentElement.clientWidth;
      const center = Math.max(22, Math.min(width - 22, spot.x * width));
      start = center / scale - 7;
      heading = spot.x > .5 ? -1 : 1;
      nextStop();
      phase = "walk";
    }
    window.addEventListener("resize", resize);
    frame(performance.now());
    const observer = inFooter ? new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        cancelAnimationFrame(request);
        request = 0;
      } else if (!request) {
        previous = 0;
        request = requestAnimationFrame(frame);
      }
    }) : null;
    observer?.observe(button);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(request);
    };
  }, [spot, resting, staticMode, mode]);

  return (
    <>
      {heart && <FlowerHeart origin={heart} />}
      {held && (
        <div aria-hidden="true" className="fixed inset-0 z-[104] cursor-grabbing touch-none bg-black/15 backdrop-blur-sm">
          <div ref={bin}
            className="absolute top-[max(1rem,env(safe-area-inset-top))] left-1/2 grid size-24 -translate-x-1/2 place-items-center">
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
        title={resting && !staticMode ? "Drag to move or tap to resume walking" : "Drag Steve to the bottom, footer or bin"}
        style={spot ? {
          left: resting ? `clamp(22px, ${spot.x * 100}%, 100% - 22px)` : 0,
          top: spot.footerY === undefined ? undefined : `clamp(35px, ${spot.footerY * 100}%, 100% - 35px)`,
        } : undefined}
        className={`${spot?.footerY !== undefined ? "absolute" : "fixed bottom-[env(safe-area-inset-bottom)] left-0"} ${resting ? "overflow-clip" : ""} z-[105] h-[54px] w-11 cursor-grab touch-none select-none active:cursor-grabbing sm:h-[70px]`}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0 || grab.current) return;
          event.preventDefault();
          let offset = 0;
          if (fall.current?.playState === "running") {
            const top = event.currentTarget.getBoundingClientRect().top;
            fall.current.finish();
            offset = top - event.currentTarget.getBoundingClientRect().top;
            event.currentTarget.style.translate = `0 ${offset}px`;
          }
          event.currentTarget.setPointerCapture(event.pointerId);
          grab.current = { id: event.pointerId, x: event.clientX, y: event.clientY, offset };
          setHeld(true);
        }}
        onPointerMove={event => {
          const start = grab.current;
          if (!start || start.id !== event.pointerId) return;
          event.currentTarget.style.translate = `${event.clientX - start.x}px ${event.clientY - start.y + (start.offset ?? 0)}px`;
          setOver(nearBin(event));
        }}
        onPointerUp={drop}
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
        <canvas ref={canvas} width={256} height={80} aria-hidden="true"
          className="pixelated pointer-events-none absolute bottom-0 left-1/2 h-[90px] w-[288px] max-w-none -translate-x-1/2 sm:h-[120px] sm:w-[384px]" />
      </button>
    </>
  );
}

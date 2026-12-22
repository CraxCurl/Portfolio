import { useEffect, useRef } from "react";

export type Origin = { x: number; y: number };

function PixelHeart() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 10" shapeRendering="crispEdges" className="pointer-events-none w-full">
      <path fill="#871436" d="M1 0h4v1h2V0h4v1h1v4h-1v1h-1v1H9v1H8v1H7v1H5V9H4V8H3V7H2V6H1V5H0V1h1Z" />
      <path fill="currentColor" d="M2 1h2v1h4V1h2v1h1v3H9v1H8v1H7v1H5V7H4V6H3V5H1V2h1Z" />
      <path fill="#fff" d="M2 2h2v1H2Z" />
    </svg>
  );
}

export default function FlowerHeart({ origin }: { origin: Origin }) {
  const button = useRef<HTMLButtonElement>(null);
  const pieces = useRef<HTMLDivElement>(null);
  const flight = useRef<Animation | null>(null);

  useEffect(() => {
    const target = button.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { x, y } = origin;
    const sway = Math.max(0, Math.min(30, x - 22, innerWidth - x - 22));
    const frames = Array.from({ length: 41 }, (_, i) => {
      const t = i / 40;
      const left = x + (reduced ? 0 : sway * Math.sin(t * 4 * Math.PI));
      const top = reduced ? y - 15 : y - (y + 16) * t;
      return {
        transform: `translate3d(${left - 24}px,${top - 24}px,0)`,
        opacity: Math.min(1, t * 25, (1 - t) * 14),
      };
    });
    target.hidden = false;
    const animation = target.animate(frames, { duration: reduced ? 4000 : 11000 });
    flight.current = animation;
    animation.onfinish = () => { target.hidden = true; };
    return () => animation.cancel();
  }, [origin]);

  function pop() {
    const target = button.current!;
    if (target.hidden) return;
    const { left, top } = target.getBoundingClientRect();
    target.hidden = true;
    flight.current?.cancel();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    Array.from(pieces.current!.children).forEach((piece, i) => {
      const angle = i * Math.PI / 6;
      const radius = reduced ? 16 : (i % 2 ? 54 : 86);
      const dx = Math.cos(angle) * radius;
      const dy = Math.sin(angle) * radius;
      const at = (t: number, fall: number) =>
        `translate3d(${left + 18 + dx * t}px,${top + 19 + dy * t + fall}px,0)`;
      piece.animate([
        { transform: at(reduced ? 1 : 0, 0), opacity: 1 },
        { transform: at(.85, 0), opacity: 1, offset: .48 },
        { transform: at(1, reduced ? 0 : 38), opacity: 0 },
      ], { duration: 740 + (i % 3) * 95, easing: "ease-out" });
    });
  }

  return (
    <>
      <button ref={button} type="button" aria-label="Pop the pixel heart"
        className="fixed top-0 left-0 z-[106] size-12 cursor-pointer touch-manipulation p-3 text-[#ff3865] opacity-0"
        onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId);
          flight.current?.pause();
        }}
        onPointerUp={() => flight.current?.play()}
        onPointerCancel={() => flight.current?.play()}
        onFocus={() => flight.current?.pause()}
        onBlur={event => { if (!event.currentTarget.hidden) flight.current?.play(); }}
        onClick={pop}>
        <PixelHeart />
      </button>
      <div ref={pieces} aria-hidden="true" className="pointer-events-none">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="fixed top-0 left-0 z-[106] w-3 opacity-0"
            style={{ color: ["#ff3865", "#ff82af", "#ff6549"][i % 3] }}>
            <PixelHeart />
          </span>
        ))}
      </div>
    </>
  );
}

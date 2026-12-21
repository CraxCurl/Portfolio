import type { Gesture } from "./builder-art";

export const giftDuration = 5;
export const bridgeDuration = 5.6;

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ink = "#261c20";

function painter(ctx: CanvasRenderingContext2D) {
  return (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
}

// Grow the stems together, pick the nearest bloom and offer it to the viewer.
export function giftPose(time: number): Gesture {
  const bend = clamp((time - 1.45) / .4);
  const lift = clamp((time - 1.85) / .65);
  const offer = clamp((time - 2.5) / .5);
  return {
    x: 5 + 8 * bend - 4 * lift + 6 * offer,
    y: -15 + 6 * bend - 13 * lift - 3 * Math.sin(lift * Math.PI),
  };
}

export function drawFlowers(ctx: CanvasRenderingContext2D, time: number) {
  const rect = painter(ctx);
  const hand = giftPose(time);
  const colors = ["#f64b72", "#f6ad24", "#a477e5"];
  colors.forEach((color, i) => {
    const picked = i === 0 && time >= 1.85;
    const growth = clamp((time - .21 * i) / .95);
    if (!growth) return;
    const x = picked ? hand.x : 13 + 13 * i;
    const y = picked ? hand.y - 8 : -(17 - 3 * i) * growth;
    const length = picked ? 11 : Math.ceil(-y);
    rect(x, y, 2, length, "#245732");
    if (growth > .5) {
      rect(x - 3, y + 5, 4, 2, "#429944");
      rect(x + 1, y + 4, 4, 2, "#62ad39");
    }
    if (growth < .8) return;
    rect(x - 2, y - 4, 6, 9, ink);
    rect(x - 4, y - 2, 10, 5, ink);
    rect(x - 1, y - 3, 4, 7, color);
    rect(x - 3, y - 1, 8, 3, color);
    rect(x, y - 1, 2, 2, "#fff2a1");
  });
}

// The heart needs its own layer to travel beyond the small sprite canvas.
export function releaseHeart(heart: SVGSVGElement, x: number, y: number) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const drift = x < window.innerWidth / 2 ? 1 : -1;
  const sway = Math.min(32, window.innerWidth * .07, x - 11, window.innerWidth - x - 11) * drift;
  const frames = [0, .1, .28, .52, .76, .92, 1].map((t, i) => {
    const left = x + (reduced ? 0 : sway * Math.sin(t * 4 * Math.PI));
    const top = reduced ? y - 12 : y - (y + 12) * t;
    return {
      offset: t,
      transform: `translate3d(${left - 10}px,${top - 10}px,0) scale(${i === 0 ? .5 : 1})`,
      opacity: i === 0 || t === 1 ? 0 : 1,
    };
  });
  return heart.animate(frames, { duration: reduced ? 900 : 3400, easing: "ease-in-out" });
}

// The bridge stays in world space while the canvas follows Steve.
export function bridgePose(time: number) {
  const crossing = clamp((time - 2.1) / 1.4);
  const progress = time < 2.1 ? time / 2.1 : clamp((time - 3.5) / 2.1);
  const pulse = Math.sin(progress * Math.PI * 8) ** 2;
  return {
    crossing,
    height: Math.round(Math.sin(crossing * Math.PI) * 15),
    gesture: crossing > 0 && crossing < 1 ? undefined :
      { x: 7 + pulse * 5, y: -23 + pulse * 12, pick: time >= 3.5 },
  };
}

export function drawBridge(ctx: CanvasRenderingContext2D, time: number, span: number) {
  const rect = painter(ctx);
  const remove = time >= 3.5;
  const step = clamp((remove ? time - 3.5 : time) / 2.1) * 8;
  const beams = remove ? 8 - Math.floor(step) : Math.ceil(step);
  const plank = (span - 12) / 8;
  const phase = step % 1;
  for (let i = 0; i < beams; i++) {
    const x = Math.round(6 + i * plank);
    const width = Math.round(6 + (i + 1) * plank) - x;
    const height = Math.round(15 * Math.sin((i + .5) * Math.PI / 8));
    const active = i === beams - 1;
    const y = -height - (active && !remove && step < 8 ? (1 - phase) * 10 : 0);
    if (i === 2 || i === 5) {
      rect(x, y, 5, height, ink);
      rect(x + 1, y, 2, height, "#986038");
    }
    rect(x, y, width, 5, ink);
    rect(x + 1, y + 1, width - 1, 3, "#b37039");
    rect(x + 1, y + 1, width - 1, 1, "#ffcf80");
    if (active && remove) {
      for (let k = -2; k <= 2; k++) {
        rect(x + k * phase * 4, y - 12 * Math.sin(phase * Math.PI) + k, 2, 2,
          k % 2 ? "#f9b956" : "#8c502d");
      }
    }
  }
}

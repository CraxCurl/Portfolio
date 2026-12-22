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

export const activities = ["build", "flowers", "bridge", "fish", "juggle", "kite"] as const;
export type Activity = typeof activities[number];

// Draw without replacement and keep the last two jobs out of the next draw.
export function activityDeck() {
  let pool: Activity[] = [...activities].filter(a => a !== "build");
  const recent: Activity[] = ["build"];
  return () => {
    if (!pool.length) pool = [...activities];
    const options = pool.filter(a => !recent.includes(a));
    const next = options[Math.floor(Math.random() * options.length)];
    pool.splice(pool.indexOf(next), 1);
    recent.unshift(next);
    recent.length = Math.min(2, recent.length);
    return next;
  };
}

export function extraPose(activity: Activity | "walk", t: number): Gesture | undefined {
  if (activity === "fish") return { x: 10, y: -16 - 10 * clamp((t - 3.6) * 2) };
  if (activity === "juggle") return { x: 10, y: -19 + 3 * Math.cos(t * 12) };
  if (activity === "kite") return { x: 10, y: -24 + 2 * Math.sin(t * 4) };
}

export function drawExtra(ctx: CanvasRenderingContext2D, activity: Activity | "walk", t: number) {
  const hand = extraPose(activity, t);
  if (!hand) return;
  const r = painter(ctx);
  function line(x: number, y: number, u: number, v: number, color: string) {
    const n = Math.ceil(Math.hypot(u - x, v - y)) || 1;
    for (let i = 0; i <= n; i++) r(x + (u - x) * i / n, y + (v - y) * i / n, 1, 1, color);
  }

  if (activity === "fish") {
    const pull = clamp((t - 3.6) * 2);
    const tip = 31 - pull * 11;
    const x = 38 - pull * 10;
    const y = -5 - pull * 25 + Math.sin(t * 7);
    r(15, -4, 37, 4, "#1878af");
    for (let i = 0; i < 4; i++) r(17 + i * 9 + Math.sin(t * 4), -5, 6, 2, "#68dcfa");
    line(10, hand.y, tip, hand.y - 16, ink);
    line(10, hand.y + 1, tip, hand.y - 15, "#ad6933");
    line(tip, hand.y - 16, x, y, "#8995a1");
    r(x - 1, y - 2, 3, 3, "#f5374d");
    if (pull > 0) {
      r(x - 4, y, 10, 6, ink);
      r(x - 3, y + 1, 8, 4, "#ff9634");
      r(x - 2, y + 1, 1, 1, ink);
      r(x + 6, y + 1 + Math.sin(t * 18), 3, 4, "#ff9634");
      for (let i = 0; i < 4; i++) r(36 + (i - 2) * pull * 7, -5 - 12 * Math.sin(pull * Math.PI), 2, 2, "#68dcfa");
    }
  } else if (activity === "juggle") {
    ["#ff4166", "#ffcb38", "#36cee5"].forEach((color, i) => {
      const phase = (t * .74 + i / 3) % 1;
      const x = 13 + 9 * Math.sin(phase * Math.PI * 2);
      const y = -18 - 39 * 4 * phase * (1 - phase);
      r(x - 3, y - 3, 7, 7, ink);
      r(x - 2, y - 2, 5, 5, color);
      r(x - 1, y - 1, 2, 1, "#fff");
    });
  } else {
    const wind = Math.min(1, t, 6 - t);
    const x = 22 + wind * (16 + 5 * Math.sin(t * 2));
    const y = -30 - wind * (29 + 4 * Math.sin(t * 3));
    line(10, hand.y, x, y, "#96856c");
    for (let i = 0; i < 12; i++) {
      r(x + 3 * Math.sin(i * .5 + t * 6), y + 9 + i, 2, 2, i % 4 ? "#f55563" : "#f4a733");
    }
    for (let j = -9; j <= 9; j++) {
      const w = Math.round((10 - Math.abs(j)) * .75);
      r(x - w, y + j, w, 1, j < 0 ? "#ff4166" : "#ffb32e");
      r(x, y + j, w, 1, j < 0 ? "#ffb32e" : "#cf2350");
    }
  }
}

export function drawFireflies(ctx: CanvasRenderingContext2D, time: number) {
  const r = painter(ctx);
  const glow = .5 + .5 * Math.sin(time * 5);
  // A lantern on the back of his belt attracts a small swarm.
  r(-7, -19, 6, 9, ink);
  r(-6, -17, 4, 5, "#ffac35");
  r(-5, -16, 2, 3, "#fffcd3");
  ctx.save();
  const gather = .5 + .5 * Math.cos(time * 1.4);
  for (let i = 0; i < 6; i++) {
    const x = -4 + 4 * Math.sin(i + time) + (20 + i * 4) * gather * (.5 + .5 * Math.sin(time * 2 + i * 3));
    const y = -14 - (8 + gather * 40) * (.5 + .5 * Math.cos(time * 1.6 + i * 2));
    ctx.globalAlpha = .1 + glow * .1;
    r(x - 2, y - 2, 6, 6, "#faff52");
    ctx.globalAlpha = .55 + .45 * Math.sin(time * 4 + i);
    r(x, y, 2, 2, "#faff94");
  }
  ctx.restore();
}

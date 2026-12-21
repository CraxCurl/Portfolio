// Local coordinates are pixel units, with the ground at y = 0.
type Paint = [string, string, string];
const stone: Paint = ["#94a3ae", "#506074", "#d9e4e6"];
const timber: Paint = ["#c5834b", "#83452b", "#ffd192"];
const brickRed: Paint = ["#b5503c", "#87382a", "#e99875"];
const foliage: Paint = ["#82b741", "#427127", "#bbdf62"];
const lamp: Paint = ["#ffd344", "#cd7922", "#fff6af"];
const ink = "#141c29";
const grass: Paint = ["#94603d", "#6c4329", "#82c641"];
const planks: Paint = ["#cc9b5c", "#8d5a32", "#eec183"];
const skin = "#b98160";
const hair = "#382516";
const shirt = "#08baba";
const pants = "#423dac";

type Block = [number, number, Paint];
export const plans: Block[][] = [
  // Cottage, tree, and beacon. Each row is laid from far to near.
  [[2,0,stone],[1,0,planks],[0,0,stone],[2,1,planks],[1,1,lamp],[0,1,planks],
    [2,2,brickRed],[1,2,brickRed],[0,2,brickRed],[1,3,brickRed]],
  [[2,0,grass],[1,0,grass],[0,0,grass],[1,1,timber],[2,2,foliage],[1,2,foliage],[0,2,foliage],[1,3,foliage]],
  [[2,0,stone],[1,0,stone],[0,0,stone],[1,1,brickRed],[1,2,stone],[1,3,lamp]],
];

export const beat = 0.72;
export const admire = 1.7;
export const workTime = (plan: Block[]) => plan.length * beat * 2 + admire;

export function drawBuilder(
  ctx: CanvasRenderingContext2D, plan: Block[], elapsed: number,
  stride: number, walking: boolean, clock: number,
) {
  function rect(x: number, y: number, w: number, h: number, color: string) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }

  function brick(x: number, y: number, paint: Paint) {
    const [face, side, light] = paint;
    rect(x, y, 12, 12, ink);
    rect(x + 1, y + 1, 10, 10, side);
    rect(x + 3, y + 1, 8, 10, face);
    rect(x + 1, y + 1, 10, 1, light);
    if (paint === grass) {
      rect(x + 1, y + 2, 10, 2, "#5b9832");
      rect(x + 4, y + 4, 2, 2, "#5b9832");
      rect(x + 9, y + 4, 2, 1, "#5b9832");
      rect(x + 7, y + 6, 2, 2, side);
      rect(x + 4, y + 9, 2, 1, "#c08d67");
    } else if (paint === timber) {
      for (const dx of [4, 7, 9]) rect(x + dx, y + 2 + dx % 3, 1, 6, side);
    } else if (paint === planks || paint === brickRed) {
      for (const dy of [4, 7, 10]) {
        rect(x + 2, y + dy, 9, 1, side);
        rect(x + (dy % 2 ? 5 : 8), y + dy - 2, 1, 2, side);
      }
    } else if (paint === lamp) {
      rect(x + 4, y + 3, 6, 6, light);
      rect(x + 6, y + 5, 2, 2, "#fff");
    } else {
      rect(x + 4, y + 3, 3, 2, side);
      rect(x + 7, y + 7, 3, 2, side);
      rect(x + 3, y + 8, 2, 1, light);
      rect(x + 8, y + 4, 2, 2, light);
    }
  }

  const buildEnd = beat * plan.length;
  const breaking = elapsed >= buildEnd + admire;
  const working = !walking && (elapsed < buildEnd || breaking);
  const progress = (breaking ? elapsed - buildEnd - admire : elapsed) / beat;
  const step = Math.floor(progress);
  const phase = progress - step;
  const impact = 0.62;
  const count = walking ? 0 : Math.min(plan.length, step + Number(phase >= impact));
  const visible = breaking ? plan.length - count : count;
  const target = plan[breaking ? plan.length - step - 1 : step] ?? plan[0];
  const tx = 18 + target[0] * 11;
  const ty = -12 - target[1] * 11;
  const swing = working ? Math.sin(Math.PI * Math.min(1, phase / impact)) : 0;
  const reach = working ? Math.max(0, 1 - Math.abs(phase - impact) * 4) : 0;
  const bob = walking ? -Math.abs(Math.sin(stride)) * 2 : reach * 2;
  const x = working ? reach * 2 : 0;
  const y = Math.round(bob);

  if (visible) rect(16, -1, 38, 2, "#10162145");
  for (const [column, row, color] of plan.slice(0, visible)) {
    brick(18 + column * 11, -12 - row * 11, color);
  }

  rect(-10, -1, 21, 2, "#10162145");
  const walk = walking ? Math.sin(stride) : 0;
  for (const side of [1, -1]) {
    const foot = side * (2 + walk * 5);
    const lift = walking ? Math.min(0, side * Math.cos(stride) * 3) : 0;
    rod(-side, -15 + y, foot, -4 + lift, 6, side === 1 ? "#2c297d" : pants);
    rect(foot - 3, -4 + lift, 7, 4, "#393941");
    rect(foot - 3, -4 + lift, 7, 1, "#60616a");
  }

  // Far arm, short sleeves and the stepped hem of the shirt.
  rod(x + 4, y - 25, x + 6 + walk * 6, y - 14, 5, "#925b44");
  rect(x - 6, y - 29, 12, 15, "#087e89");
  rect(x - 3, y - 29, 10, 15, shirt);
  rect(x + 3, y - 15, 4, 3, shirt);
  rect(x + 2, y - 27, 3, 2, "#119b9e");
  rect(x + 1, y - 21, 1, 5, "#0aa6a1");
  rect(x + 5, y - 23, 1, 4, "#22c9c5");

  // Three-quarter pixel portrait adapted from the supplied Steve reference.
  const head = y + (!working && !walking ? -1 : 0);
  rect(x - 7, head - 42, 15, 14, hair);
  rect(x - 7, head - 41, 4, 11, "#291d14");
  rect(x - 5, head - 34, 3, 4, "#965e45");
  rect(x - 3, head - 39, 11, 10, skin);
  rect(x - 3, head - 39, 2, 2, hair);
  rect(x + 7, head - 39, 1, 2, hair);
  rect(x, head - 38, 3, 2, "#c69072");
  if (clock % 3.6 > .13) {
    for (const dx of [-2, 5]) {
      rect(x + dx, head - 35, 3, 2, "#fff8ef");
      rect(x + dx + (dx < 0 ? 2 : 0), head - 35, 1, 2, "#544691");
    }
  }
  rect(x + 2, head - 33, 3, 2, "#81452e");
  rect(x, head - 31, 7, 3, "#502c20");
  rect(x + 2, head - 31, 3, 1, "#aa624c");

  function rod(ax: number, ay: number, bx: number, by: number, size: number, color: string) {
    const steps = Math.ceil(Math.hypot(bx - ax, by - ay)) || 1;
    for (let i = 0; i <= steps; i++) {
      rect(ax + (bx - ax) * i / steps - (size >> 1),
        ay + (by - ay) * i / steps - (size >> 1), size, size, color);
    }
  }
  const handX = x - 3 - walk * 6 + (working ? 10 + reach * 5 - swing * 4 : 0);
  const handY = y - 15 - swing * 14 + reach * (ty + 19) * .45;
  rod(x - 4, y - 25, handX, handY, 6, "#955b40");
  rod(x - 3, y - 25, handX + 1, handY, 4, skin);
  rod(x - 4, y - 26, x - 4 + (handX - x + 4) * .25,
    y - 26 + (handY - y + 26) * .25, 7, shirt);
  if (breaking && working) {
    // The pick swings up, then follows the targeted block as it breaks.
    const angle = -.8 - swing * 1.4 + reach * (Math.atan2(ty + 5 - handY, tx - handX) + .8);
    // Toss the pick at distant targets without stretching the handle.
    const length = 13 + reach * (Math.hypot(tx - handX, ty + 5 - handY) - 13);
    const hx = handX + Math.cos(angle) * length;
    const hy = handY + Math.sin(angle) * length;
    const gripX = hx - 13 * Math.cos(angle);
    const gripY = hy - 13 * Math.sin(angle);
    rod(gripX, gripY, hx, hy, 3, hair);
    rod(gripX, gripY, hx, hy, 1, timber[2]);
    for (let k = -6; k <= 6; k++) {
      const curve = -Math.floor(k * k / 10);
      const px = hx - Math.sin(angle) * k + Math.cos(angle) * curve;
      const py = hy + Math.cos(angle) * k + Math.sin(angle) * curve;
      rect(px - 1, py - 1, 4, 4, "#085458");
      rect(px, py, 2, 2, "#43f1dc");
    }
  }

  if (!working) return;
  if (phase < impact && !breaking) {
    const t = phase / impact;
    brick(handX + (tx - handX) * t, handY - 5 + (ty - handY + 5) * t - 6 * Math.sin(Math.PI * t), target[2]);
  } else if (phase >= impact) {
    const t = (phase - impact) / (1 - impact);
    for (let i = 0; i < 7; i++) {
      const px = tx + 5 + (i - 3) * 4 * t;
      const py = ty + 4 - (22 + (i % 3) * 9) * t + 40 * t * t;
      if (py < -1) rect(px, py, 2, 2, breaking ? target[2][i % 3] : lamp[0]);
    }
  }
}

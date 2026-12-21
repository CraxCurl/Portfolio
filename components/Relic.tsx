import { useId } from "react";
import styles from "./Relic.module.css";

// Each row is a horizontal slice of the pixel art. The same silhouette
// forms the recessed layers, with a separate coloured face on top.
const sprites = {
  flag: [
    "..ww..........",
    "..wppppp......",
    "..wphhpppppp..",
    "..wpppppsspp..",
    "..wpppppsspp..",
    "..wssssppppp..",
    "..w.....ssss..",
    "..w...........",
    "..w...........",
    ".ggggg........",
    ".vvvvvgggg....",
    ".vvvvvvvvvgggg",
    ".sssssssssssss",
  ],
  chip: [
    "...y.y.y.y...",
    ".vvvvvvvvvvv.",
    ".vhhhhhhhhhv.",
    "yvhbbbbbbbhvy",
    ".vhbcccccbhv.",
    "yvhbcwwwcbhvy",
    ".vhbcwcccbhv.",
    "yvhbcwwwcbhvy",
    ".vhbcccccbhv.",
    "yvhbbbbbbbhvy",
    ".vhhhhhhhhhv.",
    ".vvvvvvvvvvv.",
    "...y.y.y.y...",
  ],
  disk: [
    ".ppwwwwwwwp..",
    "phpwwwwbbwpp.",
    "phpwwwwbbwppp",
    "phpwwwwwwwwpp",
    "phppppppppppp",
    "phppppppppppp",
    "phbbbbbbbbbbp",
    "phbccccccccbp",
    "phbcbbbbbbcbp",
    "phbccccccccbp",
    "phbcbbbbbbcbp",
    "phbccccccccbp",
    ".psssssssssp.",
  ],
  trophy: [
    "...yyyyyyy...",
    "yyyhyyyyyoyyy",
    "y..hyyyyyo..y",
    "y..hywyyyo..y",
    ".y.hyyyyyo.y.",
    "..yyhyyyoyy..",
    "....yyyyy....",
    ".....oyo.....",
    "......y......",
    ".....yyy.....",
    "...vvvvvvv...",
    "..vvvyyyvvv..",
    "..sssssssss..",
  ],
  mail: [
    "......p.p......",
    ".....ppppp.....",
    "......ppp......",
    ".......p.......",
    ".wwwwwwwwwwwww.",
    "wccwwwwwwwwwccw",
    "whhccwwwwwcchhw",
    "whhhhccwcchhhhw",
    "whhhhhhchhhhhhw",
    "whhhhccwcchhhhw",
    "whhccwwwwwcchhw",
    "wccwwwwwwwwwccw",
    ".ccccccccccccc.",
  ],
};

const colors: Record<string, string> = {
  w: "light-dark(#fcfcff, var(--foreground))",
  c: "light-dark(#53dcff, var(--primary))",
  b: "light-dark(#16234d, var(--background))",
  y: "light-dark(#ffd25c, var(--primary))",
  o: "light-dark(#fc8e42, var(--muted))",
  p: "light-dark(#fa70ae, var(--primary))",
  s: "light-dark(#693ca2, var(--muted))",
  v: "light-dark(#aa80ff, var(--secondary))",
  g: "light-dark(#56efbd, var(--primary))",
  h: "light-dark(#bcf5ff, var(--muted-foreground))",
};

export type RelicName = keyof typeof sprites;

export default function Relic({ name }: { name: RelicName }) {
  const id = useId().replaceAll(":", "");
  const rows = sprites[name];
  const paths: Record<string, string> = {};
  rows.forEach((row, y) => {
    for (const run of row.matchAll(/([a-z])\1*/g)) {
      const [pixels, color] = run;
      paths[color] = (paths[color] ?? "") + `M${run.index} ${y}h${pixels.length}v1h-${pixels.length}Z`;
    }
  });
  const box = `0 0 ${rows[0].length} ${rows.length}`;
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.model}>
        {Array.from({ length: 10 }, (_, i) => (
          <svg key={i} viewBox={box} style={{ transform: `translateZ(${i * 2}px)` }}>
            {i === 0 && <defs><path id={id} d={Object.values(paths).join("")} /></defs>}
            <use href={`#${id}`} fill={i < 2 ? "light-dark(#251e59, var(--background))" : "light-dark(#6244b7, var(--muted))"} />
            {i === 9 && Object.entries(paths).map(([key, d]) => (
              <path key={key} d={d} fill={colors[key]} stroke={colors[key]} strokeWidth=".025" />
            ))}
          </svg>
        ))}
      </div>
    </div>
  );
}

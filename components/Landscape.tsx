// Hand-drawn on a 160 × 48 grid. All five views share the same horizon.
const ink = "#254458";
const shade = "#32976a";
const grass = "#a2d95d";
const sky = "#aae1f6";

function Pine({ x, y }: { x: number; y: number }) {
  return (
    <path transform={`translate(${x} ${y})`} fill={ink} className="dark:fill-background"
      d="M-1 0v-3h-4v-2h2v-2h-1v-2h2v-2h-1v-2h2v-3h2v3h2v2H2v2h2v2H3v2h2v2H1v3Z" />
  );
}

const landmarks = {
  home: null,
  journey: (
    <>
      <path fill="#64729b" className="dark:fill-background" d="M42 43v-4h7v-3h5v-4h5v-3h6v-4h5v-5h6v-4h8v5h4v4h4v4h6v5h4v4h8v5Z" />
      <path fill="#fffdf0" className="dark:fill-primary" d="M49 39h7v-3h5v-4h5v-3h5v-4h5v-5h4v5h-2v5h-4v3h-5v4h-5v3H49Z" />
      <path fill={ink} className="dark:fill-secondary" d="M79 17V4h2v13Z" />
      <path fill="#ed356c" className="dark:fill-primary" d="M81 4h9v2h5v5h-6V9h-8Z" />
    </>
  ),
  arsenal: (
    <>
      <path fill="#905332" className="dark:fill-background" d="M72 43v-4h4v-8h-5v-4h-6v-6h4v3h6v3h3V16h4v10h5v-4h5v4h-3v4h-6v9h5v4Z" />
      <path fill={shade} className="dark:fill-muted" d="M53 23V13h5V9h10V5h6V3h14v4h6v4h10v5h4v7h-6v3h-9v-4H82v-3h-9v4H62v3h-7v-3Z" />
      <path fill={grass} className="dark:fill-primary" d="M55 17v-4h5v-3h10V6h6V4h10v4h-6v4H68v3h-8v2Zm34-4h9v3h-9Z" />
      <path fill="#fff5bb" className="dark:fill-[#dce9af]" d="M64 17h2v2h-2zm12-8h2v2h-2zm20 9h2v2h-2z" />
    </>
  ),
  adventures: (
    <>
      {[16, 24, 13, 32, 21, 26, 10].map((height, i) => (
        <g key={i} transform={`translate(${36 + i * 13} ${43 - height})`}>
          <rect width="12" height={height} fill={ink} className="dark:fill-background" />
          <path fill={ink} className="dark:fill-background" d="M2 0v-2h6v2Z" />
          {Array.from({ length: Math.floor(height / 5) }, (_, j) => (
            <path key={j} transform={`translate(2 ${j * 5 + 2})`}
              fill={(i + j) % 3 ? "#ffd67d" : "#659aaa"}
              className={(i + j) % 3 ? "dark:fill-primary" : "dark:fill-muted"} d="M0 0h2v2H0zm4 0h4v2H4Z" />
          ))}
        </g>
      ))}
      <path fill={ink} className="dark:fill-background" d="M80 10V3h1v7Z" />
    </>
  ),
  playworld: (
    <>
      <path fill="#775da5" className="dark:fill-background" d="M55 43V18h4v4h4v-4h4v4h4v-9h4v3h4v-3h4v3h4v-3h3v9h4v-4h4v4h4v-4h4v25Z" />
      <path fill="#ffdc76" className="dark:fill-primary" d="M75 43V32h3v-3h5v3h3v11Zm-15-16h3v6h-3zm37 0h3v6h-3ZM79 20h3v4h-3Z" />
      <path fill="#ed356c" className="dark:fill-primary" d="M80 14V3h11v5h-9v6Z" />
    </>
  ),
  contact: (
    <>
      <path stroke={ink} className="dark:stroke-background" strokeWidth="2" fill="none" d="M69 43l11-30 11 30M74 30l14 10m-2-10L72 40m4-15h8M80 23V12" />
      <path fill={ink} className="dark:fill-secondary" d="M78 10h4v4h-4Z" />
      {[1,-1].map(side => (
        <g key={side} transform={`translate(80 12) scale(${side} 1)`}>
          <path stroke="#ed356c" className="dark:stroke-primary" strokeWidth="2" fill="none"
            d="M6-5h2v2h2v6H8v2H6m5-14h3v3h2v3h2v6h-2v3h-2v3h-3" />
        </g>
      ))}
    </>
  ),
};

export type LandscapeName = keyof typeof landmarks;

export function PixelSun() {
  return (
    <svg aria-hidden="true" viewBox="111 6 18 18" className="absolute right-3 top-3 size-6 sm:right-[8%] sm:top-5 sm:size-8 -z-10" shapeRendering="crispEdges">
      <Sun />
    </svg>
  );
}

function Sun() {
  return <path fill="#ffba3b" className="dark:fill-primary" d="M116 6h8v2h3v3h2v8h-2v3h-3v2h-8v-2h-3v-3h-2v-8h2V8h3Z" />;
}

export default function Landscape({ name }: { name: LandscapeName }) {
  return (
    <svg viewBox="0 0 160 48" aria-hidden="true" shapeRendering="crispEdges"
      preserveAspectRatio={name === "home" ? "none" : undefined}
      className={name === "home" ? "block h-24 w-full" : "block w-full max-w-md border-2 border-foreground dark:border-muted"}>
      <rect width="160" height="48" fill={sky} className="dark:fill-card" />
      {name !== "home" && <Sun />}
      <path fill="#fffdf0" className="dark:fill-border" d="M12 12h6V9h4V7h9v2h4v3h7v2H12Zm89 4h5v-2h9v2h7v2h-21Z" />
      <path fill={grass} className="dark:fill-[#506728]" d="M0 29h9v-4h8v-4h6v4h7v4h9v4h5v-5h6v-3h6v4h6v5h36v-4h7v-4h8v-4h6v4h6v3h7v-5h8v-4h8v3h6v4h6v21H0Z" />
      <path fill={shade} className="dark:fill-muted" d="M0 28h12v3h9v4h12v3h14v2h60v-4h11v-3h13v-3h14v-3h15v21H0Z" />
      {landmarks[name]}
      <path fill={ink} className="dark:fill-background" d="M0 35h16v3h10v2h14v2h78v-2h13v-3h15v-3h14v14H0Z" />
      <Pine x={7} y={36} /><Pine x={18} y={39} /><Pine x={31} y={42} />
      <Pine x={129} y={41} /><Pine x={141} y={38} /><Pine x={153} y={36} />
      <path fill={shade} className="dark:fill-muted" d="M6 41h11v1H6zm24 3h16v1H30zm64 1h7v1h-7zm35-3h10v1h-10zm16-2h8v1h-8Z" />
    </svg>
  );
}

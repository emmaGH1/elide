/**
 * Prussian-blue archival footer with an engraved horizon strip (sequel reference):
 * a low skyline of classical colonnades and filing towers, drawn as hatched linework.
 */

const HATCH_ID = "elide-hatch";
const HATCH_DENSE_ID = "elide-hatch-dense";

interface Block {
  x: number;
  w: number;
  h: number;
  kind: "tower" | "colonnade" | "low";
}

const SKYLINE: Block[] = [
  { x: 0, w: 70, h: 26, kind: "low" },
  { x: 70, w: 38, h: 58, kind: "tower" },
  { x: 116, w: 120, h: 44, kind: "colonnade" },
  { x: 244, w: 46, h: 72, kind: "tower" },
  { x: 298, w: 80, h: 30, kind: "low" },
  { x: 386, w: 30, h: 88, kind: "tower" },
  { x: 424, w: 150, h: 52, kind: "colonnade" },
  { x: 582, w: 52, h: 64, kind: "tower" },
  { x: 642, w: 90, h: 34, kind: "low" },
  { x: 740, w: 34, h: 96, kind: "tower" },
  { x: 782, w: 128, h: 46, kind: "colonnade" },
  { x: 918, w: 60, h: 28, kind: "low" },
  { x: 986, w: 42, h: 70, kind: "tower" },
  { x: 1036, w: 104, h: 40, kind: "colonnade" },
  { x: 1148, w: 52, h: 24, kind: "low" },
];

const BASE = 120;

function Colonnade({ x, w, h }: Block) {
  const top = BASE - h;
  const cols = Math.max(4, Math.floor(w / 14));
  const gap = w / cols;
  return (
    <g>
      {/* pediment */}
      <path d={`M${x - 4} ${top} L${x + w / 2} ${top - 14} L${x + w + 4} ${top} Z`} fill={`url(#${HATCH_ID})`} stroke="currentColor" strokeWidth="0.8" />
      <rect x={x - 4} y={top} width={w + 8} height={5} fill="currentColor" />
      {Array.from({ length: cols }, (_, i) => (
        <rect key={i} x={x + i * gap + gap * 0.3} y={top + 7} width={gap * 0.4} height={h - 11} fill={`url(#${HATCH_DENSE_ID})`} stroke="currentColor" strokeWidth="0.5" />
      ))}
      <rect x={x - 6} y={BASE - 4} width={w + 12} height={4} fill="currentColor" />
    </g>
  );
}

function Tower({ x, w, h }: Block) {
  const top = BASE - h;
  const rows = Math.floor((h - 8) / 9);
  return (
    <g>
      <rect x={x} y={top} width={w} height={h} fill={`url(#${HATCH_ID})`} stroke="currentColor" strokeWidth="0.8" />
      <line x1={x + w / 2} y1={top} x2={x + w / 2} y2={top - 10} stroke="currentColor" strokeWidth="0.8" />
      {Array.from({ length: rows }, (_, r) => (
        <line key={r} x1={x + 4} x2={x + w - 4} y1={top + 8 + r * 9} y2={top + 8 + r * 9} stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
      ))}
    </g>
  );
}

function Low({ x, w, h }: Block) {
  const top = BASE - h;
  return <rect x={x} y={top} width={w} height={h} fill={`url(#${HATCH_DENSE_ID})`} stroke="currentColor" strokeWidth="0.6" />;
}

function HorizonEngraving() {
  return (
    <svg
      viewBox="0 0 1200 160"
      preserveAspectRatio="xMidYMax slice"
      className="block h-24 w-full text-paper/90 sm:h-32 lg:h-40"
      aria-hidden="true"
    >
      <defs>
        <pattern id={HATCH_ID} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="currentColor" strokeWidth="0.7" />
        </pattern>
        <pattern id={HATCH_DENSE_ID} width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
          <line x1="0" y1="0" x2="0" y2="2.5" stroke="currentColor" strokeWidth="0.6" />
        </pattern>
      </defs>
      {/* distant ridge */}
      <path
        d="M0 100 C 120 82, 200 96, 320 84 S 560 70, 700 86 S 960 74, 1200 90"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeDasharray="1 3"
      />
      {SKYLINE.map((b) =>
        b.kind === "colonnade" ? (
          <Colonnade key={b.x} {...b} />
        ) : b.kind === "tower" ? (
          <Tower key={b.x} {...b} />
        ) : (
          <Low key={b.x} {...b} />
        ),
      )}
      {/* ground: engraved horizontal strokes thinning toward the viewer */}
      <rect x="0" y={BASE} width="1200" height="40" fill="currentColor" />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1="0" x2="1200" y1={BASE + 6 + i * 6} y2={BASE + 6 + i * 6} stroke="#0F3D8C" strokeWidth={0.6 + i * 0.35} />
      ))}
    </svg>
  );
}

export default function ArchivalFooter() {
  return (
    <footer className="mt-16 bg-archival text-paper">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <p className="font-serif text-3xl font-semibold uppercase tracking-[0.25em]">Elide</p>
          <p className="mt-3 max-w-md font-serif text-lg italic leading-snug text-paper/85">
            Companies don&rsquo;t always retract a warning. Sometimes they just stop printing it.
          </p>
        </div>
        <div className="min-w-0 lg:col-span-4">
          <p className="kicker border-b border-paper/30 pb-2 text-paper/70">Method</p>
          <p className="mt-3 text-sm leading-relaxed text-paper/85">
            Five complete Form 10-K filings are pulled from SEC EDGAR, stripped of markup, and sent
            whole, with every page and footnote, to <span className="font-mono">subq-savant-1.4</span> in a
            single request. No chunking, no retrieval, no trimming.
          </p>
        </div>
        <div className="min-w-0 lg:col-span-3">
          <p className="kicker border-b border-paper/30 pb-2 text-paper/70">Sources</p>
          <ul className="mt-3 space-y-1.5 text-sm text-paper/85">
            <li>
              <a className="underline decoration-paper/40 underline-offset-4 hover:decoration-paper" href="https://www.sec.gov/edgar/search/" target="_blank" rel="noreferrer">
                SEC EDGAR full-text filings
              </a>
            </li>
            <li>
              <a className="underline decoration-paper/40 underline-offset-4 hover:decoration-paper" href="https://subq.ai" target="_blank" rel="noreferrer">
                Subquadratic · Savant 1.4
              </a>
            </li>
            <li className="font-mono text-xs text-paper/60">Not investment advice.</li>
          </ul>
        </div>
      </div>
      <HorizonEngraving />
    </footer>
  );
}

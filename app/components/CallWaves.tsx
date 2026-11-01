/* Drifting call waves — the signal motif from the Intelox console, which is the house way of
 * drawing a voice travelling down a line.
 *
 * It flows by translating a two-tile strip, not by animating stroke-dashoffset the way the console
 * does. A dashoffset animation repaints the whole SVG every frame; a transform on the strip is
 * handed to the compositor and costs nothing, which matters because this sits behind a section
 * that is already running panel transitions.
 *
 * The strip is 200% wide and travels exactly one tile, so the loop is seamless — and each tile
 * holds two whole sine periods, so its left and right edges meet at the same height and slope and
 * the join cannot be seen. Strokes are solid rather than dashed for the same reason: a dash pattern
 * would restart its phase at every tile boundary and draw a visible seam.
 */

// Two periods of a sine across the 600-unit tile, as four cubic segments.
const sine = (c: number, a: number, flip: boolean) => {
  const s = flip ? -a : a;
  return `M0,${c} C50,${c - s} 100,${c - s} 150,${c} C200,${c + s} 250,${c + s} 300,${c} C350,${c - s} 400,${c - s} 450,${c} C500,${c + s} 550,${c + s} 600,${c}`;
};

const LINES = [
  { k: "a", d: sine(200, 96, true), c: "rgba(249, 60, 2, .42)", w: 2.2 },
  { k: "b", d: sine(200, 66, false), c: "rgba(255, 255, 255, .30)", w: 2 },
  { k: "c", d: sine(166, 44, true), c: "rgba(255, 255, 255, .18)", w: 1.6 },
  { k: "d", d: sine(238, 52, true), c: "rgba(255, 255, 255, .20)", w: 1.6 },
  { k: "e", d: sine(124, 32, false), c: "rgba(255, 255, 255, .12)", w: 1.4 },
  { k: "f", d: sine(282, 36, false), c: "rgba(255, 255, 255, .13)", w: 1.4 },
];

const Tile = () => (
  <svg viewBox="0 0 600 400" preserveAspectRatio="none" fill="none">
    {LINES.map((l) => (
      <path key={l.k} d={l.d} stroke={l.c} strokeWidth={l.w} strokeLinecap="round" />
    ))}
  </svg>
);

export default function CallWaves({ className }: { className?: string }) {
  return (
    <span className={`cwaves${className ? ` ${className}` : ""}`} aria-hidden="true">
      <span className="cwaves-flow"><Tile /><Tile /></span>
    </span>
  );
}

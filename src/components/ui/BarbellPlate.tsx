import { cn } from "@/lib/cn";

/**
 * Line drawing of an Olympic tri-grip weight plate, used as a quiet
 * background graphic. Decorative only: hidden from assistive tech.
 */
const C = 500; // centre of the 1000 × 1000 viewBox

const polar = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [+(C + r * Math.cos(a)).toFixed(2), +(C + r * Math.sin(a)).toFixed(2)];
};

/** One grip slot: a ring segment between two radii with rounded ends. */
function slot(centreDeg: number, spanDeg = 64, outer = 372, inner = 282) {
  const cap = (outer - inner) / 2;
  const [a1, a2] = [centreDeg - spanDeg / 2, centreDeg + spanDeg / 2];
  const [ox1, oy1] = polar(outer, a1);
  const [ox2, oy2] = polar(outer, a2);
  const [ix2, iy2] = polar(inner, a2);
  const [ix1, iy1] = polar(inner, a1);
  return `M${ox1} ${oy1} A${outer} ${outer} 0 0 1 ${ox2} ${oy2} A${cap} ${cap} 0 0 1 ${ix2} ${iy2} A${inner} ${inner} 0 0 0 ${ix1} ${iy1} A${cap} ${cap} 0 0 1 ${ox1} ${oy1} Z`;
}

const rings = [497, 486, 438, 420, 214, 150, 128, 57];
const slots = [0, 120, 240].map((d) => slot(d));
/* Short radial ticks on the rim face, like the moulded ridges on a rubber plate. */
const ticks = Array.from({ length: 72 }, (_, i) => {
  const [x1, y1] = polar(440, i * 5);
  const [x2, y2] = polar(484, i * 5);
  return `M${x1} ${y1} L${x2} ${y2}`;
}).join(" ");

export function BarbellPlate({ className }: { className?: string }) {
  return (
    <svg aria-hidden focusable="false" viewBox="0 0 1000 1000" fill="none" className={cn("pointer-events-none", className)}>
      <g stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke">
        {rings.map((r) => (
          <circle key={r} cx={C} cy={C} r={r} vectorEffect="non-scaling-stroke" />
        ))}
        {slots.map((d, i) => (
          <path key={i} d={d} vectorEffect="non-scaling-stroke" />
        ))}
        <path d={ticks} strokeWidth="0.75" opacity="0.6" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

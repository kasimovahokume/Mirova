import type { ResponseSeriesPoint } from "@/features/stats/types";

const WIDTH = 240;
const HEIGHT = 64;
const PAD = 6;

interface SparklineProps {
  points: ResponseSeriesPoint[];
}

/** Small SVG line chart of response days ordered by appliedAt. */
export function Sparkline({ points }: SparklineProps) {
  if (points.length === 0) return null;

  const values = points.map((point) => point.days);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const step = points.length > 1 ? (WIDTH - PAD * 2) / (points.length - 1) : 0;
  const coords = points.map((point, index) => ({
    x: points.length > 1 ? PAD + index * step : WIDTH / 2,
    y: PAD + (1 - (point.days - min) / span) * (HEIGHT - PAD * 2),
  }));

  const line =
    coords.length > 1
      ? coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(" ")
      : `M${(coords[0].x - 3).toFixed(1)} ${coords[0].y.toFixed(1)} L${(coords[0].x + 3).toFixed(1)} ${coords[0].y.toFixed(1)}`;
  const first = coords[0];
  const last = coords[coords.length - 1];
  const baseline = HEIGHT - PAD;
  const area = `${line} L${last.x.toFixed(1)} ${baseline} L${first.x.toFixed(1)} ${baseline} Z`;
  const label = `Cavab müddəti dinamikası: ${points
    .map((point) => `${point.label} — ${point.days} gün`)
    .join(", ")}`;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={label}
      preserveAspectRatio="none"
      className="h-16 w-full max-w-[16rem] shrink-0"
    >
      <line
        x1="0"
        y1={baseline}
        x2={WIDTH}
        y2={baseline}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        className="stroke-border"
      />
      <path d={area} className="fill-primary/10" />
      <path
        d={line}
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-primary"
      />
    </svg>
  );
}

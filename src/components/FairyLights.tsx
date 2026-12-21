import { cn } from "@/lib/utils";

interface Point {
  x: number;
  y: number;
}

interface Swag {
  p0: Point;
  p1: Point;
  p2: Point;
}

const VIEW_WIDTH = 1200;
const VIEW_HEIGHT = 48;

const SWAGS: Swag[] = [
  { p0: { x: 0, y: 6 }, p1: { x: 200, y: 36 }, p2: { x: 400, y: 8 } },
  { p0: { x: 400, y: 8 }, p1: { x: 600, y: 36 }, p2: { x: 800, y: 8 } },
  { p0: { x: 800, y: 8 }, p1: { x: 1000, y: 36 }, p2: { x: 1200, y: 6 } },
];

const BULB_STYLES = [
  { color: "bg-[#b91c1c]/75 shadow-[0_0_6px_rgba(185,28,28,0.28)]", duration: "3.4s" },
  { color: "bg-zinc-300", duration: "3.8s" },
  { color: "bg-[#1f4d3a]/75 shadow-[0_0_6px_rgba(31,77,58,0.28)]", duration: "3.2s" },
  { color: "bg-zinc-300", duration: "4.1s" },
  { color: "bg-[#b91c1c]/70 shadow-[0_0_6px_rgba(185,28,28,0.24)]", duration: "3.6s" },
];

const BULB_POSITIONS = [0.14, 0.32, 0.5, 0.68, 0.86];
const DELAYS = ["0s", "0.7s", "1.4s", "0.3s", "1.8s", "0.9s", "2.1s", "0.5s", "1.6s", "1.1s", "2.4s", "0.2s", "1.3s", "1.9s", "0.6s"];

function quadPoint(swag: Swag, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * swag.p0.x + 2 * u * t * swag.p1.x + t * t * swag.p2.x,
    y: u * u * swag.p0.y + 2 * u * t * swag.p1.y + t * t * swag.p2.y,
  };
}

const LIGHTS = SWAGS.flatMap((swag, swagIndex) =>
  BULB_POSITIONS.map((t, posIndex) => {
    const index = swagIndex * BULB_POSITIONS.length + posIndex;
    const point = quadPoint(swag, t);
    const style = BULB_STYLES[index % BULB_STYLES.length];
    return {
      left: `${(point.x / VIEW_WIDTH) * 100}%`,
      top: `${point.y}px`,
      color: style.color,
      duration: style.duration,
      delay: DELAYS[index % DELAYS.length],
      mobile: posIndex !== 1 && posIndex !== 3,
    };
  }),
);

const WIRE_PATH = SWAGS.map(
  (s, i) =>
    `${i === 0 ? `M ${s.p0.x} ${s.p0.y} ` : ""}Q ${s.p1.x} ${s.p1.y} ${s.p2.x} ${s.p2.y}`,
).join(" ");

export default function FairyLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-20 h-[48px] w-full overflow-hidden"
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        <path
          d={WIRE_PATH}
          fill="none"
          stroke="rgba(0, 0, 0, 0.09)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {LIGHTS.map((light, index) => (
        <span
          key={index}
          className={cn(
            "absolute -translate-x-1/2 flex flex-col items-center",
            !light.mobile && "hidden sm:flex",
          )}
          style={{ left: light.left, top: light.top }}
        >
          <span className="h-1.5 w-px bg-black/15" />
          <span
            className={cn(
              "size-1.5 rounded-full animate-pulse motion-reduce:animate-none",
              light.color,
            )}
            style={{
              animationDelay: light.delay,
              animationDuration: light.duration,
            }}
          />
        </span>
      ))}
    </div>
  );
}

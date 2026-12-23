import type { CSSProperties } from "react";

interface SnowDot {
  left: string;
  size: string;
  duration: string;
  delay: string;
  drift: string;
  tone: string;
}

// Deterministic list so SSR and client hydration always match with zero runtime randomness.
const SNOW_DOTS: SnowDot[] = [
  {
    left: "2%",
    size: "4px",
    duration: "18s",
    delay: "-4s",
    drift: "18px",
    tone: "bg-zinc-400/45",
  },
  {
    left: "6%",
    size: "3px",
    duration: "16s",
    delay: "-13s",
    drift: "-14px",
    tone: "bg-zinc-500/40",
  },
  {
    left: "10%",
    size: "5px",
    duration: "24s",
    delay: "-11s",
    drift: "-22px",
    tone: "bg-[#1f4d3a]/30 blur-[0.5px]",
  },
  {
    left: "14%",
    size: "3px",
    duration: "17s",
    delay: "-2s",
    drift: "14px",
    tone: "bg-zinc-400/50",
  },
  {
    left: "18%",
    size: "5px",
    duration: "25s",
    delay: "-22s",
    drift: "20px",
    tone: "bg-zinc-400/40 blur-[0.5px]",
  },
  {
    left: "22%",
    size: "6px",
    duration: "27s",
    delay: "-19s",
    drift: "-18px",
    tone: "bg-zinc-400/40 blur-[0.5px]",
  },
  {
    left: "26%",
    size: "3px",
    duration: "15s",
    delay: "-6s",
    drift: "16px",
    tone: "bg-[#1f4d3a]/25",
  },
  {
    left: "29%",
    size: "4px",
    duration: "21s",
    delay: "-7s",
    drift: "24px",
    tone: "bg-[#1f4d3a]/30",
  },
  {
    left: "33%",
    size: "5px",
    duration: "23s",
    delay: "-17s",
    drift: "-20px",
    tone: "bg-zinc-400/45 blur-[0.5px]",
  },
  {
    left: "36%",
    size: "3px",
    duration: "15s",
    delay: "-13s",
    drift: "-16px",
    tone: "bg-zinc-500/40",
  },
  {
    left: "40%",
    size: "4px",
    duration: "20s",
    delay: "-3s",
    drift: "19px",
    tone: "bg-zinc-400/45",
  },
  {
    left: "43%",
    size: "5px",
    duration: "23s",
    delay: "-5s",
    drift: "20px",
    tone: "bg-zinc-400/45 blur-[0.5px]",
  },
  {
    left: "47%",
    size: "4px",
    duration: "19s",
    delay: "-16s",
    drift: "-24px",
    tone: "bg-[#1f4d3a]/25",
  },
  {
    left: "51%",
    size: "3px",
    duration: "17s",
    delay: "-10s",
    drift: "15px",
    tone: "bg-zinc-400/50",
  },
  {
    left: "54%",
    size: "6px",
    duration: "26s",
    delay: "-9s",
    drift: "16px",
    tone: "bg-zinc-400/40 blur-[0.5px]",
  },
  {
    left: "58%",
    size: "4px",
    duration: "22s",
    delay: "-20s",
    drift: "-18px",
    tone: "bg-[#1f4d3a]/30",
  },
  {
    left: "61%",
    size: "3px",
    duration: "16s",
    delay: "-1s",
    drift: "-14px",
    tone: "bg-zinc-400/50",
  },
  {
    left: "65%",
    size: "5px",
    duration: "29s",
    delay: "-24s",
    drift: "22px",
    tone: "bg-zinc-400/40 blur-[0.5px]",
  },
  {
    left: "69%",
    size: "5px",
    duration: "22s",
    delay: "-14s",
    drift: "22px",
    tone: "bg-[#1f4d3a]/30",
  },
  {
    left: "73%",
    size: "4px",
    duration: "20s",
    delay: "-6s",
    drift: "-20px",
    tone: "bg-zinc-400/45",
  },
  {
    left: "77%",
    size: "3px",
    duration: "16s",
    delay: "-12s",
    drift: "18px",
    tone: "bg-zinc-500/40",
  },
  {
    left: "81%",
    size: "4px",
    duration: "21s",
    delay: "-18s",
    drift: "-16px",
    tone: "bg-[#1f4d3a]/25",
  },
  {
    left: "85%",
    size: "6px",
    duration: "28s",
    delay: "-21s",
    drift: "-22px",
    tone: "bg-zinc-400/40 blur-[0.5px]",
  },
  {
    left: "89%",
    size: "3px",
    duration: "17s",
    delay: "-4s",
    drift: "15px",
    tone: "bg-zinc-400/50",
  },
  {
    left: "93%",
    size: "4px",
    duration: "19s",
    delay: "-8s",
    drift: "15px",
    tone: "bg-[#1f4d3a]/25",
  },
  {
    left: "97%",
    size: "5px",
    duration: "25s",
    delay: "-15s",
    drift: "-18px",
    tone: "bg-zinc-400/45 blur-[0.5px]",
  },
];

export default function SnowDots() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden motion-reduce:hidden"
    >
      {SNOW_DOTS.map((dot, index) => (
        <span
          key={index}
          className={`absolute top-0 rounded-full animate-snow-fall will-change-transform ${dot.tone}`}
          style={
            {
              left: dot.left,
              width: dot.size,
              height: dot.size,
              animationDuration: dot.duration,
              animationDelay: dot.delay,
              "--snow-drift": dot.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

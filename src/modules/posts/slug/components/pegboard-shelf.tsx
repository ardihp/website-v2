import React from "react";
import TimeBoard from "./time-board";

function MiniPlant() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 56 64"
      className="w-12 h-14 md:w-14 md:h-16 shrink-0 drop-shadow-[0_2px_4px_rgba(31,77,58,0.18)]"
    >
      {/* Back succulent leaves */}
      <path d="M28 30 L18 10 Q24 14 28 24 Z" fill="#183d2e" />
      <path d="M28 30 L38 8 Q36 18 30 28 Z" fill="#1f4d3a" />
      <path d="M26 30 L10 18 Q18 20 26 28 Z" fill="#295f48" />
      <path d="M30 30 L46 19 Q39 22 31 28 Z" fill="#295f48" />
      {/* Front succulent leaves */}
      <path d="M28 32 L24 14 Q29 19 30 30 Z" fill="#3f7d5f" />
      <path d="M27 32 L14 26 Q22 25 28 31 Z" fill="#4f9370" />
      <path d="M29 32 L42 26 Q35 25 29 31 Z" fill="#3f7d5f" />
      <path d="M28 32 L32 18 Q34 25 29 31 Z" fill="#5da681" />
      {/* Soil rim */}
      <ellipse cx="28" cy="32" rx="15" ry="2.5" fill="#4a3728" />
      {/* Faceted white ceramic pot */}
      <polygon points="12,32 44,32 42,50 35,62 21,62 14,50" fill="#f3f5f3" />
      <polygon points="12,32 24,32 23,52 21,62 14,50" fill="#ffffff" />
      <polygon points="34,32 44,32 42,50 35,62 33,52" fill="#e1e6e2" />
      <polygon points="24,32 34,32 33,52 23,52" fill="#eef1ee" />
      <line
        x1="12"
        y1="32"
        x2="44"
        y2="32"
        stroke="#d4dad5"
        strokeWidth="0.8"
      />
    </svg>
  );
}

function MiniRadio() {
  const dots: Array<{ cx: number; cy: number }> = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 10; col++) {
      dots.push({ cx: 10 + col * 4.4, cy: 23 + row * 4.4 });
    }
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 44"
      className="hidden sm:block w-[68px] h-[50px] shrink-0 drop-shadow-[0_2px_4px_rgba(31,77,58,0.18)]"
    >
      {/* Warm wood body */}
      <rect
        x="1"
        y="1"
        width="58"
        height="42"
        rx="6"
        fill="#dfac6a"
        stroke="#b88342"
        strokeWidth="1.2"
      />
      <rect
        x="1"
        y="1"
        width="58"
        height="5"
        rx="4"
        fill="#ecc288"
        opacity="0.55"
      />
      {/* Tuning dial panel */}
      <rect
        x="6"
        y="6.5"
        width="48"
        height="10"
        rx="2.5"
        fill="#fbfaf6"
        stroke="#caa16b"
        strokeWidth="0.8"
      />
      <line
        x1="10"
        y1="11.5"
        x2="50"
        y2="11.5"
        stroke="#1f4d3a"
        strokeOpacity="0.22"
        strokeWidth="0.9"
      />
      {/* Dial ticks */}
      {[12, 18, 24, 30, 36, 42, 48].map((x) => (
        <line
          key={x}
          x1={x}
          y1="9.5"
          x2={x}
          y2="13.5"
          stroke="#1f4d3a"
          strokeOpacity="0.3"
          strokeWidth="0.7"
        />
      ))}
      {/* Cranberry tuning needle */}
      <line x1="27" y1="8" x2="27" y2="15" stroke="#b91c1c" strokeWidth="1.3" />
      {/* Speaker grille dots */}
      {dots.map((dot, idx) => (
        <circle key={idx} cx={dot.cx} cy={dot.cy} r="1.2" fill="#7d5324" />
      ))}
    </svg>
  );
}

function MiniCrystalPrint() {
  return (
    <div
      aria-hidden="true"
      className="hidden md:flex items-center justify-center w-[54px] h-[68px] shrink-0 bg-white border border-secondary/10 shadow-[0_2px_6px_rgba(31,77,58,0.16)] -ml-3 -z-0 p-1.5"
    >
      <svg viewBox="0 0 40 52" className="w-full h-full">
        <rect width="40" height="52" fill="#fbfdfb" />
        {/* Faceted emerald crystal */}
        <polygon points="20,6 32,16 28,42 12,42 8,16" fill="#46c289" />
        <polygon points="20,6 20,26 8,16" fill="#9be4bf" />
        <polygon points="20,6 32,16 20,26" fill="#63d19d" />
        <polygon points="8,16 20,26 12,42" fill="#2aa36e" />
        <polygon points="32,16 28,42 20,26" fill="#1f8558" />
        <polygon points="20,26 28,42 12,42" fill="#1f4d3a" opacity="0.55" />
      </svg>
    </div>
  );
}

function ShelfBracket({ positionClass }: { positionClass: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 ${positionClass} flex flex-col items-center`}
    >
      {/* Front metal lip clasping the shelf */}
      <span className="h-3.5 md:h-4 w-1.5 -mt-0.5 rounded-t-sm bg-gradient-to-b from-zinc-200 via-zinc-300 to-zinc-400 border border-zinc-400/50 shadow-sm z-10" />
      {/* Under-shelf curved peg hook */}
      <span className="h-5 md:h-6 w-1.5 -mt-0.5 rounded-b-full bg-gradient-to-b from-zinc-400 via-zinc-300 to-zinc-500/80 border-x border-b border-zinc-500/40 shadow-[2px_4px_5px_rgba(31,77,58,0.2)]" />
      {/* Subtle contact mount shadow on pegboard */}
      <span className="h-1.5 w-3.5 -mt-5 rounded-full bg-secondary/15 blur-[1px]" />
    </div>
  );
}

interface PegboardShelfProps {
  children: React.ReactNode;
  date: string;
}

export default function PegboardShelf({ children, date }: PegboardShelfProps) {
  return (
    <div className="relative w-full pt-2 pb-7">
      {/* Items resting on top of the shelf */}
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 px-3 sm:px-4">
        <div className="flex flex-wrap items-end gap-3 sm:gap-4">
          <MiniPlant />
          <div className="flex flex-wrap items-end gap-2.5 sm:gap-3 pb-0.5">
            {children}
          </div>
        </div>

        {/* Right studio decor (plant/radio/crystal print echo) */}
        <div className="hidden sm:flex items-end isolate">
          <div className="relative z-10">
            <MiniRadio />
          </div>
          <TimeBoard date={date} />
        </div>
      </div>

      {/* Warm wooden floating shelf plank */}
      <div className="relative -mt-[2px] h-3.5 md:h-4 w-full rounded-[4px] bg-gradient-to-b from-[#e4ba82] via-[#cf9b5a] to-[#b58042] border border-[#9f6c30]/40 shadow-[0_6px_12px_-2px_rgba(31,77,58,0.22),inset_0_1px_0_rgba(255,255,255,0.45)]">
        {/* Two metallic pegboard hook brackets */}
        <ShelfBracket positionClass="left-6 sm:left-10" />
        <ShelfBracket positionClass="right-6 sm:right-10" />
      </div>
    </div>
  );
}

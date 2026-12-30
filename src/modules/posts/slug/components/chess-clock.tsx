import React from "react";

interface ChessClockProps {
  minutes: number;
}

export default function ChessClock({ minutes }: ChessClockProps) {
  const displayTime = `${String(Math.max(minutes, 1)).padStart(2, "0")}:00`;
  const label = `Reading time: ${minutes} minute${minutes > 1 ? "s" : ""}`;

  return (
    <div
      role="img"
      aria-label={label}
      title={label}
      className="group/clock relative pt-2"
    >
      {/* Top plunger buttons (toggle up/down on hover like hitting a real chess clock) */}
      <div
        aria-hidden="true"
        className="pointer-events-none flex items-end justify-between px-4 h-2.5"
      >
        {/* Left plunger: up at rest, presses down on hover */}
        <span className="h-2.5 w-7 rounded-t-md bg-secondary/45 border border-b-0 border-white shadow-sm transition-transform duration-150 ease-out translate-y-0.5 group-hover/clock:translate-y-1.5" />
        {/* Right plunger: down at rest, pops up on hover */}
        <span className="h-2.5 w-7 rounded-t-md bg-tertiary/65 border border-b-0 border-white shadow-sm transition-transform duration-150 ease-out translate-y-1.5 group-hover/clock:translate-y-0.5" />
      </div>

      {/* Clock sticker outer body */}
      <div className="relative z-10 p-1 rounded-2xl bg-white shadow-[0_1px_2px_rgba(31,77,58,0.22),0_4px_10px_rgba(31,77,58,0.14)]">
        <div className="flex flex-col items-center gap-1 px-2 pt-2 pb-1.5 rounded-[11px] bg-secondary/[0.12] border border-secondary/15">
          {/* Dual LCD screens */}
          <div className="flex items-stretch gap-1">
            {/* Active reading time display */}
            <div className="relative flex flex-col items-center justify-center min-w-[50px] px-1.5 py-1 rounded-[7px] bg-[#edf4f0] border border-secondary/20 shadow-inner">
              <span className="font-mono text-[13px] font-bold leading-none text-secondary/90 tabular-nums tracking-tight">
                {displayTime}
              </span>
            </div>

            {/* Center hinge divider */}
            <span
              aria-hidden="true"
              className="w-px self-stretch bg-secondary/15 my-0.5"
            />

            {/* Idle side display */}
            <div className="flex flex-col items-center justify-center min-w-[38px] px-1.5 py-1 rounded-[7px] bg-white/60 border border-secondary/10 shadow-inner">
              <span className="font-mono text-[10px] font-bold leading-none text-secondary/40 tabular-nums tracking-tight">
                00:00
              </span>
            </div>
          </div>

          <p className="font-plusJakarta text-[8px] font-bold uppercase tracking-[0.14em] text-secondary/50 leading-none">
            Read Time
          </p>
        </div>
      </div>

      {/* Tiny rubber base feet */}
      <div
        aria-hidden="true"
        className="pointer-events-none flex justify-between px-3 -mt-[1px]"
      >
        <span className="h-[3px] w-3 rounded-b-sm bg-secondary/35" />
        <span className="h-[3px] w-3 rounded-b-sm bg-secondary/35" />
      </div>
    </div>
  );
}

import dayjs from "dayjs";
import React from "react";

export default function TimeBoard({ date }: { date: string }) {
  return (
    <time
      dateTime={date}
      aria-label={`Posted on ${dayjs(date).format("DD MMMM YYYY")}`}
      title={`Posted on ${dayjs(date).format("DD MMMM YYYY")}`}
      className="relative z-0 -top-0.5 -ml-5 p-1 rounded-2xl bg-white shadow-[0_1px_2px_rgba(31,77,58,0.22),0_4px_10px_rgba(31,77,58,0.14)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 left-4 h-3 w-1.5 rounded-full bg-white border border-secondary/25 shadow-sm z-10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 right-4 h-3 w-1.5 rounded-full bg-white border border-secondary/25 shadow-sm z-10"
      />

      <div className="w-[78px] rounded-[11px] overflow-hidden border border-secondary/10 bg-white">
        <div className="bg-secondary/45 px-2 py-1 text-center">
          <p className="font-plusJakarta text-[10px] font-bold uppercase tracking-wider text-primary leading-none">
            {dayjs(date).format("MMM")}
          </p>
        </div>
        <div className="flex flex-col items-center justify-center py-1.5 px-2 bg-white">
          <p className="font-bricolage text-[26px] font-extrabold leading-none text-secondary/85 tabular-nums">
            {dayjs(date).format("DD")}
          </p>
          <p className="font-plusJakarta text-[10px] font-bold text-secondary/45 leading-none mt-1 tabular-nums">
            {dayjs(date).format("YYYY")}
          </p>
        </div>
      </div>
    </time>
  );
}

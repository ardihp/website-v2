import React from "react";

export default function Portrait() {
  return (
    <figure
      title="Ardiansyah Halim Putra"
      className="group/author relative flex items-center justify-center p-1.5 rounded-xl bg-white border border-secondary/10 shadow-[0_1px_2px_rgba(31,77,58,0.22),0_4px_10px_rgba(31,77,58,0.12)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 size-2 rounded-full bg-secondary/45 border border-white shadow-sm z-10"
      />
      <div
        role="img"
        aria-label="Ardiansyah Halim Putra"
        className="relative size-14 sm:size-16 rounded-[8px] overflow-hidden bg-[#f2f5f2] border border-secondary/10 shadow-inner"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-no-repeat transition-opacity duration-200 group-hover/author:opacity-0"
          style={{
            backgroundImage: "url(/mascots/me-directions.webp)",
            backgroundSize: "300% 300%",
            backgroundPosition: "47% 50%",
          }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-no-repeat opacity-0 transition-opacity duration-200 group-hover/author:opacity-100"
          style={{
            backgroundImage: "url(/mascots/me-reactions.webp)",
            backgroundSize: "300% 300%",
            backgroundPosition: "97.5% 100%",
          }}
        />
      </div>
    </figure>
  );
}

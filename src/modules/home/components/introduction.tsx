import React from "react";

const SPARKLE_PATH =
  "M12 0C13.2 7.6 16.4 10.8 24 12C16.4 13.2 13.2 16.4 12 24C10.8 16.4 7.6 13.2 0 12C7.6 10.8 10.8 7.6 12 0Z";

function Sparkle({ className, delay, duration }: { className: string; delay: string; duration: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`pointer-events-none absolute animate-pulse motion-reduce:animate-none ${className}`}
      style={{ animationDelay: delay, animationDuration: duration }}
    >
      <path d={SPARKLE_PATH} />
    </svg>
  );
}

export default function IntroductionSection() {
  return (
    <article className="flex flex-col items-center gap-4 mt-10 md:mt-12 border-2 border-dashed border-secondary/20 rounded-[20px] md:rounded-[32px] p-6 pt-10 md:p-10 md:pt-14 lg:p-16 lg:pt-20 relative shadow-inner shadow-secondary/10">
      <div className="absolute top-[-28px] md:top-[-40px] left-[26px] md:left-[32px] lg:left-[54px] w-fit md:w-auto p-2 md:p-4 px-3 md:px-6 bg-primary">
        <div className="p-3 md:p-4 rounded-[8px] md:rounded-[14px] w-fit h-fit shadow-inner shadow-secondary/10 bg-secondary/[0.2]">
          <p className="shadowed-text text-primary text-[16px] md:text-[20px] font-[600]">
            Introduction
          </p>
        </div>
      </div>

      <section className="w-full flex flex-col sm:flex-row sm:items-end gap-3">
        <div className="flex items-end gap-3">
          <div className="relative p-4 rounded-[14px] md:rounded-[20px] w-fit h-fit shadow-inner shadow-secondary/10 bg-secondary/[0.01]">
            <Sparkle
              className="-top-2 -left-2 size-2.5 text-[#1f4d3a]/50"
              delay="0.4s"
              duration="4s"
            />
            <p className="shadowed-text text-[48px] md:text-[64px]">Hai</p>
          </div>
          <div className="rounded-[14px] md:rounded-[20px] w-[25px] md:w-[40px] h-[25px] md:h-[40px] flex items-center justify-center shadow-inner shadow-secondary/10 bg-secondary/[0.01]">
            <p className="shadowed-text leading-[0em] text-[36px] md:text-[52px] relative top-[-12px] md:top-[-16px]">
              ,
            </p>
          </div>
        </div>
        <div className="relative p-4 rounded-[14px] md:rounded-[20px] w-fit h-fit shadow-inner shadow-secondary/10 bg-secondary/[0.01]">
          <Sparkle
            className="-top-2.5 -right-2.5 size-3.5 text-[#b91c1c]/60"
            delay="0s"
            duration="3.6s"
          />
          <Sparkle
            className="top-1/2 -right-7 hidden sm:block size-2.5 text-[#1f4d3a]/40"
            delay="1.5s"
            duration="4.6s"
          />
          <Sparkle
            className="-bottom-2 left-1/4 size-2 text-[#b91c1c]/45"
            delay="2.1s"
            duration="4.2s"
          />
          <p className="shadowed-text text-[48px] md:text-[64px]">
            {"I'm Ardi"}
          </p>
        </div>
      </section>

      <p className="font-medium text-base md:text-lg w-full md:w-[550px] mr-auto text-pretty text-secondary/60">
        Frontend Developer with over three years of experience in crafting
        responsive and visually appealing websites.
      </p>
    </article>
  );
}

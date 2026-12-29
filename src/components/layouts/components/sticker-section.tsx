import React from "react";

export default function StickerSection({ text }: { text: string }) {
  return (
    <div className="shadow-[0_1px_2px_rgba(31,77,58,0.25),0_4px_10px_rgba(31,77,58,0.15)] p-1.5 rounded-2xl -rotate-2 hover:rotate-0 hover:-translate-y-0.5 duration-300">
      <div className="relative px-4 md:px-5 py-1.5 md:py-2.5 rounded-[10px] md:rounded-[12px] w-fit h-fit bg-secondary/30">
        <div className="absolute top-1 md:top-1.5 left-1 md:left-1.5 border-t-[2px] md:border-t-[3px] border-l-[2px] md:border-l-[3px] size-2 md:size-2.5 rounded-tl-md border-primary" />
        <p className="text-primary text-[16px] md:text-[20px] font-bold">
          {text}
        </p>
      </div>
    </div>
  );
}

import React from "react";
import StickerSection from "./sticker-section";

interface HeaderPageProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export default function HeaderPage({
  title,
  description,
  children,
}: HeaderPageProps) {
  return (
    <article className="gap-4 mt-10 md:mt-12 border-2 border-dashed border-secondary/20 rounded-[20px] md:rounded-[32px] p-6 pt-10 md:p-8 md:pt-[64px] lg:px-16 relative shadow-inner shadow-secondary/10">
      <div className="absolute top-[-36px] md:top-[-46px] left-[26px] md:left-[32px] lg:left-[54px] w-fit md:w-auto p-2 md:p-4 px-3 md:px-6 bg-primary">
        <StickerSection text={title} />
      </div>

      <section className="rounded-[20px] w-fit h-fit bg-secondary/[0.01]">
        <p className="font-medium text-base md:text-lg text-secondary/60 text-pretty">
          {description}
        </p>
      </section>

      {children}
    </article>
  );
}

import React from "react";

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
    <article className="gap-4 mt-10 md:mt-12 border-2 border-dashed border-secondary/20 rounded-[20px] md:rounded-[32px] p-6 pt-8 md:pt-12 md:pb-10 md:px-10 lg:px-16 relative shadow-inner shadow-secondary/10">
      <div className="absolute top-[-28px] md:top-[-40px] left-[26px] md:left-[32px] lg:left-[54px] w-fit md:w-auto p-2 md:p-4 px-3 md:px-6 bg-primary">
        <div className="p-3 md:p-4 rounded-[8px] md:rounded-[14px] w-fit h-fit shadow-inner shadow-secondary/10 bg-secondary/[0.2]">
          <p className="shadowed-text text-primary text-[16px] md:text-[20px] font-[600]">
            {title}
          </p>
        </div>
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

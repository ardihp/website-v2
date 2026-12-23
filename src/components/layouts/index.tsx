"use client";

import React, { ReactNode, useEffect } from "react";
import NavbarSection from "./navbar";
import FooterSection from "./footer";
import { AppProgressBar as ProgressBar } from "next-nprogress-bar";
import { usePathname } from "next/navigation";
import SnowDots from "../SnowDots";
import FairyLights from "../FairyLights";
import { Mascot } from "../mascot";

export default function LayoutSection({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    window.scroll({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <div className="relative flex flex-col min-h-screen">
      <SnowDots />
      <FairyLights />

      <div className="relative z-30 shadow shadow-secondary/10">
        <ProgressBar
          height="2.5px"
          color="#666666"
          options={{ showSpinner: false, easing: "ease-out" }}
          shallowRouting
        />
      </div>
      <NavbarSection />
      <main className="relative z-10 w-full h-full flex flex-col flex-grow">
        {children}
      </main>
      <div className="relative z-10">
        <FooterSection />
      </div>

      <div className="fixed bottom-4 left-4 md:bottom-6 md:left-6 z-30 drop-shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
        <Mascot
          directions="/mascots/me-directions.webp"
          reactions="/mascots/me-reactions.webp"
          size={84}
          className="!h-[64px] !w-[64px] md:!h-[84px] md:!w-[84px]"
          label="Ardi"
        />
      </div>
    </div>
  );
}

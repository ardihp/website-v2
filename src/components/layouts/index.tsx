"use client";

import React, { ReactNode, useEffect, useRef, useState } from "react";
import NavbarSection from "./navbar";
import FooterSection from "./footer";
import { AppProgressBar as ProgressBar } from "next-nprogress-bar";
import { usePathname } from "next/navigation";
import SnowDots from "../SnowDots";
import FairyLights from "../FairyLights";
import { Mascot, type MascotAnnouncement } from "../mascot";
import { isViewTransitionPending } from "@/lib/view-transition";

const PAGE_ANNOUNCEMENTS: Record<string, Omit<MascotAnnouncement, "id">> = {
  "/": {
    reaction: "delighted",
    text: "Hai! Nice to meet you",
  },
  "/about": {
    reaction: "bashful",
    text: "A little story about me ^^",
  },
  "/works": {
    reaction: "sparkle",
    text: "Stuff I've built & shipped!",
  },
  "/posts": {
    reaction: "delighted",
    text: "Notes & reflections I wrote",
  },
  "/posts/[slug]": {
    reaction: "heart",
    text: "Hope you enjoy reading this!",
  },
  "/not-found": {
    reaction: "surprised",
    text: "Oops, how did we get here?",
  },
};

function getRouteKey(pathname: string): string {
  if (pathname in PAGE_ANNOUNCEMENTS) {
    return pathname;
  }
  if (pathname.startsWith("/posts/")) {
    return "/posts/[slug]";
  }
  return "/not-found";
}

export default function LayoutSection({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [announcement, setAnnouncement] = useState<MascotAnnouncement | null>(
    null,
  );

  useEffect(() => {
    if (!isViewTransitionPending()) {
      window.scroll({ top: 0, behavior: "smooth" });
    }

    const routeKey = getRouteKey(pathname);
    const config = PAGE_ANNOUNCEMENTS[routeKey];
    if (config) {
      setAnnouncement({ id: routeKey, ...config });
    }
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
      {/* Space for the mobile bottom bar */}
      <div aria-hidden className="sm:hidden h-24" />

      <div className="fixed bottom-24 right-4 sm:bottom-4 md:bottom-6 md:right-6 z-30 drop-shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
        <Mascot
          directions="/mascots/me-directions.webp"
          reactions="/mascots/me-reactions.webp"
          size={84}
          className="!h-[64px] !w-[64px] md:!h-[84px] md:!w-[84px]"
          label="Ardi"
          announcement={announcement}
        />
      </div>
    </div>
  );
}

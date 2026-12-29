"use client";

import Image from "next/image";
import React from "react";
import NavbarItem from "./components/navbar-item";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import {
  DocumentStickerIcon,
  FolderStickerIcon,
  HomeStickerIcon,
  SmileStickerIcon,
} from "@/components/icons/sticker-icons";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export const menuItems = [
  { label: "Home", href: "/", icon: HomeStickerIcon },
  { label: "Posts", href: "/posts", icon: DocumentStickerIcon },
  { label: "Works", href: "/works", icon: FolderStickerIcon },
  { label: "About", href: "/about", icon: SmileStickerIcon },
];

const glass =
  "bg-white/70 backdrop-blur-xl border border-[var(--site-hairline)] shadow-[var(--shadow-nav)]";

export default function NavbarSection() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop (xl+): floating vertical icon rail on the left */}
      <header className="hidden xl:block">
        <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 pointer-events-none">
          <TooltipProvider delayDuration={100}>
            <nav
              aria-label="Main"
              className={cn(
                "pointer-events-auto flex flex-col items-center gap-1.5 rounded-full p-2",
                glass,
              )}
            >
              {menuItems.map(({ label, href, icon: Icon }) => {
                const active =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <Tooltip key={label}>
                    <TooltipTrigger asChild>
                      <Link
                        href={href}
                        aria-label={label}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex size-10 items-center justify-center rounded-full duration-200",
                          active
                            ? "bg-secondary/[0.08] shadow-inner opacity-100"
                            : "opacity-80 hover:opacity-100 hover:bg-secondary/[0.05]",
                        )}
                      >
                        <Icon className="size-7" />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent
                      side="right"
                      sideOffset={24}
                      className="nav-tooltip shadow-[0_1px_2px_rgba(31,77,58,0.25),0_4px_10px_rgba(31,77,58,0.15)] p-1 rounded-xl bg-white"
                    >
                      <div className="relative px-4 py-1.5 md:py-2 rounded-lg w-fit h-fit bg-secondary/30">
                        <div className="absolute bottom-[5px] right-[5px] border-b-[2px] border-r-[2px] size-1.5 rounded-br border-primary" />
                        <p className="text-primary text-sm font-semibold">
                          {label}
                        </p>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </nav>
          </TooltipProvider>
        </div>
        {/* Subtle top breathing room below the fairy lights */}
        <div aria-hidden className="h-14" />
      </header>

      {/* Tablet / small laptop (sm–xl): floating top pill */}
      <header className="hidden sm:block xl:hidden">
        <div className="fixed top-4 lg:top-6 inset-x-0 z-40 flex justify-center pointer-events-none">
          <nav
            aria-label="Main"
            className={cn(
              "pointer-events-auto flex items-center gap-2 md:gap-3 rounded-full p-1.5 pr-2",
              glass,
            )}
          >
            {menuItems.map((item) => (
              <NavbarItem key={item.label} href={item.href} text={item.label} />
            ))}
          </nav>
        </div>
        {/* Reserve the space the fixed pill takes */}
        <div aria-hidden className="h-[88px] lg:h-[104px]" />
      </header>

      {/* Mobile: small top spacing only; Home tab in the bottom bar replaces the logo */}
      <div aria-hidden className="sm:hidden h-6" />

      {/* Mobile: bottom bar */}
      <nav
        aria-label="Main"
        className={cn(
          "sm:hidden fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex items-center justify-around rounded-full p-1.5",
          glass,
        )}
      >
        {menuItems.map(({ label, href, icon: Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 rounded-full py-2 text-[11px] font-medium text-secondary duration-200",
                active
                  ? "bg-secondary/[0.06] shadow-inner opacity-100"
                  : "opacity-80 active:opacity-100",
              )}
            >
              <Icon className="size-6" />
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

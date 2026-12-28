"use client";

import Image from "next/image";
import React from "react";
import NavbarItem from "./components/navbar-item";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import {
  IconArticle,
  IconBriefcase,
  IconHome,
  IconUser,
} from "@tabler/icons-react";

export const menuItems = [
  { label: "Posts", href: "/posts" },
  { label: "Works", href: "/works" },
  { label: "About", href: "/about" },
];

const mobileItems = [
  { label: "Home", href: "/", icon: IconHome },
  { label: "Posts", href: "/posts", icon: IconArticle },
  { label: "Works", href: "/works", icon: IconBriefcase },
  { label: "About", href: "/about", icon: IconUser },
];

const glass =
  "bg-white/70 backdrop-blur-xl border border-[var(--site-hairline)] shadow-[var(--shadow-nav)]";

function Logo({ size }: { size: number }) {
  return (
    <Link
      href="/"
      className="relative overflow-hidden shrink-0"
      style={{ width: size, height: size }}
    >
      <Image
        src="/logo.png"
        fill
        alt="Logo Website"
        className="object-cover"
        sizes="100px"
        priority
      />
    </Link>
  );
}

export default function NavbarSection() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop / tablet: floating sticky pill */}
      <header className="hidden sm:block">
        <div className="fixed top-4 lg:top-6 inset-x-0 z-40 flex justify-center pointer-events-none">
          <nav
            aria-label="Main"
            className={cn(
              "pointer-events-auto flex items-center gap-2 md:gap-3 rounded-full p-1.5 pr-2",
              glass,
            )}
          >
            <Logo size={40} />
            <span className="h-5 w-px bg-secondary/15" aria-hidden />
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
        {mobileItems.map(({ label, href, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 rounded-full py-2 text-[11px] font-medium text-secondary duration-200",
                active
                  ? "bg-secondary/[0.06] shadow-inner opacity-100"
                  : "opacity-60 active:opacity-100",
              )}
            >
              <Icon className="size-5" stroke={active ? 2 : 1.5} />
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarItemProps {
  href: string;
  text: string;
}

export default function NavbarItem({ href, text, ...rest }: NavbarItemProps) {
  const pathname = usePathname();

  return (
    <Link
      href={pathname.match(href) ? "" : href}
      {...rest}
      className={`${
        pathname.match(href)
          ? "opacity-100 shadow-inner"
          : "opacity-70 hover:opacity-100 active:shadow-inner"
      } duration-300 py-2 px-3 border-secondary/20 shadow-secondary/15 bg-secondary/[0.01] rounded-lg w-full text-center text-secondary text-xs md:text-sm font-medium`}
    >
      {text}
    </Link>
  );
}

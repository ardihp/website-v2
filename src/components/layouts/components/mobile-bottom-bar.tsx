import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { glass, menuItems } from "../navbar";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function MobileBottomBar() {
  const pathname = usePathname();
  const router = useRouter();
  const barRef = useRef<HTMLDivElement>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);
  const dragging = useRef(false);

  const activeIndex = menuItems.findIndex(({ href }) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href),
  );
  const shownIndex = dragIndex ?? pendingIndex ?? activeIndex;

  useEffect(() => {
    setPendingIndex(null);
  }, [pathname]);

  // Index under the pointer, or null when the finger is far away from the bar.
  const indexFromPoint = (x: number, y: number): number | null => {
    const rect = barRef.current?.getBoundingClientRect();
    if (!rect) return null;
    if (y < rect.top - 56 || y > rect.bottom + 56) return null;
    const ratio = (x - rect.left) / rect.width;
    return Math.min(
      menuItems.length - 1,
      Math.max(0, Math.floor(ratio * menuItems.length)),
    );
  };

  const moveTo = (next: number | null) => {
    if (next !== null && next !== dragIndex) navigator.vibrate?.(8);
    setDragIndex(next);
  };

  const end = (commit: boolean) => {
    if (!dragging.current) return;
    dragging.current = false;
    const target = commit ? dragIndex : null;
    setDragIndex(null);
    if (target === null || target === activeIndex) return;
    setPendingIndex(target);
    router.push(menuItems[target].href);
  };

  return (
    <nav
      aria-label="Main"
      className={cn(
        "sm:hidden fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 rounded-full p-1.5 touch-none select-none",
        glass,
      )}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        moveTo(indexFromPoint(e.clientX, e.clientY));
      }}
      onPointerMove={(e) => {
        if (dragging.current) moveTo(indexFromPoint(e.clientX, e.clientY));
      }}
      onPointerUp={() => end(true)}
      onPointerCancel={() => end(false)}
      // Pointer navigation is handled on release; only keyboard clicks (detail 0) reach the links.
      onClickCapture={(e) => {
        if (e.detail > 0) e.preventDefault();
      }}
    >
      <div ref={barRef} className="relative flex items-center">
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-0 left-0 rounded-full bg-secondary/[0.08] shadow-inner transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)]",
            shownIndex < 0 ? "opacity-0" : "opacity-100",
          )}
          style={{
            width: `${100 / menuItems.length}%`,
            transform: `translateX(${Math.max(shownIndex, 0) * 100}%)${
              dragIndex !== null ? " scale(1.06)" : ""
            }`,
          }}
        />
        {menuItems.map(({ label, href, icon: Icon }, i) => (
          <Link
            key={label}
            href={href}
            draggable={false}
            aria-current={i === activeIndex ? "page" : undefined}
            className={cn(
              "relative flex flex-1 flex-col items-center gap-0.5 rounded-full py-2 text-[11px] font-medium text-secondary duration-200",
              i === shownIndex ? "opacity-100" : "opacity-80",
            )}
          >
            <Icon className="size-6" />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

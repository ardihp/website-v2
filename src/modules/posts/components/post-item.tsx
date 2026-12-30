"use client";

import ImageKit from "@/components/layouts/components/imagekit";
import Link from "next/link";
import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PostItemProps } from "../view";
import dayjs from "dayjs";
import { cn } from "@/lib/utils";
import {
  navigateWithPostTransition,
  shouldInterceptClick,
} from "@/lib/view-transition";

interface PostItemsProps {
  post: PostItemProps;
  index?: number;
}

export default function PostItem({ post, index = 0 }: PostItemsProps) {
  const router = useRouter();
  const thumbRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const tilt = index % 2 === 0 ? -1.4 : 1.4;
  const hoverTilt = index % 2 === 0 ? -0.6 : 0.6;
  const href = `/posts/${post.slug}`;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!shouldInterceptClick(event)) return;
    event.preventDefault();
    navigateWithPostTransition(thumbRef.current, () => router.push(href));
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      scroll
      passHref
      className="group block h-full"
    >
      <motion.div
        initial={
          shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 20, scale: 0.96, rotate: tilt }
        }
        whileInView={
          shouldReduceMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                y: 0,
                scale: 1,
                rotate: 0,
                transition: {
                  type: "spring",
                  stiffness: 280,
                  damping: 22,
                  delay: Math.min(index * 0.07, 0.35),
                },
              }
        }
        whileHover={
          shouldReduceMotion ? undefined : { y: -6, rotate: hoverTilt }
        }
        whileTap={shouldReduceMotion ? undefined : { y: -1, scale: 0.985 }}
        onHoverStart={() => {
          setIsHovered(true);
          router.prefetch(href);
        }}
        onHoverEnd={() => setIsHovered(false)}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className="flex flex-col items-center gap-2 h-full w-full p-4 rounded-[32px] shadow-inner shadow-secondary/10 bg-secondary/[0.01] relative transition-shadow duration-500 hover:shadow-[0_1px_2px_rgba(31,77,58,0.25),0_4px_10px_rgba(31,77,58,0.15)]"
      >
        <div
          ref={thumbRef}
          className="relative h-[280px] md:h-[320px] w-full rounded-[20px] overflow-hidden"
        >
          <ImageKit
            src={post.body.thumbnail}
            alt="Blog Cover Image"
            className="object-cover object-center w-full transition-transform duration-500 ease-out group-hover:scale-[1.06]"
            sizes="600px"
            fill
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 transition-transform duration-700 ease-out group-hover:translate-x-[120%]"
          />
        </div>

        <div className="absolute bottom-6 w-[calc(100%_-_48px)] flex flex-col gap-2">
          <div className="flex items-center gap-2">
            {post.body.tags.split(",").map((tag, number) => (
              <div
                key={number}
                className="flex gap-1 items-center bg-primary/5 py-[5px] px-[10px] backdrop-blur-sm border border-primary/10 rounded-[16px] w-fit transition-all duration-300 group-hover:bg-primary/15 group-hover:border-primary/25 group-hover:-translate-y-0.5"
              >
                <p className="text-xs text-primary">{tag.trim()}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2 p-3 bg-primary/5 backdrop-blur-sm border border-primary/10 rounded-[16px] transition-all duration-300 group-hover:bg-primary/10 group-hover:border-primary/20">
            <p
              className="font-bricolage text-lg font-medium leading-5 text-pretty line-clamp-1 text-primary"
              title={post.body.title}
            >
              {post.body.title}
            </p>
            <p className="font-plusJakarta text-xs font-medium text-pretty line-clamp-2 text-primary/90">
              {post.body.abstract}
            </p>
          </div>
        </div>

        <div
          className={cn(
            "absolute top-6 right-6 flex gap-1 items-center bg-primary/5 py-[5px] px-[10px] backdrop-blur-sm border border-primary/10 rounded-[16px] w-fit group-hover:bg-primary/15 group-hover:border-primary/25",
            "transition-all duration-300 ease-[cubic-bezier(0.22,1.35,0.36,1)]",
            index % 2 === 0
              ? "group-hover:-rotate-[0.5deg]"
              : "group-hover:rotate-[0.5deg]",
          )}
        >
          <p className="text-xs text-primary">
            {dayjs(post.body.publishedOn).format("MMM D, YYYY")}
          </p>
        </div>

        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: 12, y: 12 }
              }
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 6, y: 6 }
              }
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="pointer-events-none absolute top-1 md:top-7 left-1 md:left-7 border-t-[2px] md:border-t-[4px] border-l-[2px] md:border-l-[4px] size-2 md:size-4 rounded-tl-lg border-primary"
            />
          )}
        </AnimatePresence>
      </motion.div>
    </Link>
  );
}

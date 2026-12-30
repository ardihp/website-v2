"use client";

import React, { useEffect, useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import dayjs from "dayjs";
import { MDXRemote, MDXRemoteSerializeResult } from "next-mdx-remote";
import { getAnchor, mdxComponents } from "@/data/mdx-components";
import { useScrollspy } from "@/hooks/use-scrollspy";
import { cn } from "@/lib/utils";
import { usePathname, useRouter } from "next/navigation";
import readTime from "@/lib/read-time";
import { finishViewTransition } from "@/lib/view-transition";
import dynamic from "next/dynamic";
import TimeBoard from "./components/time-board";
import PegboardShelf from "./components/pegboard-shelf";
import ChessClock from "./components/chess-clock";
import Portrait from "./components/portrait";

const ArrowToTop = dynamic(() => import("../components/arrow-to-top"));
const ImageKit = dynamic(
  () => import("@/components/layouts/components/imagekit"),
);

export interface DetailPostItemProps {
  body: {
    title: string;
    seoTitle: string;
    abstract: string;
    thumbnail: string;
    publishedOn: string;
    tags: string;
  };
  content: any;
}

interface PostBySlugViewProps {
  slug: string;
  post: DetailPostItemProps;
  mdxSource: MDXRemoteSerializeResult;
}

export default function PostBySlugView({
  slug,
  post,
  mdxSource,
}: PostBySlugViewProps) {
  const [showScroll, setShowScroll] = useState(false);
  const [spyProps, setSpyProps] = useState({ elements: [], options: {} });
  const [currentActive] = useScrollspy(spyProps.elements, spyProps.options);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    finishViewTransition();
  }, [slug]);

  const tableContents =
    post.content.split("\n").filter((line: string) => line.startsWith("#")) ||
    [];

  const readingTime = readTime(mdxSource.compiledSource) || 0;

  const handleScroll = () => {
    if (scrollY >= 250) {
      setShowScroll(true);
    } else {
      setShowScroll(false);
    }

    setSpyProps({
      elements: tableContents.map((_: any, key: number) =>
        document.querySelector(`div[id=section-${key + 1}]`),
      ),
      options: { offset: 160 },
    });
  };

  useEffect(() => {
    document.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleTOCClick = (content: string) => {
    router.push(`${pathname}#${getAnchor(content)}`);
  };

  return (
    <>
      <div className="flex flex-col gap-4 w-full max-w-screen-lg mx-auto relative px-4 md:px-6 xl:px-0">
        <div className="flex flex-col gap-4 w-full text-sm">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <Link
                  href="/"
                  className="text-secondary opacity-50 hover:opacity-80 font-medium duration-200"
                >
                  Home
                </Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbItem>
                <Link
                  href="/posts"
                  className="text-secondary opacity-50 hover:opacity-80 font-medium duration-200"
                >
                  Posts
                </Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbItem className="text-secondary opacity-80 font-medium">
                {post.body.title}
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <header className="pegboard relative flex flex-col gap-5 md:gap-10 rounded-[24px] p-5 pt-9 sm:p-8 sm:pt-11 md:p-10 md:pt-12 mt-2">
            {/* Corner mounting pegs */}
            {[
              "top-3.5 left-3.5",
              "top-3.5 right-3.5",
              "bottom-3.5 left-3.5",
              "bottom-3.5 right-3.5",
            ].map((pos) => (
              <span
                key={pos}
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute flex size-3 items-center justify-center rounded-full bg-white border border-secondary/20 shadow-[0_1px_2px_rgba(31,77,58,0.18),inset_0_1px_1px_rgba(255,255,255,0.9)]",
                  pos,
                )}
              >
                <span className="size-1 rounded-full bg-secondary/25" />
              </span>
            ))}

            <div className="flex gap-12 justify-between">
              <div className="flex flex-col gap-10">
                {/* Pinned sticker tags */}
                {/* <div className="flex flex-wrap items-center gap-2.5">
                  {post.body.tags
                    .split(",")
                    .map((tag: string) => tag.trim())
                    .filter(Boolean)
                    .map((tag: string, index: number) => (
                      <div
                        key={index}
                        className="p-1 rounded-xl bg-white shadow-[0_1px_2px_rgba(31,77,58,0.22),0_4px_10px_rgba(31,77,58,0.14)] odd:-rotate-2 even:rotate-2 hover:rotate-0 hover:-translate-y-0.5 transition-all duration-200"
                      >
                        <div className="relative px-3 py-1 rounded-[8px] bg-secondary/45">
                          <div className="absolute top-1 left-1 border-t-[2px] border-l-[2px] size-2 rounded-tl-sm border-primary" />
                          <p className="font-plusJakarta text-xs font-bold text-primary leading-none whitespace-nowrap">
                            {tag}
                          </p>
                        </div>
                      </div>
                    ))}
                </div> */}

                {/* Pinned title note card */}
                <div className="flex flex-col gap-2.5 p-4 sm:p-6 rounded-2xl bg-white/95 border border-secondary/10 shadow-[0_1px_2px_rgba(31,77,58,0.14),0_6px_16px_rgba(31,77,58,0.06)]">
                  <h1 className="font-bricolage font-bold text-[26px] sm:text-[34px] md:text-[42px] leading-[1.1] text-secondary/85 text-balance">
                    {post.body.title}
                  </h1>
                  <p className="font-plusJakarta text-sm md:text-base font-medium leading-relaxed text-secondary/55 text-pretty">
                    {post.body.abstract}
                  </p>
                </div>

                {/* Wooden pegboard shelf holding metadata & studio props */}
                <PegboardShelf date={post.body.publishedOn}>
                  <Portrait />

                  <ChessClock minutes={readingTime} />
                </PegboardShelf>
              </div>

              {/* Pinned hero photo frame (kept straight for clean post-cover transition) */}
              <div className="relative group p-2 md:p-3 rounded-[20px] md:rounded-[24px] w-full max-w-xs bg-white shadow-[0_1px_2px_rgba(31,77,58,0.22),0_8px_20px_rgba(31,77,58,0.12)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-10 h-4 w-16 rounded-sm bg-secondary/15 border border-white/80 shadow-sm -rotate-1 backdrop-blur-[2px]"
                />
                <div
                  style={{ viewTransitionName: "post-cover" }}
                  className="relative h-full w-full rounded-[12px] md:rounded-[14px] overflow-hidden"
                >
                  <ImageKit
                    src={post.body.thumbnail}
                    alt="Blog Thumbnail Image"
                    className="object-cover object-center w-full scale-100 group-hover:scale-110 duration-300"
                    sizes="1280px"
                    loading="eager"
                    fill
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 transition-transform duration-700 ease-out group-hover:translate-x-[120%]"
                  />
                  <div className="absolute top-1 md:top-2 left-1 md:left-2 border-t-[2px] md:border-t-[3px] border-l-[2px] md:border-l-[3px] size-2 md:size-3 rounded-tl-md border-primary" />
                </div>
              </div>
            </div>
          </header>
        </div>

        <div className="max-w-xl mx-auto mt-6 md:mt-12" id="main-content">
          <MDXRemote {...mdxSource} components={mdxComponents} lazy={true} />
        </div>
      </div>

      <ArrowToTop showScroll={showScroll} />
    </>
  );
}

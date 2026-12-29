import React from "react";
import Link from "next/link";
import type { PostItemProps } from "@/modules/posts/view";
import dynamic from "next/dynamic";
import StickerSection from "@/components/layouts/components/sticker-section";

const HorizontalPostItem = dynamic(
  () => import("@/modules/posts/components/horizontal-post-item"),
);

interface RecentPostSectionProps {
  posts: PostItemProps[];
}

export default function RecentPostSection({ posts }: RecentPostSectionProps) {
  return (
    <article className="flex flex-col items-center gap-4 border-2 border-dashed border-[#1f4d3a]/20 rounded-[20px] md:rounded-[32px] p-6 pt-10 md:p-10 md:pt-14 lg:p-16 lg:pt-20 relative shadow-inner shadow-secondary/10">
      <div className="absolute top-[-34px] md:top-[-46px] md:w-[calc(100%_-_108px)] flex items-center justify-between mx-auto left-[26px] md:left-[32px] lg:left-[54px] p-2 md:p-4 px-3 md:px-6 bg-primary">
        <StickerSection text={`Recent posts I've shared`} />

        <Link href="/posts" scroll className="hidden md:block">
          <p className="shadowed-text text-base text-secondary/60 hover:underline underline-offset-0 hover:underline-offset-4 decoration-2 decoration-secondary/60 duration-300">
            view posts
          </p>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 w-full">
        {posts?.map(
          (post: PostItemProps, index: number) =>
            index < 3 && <HorizontalPostItem key={index} post={post} />,
        )}
      </div>
    </article>
  );
}

"use client";

import React, { ReactNode, useEffect, useState } from "react";
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandSpotify,
  IconLetterCSmall,
  IconLetterVSmall,
  IconLink,
  IconMoodSadDizzy,
  IconSparkles,
} from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { menuItems } from "./navbar";
import DelayedItem from "./components/delayed-item";
import { Skeleton } from "../ui/skeleton";

function ContactItem({ icon, link }: { icon: ReactNode; link: string }) {
  return (
    <Link href={link} className="group w-fit" target="_blank" passHref>
      <div className="flex items-center gap-2 text-xs md:text-base opacity-50 hover:opacity-100 duration-200">
        {icon}
      </div>
    </Link>
  );
}

interface SongItem {
  isPlaying: boolean;
  title: string;
  artist: string;
  album: string;
  albumImageUrl: string;
  songUrl: string;
}

export default function FooterSection() {
  const pathname = usePathname();
  const [song, setSong] = useState<SongItem | null>(null);
  const [loadingSong, setLoadingSong] = useState<boolean>(true);

  useEffect(() => {
    const fetchNowPlaying = async () => {
      const res = await fetch("/api/spotify");
      const data = await res.json();
      if (!data.error) setSong(data);
      setLoadingSong(false);
    };
    fetchNowPlaying();

    // Optional: refresh every 60 seconds
    const interval = setInterval(fetchNowPlaying, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="w-full py-6 md:py-12 xl:py-16">
      <section
        className={cn(
          "w-full max-w-screen-lg mx-auto duration-500",
          pathname.includes("/posts/") ? "px-0" : "px-4 md:px-12",
        )}
      >
        <div className="w-full grid grid-cols-[repeat(4,1fr)] lg:grid-cols-[repeat(8,1fr)] border-2 border-secondary/20 border-dashed rounded-3xl shadow-inner overflow-hidden">
          {/* Spotify */}
          <div className="col-span-4 lg:col-span-2 lg:row-span-3 border-b-2 lg:border-b-0 border-secondary/20 border-dashed flex flex-col justify-between gap-4 p-5 relative overflow-hidden">
            <IconBrandSpotify
              aria-hidden="true"
              className="pointer-events-none size-16 absolute -bottom-4 -right-4 rotate-[20deg] text-secondary/5"
            />

            <div className="w-full flex items-start justify-between gap-2">
              {loadingSong ? (
                <Skeleton className="size-16 rounded-xl shrink-0" />
              ) : song?.albumImageUrl ? (
                <div className="shadow-[0_1px_2px_rgba(31,77,58,0.25),0_4px_10px_rgba(31,77,58,0.15)] p-1.5 rounded-2xl -rotate-2 hover:rotate-0 hover:-translate-y-0.5 duration-300">
                  <div className="relative rounded-[6px] md:rounded-[12px] w-fit h-fit bg-secondary/30 overflow-hidden">
                    <Link
                      href={song.songUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={song.albumImageUrl}
                        width={52}
                        height={52}
                        alt={song.album || song.title || "Album cover"}
                        className="size-full object-cover grayscale hover:grayscale-0 duration-300"
                        title={`${song?.title} - ${song?.artist}`}
                      />
                    </Link>
                    <div className="absolute top-1.5 left-1.5 border-t-[3px] border-l-[3px] size-2.5 rounded-tl-md border-primary" />
                  </div>
                </div>
              ) : (
                <div className="size-16 rounded-xl overflow-hidden border border-black/[0.06] bg-secondary/5 shrink-0 flex items-center justify-center">
                  <IconMoodSadDizzy className="size-6 text-secondary/30" />
                </div>
              )}

              <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                <div className="flex gap-0.5 items-center">
                  <div className="h-[10px] w-0.5 bg-secondary/40 rounded-full animate-music-audio" />
                  <div className="h-[10px] w-0.5 bg-secondary/40 rounded-full animate-music-audio delay-200" />
                  <div className="h-[10px] w-0.5 bg-secondary/40 rounded-full animate-music-audio delay-500" />
                  <div className="h-[10px] w-0.5 bg-secondary/40 rounded-full animate-music-audio delay-75" />
                </div>
                <p className="text-xs text-secondary/40 font-medium">
                  {song?.isPlaying ? "Online" : "Offline"}
                </p>
              </div>
            </div>

            <div className="w-full flex flex-col gap-0.5 min-w-0">
              {loadingSong ? (
                <>
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-3 w-20" />
                </>
              ) : (
                <>
                  <DelayedItem start="bottom" end="top" delay={0.25}>
                    <Link
                      href={song?.songUrl || "#"}
                      className="block w-full"
                      target="_blank"
                      referrerPolicy="no-referrer"
                      title={song?.title}
                      passHref
                    >
                      <p className="font-semibold text-sm text-secondary/70 capitalize hover:text-[#1f4d3a] duration-200 truncate">
                        {song?.title || "Not playing"}
                      </p>
                    </Link>
                  </DelayedItem>

                  <DelayedItem start="bottom" end="top" delay={0.4}>
                    <p className="font-plusJakarta font-bold text-xs text-secondary/45 capitalize truncate">
                      {song?.artist || "Spotify"}
                    </p>
                  </DelayedItem>
                </>
              )}
            </div>
          </div>

          {/* Link pages */}
          <div className="col-span-4 lg:col-span-3 lg:border-2 border-secondary/20 border-dashed lg:border-t-0 flex gap-12 items-center justify-center h-20">
            {menuItems
              .filter((link) => link.label !== "Home")
              .map((link) => (
                <Link
                  href={link.href}
                  key={link.label}
                  className="text-xs font-semibold text-secondary/50 hover:text-secondary duration-200"
                >
                  {link.label}
                </Link>
              ))}
          </div>

          {/* Availability / Quick CTA */}
          <div className="col-span-4 lg:col-span-3 border-t-2 lg:border-b-2 lg:border-t-0 border-secondary/20 border-dashed h-20 flex items-center justify-between gap-3 px-6 relative overflow-hidden">
            <IconSparkles
              aria-hidden="true"
              className="pointer-events-none size-14 absolute -bottom-4 -right-3 rotate-12 text-secondary/5"
            />
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1f4d3a]/20 bg-[#edf4f0] px-2.5 py-0.5 text-[11px] font-medium text-[#1f4d3a] shrink-0">
                <span className="size-1.5 rounded-full bg-[#1f4d3a] animate-pulse motion-reduce:animate-none" />
                Available
              </span>
              <p className="hidden sm:block text-xs font-medium text-secondary/55 truncate">
                Let&apos;s build something
              </p>
            </div>
            <Link
              href="mailto:ardihp8@gmail.com"
              className="shrink-0 inline-flex items-center gap-0.5 text-xs font-semibold text-secondary/80 hover:text-[#1f4d3a] underline-offset-4 hover:underline duration-200"
            >
              Say hi
              <IconArrowUpRight className="size-3.5" />
            </Link>
          </div>

          {/* Social Media */}
          <div className="col-span-4 lg:col-span-2 border-y-2 lg:border-x-2 lg:border-y-0 border-secondary/20 border-dashed flex gap-8 lg:gap-5 justify-center items-center h-20 p-4 relative overflow-hidden">
            <IconLink className="size-14 absolute -bottom-4 -right-4 lg:-top-4 lg:-right-4 -rotate-[90deg] text-secondary/5" />
            <ContactItem
              icon={
                <IconBrandInstagram className="text-secondary size-6 lg:size-5" />
              }
              link="https://www.instagram.com/ardi.hp/"
            />
            <ContactItem
              icon={
                <IconBrandGithub className="text-secondary size-6 lg:size-5" />
              }
              link="https://github.com/ardihp"
            />
            <ContactItem
              icon={
                <IconBrandLinkedin className="text-secondary size-6 lg:size-5" />
              }
              link="https://www.linkedin.com/in/ardi-hp"
            />
            <ContactItem
              icon={
                <div className="flex items-center gap-0">
                  <IconLetterCSmall className="text-secondary ml-[-10px] lg:ml-[-4px] size-8 lg:size-6" />
                  <IconLetterVSmall className="text-secondary ml-[-20px] lg:ml-[-14px] md:ml-[-16px] size-8 lg:size-6" />
                </div>
              }
              link="https://drive.google.com/file/d/1W771KkKruTaHKY2PT_Z3NiGYe8J5gyCu/view?usp=sharing"
            />
          </div>

          {/* Made with */}
          <div className="col-span-2 lg:border-r-2 border-secondary/20 border-dashed hidden lg:flex flex-col items-center justify-center h-20">
            <p className="text-secondary/60 font-semibold text-xs">
              Made with ❤️ & 🥴
            </p>
          </div>

          {/* Copyright */}
          <div className="col-span-4 lg:col-span-2 flex items-center justify-center h-20">
            <p className="text-secondary/60 font-semibold text-xs">
              Copyright © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
}

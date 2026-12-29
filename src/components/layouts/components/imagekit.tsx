"use client";

import { IKImageProps, Image } from "@imagekit/next";

const urlEndpoint = process.env.NEXT_PUBLIC_URL_ENDPOINT;

export default function ImageKit(props: IKImageProps) {
  return (
    <>
      <Image urlEndpoint={urlEndpoint} loading="lazy" {...props} />
      <div className="w-full h-full absolute top-0 duration-700 bg-black/30" />
    </>
  );
}

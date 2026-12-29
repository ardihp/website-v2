"use client";

import React, { useId } from "react";
import { cn } from "@/lib/utils";

export interface StickerIconProps extends Omit<
  React.SVGProps<SVGSVGElement>,
  "color"
> {
  color?: string;
}

/** Adapted from Solar by 480 Design, CC BY 4.0. */
export function HomeStickerIcon({
  className,
  color = "#BAC9C3",
  ...props
}: StickerIconProps) {
  const filterId = `sticker-home-${useId().replace(/:/g, "")}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      overflow="visible"
      aria-hidden="true"
      className={cn("alive-sticker-home shrink-0", className)}
      style={{ color }}
      {...props}
    >
      <style>{`
@keyframes alive-sticker-home_1{0%{transform:translate(0px,0px);opacity:1}1.65%{transform:translate(0px,0px);opacity:1}3.3%{transform:translate(0px,0px);opacity:0}96.7%{transform:translate(0px,0px);opacity:0}98.35%{transform:translate(0px,0px);opacity:1}100%{transform:translate(0px,0px);opacity:1}}
@keyframes alive-sticker-home_2{0%{transform:translate(0px,0px);opacity:0}1.65%{transform:translate(0px,0px);opacity:1}98.35%{transform:translate(0px,0px);opacity:1}100%{transform:translate(0px,0px);opacity:0}}
@keyframes alive-sticker-home_3{0%{transform:translate(0px,0px);opacity:1}12.62%{transform:translate(0px,0px);opacity:0}87.38%{transform:translate(0px,0px);opacity:0}100%{transform:translate(0px,0px);opacity:1}}
@keyframes alive-sticker-home_4{0%{transform:translate(0px,0px);opacity:1}12.62%{transform:translate(0px,0px);opacity:0}87.38%{transform:translate(0px,0px);opacity:0}100%{transform:translate(0px,0px);opacity:1}}
@keyframes alive-sticker-home_5{0%{transform:translate(12px,22px) scale(1,1) translate(-12px,-22px)}1.61%{transform:translate(12px,22px) scale(1.012,0.985) translate(-12px,-22px)}3.23%{transform:translate(12px,22px) scale(1.018,0.977) translate(-12px,-22px)}8.06%{transform:translate(12px,22px) scale(1.02,0.975) translate(-12px,-22px)}11.29%{transform:translate(12px,22px) scale(1.018,0.978) translate(-12px,-22px)}14.52%{transform:translate(12px,22px) scale(1.011,0.986) translate(-12px,-22px)}16.13%{transform:translate(12px,22px) scale(1.005,0.993) translate(-12px,-22px)}19.35%{transform:translate(12px,22px) scale(0.989,1.014) translate(-12px,-22px)}20.97%{transform:translate(12px,22px) scale(0.982,1.022) translate(-12px,-22px)}22.58%{transform:translate(12px,22px) scale(0.978,1.028) translate(-12px,-22px)}25.81%{transform:translate(12px,22px) scale(0.973,1.034) translate(-12px,-22px)}32.26%{transform:translate(12px,22px) scale(0.973,1.034) translate(-12px,-22px)}40.32%{transform:translate(12px,22px) scale(0.983,1.021) translate(-12px,-22px)}51.61%{transform:translate(12px,22px) scale(0.987,1.016) translate(-12px,-22px)}54.84%{transform:translate(12px,22px) scale(0.992,1.01) translate(-12px,-22px)}58.06%{transform:translate(12px,22px) scale(0.999,1.001) translate(-12px,-22px)}59.68%{transform:translate(12px,22px) scale(1.032,0.96) translate(-12px,-22px)}61.29%{transform:translate(12px,22px) scale(1.05,0.938) translate(-12px,-22px)}62.9%{transform:translate(12px,22px) scale(1.056,0.931) translate(-12px,-22px)}64.52%{transform:translate(12px,22px) scale(1.056,0.93) translate(-12px,-22px)}66.13%{transform:translate(12px,22px) scale(1.052,0.934) translate(-12px,-22px)}67.74%{transform:translate(12px,22px) scale(1.045,0.943) translate(-12px,-22px)}69.35%{transform:translate(12px,22px) scale(1.035,0.956) translate(-12px,-22px)}74.19%{transform:translate(12px,22px) scale(0.999,1.001) translate(-12px,-22px)}75.81%{transform:translate(12px,22px) scale(0.991,1.012) translate(-12px,-22px)}77.42%{transform:translate(12px,22px) scale(0.985,1.018) translate(-12px,-22px)}79.03%{transform:translate(12px,22px) scale(0.984,1.02) translate(-12px,-22px)}80.65%{transform:translate(12px,22px) scale(0.986,1.018) translate(-12px,-22px)}88.71%{transform:translate(12px,22px) scale(1.004,0.995) translate(-12px,-22px)}91.94%{transform:translate(12px,22px) scale(1.004,0.994) translate(-12px,-22px)}100%{transform:translate(12px,22px) scale(1,1) translate(-12px,-22px)}}
@keyframes alive-sticker-home_6{0%{transform:translate(15.75px,12px) scale(0,1) translate(-15.75px,-12px)}1.61%{transform:translate(15.75px,12px) scale(0.562,1) translate(-15.75px,-12px)}3.23%{transform:translate(15.75px,12px) scale(0.77,1) translate(-15.75px,-12px)}4.84%{transform:translate(15.75px,12px) scale(0.8,1) translate(-15.75px,-12px)}8.06%{transform:translate(15.75px,12px) scale(1,1) translate(-15.75px,-12px)}56.45%{transform:translate(15.75px,12px) scale(1,1) translate(-15.75px,-12px)}58.06%{transform:translate(15.75px,12px) scale(0.2,1) translate(-15.75px,-12px)}59.68%{transform:translate(15.75px,12px) scale(0,1) translate(-15.75px,-12px)}100%{transform:translate(15.75px,12px) scale(0,1) translate(-15.75px,-12px)}}
@keyframes alive-sticker-home_7{0%{transform:translate(8.25px,17.25px) scale(1,1.25) translate(-8.25px,-17.25px)}1.61%{transform:translate(8.25px,17.25px) scale(0.93,1.228) translate(-8.25px,-17.25px)}3.23%{transform:translate(8.25px,17.25px) scale(0.904,1.22) translate(-8.25px,-17.25px)}4.84%{transform:translate(8.25px,17.25px) scale(0.9,1.219) translate(-8.25px,-17.25px)}6.45%{transform:translate(8.25px,17.25px) scale(0.888,1.215) translate(-8.25px,-17.25px)}8.06%{transform:translate(8.25px,17.25px) scale(0.851,1.203) translate(-8.25px,-17.25px)}9.68%{transform:translate(8.25px,17.25px) scale(0.791,1.185) translate(-8.25px,-17.25px)}11.29%{transform:translate(8.25px,17.25px) scale(0.713,1.16) translate(-8.25px,-17.25px)}12.9%{transform:translate(8.25px,17.25px) scale(0.62,1.131) translate(-8.25px,-17.25px)}14.52%{transform:translate(8.25px,17.25px) scale(0.517,1.099) translate(-8.25px,-17.25px)}17.74%{transform:translate(8.25px,17.25px) scale(0.306,1.033) translate(-8.25px,-17.25px)}19.35%{transform:translate(8.25px,17.25px) scale(0.21,1.003) translate(-8.25px,-17.25px)}20.97%{transform:translate(8.25px,17.25px) scale(0.127,1) translate(-8.25px,-17.25px)}22.58%{transform:translate(8.25px,17.25px) scale(0.063,1) translate(-8.25px,-17.25px)}24.19%{transform:translate(8.25px,17.25px) scale(0.02,1) translate(-8.25px,-17.25px)}25.81%{transform:translate(8.25px,17.25px) scale(0.001,1) translate(-8.25px,-17.25px)}27.42%{transform:translate(8.25px,17.25px) scale(0,1) translate(-8.25px,-17.25px)}37.1%{transform:translate(8.25px,17.25px) scale(0,1) translate(-8.25px,-17.25px)}38.71%{transform:translate(8.25px,17.25px) scale(0.002,1) translate(-8.25px,-17.25px)}40.32%{transform:translate(8.25px,17.25px) scale(0.008,1) translate(-8.25px,-17.25px)}41.94%{transform:translate(8.25px,17.25px) scale(0.019,1) translate(-8.25px,-17.25px)}43.55%{transform:translate(8.25px,17.25px) scale(0.04,1) translate(-8.25px,-17.25px)}45.16%{transform:translate(8.25px,17.25px) scale(0.071,1) translate(-8.25px,-17.25px)}46.77%{transform:translate(8.25px,17.25px) scale(0.115,1) translate(-8.25px,-17.25px)}48.39%{transform:translate(8.25px,17.25px) scale(0.174,1) translate(-8.25px,-17.25px)}50%{transform:translate(8.25px,17.25px) scale(0.251,1.016) translate(-8.25px,-17.25px)}51.61%{transform:translate(8.25px,17.25px) scale(0.347,1.046) translate(-8.25px,-17.25px)}53.23%{transform:translate(8.25px,17.25px) scale(0.465,1.083) translate(-8.25px,-17.25px)}54.84%{transform:translate(8.25px,17.25px) scale(0.608,1.127) translate(-8.25px,-17.25px)}56.45%{transform:translate(8.25px,17.25px) scale(0.777,1.18) translate(-8.25px,-17.25px)}58.06%{transform:translate(8.25px,17.25px) scale(0.975,1.242) translate(-8.25px,-17.25px)}59.68%{transform:translate(8.25px,17.25px) scale(1,1.25) translate(-8.25px,-17.25px)}100%{transform:translate(8.25px,17.25px) scale(1,1.25) translate(-8.25px,-17.25px)}}
@media (prefers-reduced-motion:no-preference){
.alive-sticker-home:hover .alive-sticker-home_1,:is(a,button):is(:hover,:focus-visible) .alive-sticker-home .alive-sticker-home_1{animation:alive-sticker-home_1 1030ms linear}
.alive-sticker-home:hover .alive-sticker-home_2,:is(a,button):is(:hover,:focus-visible) .alive-sticker-home .alive-sticker-home_2{animation:alive-sticker-home_2 1030ms linear}
.alive-sticker-home:hover .alive-sticker-home_3,:is(a,button):is(:hover,:focus-visible) .alive-sticker-home .alive-sticker-home_3{animation:alive-sticker-home_3 1030ms linear}
.alive-sticker-home:hover .alive-sticker-home_4,:is(a,button):is(:hover,:focus-visible) .alive-sticker-home .alive-sticker-home_4{animation:alive-sticker-home_4 1030ms linear}
.alive-sticker-home:hover .alive-sticker-home_5,:is(a,button):is(:hover,:focus-visible) .alive-sticker-home .alive-sticker-home_5{animation:alive-sticker-home_5 1030ms linear}
.alive-sticker-home:hover .alive-sticker-home_6,:is(a,button):is(:hover,:focus-visible) .alive-sticker-home .alive-sticker-home_6{animation:alive-sticker-home_6 1030ms linear}
.alive-sticker-home:hover .alive-sticker-home_7,:is(a,button):is(:hover,:focus-visible) .alive-sticker-home .alive-sticker-home_7{animation:alive-sticker-home_7 1030ms linear}
}
`}</style>
      <g className="alive-sticker-home_1" fill="none">
        <g
          transform="translate(1.68 1.43) scale(0.86)"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path
            transform="translate(0 0.64)"
            fill="#000"
            stroke="#000"
            strokeWidth="5.12"
            opacity="0.07"
            d="M2.52 7.82C2 8.77 2 9.92 2 12.2v1.53c0 3.9 0 5.85 1.17 7.06C4.34 22 6.23 22 10 22h4c3.77 0 5.66 0 6.83-1.21C22 19.58 22 17.63 22 13.73V12.2c0-2.28 0-3.43-.52-4.38-.52-.95-1.47-1.53-3.36-2.71l-2-1.24C14.11 2.62 13.11 2 12 2c-1.11 0-2.11.62-4.12 1.87l-2 1.24C3.99 6.29 3.04 6.87 2.52 7.82z"
          />
          <path
            transform="translate(0 0.52)"
            fill="#000"
            stroke="#000"
            strokeWidth="4.3"
            opacity="0.13"
            d="M2.52 7.82C2 8.77 2 9.92 2 12.2v1.53c0 3.9 0 5.85 1.17 7.06C4.34 22 6.23 22 10 22h4c3.77 0 5.66 0 6.83-1.21C22 19.58 22 17.63 22 13.73V12.2c0-2.28 0-3.43-.52-4.38-.52-.95-1.47-1.53-3.36-2.71l-2-1.24C14.11 2.62 13.11 2 12 2c-1.11 0-2.11.62-4.12 1.87l-2 1.24C3.99 6.29 3.04 6.87 2.52 7.82z"
          />
          <path
            fill="#fff"
            stroke="#fff"
            strokeWidth="3.84"
            d="M2.52 7.82C2 8.77 2 9.92 2 12.2v1.53c0 3.9 0 5.85 1.17 7.06C4.34 22 6.23 22 10 22h4c3.77 0 5.66 0 6.83-1.21C22 19.58 22 17.63 22 13.73V12.2c0-2.28 0-3.43-.52-4.38-.52-.95-1.47-1.53-3.36-2.71l-2-1.24C14.11 2.62 13.11 2 12 2c-1.11 0-2.11.62-4.12 1.87l-2 1.24C3.99 6.29 3.04 6.87 2.52 7.82z"
          />
          <g fill="currentColor">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M2.52 7.82C2 8.77 2 9.92 2 12.2v1.53c0 3.9 0 5.85 1.17 7.06C4.34 22 6.23 22 10 22h4c3.77 0 5.66 0 6.83-1.21C22 19.58 22 17.63 22 13.73V12.2c0-2.28 0-3.43-.52-4.38-.52-.95-1.47-1.53-3.36-2.71l-2-1.24C14.11 2.62 13.11 2 12 2c-1.11 0-2.11.62-4.12 1.87l-2 1.24C3.99 6.29 3.04 6.87 2.52 7.82zM9 17.25c-.41 0-.75.34-.75.75 0 .41.34.75.75.75h6c.41 0 .75-.34.75-.75 0-.41-.34-.75-.75-.75H9z"
            />
          </g>
          <path
            stroke="#fff"
            strokeWidth="1.3"
            opacity="0.9"
            d="M6.31 7.45Q4.44 7.76 4.14 9.68"
          />
        </g>
      </g>
      <g className="alive-sticker-home_2" style={{ opacity: "0" }}>
        <defs>
          <filter
            id={filterId}
            filterUnits="userSpaceOnUse"
            x="-12"
            y="-12"
            width="48"
            height="48"
            colorInterpolationFilters="sRGB"
          >
            <feOffset in="SourceAlpha" dx="0.96" dy="0" result="a0" />
            <feOffset in="SourceAlpha" dx="0.68" dy="0.68" result="a1" />
            <feOffset in="SourceAlpha" dx="0" dy="0.96" result="a2" />
            <feOffset in="SourceAlpha" dx="-0.68" dy="0.68" result="a3" />
            <feOffset in="SourceAlpha" dx="-0.96" dy="0" result="a4" />
            <feOffset in="SourceAlpha" dx="-0.68" dy="-0.68" result="a5" />
            <feOffset in="SourceAlpha" dx="0" dy="-0.96" result="a6" />
            <feOffset in="SourceAlpha" dx="0.68" dy="-0.68" result="a7" />
            <feMerge result="a">
              <feMergeNode in="SourceAlpha" />
              <feMergeNode in="a0" />
              <feMergeNode in="a1" />
              <feMergeNode in="a2" />
              <feMergeNode in="a3" />
              <feMergeNode in="a4" />
              <feMergeNode in="a5" />
              <feMergeNode in="a6" />
              <feMergeNode in="a7" />
            </feMerge>
            <feOffset in="a" dx="0.89" dy="0.37" result="b0" />
            <feOffset in="a" dx="0.37" dy="0.89" result="b1" />
            <feOffset in="a" dx="-0.37" dy="0.89" result="b2" />
            <feOffset in="a" dx="-0.89" dy="0.37" result="b3" />
            <feOffset in="a" dx="-0.89" dy="-0.37" result="b4" />
            <feOffset in="a" dx="-0.37" dy="-0.89" result="b5" />
            <feOffset in="a" dx="0.37" dy="-0.89" result="b6" />
            <feOffset in="a" dx="0.89" dy="-0.37" result="b7" />
            <feMerge result="b">
              <feMergeNode in="a" />
              <feMergeNode in="b0" />
              <feMergeNode in="b1" />
              <feMergeNode in="b2" />
              <feMergeNode in="b3" />
              <feMergeNode in="b4" />
              <feMergeNode in="b5" />
              <feMergeNode in="b6" />
              <feMergeNode in="b7" />
            </feMerge>
            <feFlood floodColor="#fff" />
            <feComposite in2="b" operator="in" result="edge" />
            <feGaussianBlur in="b" stdDeviation="0.3" />
            <feOffset dy="0.52" />
            <feComponentTransfer result="shadow">
              <feFuncA type="linear" slope="0.2" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="edge" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="alive-sticker-home_3">
          <path
            transform="translate(1.68 1.43) scale(0.86)"
            fill="#fff"
            d="M2.52 7.82C2 8.77 2 9.92 2 12.2v1.53c0 3.9 0 5.85 1.17 7.06C4.34 22 6.23 22 10 22h4c3.77 0 5.66 0 6.83-1.21C22 19.58 22 17.63 22 13.73V12.2c0-2.28 0-3.43-.52-4.38-.52-.95-1.47-1.53-3.36-2.71l-2-1.24C14.11 2.62 13.11 2 12 2c-1.11 0-2.11.62-4.12 1.87l-2 1.24C3.99 6.29 3.04 6.87 2.52 7.82z"
          />
        </g>
        <g
          transform="translate(1.68 1.43) scale(0.86)"
          filter={`url(#${filterId})`}
        >
          <g className="alive-sticker-home_5">
            <path
              fillRule="evenodd"
              d="M2.52 7.82C2 8.77 2 9.92 2 12.2v1.53c0 3.9 0 5.85 1.17 7.06C4.34 22 6.23 22 10 22h4c3.77 0 5.66 0 6.83-1.21C22 19.58 22 17.63 22 13.73V12.2c0-2.28 0-3.43-.52-4.38-.52-.95-1.47-1.53-3.36-2.71l-2-1.24C14.11 2.62 13.11 2 12 2c-1.11 0-2.11.62-4.12 1.87l-2 1.24C3.99 6.29 3.04 6.87 2.52 7.82zM9 17.25c-.41 0-.75.34-.75.75 0 .41.34.75.75.75h6c.41 0 .75-.34.75-.75 0-.41-.34-.75-.75-.75H9z"
            />
            <path
              className="alive-sticker-home_6"
              style={{
                transform:
                  "translate(15.75px,12px) rotate(0deg) scale(0,1) translate(-15.75px,-12px)",
              }}
              fill="#fff"
              d="M8.25 18v-8.05c0-.41.34-.75.75-.75h6c.41 0 .75.34.75.75V18z"
            />
            <path
              className="alive-sticker-home_7"
              style={{
                transform:
                  "translate(8.25px,17.25px) rotate(0deg) scale(1,1.25) translate(-8.25px,-17.25px)",
              }}
              d="M6.5 8.6l9.5 2v6.65H6.5z"
            />
          </g>
        </g>
        <g className="alive-sticker-home_4">
          <path
            transform="translate(1.68 1.43) scale(0.86)"
            fill="none"
            stroke="#fff"
            strokeLinecap="round"
            strokeWidth="1.3"
            opacity="0.9"
            d="M6.31 7.45Q4.44 7.76 4.14 9.68"
          />
        </g>
      </g>
    </svg>
  );
}

/** Adapted from Solar by 480 Design, CC BY 4.0. */
export function DocumentStickerIcon({
  className,
  color = "#BAC9C3",
  ...props
}: StickerIconProps) {
  const filterId = `sticker-document-text-${useId().replace(/:/g, "")}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      overflow="visible"
      aria-hidden="true"
      className={cn("alive-sticker-document-text shrink-0", className)}
      style={{ color }}
      {...props}
    >
      <style>{`
@keyframes alive-sticker-document-text_1{0%{transform:translate(0px,0px);opacity:1}1.57%{transform:translate(0px,0px);opacity:1}3.15%{transform:translate(0px,0px);opacity:0}96.85%{transform:translate(0px,0px);opacity:0}98.43%{transform:translate(0px,0px);opacity:1}100%{transform:translate(0px,0px);opacity:1}}
@keyframes alive-sticker-document-text_2{0%{transform:translate(0px,0px);opacity:0}1.57%{transform:translate(0px,0px);opacity:1}98.43%{transform:translate(0px,0px);opacity:1}100%{transform:translate(0px,0px);opacity:0}}
@keyframes alive-sticker-document-text_3{0%{transform:translate(0px,0px);opacity:1}12.04%{transform:translate(0px,0px);opacity:0}87.96%{transform:translate(0px,0px);opacity:0}100%{transform:translate(0px,0px);opacity:1}}
@keyframes alive-sticker-document-text_4{0%{transform:translate(0px,0px);opacity:1}12.04%{transform:translate(0px,0px);opacity:0}87.96%{transform:translate(0px,0px);opacity:0}100%{transform:translate(0px,0px);opacity:1}}
@keyframes alive-sticker-document-text_5{0%{transform:translate(12px,22px) rotate(0deg) scale(1,1) translate(-12px,-22px)}4.62%{transform:translate(12px,22px) rotate(-0.4deg) scale(1,1) translate(-12px,-22px)}13.85%{transform:translate(12px,22px) rotate(-2.23deg) scale(1,1) translate(-12px,-22px)}16.92%{transform:translate(12px,22px) rotate(-2.49deg) scale(1,1) translate(-12px,-22px)}20%{transform:translate(12px,22px) rotate(-2.47deg) scale(1,1) translate(-12px,-22px)}30.77%{transform:translate(12px,22px) rotate(-1.77deg) scale(1,1) translate(-12px,-22px)}50.77%{transform:translate(12px,22px) rotate(0.86deg) scale(1,1) translate(-12px,-22px)}58.46%{transform:translate(12px,22px) rotate(1.64deg) scale(1,1) translate(-12px,-22px)}67.69%{transform:translate(12px,22px) rotate(2deg) scale(1,1) translate(-12px,-22px)}72.31%{transform:translate(12px,22px) rotate(1.65deg) scale(1,1) translate(-12px,-22px)}73.85%{transform:translate(12px,22px) rotate(1.53deg) scale(0.994,0.994) translate(-12px,-22px)}75.38%{transform:translate(12px,22px) rotate(1.5deg) scale(0.955,0.955) translate(-12px,-22px)}78.46%{transform:translate(12px,22px) rotate(1.37deg) scale(0.955,0.955) translate(-12px,-22px)}80%{transform:translate(12px,22px) rotate(1.25deg) scale(0.959,0.959) translate(-12px,-22px)}81.54%{transform:translate(12px,22px) rotate(1.08deg) scale(0.967,0.967) translate(-12px,-22px)}86.15%{transform:translate(12px,22px) rotate(0.51deg) scale(1.002,1.002) translate(-12px,-22px)}87.69%{transform:translate(12px,22px) rotate(0.34deg) scale(1.008,1.008) translate(-12px,-22px)}90.77%{transform:translate(12px,22px) rotate(0.08deg) scale(1.009,1.009) translate(-12px,-22px)}96.92%{transform:translate(12px,22px) rotate(0deg) scale(1.001,1.001) translate(-12px,-22px)}100%{transform:translate(12px,22px) rotate(0deg) scale(1,1) translate(-12px,-22px)}}
@keyframes alive-sticker-document-text_6{0%{transform:translate(8px,8px) scale(1,1) translate(-8px,-8px)}1.54%{transform:translate(8.067px,8px) scale(1,1) translate(-8px,-8px)}3.08%{transform:translate(8.534px,8px) scale(1,1) translate(-8px,-8px)}4.62%{transform:translate(9.804px,8px) scale(1,1) translate(-8px,-8px)}6.15%{transform:translate(12.264px,8px) scale(1,1) translate(-8px,-8px)}7.69%{transform:translate(14.495px,8px) scale(1,1) translate(-8px,-8px)}9.23%{transform:translate(15.595px,8px) scale(1,1) translate(-8px,-8px)}10.77%{transform:translate(15.963px,8px) scale(1,1) translate(-8px,-8px)}12.31%{transform:translate(16px,8px) scale(0.68,0.68) translate(-8px,-8px)}13.85%{transform:translate(16px,8px) scale(0,0) translate(-8px,-8px)}15.38%{transform:translate(8px,8px) scale(0.132,0.132) translate(-8px,-8px)}16.92%{transform:translate(8px,8px) scale(0.976,0.976) translate(-8px,-8px)}18.46%{transform:translate(8px,8px) scale(1,1) translate(-8px,-8px)}100%{transform:translate(8px,8px) scale(1,1) translate(-8px,-8px)}}
@keyframes alive-sticker-document-text_7{0%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px)}1.54%{transform:translate(8.067px,12px) scale(0.992,1) translate(-8px,-12px)}3.08%{transform:translate(8.534px,12px) scale(0.933,1) translate(-8px,-12px)}4.62%{transform:translate(9.804px,12px) scale(0.774,1) translate(-8px,-12px)}6.15%{transform:translate(12.264px,12px) scale(0.467,1) translate(-8px,-12px)}7.69%{transform:translate(14.495px,12px) scale(0.188,1) translate(-8px,-12px)}9.23%{transform:translate(15.595px,12px) scale(0.051,1) translate(-8px,-12px)}10.77%{transform:translate(15.963px,12px) scale(0.005,1) translate(-8px,-12px)}12.31%{transform:translate(16px,12px) scale(0,1) translate(-8px,-12px)}13.85%{transform:translate(16px,12px) scale(0,1) translate(-8px,-12px)}15.38%{transform:translate(8px,12px) scale(0,1) translate(-8px,-12px)}16.92%{transform:translate(8px,12px) scale(0,1) translate(-8px,-12px)}18.46%{transform:translate(8px,12px) scale(0.007,1) translate(-8px,-12px)}20%{transform:translate(8px,12px) scale(0.057,1) translate(-8px,-12px)}21.54%{transform:translate(8px,12px) scale(0.147,1) translate(-8px,-12px)}23.08%{transform:translate(8px,12px) scale(0.271,1) translate(-8px,-12px)}24.62%{transform:translate(8px,12px) scale(0.416,1) translate(-8px,-12px)}26.15%{transform:translate(8px,12px) scale(0.569,1) translate(-8px,-12px)}27.69%{transform:translate(8px,12px) scale(0.715,1) translate(-8px,-12px)}29.23%{transform:translate(8px,12px) scale(0.842,1) translate(-8px,-12px)}30.77%{transform:translate(8px,12px) scale(0.936,1) translate(-8px,-12px)}32.31%{transform:translate(8px,12px) scale(0.99,1) translate(-8px,-12px)}33.85%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px)}100%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px)}}
@keyframes alive-sticker-document-text_8{0%{transform:translate(16px,8px) scale(1,1) translate(-16px,-8px)}10.77%{transform:translate(16px,8px) scale(1,1) translate(-16px,-8px)}12.31%{transform:translate(16px,8px) scale(0.68,0.68) translate(-16px,-8px)}13.85%{transform:translate(16px,8px) scale(0,0) translate(-16px,-8px)}15.38%{transform:translate(8px,8px) scale(0.132,0.132) translate(-16px,-8px)}16.92%{transform:translate(8px,8px) scale(0.976,0.976) translate(-16px,-8px)}18.46%{transform:translate(8.06px,8px) scale(1,1) translate(-16px,-8px)}20%{transform:translate(8.453px,8px) scale(1,1) translate(-16px,-8px)}21.54%{transform:translate(9.178px,8px) scale(1,1) translate(-16px,-8px)}23.08%{transform:translate(10.166px,8px) scale(1,1) translate(-16px,-8px)}24.62%{transform:translate(11.327px,8px) scale(1,1) translate(-16px,-8px)}26.15%{transform:translate(12.55px,8px) scale(1,1) translate(-16px,-8px)}27.69%{transform:translate(13.722px,8px) scale(1,1) translate(-16px,-8px)}29.23%{transform:translate(14.732px,8px) scale(1,1) translate(-16px,-8px)}30.77%{transform:translate(15.488px,8px) scale(1,1) translate(-16px,-8px)}32.31%{transform:translate(15.916px,8px) scale(1,1) translate(-16px,-8px)}33.85%{transform:translate(16px,8px) scale(1,1) translate(-16px,-8px)}100%{transform:translate(16px,8px) scale(1,1) translate(-16px,-8px)}}
@keyframes alive-sticker-document-text_9{0%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px);opacity:1}1.54%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px);opacity:1}3.08%{transform:translate(8.034px,12px) scale(1,1) translate(-8px,-12px);opacity:1}4.62%{transform:translate(8.387px,12px) scale(1,1) translate(-8px,-12px);opacity:1}6.15%{transform:translate(9.461px,12px) scale(1,1) translate(-8px,-12px);opacity:1}7.69%{transform:translate(11.655px,12px) scale(1,1) translate(-8px,-12px);opacity:1}9.23%{transform:translate(14.146px,12px) scale(1,1) translate(-8px,-12px);opacity:1}10.77%{transform:translate(15.443px,12px) scale(1,1) translate(-8px,-12px);opacity:1}12.31%{transform:translate(15.927px,12px) scale(1,1) translate(-8px,-12px);opacity:1}13.85%{transform:translate(16px,12px) scale(0.871,0.871) translate(-8px,-12px);opacity:1}15.38%{transform:translate(16px,12px) scale(0.008,0.008) translate(-8px,-12px);opacity:1}16.92%{transform:translate(8px,12px) scale(0,0) translate(-8px,-12px);opacity:0}33.85%{transform:translate(8px,12px) scale(0,0) translate(-8px,-12px);opacity:0}35.38%{transform:translate(8px,12px) scale(0.636,0.636) translate(-8px,-12px);opacity:1}36.92%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px);opacity:1}100%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px);opacity:1}}
@keyframes alive-sticker-document-text_10{0%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px);opacity:1}1.54%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px);opacity:1}3.08%{transform:translate(8.034px,12px) scale(0.996,1) translate(-8px,-12px);opacity:1}4.62%{transform:translate(8.387px,12px) scale(0.952,1) translate(-8px,-12px);opacity:1}6.15%{transform:translate(9.461px,12px) scale(0.817,1) translate(-8px,-12px);opacity:1}7.69%{transform:translate(11.655px,12px) scale(0.543,1) translate(-8px,-12px);opacity:1}9.23%{transform:translate(14.146px,12px) scale(0.232,1) translate(-8px,-12px);opacity:1}10.77%{transform:translate(15.443px,12px) scale(0.07,1) translate(-8px,-12px);opacity:1}12.31%{transform:translate(15.927px,12px) scale(0.009,1) translate(-8px,-12px);opacity:1}13.85%{transform:translate(16px,12px) scale(0,1) translate(-8px,-12px);opacity:1}15.38%{transform:translate(16px,12px) scale(0,1) translate(-8px,-12px);opacity:1}16.92%{transform:translate(8px,12px) scale(0,1) translate(-8px,-12px);opacity:0}33.85%{transform:translate(8px,12px) scale(0,1) translate(-8px,-12px);opacity:0}35.38%{transform:translate(8px,12px) scale(0,1) translate(-8px,-12px);opacity:1}36.92%{transform:translate(8px,12px) scale(0,1) translate(-8px,-12px);opacity:1}38.46%{transform:translate(8px,12px) scale(0.02,1) translate(-8px,-12px);opacity:1}40%{transform:translate(8px,12px) scale(0.085,1) translate(-8px,-12px);opacity:1}41.54%{transform:translate(8px,12px) scale(0.189,1) translate(-8px,-12px);opacity:1}43.08%{transform:translate(8px,12px) scale(0.321,1) translate(-8px,-12px);opacity:1}44.62%{transform:translate(8px,12px) scale(0.471,1) translate(-8px,-12px);opacity:1}46.15%{transform:translate(8px,12px) scale(0.623,1) translate(-8px,-12px);opacity:1}47.69%{transform:translate(8px,12px) scale(0.764,1) translate(-8px,-12px);opacity:1}49.23%{transform:translate(8px,12px) scale(0.88,1) translate(-8px,-12px);opacity:1}50.77%{transform:translate(8px,12px) scale(0.96,1) translate(-8px,-12px);opacity:1}52.31%{transform:translate(8px,12px) scale(0.998,1) translate(-8px,-12px);opacity:1}53.85%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px);opacity:1}100%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px);opacity:1}}
@keyframes alive-sticker-document-text_11{0%{transform:translate(16px,12px) scale(1,1) translate(-16px,-12px);opacity:1}12.31%{transform:translate(16px,12px) scale(1,1) translate(-16px,-12px);opacity:1}13.85%{transform:translate(16px,12px) scale(0.871,0.871) translate(-16px,-12px);opacity:1}15.38%{transform:translate(16px,12px) scale(0.008,0.008) translate(-16px,-12px);opacity:1}16.92%{transform:translate(8px,12px) scale(0,0) translate(-16px,-12px);opacity:0}33.85%{transform:translate(8px,12px) scale(0,0) translate(-16px,-12px);opacity:0}35.38%{transform:translate(8px,12px) scale(0.636,0.636) translate(-16px,-12px);opacity:1}36.92%{transform:translate(8px,12px) scale(1,1) translate(-16px,-12px);opacity:1}38.46%{transform:translate(8.161px,12px) scale(1,1) translate(-16px,-12px);opacity:1}40%{transform:translate(8.679px,12px) scale(1,1) translate(-16px,-12px);opacity:1}41.54%{transform:translate(9.509px,12px) scale(1,1) translate(-16px,-12px);opacity:1}43.08%{transform:translate(10.571px,12px) scale(1,1) translate(-16px,-12px);opacity:1}44.62%{transform:translate(11.767px,12px) scale(1,1) translate(-16px,-12px);opacity:1}46.15%{transform:translate(12.985px,12px) scale(1,1) translate(-16px,-12px);opacity:1}47.69%{transform:translate(14.111px,12px) scale(1,1) translate(-16px,-12px);opacity:1}49.23%{transform:translate(15.039px,12px) scale(1,1) translate(-16px,-12px);opacity:1}50.77%{transform:translate(15.683px,12px) scale(1,1) translate(-16px,-12px);opacity:1}52.31%{transform:translate(15.982px,12px) scale(1,1) translate(-16px,-12px);opacity:1}53.85%{transform:translate(16px,12px) scale(1,1) translate(-16px,-12px);opacity:1}100%{transform:translate(16px,12px) scale(1,1) translate(-16px,-12px);opacity:1}}
@keyframes alive-sticker-document-text_12{0%{transform:translate(8px,16px) scale(1,1) translate(-8px,-16px);opacity:1}4.62%{transform:translate(8.009px,16px) scale(1,1) translate(-8px,-16px);opacity:1}6.15%{transform:translate(8.169px,16px) scale(1,1) translate(-8px,-16px);opacity:1}7.69%{transform:translate(8.728px,16px) scale(1,1) translate(-8px,-16px);opacity:1}9.23%{transform:translate(9.936px,16px) scale(1,1) translate(-8px,-16px);opacity:1}10.77%{transform:translate(11.591px,16px) scale(1,1) translate(-8px,-16px);opacity:1}12.31%{transform:translate(12.536px,16px) scale(1,1) translate(-8px,-16px);opacity:1}13.85%{transform:translate(12.922px,16px) scale(1,1) translate(-8px,-16px);opacity:1}15.38%{transform:translate(12.999px,16px) scale(0.966,0.966) translate(-8px,-16px);opacity:1}16.92%{transform:translate(13px,16px) scale(0.056,0.056) translate(-8px,-16px);opacity:1}18.46%{transform:translate(8px,16px) scale(0,0) translate(-8px,-16px);opacity:0}53.85%{transform:translate(8px,16px) scale(0,0) translate(-8px,-16px);opacity:0}55.38%{transform:translate(8px,16px) scale(0.894,0.894) translate(-8px,-16px);opacity:1}56.92%{transform:translate(8px,16px) scale(1,1) translate(-8px,-16px);opacity:1}100%{transform:translate(8px,16px) scale(1,1) translate(-8px,-16px);opacity:1}}
@keyframes alive-sticker-document-text_13{0%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px);opacity:1}4.62%{transform:translate(8.009px,12px) scale(0.998,1) translate(-8px,-12px);opacity:1}6.15%{transform:translate(8.169px,12px) scale(0.966,1) translate(-8px,-12px);opacity:1}7.69%{transform:translate(8.728px,12px) scale(0.855,1) translate(-8px,-12px);opacity:1}9.23%{transform:translate(9.936px,12px) scale(0.613,1) translate(-8px,-12px);opacity:1}10.77%{transform:translate(11.591px,12px) scale(0.282,1) translate(-8px,-12px);opacity:1}12.31%{transform:translate(12.536px,12px) scale(0.093,1) translate(-8px,-12px);opacity:1}13.85%{transform:translate(12.922px,12px) scale(0.016,1) translate(-8px,-12px);opacity:1}15.38%{transform:translate(12.999px,12px) scale(0,1) translate(-8px,-12px);opacity:1}16.92%{transform:translate(13px,12px) scale(0,1) translate(-8px,-12px);opacity:1}18.46%{transform:translate(8px,12px) scale(0,1) translate(-8px,-12px);opacity:0}53.85%{transform:translate(8px,12px) scale(0,1) translate(-8px,-12px);opacity:0}55.38%{transform:translate(8px,12px) scale(0,1) translate(-8px,-12px);opacity:1}56.92%{transform:translate(8px,12px) scale(0.004,1) translate(-8px,-12px);opacity:1}58.46%{transform:translate(8px,12px) scale(0.076,1) translate(-8px,-12px);opacity:1}60%{transform:translate(8px,12px) scale(0.228,1) translate(-8px,-12px);opacity:1}61.54%{transform:translate(8px,12px) scale(0.43,1) translate(-8px,-12px);opacity:1}63.08%{transform:translate(8px,12px) scale(0.645,1) translate(-8px,-12px);opacity:1}64.62%{transform:translate(8px,12px) scale(0.833,1) translate(-8px,-12px);opacity:1}66.15%{transform:translate(8px,12px) scale(0.959,1) translate(-8px,-12px);opacity:1}67.69%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px);opacity:1}100%{transform:translate(8px,12px) scale(1,1) translate(-8px,-12px);opacity:1}}
@keyframes alive-sticker-document-text_14{0%{transform:translate(13px,16px) scale(1,1) translate(-13px,-16px);opacity:1}13.85%{transform:translate(13px,16px) scale(1,1) translate(-13px,-16px);opacity:1}15.38%{transform:translate(13px,16px) scale(0.966,0.966) translate(-13px,-16px);opacity:1}16.92%{transform:translate(13px,16px) scale(0.056,0.056) translate(-13px,-16px);opacity:1}18.46%{transform:translate(8px,16px) scale(0,0) translate(-13px,-16px);opacity:0}53.85%{transform:translate(8px,16px) scale(0,0) translate(-13px,-16px);opacity:0}55.38%{transform:translate(8px,16px) scale(0.894,0.894) translate(-13px,-16px);opacity:1}56.92%{transform:translate(8.019px,16px) scale(1,1) translate(-13px,-16px);opacity:1}58.46%{transform:translate(8.382px,16px) scale(1,1) translate(-13px,-16px);opacity:1}60%{transform:translate(9.138px,16px) scale(1,1) translate(-13px,-16px);opacity:1}61.54%{transform:translate(10.149px,16px) scale(1,1) translate(-13px,-16px);opacity:1}63.08%{transform:translate(11.225px,16px) scale(1,1) translate(-13px,-16px);opacity:1}64.62%{transform:translate(12.165px,16px) scale(1,1) translate(-13px,-16px);opacity:1}66.15%{transform:translate(12.796px,16px) scale(1,1) translate(-13px,-16px);opacity:1}67.69%{transform:translate(13px,16px) scale(1,1) translate(-13px,-16px);opacity:1}72.31%{transform:translate(13px,16px) scale(1,1) translate(-13px,-16px);opacity:1}73.85%{transform:translate(13px,16px) scale(1.351,1.351) translate(-13px,-16px);opacity:1}75.38%{transform:translate(13px,16px) scale(1.4,1.4) translate(-13px,-16px);opacity:1}78.46%{transform:translate(13px,16px) scale(1.399,1.399) translate(-13px,-16px);opacity:1}80%{transform:translate(13px,16px) scale(1.379,1.379) translate(-13px,-16px);opacity:1}81.54%{transform:translate(13px,16px) scale(1.333,1.333) translate(-13px,-16px);opacity:1}83.08%{transform:translate(13px,16px) scale(1.267,1.267) translate(-13px,-16px);opacity:1}86.15%{transform:translate(13px,16px) scale(1.117,1.117) translate(-13px,-16px);opacity:1}87.69%{transform:translate(13px,16px) scale(1.055,1.055) translate(-13px,-16px);opacity:1}89.23%{transform:translate(13px,16px) scale(1.014,1.014) translate(-13px,-16px);opacity:1}90.77%{transform:translate(13px,16px) scale(1,1) translate(-13px,-16px);opacity:1}100%{transform:translate(13px,16px) scale(1,1) translate(-13px,-16px);opacity:1}}
@media (prefers-reduced-motion:no-preference){
.alive-sticker-document-text:hover .alive-sticker-document-text_1,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_1{animation:alive-sticker-document-text_1 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_2,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_2{animation:alive-sticker-document-text_2 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_3,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_3{animation:alive-sticker-document-text_3 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_4,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_4{animation:alive-sticker-document-text_4 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_5,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_5{animation:alive-sticker-document-text_5 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_6,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_6{animation:alive-sticker-document-text_6 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_7,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_7{animation:alive-sticker-document-text_7 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_8,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_8{animation:alive-sticker-document-text_8 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_9,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_9{animation:alive-sticker-document-text_9 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_10,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_10{animation:alive-sticker-document-text_10 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_11,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_11{animation:alive-sticker-document-text_11 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_12,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_12{animation:alive-sticker-document-text_12 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_13,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_13{animation:alive-sticker-document-text_13 1080ms linear}
.alive-sticker-document-text:hover .alive-sticker-document-text_14,:is(a,button):is(:hover,:focus-visible) .alive-sticker-document-text .alive-sticker-document-text_14{animation:alive-sticker-document-text_14 1080ms linear}
}
`}</style>
      <g className="alive-sticker-document-text_1" fill="none">
        <g
          transform="translate(1.68 1.43) scale(0.86)"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path
            transform="translate(0 0.64)"
            fill="#000"
            stroke="#000"
            strokeWidth="5.12"
            opacity="0.07"
            d="M4.17 3.17C3 4.34 3 6.23 3 10v4c0 3.77 0 5.66 1.17 6.83C5.34 22 7.23 22 11 22h2c3.77 0 5.66 0 6.83-1.17C21 19.66 21 17.77 21 14V10c0-3.77 0-5.66-1.17-6.83C18.66 2 16.77 2 13 2H11C7.23 2 5.34 2 4.17 3.17z"
          />
          <path
            transform="translate(0 0.52)"
            fill="#000"
            stroke="#000"
            strokeWidth="4.3"
            opacity="0.13"
            d="M4.17 3.17C3 4.34 3 6.23 3 10v4c0 3.77 0 5.66 1.17 6.83C5.34 22 7.23 22 11 22h2c3.77 0 5.66 0 6.83-1.17C21 19.66 21 17.77 21 14V10c0-3.77 0-5.66-1.17-6.83C18.66 2 16.77 2 13 2H11C7.23 2 5.34 2 4.17 3.17z"
          />
          <path
            fill="#fff"
            stroke="#fff"
            strokeWidth="3.84"
            d="M4.17 3.17C3 4.34 3 6.23 3 10v4c0 3.77 0 5.66 1.17 6.83C5.34 22 7.23 22 11 22h2c3.77 0 5.66 0 6.83-1.17C21 19.66 21 17.77 21 14V10c0-3.77 0-5.66-1.17-6.83C18.66 2 16.77 2 13 2H11C7.23 2 5.34 2 4.17 3.17z"
          />
          <g fill="currentColor">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M4.17 3.17C3 4.34 3 6.23 3 10v4c0 3.77 0 5.66 1.17 6.83C5.34 22 7.23 22 11 22h2c3.77 0 5.66 0 6.83-1.17C21 19.66 21 17.77 21 14V10c0-3.77 0-5.66-1.17-6.83C18.66 2 16.77 2 13 2H11C7.23 2 5.34 2 4.17 3.17zM7.25 8c0-.41.34-.75.75-.75h8c.41 0 .75.34.75.75 0 .41-.34.75-.75.75H8c-.41 0-.75-.34-.75-.75zm0 4c0-.41.34-.75.75-.75h8c.41 0 .75.34.75.75 0 .41-.34.75-.75.75H8c-.41 0-.75-.34-.75-.75zM8 15.25c-.41 0-.75.34-.75.75 0 .41.34.75.75.75h5c.41 0 .75-.34.75-.75 0-.41-.34-.75-.75-.75H8z"
            />
          </g>
          <path
            stroke="#fff"
            strokeWidth="1.3"
            opacity="0.9"
            d="M7.46 4.11Q5.3 3.91 5.27 6.07"
          />
        </g>
      </g>
      <g className="alive-sticker-document-text_2" style={{ opacity: "0" }}>
        <defs>
          <filter
            id={filterId}
            filterUnits="userSpaceOnUse"
            x="-12"
            y="-12"
            width="48"
            height="48"
            colorInterpolationFilters="sRGB"
          >
            <feOffset in="SourceAlpha" dx="0.96" dy="0" result="a0" />
            <feOffset in="SourceAlpha" dx="0.68" dy="0.68" result="a1" />
            <feOffset in="SourceAlpha" dx="0" dy="0.96" result="a2" />
            <feOffset in="SourceAlpha" dx="-0.68" dy="0.68" result="a3" />
            <feOffset in="SourceAlpha" dx="-0.96" dy="0" result="a4" />
            <feOffset in="SourceAlpha" dx="-0.68" dy="-0.68" result="a5" />
            <feOffset in="SourceAlpha" dx="0" dy="-0.96" result="a6" />
            <feOffset in="SourceAlpha" dx="0.68" dy="-0.68" result="a7" />
            <feMerge result="a">
              <feMergeNode in="SourceAlpha" />
              <feMergeNode in="a0" />
              <feMergeNode in="a1" />
              <feMergeNode in="a2" />
              <feMergeNode in="a3" />
              <feMergeNode in="a4" />
              <feMergeNode in="a5" />
              <feMergeNode in="a6" />
              <feMergeNode in="a7" />
            </feMerge>
            <feOffset in="a" dx="0.89" dy="0.37" result="b0" />
            <feOffset in="a" dx="0.37" dy="0.89" result="b1" />
            <feOffset in="a" dx="-0.37" dy="0.89" result="b2" />
            <feOffset in="a" dx="-0.89" dy="0.37" result="b3" />
            <feOffset in="a" dx="-0.89" dy="-0.37" result="b4" />
            <feOffset in="a" dx="-0.37" dy="-0.89" result="b5" />
            <feOffset in="a" dx="0.37" dy="-0.89" result="b6" />
            <feOffset in="a" dx="0.89" dy="-0.37" result="b7" />
            <feMerge result="b">
              <feMergeNode in="a" />
              <feMergeNode in="b0" />
              <feMergeNode in="b1" />
              <feMergeNode in="b2" />
              <feMergeNode in="b3" />
              <feMergeNode in="b4" />
              <feMergeNode in="b5" />
              <feMergeNode in="b6" />
              <feMergeNode in="b7" />
            </feMerge>
            <feFlood floodColor="#fff" />
            <feComposite in2="b" operator="in" result="edge" />
            <feGaussianBlur in="b" stdDeviation="0.3" />
            <feOffset dy="0.52" />
            <feComponentTransfer result="shadow">
              <feFuncA type="linear" slope="0.2" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="edge" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="alive-sticker-document-text_3">
          <path
            transform="translate(1.68 1.43) scale(0.86)"
            fill="#fff"
            d="M4.17 3.17C3 4.34 3 6.23 3 10v4c0 3.77 0 5.66 1.17 6.83C5.34 22 7.23 22 11 22h2c3.77 0 5.66 0 6.83-1.17C21 19.66 21 17.77 21 14V10c0-3.77 0-5.66-1.17-6.83C18.66 2 16.77 2 13 2H11C7.23 2 5.34 2 4.17 3.17z"
          />
        </g>
        <g
          transform="translate(1.68 1.43) scale(0.86)"
          filter={`url(#${filterId})`}
        >
          <g className="alive-sticker-document-text_5">
            <path d="M4.17 3.17C3 4.34 3 6.23 3 10v4c0 3.77 0 5.66 1.17 6.83C5.34 22 7.23 22 11 22h2c3.77 0 5.66 0 6.83-1.17C21 19.66 21 17.77 21 14V10c0-3.77 0-5.66-1.17-6.83C18.66 2 16.77 2 13 2H11C7.23 2 5.34 2 4.17 3.17z" />
            <g fill="#fff">
              <path
                className="alive-sticker-document-text_6"
                d="M8 7.25a.75.75 0 0 0 0 1.5h0.1v-1.5z"
              />
              <rect
                className="alive-sticker-document-text_7"
                x="8"
                y="7.25"
                width="8"
                height="1.5"
              />
              <path
                className="alive-sticker-document-text_8"
                d="M16 7.25a.75.75 0 0 1 0 1.5h-0.1v-1.5z"
              />
              <path
                className="alive-sticker-document-text_9"
                d="M8 11.25a.75.75 0 0 0 0 1.5h0.1v-1.5z"
              />
              <rect
                className="alive-sticker-document-text_10"
                x="8"
                y="11.25"
                width="8"
                height="1.5"
              />
              <path
                className="alive-sticker-document-text_11"
                d="M16 11.25a.75.75 0 0 1 0 1.5h-0.1v-1.5z"
              />
              <path
                className="alive-sticker-document-text_12"
                d="M8 15.25a.75.75 0 0 0 0 1.5h0.1v-1.5z"
              />
              <rect
                className="alive-sticker-document-text_13"
                x="8"
                y="15.25"
                width="5"
                height="1.5"
              />
              <circle
                className="alive-sticker-document-text_14"
                cx="13"
                cy="16"
                r=".75"
              />
            </g>
          </g>
        </g>
        <g className="alive-sticker-document-text_4">
          <path
            transform="translate(1.68 1.43) scale(0.86)"
            fill="none"
            stroke="#fff"
            strokeLinecap="round"
            strokeWidth="1.3"
            opacity="0.9"
            d="M7.46 4.11Q5.3 3.91 5.27 6.07"
          />
        </g>
      </g>
    </svg>
  );
}

/** Adapted from Solar by 480 Design, CC BY 4.0. */
export function FolderStickerIcon({
  className,
  color = "#BAC9C3",
  ...props
}: StickerIconProps) {
  const filterId = `sticker-folder-${useId().replace(/:/g, "")}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      overflow="visible"
      aria-hidden="true"
      className={cn("alive-sticker-folder shrink-0", className)}
      style={{ color }}
      {...props}
    >
      <style>{`
@keyframes alive-sticker-folder_1{0%{transform:translate(0px,0px);opacity:1}0.88%{transform:translate(0px,0px);opacity:1}1.76%{transform:translate(0px,0px);opacity:0}37.62%{transform:translate(0px,0px);opacity:0}38.5%{transform:translate(0px,0px);opacity:0}39.38%{transform:translate(0px,0px);opacity:0}62.69%{transform:translate(0px,0px);opacity:0}63.57%{transform:translate(0px,0px);opacity:0}64.46%{transform:translate(0px,0px);opacity:0}98.24%{transform:translate(0px,0px);opacity:0}99.12%{transform:translate(0px,0px);opacity:1}100%{transform:translate(0px,0px);opacity:1}}
@keyframes alive-sticker-folder_2{0%{transform:translate(0px,0px);opacity:0}0.88%{transform:translate(0px,0px);opacity:1}38.5%{transform:translate(0px,0px);opacity:1}39.38%{transform:translate(0px,0px);opacity:1}62.69%{transform:translate(0px,0px);opacity:1}63.57%{transform:translate(0px,0px);opacity:1}99.12%{transform:translate(0px,0px);opacity:1}100%{transform:translate(0px,0px);opacity:0}}
@keyframes alive-sticker-folder_3{0%{transform:translate(0px,0px);opacity:1}6.74%{transform:translate(0px,0px);opacity:0}32.64%{transform:translate(0px,0px);opacity:0}39.38%{transform:translate(0px,0px);opacity:0}62.69%{transform:translate(0px,0px);opacity:0}69.43%{transform:translate(0px,0px);opacity:0}93.26%{transform:translate(0px,0px);opacity:0}100%{transform:translate(0px,0px);opacity:1}}
@keyframes alive-sticker-folder_4{0%{transform:translate(0px,0px);opacity:1}6.74%{transform:translate(0px,0px);opacity:0}32.64%{transform:translate(0px,0px);opacity:0}39.38%{transform:translate(0px,0px);opacity:0}62.69%{transform:translate(0px,0px);opacity:0}69.43%{transform:translate(0px,0px);opacity:0}93.26%{transform:translate(0px,0px);opacity:0}100%{transform:translate(0px,0px);opacity:1}}
@keyframes alive-sticker-folder_5{0%{transform:translate(12px,22px) scale(1,1) translate(-12px,-22px)}0.85%{transform:translate(12px,22px) scale(1.012,0.985) translate(-12px,-22px)}1.71%{transform:translate(12px,22px) scale(1.018,0.977) translate(-12px,-22px)}3.43%{transform:translate(12px,22px) scale(1.02,0.975) translate(-12px,-22px)}5.13%{transform:translate(12px,22px) scale(1.019,0.977) translate(-12px,-22px)}5.99%{transform:translate(12px,22px) scale(1.016,0.98) translate(-12px,-22px)}6.85%{transform:translate(12px,22px) scale(1.011,0.986) translate(-12px,-22px)}9.42%{transform:translate(12px,22px) scale(0.987,1.016) translate(-12px,-22px)}10.27%{transform:translate(12px,22px) scale(0.983,1.021) translate(-12px,-22px)}11.98%{transform:translate(12px,22px) scale(0.98,1.025) translate(-12px,-22px)}13.7%{transform:translate(12px,22px) scale(0.981,1.024) translate(-12px,-22px)}15.41%{transform:translate(12px,22px) scale(0.985,1.018) translate(-12px,-22px)}19.69%{transform:translate(12px,22px) scale(1.008,0.99) translate(-12px,-22px)}22.26%{transform:translate(12px,22px) scale(1.016,0.98) translate(-12px,-22px)}23.97%{transform:translate(12px,22px) scale(1.015,0.982) translate(-12px,-22px)}28.25%{transform:translate(12px,22px) scale(0.998,1.002) translate(-12px,-22px)}29.96%{transform:translate(12px,22px) scale(0.995,1.006) translate(-12px,-22px)}35.95%{transform:translate(12px,22px) scale(1,1) translate(-12px,-22px)}39.38%{transform:translate(12px,22px) scale(1,1) translate(-12px,-22px)}62.69%{transform:translate(12px,22px) scale(1,1) translate(-12px,-22px)}64.43%{transform:translate(12px,22px) scale(0.997,1.004) translate(-12px,-22px)}67.03%{transform:translate(12px,22px) scale(0.987,1.016) translate(-12px,-22px)}68.77%{transform:translate(12px,22px) scale(0.984,1.02) translate(-12px,-22px)}74.84%{transform:translate(12px,22px) scale(0.986,1.018) translate(-12px,-22px)}79.18%{transform:translate(12px,22px) scale(0.992,1.01) translate(-12px,-22px)}81.78%{transform:translate(12px,22px) scale(1,1) translate(-12px,-22px)}82.65%{transform:translate(12px,22px) scale(1.03,0.963) translate(-12px,-22px)}83.51%{transform:translate(12px,22px) scale(1.044,0.945) translate(-12px,-22px)}84.38%{transform:translate(12px,22px) scale(1.048,0.94) translate(-12px,-22px)}85.25%{transform:translate(12px,22px) scale(1.047,0.941) translate(-12px,-22px)}86.12%{transform:translate(12px,22px) scale(1.042,0.948) translate(-12px,-22px)}86.99%{transform:translate(12px,22px) scale(1.033,0.959) translate(-12px,-22px)}89.59%{transform:translate(12px,22px) scale(0.999,1.002) translate(-12px,-22px)}90.46%{transform:translate(12px,22px) scale(0.99,1.012) translate(-12px,-22px)}91.32%{transform:translate(12px,22px) scale(0.986,1.017) translate(-12px,-22px)}93.06%{transform:translate(12px,22px) scale(0.987,1.016) translate(-12px,-22px)}97.4%{transform:translate(12px,22px) scale(0.998,1.002) translate(-12px,-22px)}100%{transform:translate(12px,22px) scale(1,1) translate(-12px,-22px)}}
@keyframes alive-sticker-folder_6{0%{transform:translate(0px,0px)}5.99%{transform:translate(0px,-0.005px)}6.85%{transform:translate(0px,-0.081px)}7.71%{transform:translate(0px,-0.243px)}8.56%{transform:translate(0px,-0.486px)}9.42%{transform:translate(0px,-0.797px)}10.27%{transform:translate(0px,-1.165px)}11.13%{transform:translate(0px,-1.572px)}13.7%{transform:translate(0px,-2.857px)}14.55%{transform:translate(0px,-3.245px)}15.41%{transform:translate(0px,-3.583px)}16.26%{transform:translate(0px,-3.858px)}17.12%{transform:translate(0px,-4.057px)}17.98%{transform:translate(0px,-4.172px)}18.83%{transform:translate(0px,-4.199px)}19.69%{transform:translate(0px,-4.155px)}20.54%{transform:translate(0px,-4.057px)}21.4%{transform:translate(0px,-3.917px)}23.12%{transform:translate(0px,-3.591px)}23.97%{transform:translate(0px,-3.449px)}24.82%{transform:translate(0px,-3.348px)}25.68%{transform:translate(0px,-3.302px)}27.4%{transform:translate(0px,-3.323px)}31.67%{transform:translate(0px,-3.49px)}39.38%{transform:translate(0px,-3.5px)}62.69%{transform:translate(0px,-3.5px)}63.56%{transform:translate(0px,-3.78px)}64.43%{transform:translate(0px,-3.929px)}65.3%{transform:translate(0px,-3.989px)}67.03%{transform:translate(0px,-3.997px)}67.9%{transform:translate(0px,-3.971px)}68.77%{transform:translate(0px,-3.892px)}69.63%{transform:translate(0px,-3.732px)}70.5%{transform:translate(0px,-3.462px)}71.37%{transform:translate(0px,-3.053px)}72.24%{transform:translate(0px,-2.475px)}73.11%{transform:translate(0px,-1.729px)}73.97%{transform:translate(0px,-1.097px)}74.84%{transform:translate(0px,-0.642px)}75.71%{transform:translate(0px,-0.334px)}76.58%{transform:translate(0px,-0.145px)}77.44%{transform:translate(0px,-0.045px)}78.31%{transform:translate(0px,-0.007px)}79.18%{transform:translate(0px,0px)}100%{transform:translate(0px,0px)}}
@keyframes alive-sticker-folder_7{0%{transform:translate(12px,22px) scale(1,1) translate(-12px,-22px)}1.71%{transform:translate(12px,22px) scale(1.001,0.996) translate(-12px,-22px)}2.57%{transform:translate(12px,22px) scale(1.002,0.988) translate(-12px,-22px)}3.43%{transform:translate(12px,22px) scale(1.006,0.97) translate(-12px,-22px)}4.28%{transform:translate(12px,22px) scale(1.012,0.942) translate(-12px,-22px)}5.13%{transform:translate(12px,22px) scale(1.02,0.9) translate(-12px,-22px)}5.99%{transform:translate(12px,22px) scale(1.032,0.842) translate(-12px,-22px)}6.85%{transform:translate(12px,22px) scale(1.046,0.767) translate(-12px,-22px)}7.71%{transform:translate(12px,22px) scale(1.059,0.707) translate(-12px,-22px)}8.56%{transform:translate(12px,22px) scale(1.067,0.662) translate(-12px,-22px)}9.42%{transform:translate(12px,22px) scale(1.073,0.633) translate(-12px,-22px)}10.27%{transform:translate(12px,22px) scale(1.077,0.614) translate(-12px,-22px)}11.13%{transform:translate(12px,22px) scale(1.079,0.605) translate(-12px,-22px)}11.98%{transform:translate(12px,22px) scale(1.08,0.601) translate(-12px,-22px)}12.84%{transform:translate(12px,22px) scale(1.08,0.6) translate(-12px,-22px)}13.7%{transform:translate(12px,22px) scale(1.079,0.603) translate(-12px,-22px)}14.55%{transform:translate(12px,22px) scale(1.078,0.611) translate(-12px,-22px)}15.41%{transform:translate(12px,22px) scale(1.075,0.625) translate(-12px,-22px)}17.12%{transform:translate(12px,22px) scale(1.068,0.658) translate(-12px,-22px)}17.98%{transform:translate(12px,22px) scale(1.066,0.672) translate(-12px,-22px)}18.83%{transform:translate(12px,22px) scale(1.064,0.682) translate(-12px,-22px)}19.69%{transform:translate(12px,22px) scale(1.063,0.685) translate(-12px,-22px)}21.4%{transform:translate(12px,22px) scale(1.064,0.682) translate(-12px,-22px)}24.82%{transform:translate(12px,22px) scale(1.067,0.665) translate(-12px,-22px)}26.54%{transform:translate(12px,22px) scale(1.068,0.66) translate(-12px,-22px)}39.38%{transform:translate(12px,22px) scale(1.068,0.66) translate(-12px,-22px)}62.69%{transform:translate(12px,22px) scale(1.068,0.66) translate(-12px,-22px)}63.56%{transform:translate(12px,22px) scale(1.072,0.64) translate(-12px,-22px)}64.43%{transform:translate(12px,22px) scale(1.075,0.627) translate(-12px,-22px)}65.3%{transform:translate(12px,22px) scale(1.076,0.618) translate(-12px,-22px)}66.16%{transform:translate(12px,22px) scale(1.077,0.613) translate(-12px,-22px)}67.9%{transform:translate(12px,22px) scale(1.078,0.61) translate(-12px,-22px)}70.5%{transform:translate(12px,22px) scale(1.078,0.612) translate(-12px,-22px)}72.24%{transform:translate(12px,22px) scale(1.076,0.619) translate(-12px,-22px)}73.11%{transform:translate(12px,22px) scale(1.075,0.627) translate(-12px,-22px)}73.97%{transform:translate(12px,22px) scale(1.073,0.638) translate(-12px,-22px)}74.84%{transform:translate(12px,22px) scale(1.069,0.653) translate(-12px,-22px)}75.71%{transform:translate(12px,22px) scale(1.065,0.672) translate(-12px,-22px)}76.58%{transform:translate(12px,22px) scale(1.06,0.697) translate(-12px,-22px)}77.44%{transform:translate(12px,22px) scale(1.054,0.728) translate(-12px,-22px)}78.31%{transform:translate(12px,22px) scale(1.047,0.766) translate(-12px,-22px)}79.18%{transform:translate(12px,22px) scale(1.038,0.81) translate(-12px,-22px)}80.05%{transform:translate(12px,22px) scale(1.028,0.862) translate(-12px,-22px)}80.91%{transform:translate(12px,22px) scale(1.015,0.923) translate(-12px,-22px)}81.78%{transform:translate(12px,22px) scale(1.002,0.993) translate(-12px,-22px)}82.65%{transform:translate(12px,22px) scale(1,1) translate(-12px,-22px)}100%{transform:translate(12px,22px) scale(1,1) translate(-12px,-22px)}}
@media (prefers-reduced-motion:no-preference){
.alive-sticker-folder:hover .alive-sticker-folder_1,:is(a,button):is(:hover,:focus-visible) .alive-sticker-folder .alive-sticker-folder_1{animation:alive-sticker-folder_1 1930ms linear}
.alive-sticker-folder:hover .alive-sticker-folder_2,:is(a,button):is(:hover,:focus-visible) .alive-sticker-folder .alive-sticker-folder_2{animation:alive-sticker-folder_2 1930ms linear}
.alive-sticker-folder:hover .alive-sticker-folder_3,:is(a,button):is(:hover,:focus-visible) .alive-sticker-folder .alive-sticker-folder_3{animation:alive-sticker-folder_3 1930ms linear}
.alive-sticker-folder:hover .alive-sticker-folder_4,:is(a,button):is(:hover,:focus-visible) .alive-sticker-folder .alive-sticker-folder_4{animation:alive-sticker-folder_4 1930ms linear}
.alive-sticker-folder:hover .alive-sticker-folder_5,:is(a,button):is(:hover,:focus-visible) .alive-sticker-folder .alive-sticker-folder_5{animation:alive-sticker-folder_5 1930ms linear}
.alive-sticker-folder:hover .alive-sticker-folder_6,:is(a,button):is(:hover,:focus-visible) .alive-sticker-folder .alive-sticker-folder_6{animation:alive-sticker-folder_6 1930ms linear}
.alive-sticker-folder:hover .alive-sticker-folder_7,:is(a,button):is(:hover,:focus-visible) .alive-sticker-folder .alive-sticker-folder_7{animation:alive-sticker-folder_7 1930ms linear}
}
`}</style>
      <g className="alive-sticker-folder_1" fill="none">
        <g
          transform="translate(1.68 1.43) scale(0.86)"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path
            transform="translate(0 0.64)"
            fill="#000"
            stroke="#000"
            strokeWidth="5.12"
            opacity="0.07"
            d="M2.07 5.26C2 5.63 2 6.07 2 6.95V14c0 3.77 0 5.66 1.17 6.83C4.34 22 6.23 22 10 22h4c3.77 0 5.66 0 6.83-1.17C22 19.66 22 17.77 22 14V11.8c0-2.63 0-3.95-.77-4.81-.07-.07-.15-.15-.22-.22C20.15 6 18.83 6 16.2 6h-.37c-1.16 0-1.73 0-2.27-.15-.29-.09-.58-.21-.85-.35-.49-.28-.89-.68-1.71-1.5l-.55-.55c-.27-.27-.41-.41-.55-.53-.62-.51-1.38-.83-2.18-.9C7.53 2 7.34 2 6.95 2c-.88 0-1.32 0-1.69.07-1.62.3-2.89 1.57-3.19 3.19z"
          />
          <path
            transform="translate(0 0.52)"
            fill="#000"
            stroke="#000"
            strokeWidth="4.3"
            opacity="0.13"
            d="M2.07 5.26C2 5.63 2 6.07 2 6.95V14c0 3.77 0 5.66 1.17 6.83C4.34 22 6.23 22 10 22h4c3.77 0 5.66 0 6.83-1.17C22 19.66 22 17.77 22 14V11.8c0-2.63 0-3.95-.77-4.81-.07-.07-.15-.15-.22-.22C20.15 6 18.83 6 16.2 6h-.37c-1.16 0-1.73 0-2.27-.15-.29-.09-.58-.21-.85-.35-.49-.28-.89-.68-1.71-1.5l-.55-.55c-.27-.27-.41-.41-.55-.53-.62-.51-1.38-.83-2.18-.9C7.53 2 7.34 2 6.95 2c-.88 0-1.32 0-1.69.07-1.62.3-2.89 1.57-3.19 3.19z"
          />
          <path
            fill="#fff"
            stroke="#fff"
            strokeWidth="3.84"
            d="M2.07 5.26C2 5.63 2 6.07 2 6.95V14c0 3.77 0 5.66 1.17 6.83C4.34 22 6.23 22 10 22h4c3.77 0 5.66 0 6.83-1.17C22 19.66 22 17.77 22 14V11.8c0-2.63 0-3.95-.77-4.81-.07-.07-.15-.15-.22-.22C20.15 6 18.83 6 16.2 6h-.37c-1.16 0-1.73 0-2.27-.15-.29-.09-.58-.21-.85-.35-.49-.28-.89-.68-1.71-1.5l-.55-.55c-.27-.27-.41-.41-.55-.53-.62-.51-1.38-.83-2.18-.9C7.53 2 7.34 2 6.95 2c-.88 0-1.32 0-1.69.07-1.62.3-2.89 1.57-3.19 3.19z"
          />
          <g fill="currentColor">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M2.07 5.26C2 5.63 2 6.07 2 6.95V14c0 3.77 0 5.66 1.17 6.83C4.34 22 6.23 22 10 22h4c3.77 0 5.66 0 6.83-1.17C22 19.66 22 17.77 22 14V11.8c0-2.63 0-3.95-.77-4.81-.07-.07-.15-.15-.22-.22C20.15 6 18.83 6 16.2 6h-.37c-1.16 0-1.73 0-2.27-.15-.29-.09-.58-.21-.85-.35-.49-.28-.89-.68-1.71-1.5l-.55-.55c-.27-.27-.41-.41-.55-.53-.62-.51-1.38-.83-2.18-.9C7.53 2 7.34 2 6.95 2c-.88 0-1.32 0-1.69.07-1.62.3-2.89 1.57-3.19 3.19zM12.25 10c0-.41.34-.75.75-.75h5c.41 0 .75.34.75.75 0 .41-.34.75-.75.75H13c-.41 0-.75-.34-.75-.75z"
            />
          </g>
          <path
            stroke="#fff"
            strokeWidth="1.3"
            opacity="0.9"
            d="M6.43 4.09Q4.38 3.95 4.15 6"
          />
        </g>
      </g>
      <g className="alive-sticker-folder_2" style={{ opacity: "0" }}>
        <defs>
          <filter
            id={filterId}
            filterUnits="userSpaceOnUse"
            x="-12"
            y="-12"
            width="48"
            height="48"
            colorInterpolationFilters="sRGB"
          >
            <feOffset in="SourceAlpha" dx="0.96" dy="0" result="a0" />
            <feOffset in="SourceAlpha" dx="0.68" dy="0.68" result="a1" />
            <feOffset in="SourceAlpha" dx="0" dy="0.96" result="a2" />
            <feOffset in="SourceAlpha" dx="-0.68" dy="0.68" result="a3" />
            <feOffset in="SourceAlpha" dx="-0.96" dy="0" result="a4" />
            <feOffset in="SourceAlpha" dx="-0.68" dy="-0.68" result="a5" />
            <feOffset in="SourceAlpha" dx="0" dy="-0.96" result="a6" />
            <feOffset in="SourceAlpha" dx="0.68" dy="-0.68" result="a7" />
            <feMerge result="a">
              <feMergeNode in="SourceAlpha" />
              <feMergeNode in="a0" />
              <feMergeNode in="a1" />
              <feMergeNode in="a2" />
              <feMergeNode in="a3" />
              <feMergeNode in="a4" />
              <feMergeNode in="a5" />
              <feMergeNode in="a6" />
              <feMergeNode in="a7" />
            </feMerge>
            <feOffset in="a" dx="0.89" dy="0.37" result="b0" />
            <feOffset in="a" dx="0.37" dy="0.89" result="b1" />
            <feOffset in="a" dx="-0.37" dy="0.89" result="b2" />
            <feOffset in="a" dx="-0.89" dy="0.37" result="b3" />
            <feOffset in="a" dx="-0.89" dy="-0.37" result="b4" />
            <feOffset in="a" dx="-0.37" dy="-0.89" result="b5" />
            <feOffset in="a" dx="0.37" dy="-0.89" result="b6" />
            <feOffset in="a" dx="0.89" dy="-0.37" result="b7" />
            <feMerge result="b">
              <feMergeNode in="a" />
              <feMergeNode in="b0" />
              <feMergeNode in="b1" />
              <feMergeNode in="b2" />
              <feMergeNode in="b3" />
              <feMergeNode in="b4" />
              <feMergeNode in="b5" />
              <feMergeNode in="b6" />
              <feMergeNode in="b7" />
            </feMerge>
            <feFlood floodColor="#fff" />
            <feComposite in2="b" operator="in" result="edge" />
            <feGaussianBlur in="b" stdDeviation="0.3" />
            <feOffset dy="0.52" />
            <feComponentTransfer result="shadow">
              <feFuncA type="linear" slope="0.2" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="edge" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="alive-sticker-folder_3">
          <path
            transform="translate(1.68 1.43) scale(0.86)"
            fill="#fff"
            d="M2.07 5.26C2 5.63 2 6.07 2 6.95V14c0 3.77 0 5.66 1.17 6.83C4.34 22 6.23 22 10 22h4c3.77 0 5.66 0 6.83-1.17C22 19.66 22 17.77 22 14V11.8c0-2.63 0-3.95-.77-4.81-.07-.07-.15-.15-.22-.22C20.15 6 18.83 6 16.2 6h-.37c-1.16 0-1.73 0-2.27-.15-.29-.09-.58-.21-.85-.35-.49-.28-.89-.68-1.71-1.5l-.55-.55c-.27-.27-.41-.41-.55-.53-.62-.51-1.38-.83-2.18-.9C7.53 2 7.34 2 6.95 2c-.88 0-1.32 0-1.69.07-1.62.3-2.89 1.57-3.19 3.19z"
          />
        </g>
        <g
          transform="translate(1.68 1.43) scale(0.86)"
          filter={`url(#${filterId})`}
        >
          <g className="alive-sticker-folder_5">
            <path d="M2.07 5.26C2 5.63 2 6.07 2 6.95V14c0 3.77 0 5.66 1.17 6.83C4.34 22 6.23 22 10 22h4c3.77 0 5.66 0 6.83-1.17C22 19.66 22 17.77 22 14V11.8c0-2.63 0-3.95-.77-4.81-.07-.07-.15-.15-.22-.22C20.15 6 18.83 6 16.2 6h-.37c-1.16 0-1.73 0-2.27-.15-.29-.09-.58-.21-.85-.35-.49-.28-.89-.68-1.71-1.5l-.55-.55c-.27-.27-.41-.41-.55-.53-.62-.51-1.38-.83-2.18-.9C7.53 2 7.34 2 6.95 2c-.88 0-1.32 0-1.69.07-1.62.3-2.89 1.57-3.19 3.19z" />
            <g className="alive-sticker-folder_6">
              <rect
                x="4.4"
                y="11"
                width="15.2"
                height="8"
                rx="1.2"
                fill="#fff"
              />
              <rect x="6.6" y="13" width="7" height="1.2" rx=".6" />
            </g>
            <g className="alive-sticker-folder_7">
              <path d="M10 22h4c3.77 0 5.66 0 6.83-1.17C22 19.66 22 17.77 22 14v-2.2c0-2.63 0-3.95-.77-4.81l-.22-.22C20.15 6 18.83 6 16.2 6H7.8c-2.63 0-3.95 0-4.81.77l-.22.22C2 7.85 2 9.17 2 11.8V14c0 3.77 0 5.66 1.17 6.83C4.34 22 6.23 22 10 22z" />
              <rect
                x="12.25"
                y="9.25"
                width="6.5"
                height="1.5"
                rx=".75"
                fill="#fff"
              />
            </g>
          </g>
        </g>
        <g className="alive-sticker-folder_4">
          <path
            transform="translate(1.68 1.43) scale(0.86)"
            fill="none"
            stroke="#fff"
            strokeLinecap="round"
            strokeWidth="1.3"
            opacity="0.9"
            d="M6.43 4.09Q4.38 3.95 4.15 6"
          />
        </g>
      </g>
    </svg>
  );
}

/** Adapted from Solar by 480 Design, CC BY 4.0. */
export function SmileStickerIcon({
  className,
  color = "#BAC9C3",
  ...props
}: StickerIconProps) {
  const filterId = `sticker-smile-circle-${useId().replace(/:/g, "")}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      overflow="visible"
      aria-hidden="true"
      className={cn("alive-sticker-smile-circle shrink-0", className)}
      style={{ color }}
      {...props}
    >
      <style>{`
@keyframes alive-sticker-smile-circle_1{0%{transform:translate(0px,0px);opacity:1}1.55%{transform:translate(0px,0px);opacity:1}3.09%{transform:translate(0px,0px);opacity:0}96.91%{transform:translate(0px,0px);opacity:0}98.45%{transform:translate(0px,0px);opacity:1}100%{transform:translate(0px,0px);opacity:1}}
@keyframes alive-sticker-smile-circle_2{0%{transform:translate(0px,0px);opacity:0}1.55%{transform:translate(0px,0px);opacity:1}98.45%{transform:translate(0px,0px);opacity:1}100%{transform:translate(0px,0px);opacity:0}}
@keyframes alive-sticker-smile-circle_3{0%{transform:translate(0px,0px);opacity:1}11.82%{transform:translate(0px,0px);opacity:0}88.18%{transform:translate(0px,0px);opacity:0}100%{transform:translate(0px,0px);opacity:1}}
@keyframes alive-sticker-smile-circle_4{0%{transform:translate(0px,0px);opacity:1}11.82%{transform:translate(0px,0px);opacity:0}88.18%{transform:translate(0px,0px);opacity:0}100%{transform:translate(0px,0px);opacity:1}}
@keyframes alive-sticker-smile-circle_5{0%{transform:translate(12px,12px) rotate(0deg) translate(-12px,-12px)}1.52%{transform:translate(12px,11.953px) rotate(-0.13deg) translate(-12px,-12px)}3.03%{transform:translate(12px,11.825px) rotate(-0.5deg) translate(-12px,-12px)}6.06%{transform:translate(12px,11.475px) rotate(-1.5deg) translate(-12px,-12px)}7.58%{transform:translate(12px,11.347px) rotate(-1.87deg) translate(-12px,-12px)}9.09%{transform:translate(12px,11.3px) rotate(-2deg) translate(-12px,-12px)}10.61%{transform:translate(12px,11.331px) rotate(-1.88deg) translate(-12px,-12px)}12.12%{transform:translate(12px,11.421px) rotate(-1.53deg) translate(-12px,-12px)}13.64%{transform:translate(12px,11.564px) rotate(-0.97deg) translate(-12px,-12px)}15.15%{transform:translate(12px,11.75px) rotate(-0.25deg) translate(-12px,-12px)}21.21%{transform:translate(12px,12.65px) rotate(3.25deg) translate(-12px,-12px)}22.73%{transform:translate(12px,12.836px) rotate(3.97deg) translate(-12px,-12px)}24.24%{transform:translate(12px,12.979px) rotate(4.53deg) translate(-12px,-12px)}25.76%{transform:translate(12px,13.069px) rotate(4.88deg) translate(-12px,-12px)}27.27%{transform:translate(12px,13.1px) rotate(5deg) translate(-12px,-12px)}33.33%{transform:translate(12px,13.098px) rotate(4.99deg) translate(-12px,-12px)}34.85%{transform:translate(12px,13.071px) rotate(4.9deg) translate(-12px,-12px)}36.36%{transform:translate(12px,13.017px) rotate(4.72deg) translate(-12px,-12px)}37.88%{transform:translate(12px,12.937px) rotate(4.44deg) translate(-12px,-12px)}40.91%{transform:translate(12px,12.712px) rotate(3.66deg) translate(-12px,-12px)}46.97%{transform:translate(12px,12.145px) rotate(1.52deg) translate(-12px,-12px)}50%{transform:translate(12px,11.894px) rotate(0.43deg) translate(-12px,-12px)}53.03%{transform:translate(12px,11.72px) rotate(-0.51deg) translate(-12px,-12px)}54.55%{transform:translate(12px,11.671px) rotate(-0.88deg) translate(-12px,-12px)}56.06%{transform:translate(12px,11.651px) rotate(-1.17deg) translate(-12px,-12px)}57.58%{transform:translate(12px,11.655px) rotate(-1.37deg) translate(-12px,-12px)}60.61%{transform:translate(12px,11.708px) rotate(-1.5deg) translate(-12px,-12px)}69.7%{transform:translate(12px,12.026px) rotate(-1.23deg) translate(-12px,-12px)}72.73%{transform:translate(12px,12.089px) rotate(-1.05deg) translate(-12px,-12px)}74.24%{transform:translate(12px,12.1px) rotate(-0.95deg) translate(-12px,-12px)}80.3%{transform:translate(12px,12.081px) rotate(-0.55deg) translate(-12px,-12px)}87.88%{transform:translate(12px,12.025px) rotate(-0.13deg) translate(-12px,-12px)}92.42%{transform:translate(12px,12.003px) rotate(-0.01deg) translate(-12px,-12px)}100%{transform:translate(12px,12px) rotate(0deg) translate(-12px,-12px)}}
@keyframes alive-sticker-smile-circle_6{0%{transform:translate(0px,0px)}1.52%{transform:translate(0px,-0.054px)}3.03%{transform:translate(0px,-0.2px)}6.06%{transform:translate(0px,-0.6px)}7.58%{transform:translate(0px,-0.746px)}9.09%{transform:translate(0px,-0.8px)}10.61%{transform:translate(0px,-0.761px)}12.12%{transform:translate(0px,-0.646px)}13.64%{transform:translate(0px,-0.463px)}15.15%{transform:translate(0px,-0.225px)}21.21%{transform:translate(0px,0.925px)}22.73%{transform:translate(0px,1.163px)}24.24%{transform:translate(0px,1.346px)}25.76%{transform:translate(0px,1.461px)}27.27%{transform:translate(0px,1.5px)}33.33%{transform:translate(0px,1.497px)}34.85%{transform:translate(0px,1.458px)}36.36%{transform:translate(0px,1.379px)}37.88%{transform:translate(0px,1.264px)}39.39%{transform:translate(0px,1.116px)}40.91%{transform:translate(0px,0.944px)}45.45%{transform:translate(0px,0.367px)}48.48%{transform:translate(0px,0.021px)}50%{transform:translate(0px,-0.114px)}51.52%{transform:translate(0px,-0.216px)}53.03%{transform:translate(0px,-0.279px)}54.55%{transform:translate(0px,-0.3px)}57.58%{transform:translate(0px,-0.275px)}66.67%{transform:translate(0px,-0.047px)}69.7%{transform:translate(0px,-0.004px)}100%{transform:translate(0px,0px)}}
@keyframes alive-sticker-smile-circle_7{0%{transform:translate(12px,10.5px) scale(1,1) translate(-12px,-10.5px)}9.09%{transform:translate(12px,10.5px) scale(1,1) translate(-12px,-10.5px)}10.61%{transform:translate(12px,10.5px) scale(1,0.998) translate(-12px,-10.5px)}12.12%{transform:translate(12px,10.5px) scale(1.003,0.974) translate(-12px,-10.5px)}13.64%{transform:translate(12px,10.5px) scale(1.009,0.926) translate(-12px,-10.5px)}15.15%{transform:translate(12px,10.5px) scale(1.017,0.857) translate(-12px,-10.5px)}16.67%{transform:translate(12px,10.5px) scale(1.027,0.773) translate(-12px,-10.5px)}19.7%{transform:translate(12px,10.5px) scale(1.05,0.583) translate(-12px,-10.5px)}21.21%{transform:translate(12px,10.5px) scale(1.061,0.492) translate(-12px,-10.5px)}22.73%{transform:translate(12px,10.5px) scale(1.07,0.413) translate(-12px,-10.5px)}24.24%{transform:translate(12px,10.5px) scale(1.078,0.352) translate(-12px,-10.5px)}25.76%{transform:translate(12px,10.5px) scale(1.082,0.313) translate(-12px,-10.5px)}27.27%{transform:translate(12px,10.5px) scale(1.084,0.3) translate(-12px,-10.5px)}36.36%{transform:translate(12px,10.5px) scale(1.084,0.3) translate(-12px,-10.5px)}37.88%{transform:translate(12px,10.5px) scale(1.081,0.32) translate(-12px,-10.5px)}39.39%{transform:translate(12px,10.5px) scale(1.075,0.38) translate(-12px,-10.5px)}40.91%{transform:translate(12px,10.5px) scale(1.063,0.471) translate(-12px,-10.5px)}42.42%{transform:translate(12px,10.5px) scale(1.05,0.585) translate(-12px,-10.5px)}45.45%{transform:translate(12px,10.5px) scale(1.02,0.832) translate(-12px,-10.5px)}46.97%{transform:translate(12px,10.5px) scale(1.007,0.939) translate(-12px,-10.5px)}48.48%{transform:translate(12px,10.5px) scale(0.998,1.018) translate(-12px,-10.5px)}50%{transform:translate(12px,10.5px) scale(0.993,1.063) translate(-12px,-10.5px)}51.52%{transform:translate(12px,10.5px) scale(0.992,1.07) translate(-12px,-10.5px)}53.03%{transform:translate(12px,10.5px) scale(0.992,1.066) translate(-12px,-10.5px)}56.06%{transform:translate(12px,10.5px) scale(0.994,1.05) translate(-12px,-10.5px)}60.61%{transform:translate(12px,10.5px) scale(0.998,1.018) translate(-12px,-10.5px)}62.12%{transform:translate(12px,10.5px) scale(0.999,1.009) translate(-12px,-10.5px)}63.64%{transform:translate(12px,10.5px) scale(1,1.003) translate(-12px,-10.5px)}65.15%{transform:translate(12px,10.5px) scale(1,1) translate(-12px,-10.5px)}100%{transform:translate(12px,10.5px) scale(1,1) translate(-12px,-10.5px)}}
@keyframes alive-sticker-smile-circle_8{0%{transform:translate(12px,15.4px) scale(1,1) translate(-12px,-15.4px)}9.09%{transform:translate(12px,15.4px) scale(1.001,1.001) translate(-12px,-15.4px)}10.61%{transform:translate(12px,15.4px) scale(1.008,1.006) translate(-12px,-15.4px)}12.12%{transform:translate(12px,15.4px) scale(1.022,1.014) translate(-12px,-15.4px)}13.64%{transform:translate(12px,15.4px) scale(1.041,1.027) translate(-12px,-15.4px)}15.15%{transform:translate(12px,15.4px) scale(1.064,1.043) translate(-12px,-15.4px)}16.67%{transform:translate(12px,15.4px) scale(1.092,1.061) translate(-12px,-15.4px)}22.73%{transform:translate(12px,15.4px) scale(1.214,1.143) translate(-12px,-15.4px)}24.24%{transform:translate(12px,15.4px) scale(1.241,1.161) translate(-12px,-15.4px)}25.76%{transform:translate(12px,15.4px) scale(1.264,1.176) translate(-12px,-15.4px)}27.27%{transform:translate(12px,15.4px) scale(1.281,1.188) translate(-12px,-15.4px)}28.79%{transform:translate(12px,15.4px) scale(1.294,1.196) translate(-12px,-15.4px)}30.3%{transform:translate(12px,15.4px) scale(1.3,1.2) translate(-12px,-15.4px)}31.82%{transform:translate(12px,15.4px) scale(1.3,1.2) translate(-12px,-15.4px)}51.52%{transform:translate(12px,15.4px) scale(1.3,1.2) translate(-12px,-15.4px)}53.03%{transform:translate(12px,15.4px) scale(1.298,1.199) translate(-12px,-15.4px)}56.06%{transform:translate(12px,15.4px) scale(1.29,1.193) translate(-12px,-15.4px)}59.09%{transform:translate(12px,15.4px) scale(1.275,1.183) translate(-12px,-15.4px)}63.64%{transform:translate(12px,15.4px) scale(1.241,1.161) translate(-12px,-15.4px)}68.18%{transform:translate(12px,15.4px) scale(1.198,1.132) translate(-12px,-15.4px)}78.79%{transform:translate(12px,15.4px) scale(1.087,1.058) translate(-12px,-15.4px)}81.82%{transform:translate(12px,15.4px) scale(1.059,1.039) translate(-12px,-15.4px)}84.85%{transform:translate(12px,15.4px) scale(1.035,1.023) translate(-12px,-15.4px)}87.88%{transform:translate(12px,15.4px) scale(1.017,1.011) translate(-12px,-15.4px)}90.91%{transform:translate(12px,15.4px) scale(1.005,1.003) translate(-12px,-15.4px)}93.94%{transform:translate(12px,15.4px) scale(1,1) translate(-12px,-15.4px)}100%{transform:translate(12px,15.4px) scale(1,1) translate(-12px,-15.4px)}}
@media (prefers-reduced-motion:no-preference){
.alive-sticker-smile-circle:hover .alive-sticker-smile-circle_1,:is(a,button):is(:hover,:focus-visible) .alive-sticker-smile-circle .alive-sticker-smile-circle_1{animation:alive-sticker-smile-circle_1 1100ms linear}
.alive-sticker-smile-circle:hover .alive-sticker-smile-circle_2,:is(a,button):is(:hover,:focus-visible) .alive-sticker-smile-circle .alive-sticker-smile-circle_2{animation:alive-sticker-smile-circle_2 1100ms linear}
.alive-sticker-smile-circle:hover .alive-sticker-smile-circle_3,:is(a,button):is(:hover,:focus-visible) .alive-sticker-smile-circle .alive-sticker-smile-circle_3{animation:alive-sticker-smile-circle_3 1100ms linear}
.alive-sticker-smile-circle:hover .alive-sticker-smile-circle_4,:is(a,button):is(:hover,:focus-visible) .alive-sticker-smile-circle .alive-sticker-smile-circle_4{animation:alive-sticker-smile-circle_4 1100ms linear}
.alive-sticker-smile-circle:hover .alive-sticker-smile-circle_5,:is(a,button):is(:hover,:focus-visible) .alive-sticker-smile-circle .alive-sticker-smile-circle_5{animation:alive-sticker-smile-circle_5 1100ms linear}
.alive-sticker-smile-circle:hover .alive-sticker-smile-circle_6,:is(a,button):is(:hover,:focus-visible) .alive-sticker-smile-circle .alive-sticker-smile-circle_6{animation:alive-sticker-smile-circle_6 1100ms linear}
.alive-sticker-smile-circle:hover .alive-sticker-smile-circle_7,:is(a,button):is(:hover,:focus-visible) .alive-sticker-smile-circle .alive-sticker-smile-circle_7{animation:alive-sticker-smile-circle_7 1100ms linear}
.alive-sticker-smile-circle:hover .alive-sticker-smile-circle_8,:is(a,button):is(:hover,:focus-visible) .alive-sticker-smile-circle .alive-sticker-smile-circle_8{animation:alive-sticker-smile-circle_8 1100ms linear}
}
`}</style>
      <g className="alive-sticker-smile-circle_1" fill="none">
        <g
          transform="translate(1.68 1.43) scale(0.86)"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path
            transform="translate(0 0.64)"
            fill="#000"
            stroke="#000"
            strokeWidth="5.12"
            opacity="0.07"
            d="M12 22c5.52 0 10-4.48 10-10C22 6.48 17.52 2 12 2 6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10z"
          />
          <path
            transform="translate(0 0.52)"
            fill="#000"
            stroke="#000"
            strokeWidth="4.3"
            opacity="0.13"
            d="M12 22c5.52 0 10-4.48 10-10C22 6.48 17.52 2 12 2 6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10z"
          />
          <path
            fill="#fff"
            stroke="#fff"
            strokeWidth="3.84"
            d="M12 22c5.52 0 10-4.48 10-10C22 6.48 17.52 2 12 2 6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10z"
          />
          <g fill="currentColor">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 22c5.52 0 10-4.48 10-10C22 6.48 17.52 2 12 2 6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10zM8.4 15.55c.24-.33.71-.4 1.05-.15 .73.54 1.6.85 2.55.85 .95 0 1.83-.31 2.55-.85 .34-.25.81-.18 1.05.15 .25.34.18.81-.15 1.05-.98.72-2.16 1.15-3.45 1.15-1.28 0-2.47-.43-3.45-1.15-.33-.24-.4-.71-.15-1.05zM16 10.5c0 .83-.45 1.5-1 1.5-.55 0-1-.67-1-1.5 0-.83.45-1.5 1-1.5 .55 0 1 .67 1 1.5zM9 12c.55 0 1-.67 1-1.5C10 9.67 9.55 9 9 9c-.55 0-1 .67-1 1.5 0 .83.45 1.5 1 1.5z"
            />
          </g>
          <path
            stroke="#fff"
            strokeWidth="1.3"
            opacity="0.9"
            d="M7.92 5.32Q6.23 5.89 5.61 7.57"
          />
        </g>
      </g>
      <g className="alive-sticker-smile-circle_2" style={{ opacity: "0" }}>
        <defs>
          <filter
            id={filterId}
            filterUnits="userSpaceOnUse"
            x="-12"
            y="-12"
            width="48"
            height="48"
            colorInterpolationFilters="sRGB"
          >
            <feOffset in="SourceAlpha" dx="0.96" dy="0" result="a0" />
            <feOffset in="SourceAlpha" dx="0.68" dy="0.68" result="a1" />
            <feOffset in="SourceAlpha" dx="0" dy="0.96" result="a2" />
            <feOffset in="SourceAlpha" dx="-0.68" dy="0.68" result="a3" />
            <feOffset in="SourceAlpha" dx="-0.96" dy="0" result="a4" />
            <feOffset in="SourceAlpha" dx="-0.68" dy="-0.68" result="a5" />
            <feOffset in="SourceAlpha" dx="0" dy="-0.96" result="a6" />
            <feOffset in="SourceAlpha" dx="0.68" dy="-0.68" result="a7" />
            <feMerge result="a">
              <feMergeNode in="SourceAlpha" />
              <feMergeNode in="a0" />
              <feMergeNode in="a1" />
              <feMergeNode in="a2" />
              <feMergeNode in="a3" />
              <feMergeNode in="a4" />
              <feMergeNode in="a5" />
              <feMergeNode in="a6" />
              <feMergeNode in="a7" />
            </feMerge>
            <feOffset in="a" dx="0.89" dy="0.37" result="b0" />
            <feOffset in="a" dx="0.37" dy="0.89" result="b1" />
            <feOffset in="a" dx="-0.37" dy="0.89" result="b2" />
            <feOffset in="a" dx="-0.89" dy="0.37" result="b3" />
            <feOffset in="a" dx="-0.89" dy="-0.37" result="b4" />
            <feOffset in="a" dx="-0.37" dy="-0.89" result="b5" />
            <feOffset in="a" dx="0.37" dy="-0.89" result="b6" />
            <feOffset in="a" dx="0.89" dy="-0.37" result="b7" />
            <feMerge result="b">
              <feMergeNode in="a" />
              <feMergeNode in="b0" />
              <feMergeNode in="b1" />
              <feMergeNode in="b2" />
              <feMergeNode in="b3" />
              <feMergeNode in="b4" />
              <feMergeNode in="b5" />
              <feMergeNode in="b6" />
              <feMergeNode in="b7" />
            </feMerge>
            <feFlood floodColor="#fff" />
            <feComposite in2="b" operator="in" result="edge" />
            <feGaussianBlur in="b" stdDeviation="0.3" />
            <feOffset dy="0.52" />
            <feComponentTransfer result="shadow">
              <feFuncA type="linear" slope="0.2" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="edge" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="alive-sticker-smile-circle_3">
          <path
            transform="translate(1.68 1.43) scale(0.86)"
            fill="#fff"
            d="M12 22c5.52 0 10-4.48 10-10C22 6.48 17.52 2 12 2 6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10z"
          />
        </g>
        <g
          transform="translate(1.68 1.43) scale(0.86)"
          filter={`url(#${filterId})`}
        >
          <g className="alive-sticker-smile-circle_5">
            <circle cx="12" cy="12" r="10" />
            <g className="alive-sticker-smile-circle_6" fill="#fff">
              <g className="alive-sticker-smile-circle_7">
                <ellipse cx="9" cy="10.5" rx="1" ry="1.5" />
                <ellipse cx="15" cy="10.5" rx="1" ry="1.5" />
              </g>
              <path
                className="alive-sticker-smile-circle_8"
                d="M8.4 15.55c.24-.33.71-.4 1.05-.15.73.54 1.6.85 2.55.85s1.83-.31 2.55-.85c.34-.25.81-.18 1.05.15.25.34.18.81-.15 1.05-.98.72-2.16 1.15-3.45 1.15-1.28 0-2.47-.43-3.45-1.15-.33-.24-.4-.71-.15-1.05z"
              />
            </g>
          </g>
        </g>
        <g className="alive-sticker-smile-circle_4">
          <path
            transform="translate(1.68 1.43) scale(0.86)"
            fill="none"
            stroke="#fff"
            strokeLinecap="round"
            strokeWidth="1.3"
            opacity="0.9"
            d="M7.92 5.32Q6.23 5.89 5.61 7.57"
          />
        </g>
      </g>
    </svg>
  );
}

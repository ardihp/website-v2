"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

const DIRECTIONS = [
  "up-left",
  "up",
  "up-right",
  "left",
  "center",
  "right",
  "down-left",
  "down",
  "down-right",
] as const;

const REACTIONS = [
  "blink",
  "heart",
  "sparkle",
  "surprised",
  "wink",
  "bashful",
  "sleepy",
  "dizzy",
  "delighted",
] as const;

type Direction = (typeof DIRECTIONS)[number];
export type MascotReaction = (typeof REACTIONS)[number];
type Reaction = MascotReaction;

// Clockwise from the right, matching atan2 with y pointing down.
const CLOCKWISE: Direction[] = [
  "right",
  "down-right",
  "down",
  "down-left",
  "left",
  "up-left",
  "up",
  "up-right",
];
const SECTOR = (Math.PI * 2) / CLOCKWISE.length;
const HYSTERESIS = 0.12;
const DEAD_ZONE = 70;

const PAYOFFS: Reaction[] = ["bashful", "sparkle"];
const DEFAULT_MESSAGES: Partial<Record<Reaction, string>> = {
  delighted: "Hai! Nice to meet you",
  bashful: "Welcome to my personal site ^^",
  sparkle: "Feel free to look around!",
  heart: "Thanks for stopping by!",
};
const BOOP_PAYOFF = 120;
const BOOP_END = 560;
const MESSAGE_END = 1800;
const FINALE_REACTION: Reaction = "heart";
const FINALE_END = 1100;
const FINALE_MESSAGE_END = 2200;
const ANNOUNCE_DELAY = 350;
const ANNOUNCE_REACTION_END = 1000;
const ANNOUNCE_MESSAGE_END = 1200;
const SQUASH_MS = 420;

const POP: Keyframe[] = [
  { transform: "translateY(6px) scale(0.9)", opacity: 0 },
  { transform: "translateY(-2px) scale(1.03)", opacity: 1, offset: 0.65 },
  { transform: "translateY(0) scale(1)", opacity: 1 },
];

const SQUASH: Keyframe[] = [
  { transform: "scale(1, 1)", easing: "ease-in" },
  { transform: "scale(1.10, 0.86)", offset: 0.18, easing: "ease-out" },
  { transform: "scale(0.95, 1.08)", offset: 0.45, easing: "ease-in-out" },
  { transform: "scale(1.03, 0.97)", offset: 0.72, easing: "ease-in-out" },
  { transform: "scale(1, 1)" },
];

// background-size 300% makes each cell a clean 0/50/100% step on both axes.
function cell(index: number): CSSProperties {
  return {
    backgroundPosition: `${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%`,
  };
}

function wrap(angle: number) {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

const layer: CSSProperties = {
  position: "absolute",
  inset: 0,
  backgroundSize: "300% 300%",
  backgroundRepeat: "no-repeat",
};

export type MascotAnnouncement = {
  id: string;
  text: string;
  reaction?: Reaction;
};

export type MascotProps = {
  /** The 3x3 sheet of head directions. A served path, or an imported image. */
  directions: string;
  /** The 3x3 sheet of expressions. */
  reactions: string;
  size?: number;
  className?: string;
  /** What a screen reader calls it. */
  label?: string;
  /** Optional popup text shown per reaction when clicked. */
  messages?: Partial<Record<Reaction, string>>;
  /** Optional automatic popup message triggered externally (e.g. on route change). */
  announcement?: MascotAnnouncement | null;
};

export function Mascot(props: MascotProps) {
  const {
    directions,
    reactions,
    size = 140,
    className,
    label = "mascot",
    messages = DEFAULT_MESSAGES,
    announcement = null,
  } = props;

  const buttonRef = useRef<HTMLButtonElement>(null);
  const squashRef = useRef<HTMLSpanElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const stepRef = useRef(0);
  const [direction, setDirection] = useState<Direction>("center");
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const [bubble, setBubble] = useState<{ text: string; visible: boolean }>({
    text: "",
    visible: false,
  });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    let sector = -1;
    let pointer: { x: number; y: number } | null = null;

    const aim = () => {
      const button = buttonRef.current;
      if (!button || !pointer) {
        return;
      }

      const box = button.getBoundingClientRect();
      const dx = pointer.x - (box.left + box.width / 2);
      const dy = pointer.y - (box.top + box.height / 2);

      if (Math.hypot(dx, dy) < DEAD_ZONE) {
        sector = -1;
        setDirection("center");
        return;
      }

      // Hold the current sector until the pointer is well past its edge.
      const angle = Math.atan2(dy, dx);
      if (
        sector !== -1 &&
        Math.abs(wrap(angle - sector * SECTOR)) < SECTOR / 2 + HYSTERESIS
      ) {
        return;
      }

      sector =
        (Math.round(angle / SECTOR) + CLOCKWISE.length) % CLOCKWISE.length;
      setDirection(CLOCKWISE[sector]);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      aim();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", aim, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", aim);
    };
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(window.clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (!announcement) {
      return;
    }

    const startTimer = window.setTimeout(() => {
      timersRef.current.forEach(window.clearTimeout);
      timersRef.current = [];

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (announcement.reaction) {
        setReaction(announcement.reaction);
        timersRef.current.push(
          window.setTimeout(() => setReaction(null), ANNOUNCE_REACTION_END),
        );
      }

      setBubble({ text: announcement.text, visible: true });
      timersRef.current.push(
        window.setTimeout(
          () => setBubble((prev) => ({ ...prev, visible: false })),
          ANNOUNCE_MESSAGE_END,
        ),
      );

      if (!reducedMotion) {
        bubbleRef.current?.animate(POP, { duration: 240, easing: "ease-out" });
        squashRef.current?.animate(SQUASH, {
          duration: SQUASH_MS,
          easing: "linear",
        });
      }
    }, ANNOUNCE_DELAY);

    timersRef.current.push(startTimer);

    return () => {
      window.clearTimeout(startTimer);
    };
  }, [announcement]);

  const boop = () => {
    timersRef.current.forEach(window.clearTimeout);
    timersRef.current = [];

    const later = (ms: number, next: Reaction | null) => {
      timersRef.current.push(window.setTimeout(() => setReaction(next), ms));
    };

    const step = stepRef.current;
    stepRef.current = (step + 1) % (PAYOFFS.length + 1);

    let activeReaction: Reaction;
    let messageDuration: number;

    if (step === PAYOFFS.length) {
      activeReaction = FINALE_REACTION;
      messageDuration = FINALE_MESSAGE_END;
      setReaction(FINALE_REACTION);
      later(FINALE_END, null);
    } else {
      activeReaction = PAYOFFS[step];
      messageDuration = MESSAGE_END;
      setReaction("blink");
      later(BOOP_PAYOFF, activeReaction);
      later(BOOP_END, null);
    }

    const text = messages[activeReaction];
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (text) {
      setBubble({ text, visible: true });
      timersRef.current.push(
        window.setTimeout(
          () => setBubble((prev) => ({ ...prev, visible: false })),
          messageDuration,
        ),
      );
      if (!reducedMotion) {
        bubbleRef.current?.animate(POP, { duration: 240, easing: "ease-out" });
      }
    } else {
      setBubble((prev) => ({ ...prev, visible: false }));
    }

    if (reducedMotion) {
      return;
    }

    // Per-keyframe easing with the effect itself linear: an easing on the effect
    // would reinterpret every offset and front-load the whole bounce.
    squashRef.current?.animate(SQUASH, {
      duration: SQUASH_MS,
      easing: "linear",
    });
  };

  // Inline styles so the file drops into any project without a CSS framework.
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <div
        ref={bubbleRef}
        role="status"
        aria-live="polite"
        style={{
          position: "absolute",
          bottom: "calc(100% + 10px)",
          right: 0,
          pointerEvents: "none",
          width: "max-content",
          maxWidth: "min(240px, calc(100vw - 32px))",
          whiteSpace: "normal",
          textWrap: "balance",
          textAlign: "center",
          padding: "7px 13px",
          borderRadius: 16,
          backgroundColor: "#ffffff",
          border: "1px solid rgba(31, 77, 58, 0.14)",
          boxShadow:
            "0 8px 20px -6px rgba(0, 0, 0, 0.10), 0 1px 3px rgba(0, 0, 0, 0.05)",
          color: "#1f4d3a",
          fontSize: 13,
          fontWeight: 500,
          lineHeight: 1.25,
          opacity: bubble.visible ? 1 : 0,
          transform: bubble.visible ? "translateY(0)" : "translateY(4px)",
          transition: "opacity 180ms ease, transform 180ms ease",
          transformOrigin: "bottom right",
        }}
      >
        {bubble.text}
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: -5,
            right: 26,
            width: 9,
            height: 9,
            backgroundColor: "#ffffff",
            borderRight: "1px solid rgba(31, 77, 58, 0.14)",
            borderBottom: "1px solid rgba(31, 77, 58, 0.14)",
            transform: "rotate(45deg)",
          }}
        />
      </div>
      <button
        ref={buttonRef}
        type="button"
        onClick={boop}
        aria-label={`Boop the ${label}`}
        className={className}
        style={{
          position: "relative",
          display: "block",
          flexShrink: 0,
          width: size,
          height: size,
          padding: 0,
          border: 0,
          background: "transparent",
          appearance: "none",
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        <span
          ref={squashRef}
          style={{
            position: "relative",
            display: "block",
            width: "100%",
            height: "100%",
            transformOrigin: "50% 78%",
          }}
        >
          <span
            style={{
              ...layer,
              backgroundImage: `url(${directions})`,
              ...cell(DIRECTIONS.indexOf(direction)),
              opacity: reaction ? 0 : 1,
            }}
          />
          {/* Always mounted so the sheet is fetched up front, never on the first click. */}
          <span
            style={{
              ...layer,
              backgroundImage: `url(${reactions})`,
              ...cell(REACTIONS.indexOf(reaction ?? "blink")),
              opacity: reaction ? 1 : 0,
            }}
          />
        </span>
      </button>
    </div>
  );
}

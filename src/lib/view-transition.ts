import type React from "react";

interface ViewTransition {
  finished: Promise<void>;
}

interface ViewTransitionDocument extends Document {
  startViewTransition?: (
    updateCallback: () => Promise<void> | void,
  ) => ViewTransition;
}

const POST_COVER_TRANSITION = "post-cover";

let pendingResolve: (() => void) | null = null;
let safetyTimer: ReturnType<typeof setTimeout> | null = null;
let activeSourceEl: HTMLElement | null = null;

export function shouldInterceptClick(event: React.MouseEvent): boolean {
  if (event.defaultPrevented) return false;
  if (event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return false;
  }
  return true;
}

export function isViewTransitionPending(): boolean {
  return pendingResolve !== null;
}

function clearPending() {
  if (safetyTimer) {
    clearTimeout(safetyTimer);
    safetyTimer = null;
  }
  if (pendingResolve) {
    const resolve = pendingResolve;
    pendingResolve = null;
    resolve();
  }
}

function clearSourceName() {
  if (activeSourceEl) {
    activeSourceEl.style.removeProperty("view-transition-name");
    activeSourceEl = null;
  }
}

export function navigateWithPostTransition(
  sourceEl: HTMLElement | null,
  navigate: () => void,
): void {
  const doc = document as ViewTransitionDocument;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (typeof doc.startViewTransition !== "function" || reducedMotion) {
    navigate();
    return;
  }

  clearPending();
  clearSourceName();

  if (sourceEl) {
    activeSourceEl = sourceEl;
    sourceEl.style.setProperty("view-transition-name", POST_COVER_TRANSITION);
  }

  const transition = doc.startViewTransition(() => {
    return new Promise<void>((resolve) => {
      pendingResolve = resolve;
      safetyTimer = setTimeout(clearPending, 500);
      navigate();
    });
  });

  transition.finished.finally(clearSourceName).catch(() => {});
}

export function finishViewTransition(): void {
  if (!pendingResolve) return;

  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  requestAnimationFrame(clearPending);
}

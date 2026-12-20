"use client";

import { useEffect, useRef } from "react";

export function ReadingProgress({ ariaLabel }: { ariaLabel: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      bar.style.transform = "scaleX(0)";
      return;
    }

    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline", "scroll()");

    if (supportsScrollTimeline) {
      bar.setAttribute("data-native", "true");
      return;
    }

    let rafId = 0;
    const updateProgress = (): void => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        scrollable > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 0;
      bar.style.transform = `scaleX(${ratio})`;
      rafId = 0;
    };

    const onScroll = (): void => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      aria-label={ariaLabel}
      role="presentation"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-1 bg-transparent"
    >
      <div
        ref={barRef}
        className="reading-progress-bar h-full w-full bg-primary"
      />
    </div>
  );
}

"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function PortfolioEffects() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [pointer, setPointer] = useState({ x: -600, y: -600 });
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        scrollableHeight > 0
          ? (window.scrollY / scrollableHeight) * 100
          : 0,
      );
      setShowBackToTop(window.scrollY > 600);
    };

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    setHasFinePointer(finePointer.matches);
    const updatePointer = (event: MouseEvent) => {
      setPointer({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    if (finePointer.matches) {
      window.addEventListener("mousemove", updatePointer, { passive: true });
    }

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("mousemove", updatePointer);
    };
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      {hasFinePointer && (
        <div
          className="cursor-glow"
          style={{ left: pointer.x, top: pointer.y }}
          aria-hidden="true"
        />
      )}
      <button
        type="button"
        className={`back-to-top ${showBackToTop ? "back-to-top-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={showBackToTop ? 0 : -1}
      >
        <ArrowUp aria-hidden="true" />
      </button>
    </>
  );
}

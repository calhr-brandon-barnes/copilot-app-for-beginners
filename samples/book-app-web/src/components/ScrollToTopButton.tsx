import React from "react";
import { useEffect, useState } from "react";

type ScrollToTopButtonProps = {
  resultCount: number;
};

const bottomTolerance = 2;

export function ScrollToTopButton({ resultCount }: ScrollToTopButtonProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const pageHeight = document.documentElement.scrollHeight;
      const pageIsScrollable = pageHeight > window.innerHeight;
      const isAtBottom = window.scrollY + window.innerHeight >= pageHeight - bottomTolerance;

      setIsVisible(pageIsScrollable && isAtBottom);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [resultCount]);

  if (!isVisible) {
    return null;
  }

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    document.getElementById("page-title")?.focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth"
    });
  };

  return (
    <button type="button" className="scroll-to-top" onClick={scrollToTop}>
      <span aria-hidden="true">↑</span>
      <span>Back to top</span>
    </button>
  );
}

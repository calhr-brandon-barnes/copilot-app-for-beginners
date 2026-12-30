import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ScrollToTopButton } from "../components/ScrollToTopButton";

const setWindowSize = (scrollHeight: number, scrollY: number, innerHeight = 800) => {
  Object.defineProperty(document.documentElement, "scrollHeight", {
    configurable: true,
    value: scrollHeight
  });
  Object.defineProperty(window, "scrollY", {
    configurable: true,
    value: scrollY
  });
  Object.defineProperty(window, "innerHeight", {
    configurable: true,
    value: innerHeight
  });
};

describe("ScrollToTopButton", () => {
  const scrollTo = vi.fn();

  beforeEach(() => {
    Object.defineProperty(window, "scrollTo", {
      configurable: true,
      value: scrollTo
    });
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockReturnValue({ matches: false })
    });
  });

  afterEach(() => {
    scrollTo.mockReset();
  });

  it("stays hidden when the entire page is visible", () => {
    setWindowSize(760, 0);

    render(<ScrollToTopButton resultCount={1} />);

    expect(screen.queryByRole("button", { name: /back to top/i })).toBeNull();
  });

  it("stays hidden before a scrollable page reaches the bottom", () => {
    setWindowSize(1_200, 200);

    render(<ScrollToTopButton resultCount={12} />);

    expect(screen.queryByRole("button", { name: /back to top/i })).toBeNull();
  });

  it("appears when a scroll event reaches the bottom of a scrollable page", () => {
    setWindowSize(1_200, 200);

    render(<ScrollToTopButton resultCount={12} />);

    expect(screen.queryByRole("button", { name: /back to top/i })).toBeNull();

    setWindowSize(1_200, 400);
    fireEvent.scroll(window);

    expect(screen.getByRole("button", { name: /back to top/i })).toBeTruthy();
  });

  it("hides when filtering makes the whole page visible", () => {
    setWindowSize(1_200, 400);
    const { rerender } = render(<ScrollToTopButton resultCount={12} />);

    expect(screen.getByRole("button", { name: /back to top/i })).toBeTruthy();

    setWindowSize(760, 0);
    rerender(<ScrollToTopButton resultCount={1} />);

    expect(screen.queryByRole("button", { name: /back to top/i })).toBeNull();
  });

  it("scrolls smoothly to the top when activated", () => {
    setWindowSize(1_200, 400);
    render(<ScrollToTopButton resultCount={12} />);

    fireEvent.click(screen.getByRole("button", { name: /back to top/i }));

    expect(scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: "smooth"
    });
  });
});

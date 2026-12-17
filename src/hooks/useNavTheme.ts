"use client";

import { useEffect, useState } from "react";

export type NavTheme = "dark" | "light" | "brand";

// Reads the data-nav-theme of the section right under the given line (px from top).
export function useNavTheme(probeY: number) {
  const [theme, setTheme] = useState<NavTheme>("dark");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // Look through everything under the point: the open mobile menu covers
      // it and carries no theme of its own.
      const section = document
        .elementsFromPoint(window.innerWidth / 2, probeY)
        .map((element) => element.closest<HTMLElement>("[data-nav-theme]"))
        .find(Boolean);
      setTheme((section?.dataset.navTheme as NavTheme | undefined) ?? "dark");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    // Scroll-driven animations may change the sections after the last scroll
    // event (e.g. the hero fading out), so check again once scrolling stops.
    window.addEventListener("scrollend", schedule);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("scrollend", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [probeY]);

  return theme;
}

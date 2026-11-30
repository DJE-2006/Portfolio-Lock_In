"use client";

import { useEffect } from "react";

/**
 * Adds `.visible` to every .reveal / .reveal-left / .reveal-right element as it scrolls into view.
 * Elements marked data-reveal="managed" handle `.visible` in React state instead.
 */
export default function RevealObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        }
      },
      { threshold: 0.12 },
    );

    document
      .querySelectorAll(
        ".reveal:not([data-reveal='managed']), .reveal-left, .reveal-right",
      )
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null;
}

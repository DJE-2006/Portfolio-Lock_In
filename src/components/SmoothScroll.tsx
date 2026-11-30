"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NAV_OFFSET, setLenis } from "@/lib/smoothScroll";

/**
 * Site-wide Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger
 * animations stay perfectly in sync with the smoothed scroll position.
 * Skipped for visitors who ask for reduced motion (native scrolling instead).
 */
export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Layout can shift once fonts/images finish loading — re-measure trigger positions.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    void document.fonts?.ready.then(refresh);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("load", refresh);
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      anchors: { offset: NAV_OFFSET }, // handles every <a href="#section"> link
    });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Respect the loading intro's scroll lock (html.intro-playing).
    const root = document.documentElement;
    const syncWithIntro = () => {
      if (root.classList.contains("intro-playing")) lenis.stop();
      else lenis.start();
    };
    syncWithIntro();
    const observer = new MutationObserver(syncWithIntro);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });

    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return null;
}

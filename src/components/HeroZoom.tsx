"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** How far the page scrolls (in viewport heights) while the hero stays pinned. */
const PIN_LENGTH = "+=260%";
/** Share of the pin spent before the zoom starts (the details fade first) and holding the full red screen at the end. */
const HOLD_START = 0.1;
const HOLD_END = 0.08;
/**
 * The zoom trails the scroll instead of snapping to it: it eases toward where the
 * scroll is, covering most of the gap in about a quarter second, roughly a person's
 * reaction time, then settling gently.
 */
const FOLLOW_SECONDS = 0.9;
/** Past this zoom, the signal circle takes over from the full stop glyph. */
const PORTAL_FROM_SCALE = 3;
/** The name stops growing here (huge glyphs are costly to paint); the circle carries on. */
const MAX_TEXT_SCALE = 40;
/** The circle is drawn a touch larger than the glyph so the dot never peeks out from under it. */
const PORTAL_BLEED = 1.12;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

interface Geometry {
  /** Full stop centre in the stage's coordinates. */
  x: number;
  y: number;
  /** Radius of the full stop glyph at scale 1. */
  dotR: number;
  /** Scale at which the dot's circle covers the whole stage. */
  maxScale: number;
}

/**
 * Scroll-driven zoom into the hero name.
 *
 * The hero is pinned while the visitor scrolls: the meta line and the foot fade away,
 * and the name zooms in toward its vermilion full stop. Past a few times its size the
 * stop hands over to a signal-coloured circle (crisper and cheaper than a giant glyph)
 * that keeps growing until it fills the screen; then the pin releases and that panel
 * lifts away into About, like the loading screen's signal panel.
 *
 * The zoom is exponential in scroll progress, so it feels like a steady push forward,
 * and it trails the scroll by about a human reaction time rather than snapping to it.
 * It is fully scrubbed: scrolling back up plays it in reverse.
 * Skipped on phones (the hero there is taller than the screen) and for reduced motion.
 */
export default function HeroZoom({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const name = stage?.querySelector<HTMLElement>(".hero-name");
    const stop = stage?.querySelector<HTMLElement>(".hero-stop");
    const baseline = stage?.querySelector<HTMLElement>(".hero-baseline");
    if (!stage || !name || !stop || !baseline) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 641px) and (prefers-reduced-motion: no-preference)", () => {
      let geo: Geometry | null = null;
      // `shown.p` is what's drawn; it eases toward the real scroll progress.
      const shown = { p: 0 };
      const canvas = document.createElement("canvas").getContext("2d");

      /** Locate the full stop glyph (not just its span box) with the name at rest. */
      const measure = () => {
        name.style.transform = "none";
        const cs = getComputedStyle(stop);
        let glyphCx = stop.offsetWidth / 2;
        let glyphCy = 0;
        let dotR = parseFloat(cs.fontSize) * 0.09;
        if (canvas) {
          canvas.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
          const m = canvas.measureText(".");
          glyphCx = (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
          glyphCy = -(m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
          const w = m.actualBoundingBoxRight + m.actualBoundingBoxLeft;
          const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
          if (w > 0 && h > 0) dotR = Math.max(w, h) / 2;
        }

        const stageBox = stage.getBoundingClientRect();
        const nameBox = name.getBoundingClientRect();
        const stopBox = stop.getBoundingClientRect();
        const baseY = baseline.getBoundingClientRect().top;

        // transform-origin on the name, in its own (untransformed) box
        const ox = stopBox.left - nameBox.left + glyphCx;
        const oy = baseY - nameBox.top + glyphCy;
        name.style.transformOrigin = `${ox}px ${oy}px`;

        const x = stopBox.left - stageBox.left + glyphCx;
        const y = baseY - stageBox.top + glyphCy;
        const cover = Math.max(
          Math.hypot(x, y),
          Math.hypot(stageBox.width - x, y),
          Math.hypot(x, stageBox.height - y),
          Math.hypot(stageBox.width - x, stageBox.height - y),
        );
        geo = { x, y, dotR, maxScale: cover / (dotR * PORTAL_BLEED) };
        stage.style.setProperty("--portal-x", `${x}px`);
        stage.style.setProperty("--portal-y", `${y}px`);
      };

      const render = () => {
        if (!geo) return;
        const p = shown.p;
        // exponential: equal scroll distances give equal zoom ratios
        const zoom = clamp01((p - HOLD_START) / (1 - HOLD_START - HOLD_END));
        const scale = Math.pow(geo.maxScale, zoom);
        const fade = clamp01(p / 0.22);
        const portal = scale >= PORTAL_FROM_SCALE ? geo.dotR * scale * PORTAL_BLEED : 0;

        name.style.transform = zoom > 0 ? `scale(${Math.min(scale, MAX_TEXT_SCALE)})` : "none";
        stage.style.setProperty("--fade", fade.toFixed(4));
        stage.style.setProperty("--portal-r", `${portal.toFixed(1)}px`);
        stage.classList.toggle("is-zooming", p > 0);
        stage.classList.toggle("is-faded", fade >= 1);
        stage.classList.toggle("is-covered", zoom >= 1);
      };

      const follow = gsap.quickTo(shown, "p", {
        duration: FOLLOW_SECONDS,
        ease: "power3.out",
        onUpdate: render,
      });

      const st = ScrollTrigger.create({
        trigger: stage,
        start: "top top",
        end: PIN_LENGTH,
        pin: true,
        anticipatePin: 1,
        refreshPriority: 1,
        onRefresh: (self) => {
          measure();
          follow(self.progress, self.progress); // jump, no easing, after a resize
          render();
        },
        onUpdate: (self) => follow(self.progress),
      });

      // The name's entrance (and the loading screen) move it after we first measured.
      const remeasure = () => {
        measure();
        render();
      };
      const lines = name.querySelectorAll(".hero-name-line");
      lines.forEach((line) => line.addEventListener("animationend", remeasure));
      const html = document.documentElement;
      const introObserver = new MutationObserver(() => {
        if (!html.classList.contains("intro-playing")) ScrollTrigger.refresh();
      });
      introObserver.observe(html, { attributes: true, attributeFilter: ["class"] });

      stage.classList.add("has-zoom");
      measure();
      render();

      return () => {
        introObserver.disconnect();
        lines.forEach((line) => line.removeEventListener("animationend", remeasure));
        st.kill();
        gsap.killTweensOf(shown);
        stage.classList.remove("has-zoom", "is-zooming", "is-faded", "is-covered");
        ["--fade", "--portal-r", "--portal-x", "--portal-y"].forEach((v) => stage.style.removeProperty(v));
        name.style.transform = "";
        name.style.transformOrigin = "";
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={stageRef} className="hero-stage">
      {children}
      <div className="hero-portal" aria-hidden="true" />
    </div>
  );
}

"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** How far the page scrolls (in viewport heights) while the hero stays pinned. */
const PIN_LENGTH = "+=140%";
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
 * and it is fully scrubbed: scrolling back up plays it in reverse.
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
      let progress = 0;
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
        const p = progress;
        // exponential: equal scroll distances give equal zoom ratios
        const scale = Math.pow(geo.maxScale, p);
        const fade = clamp01(p / 0.28);
        const portal = scale >= PORTAL_FROM_SCALE ? geo.dotR * scale * PORTAL_BLEED : 0;

        name.style.transform = p > 0 ? `scale(${Math.min(scale, MAX_TEXT_SCALE)})` : "none";
        stage.style.setProperty("--fade", fade.toFixed(4));
        stage.style.setProperty("--portal-r", `${portal.toFixed(1)}px`);
        stage.classList.toggle("is-zooming", p > 0);
        stage.classList.toggle("is-faded", fade >= 1);
        stage.classList.toggle("is-covered", p >= 1);
      };

      const st = ScrollTrigger.create({
        trigger: stage,
        start: "top top",
        end: PIN_LENGTH,
        pin: true,
        anticipatePin: 1,
        refreshPriority: 1,
        onRefresh: (self) => {
          measure();
          progress = self.progress;
          render();
        },
        onUpdate: (self) => {
          progress = self.progress;
          render();
        },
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

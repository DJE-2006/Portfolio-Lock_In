"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import type { ScenePointer } from "./FeaturedScene";

// three.js stays out of the first load: the scene arrives in its own chunk, client-only.
const FeaturedScene = dynamic(() => import("./FeaturedScene"), {
  ssr: false,
  loading: () => <div className="featured-scene" aria-hidden="true" />,
});

interface FeaturedWorkProps {
  title: string;
}

/**
 * Hero card that leans toward the pointer (a soft, springy tilt), carries a small
 * 3D object that reacts to the same pointer, and shows a "View" tag that follows
 * the cursor. It is a plain link to #projects, so it works without JS too.
 * Tilt and cursor tag only run for fine pointers without reduced motion.
 */
export default function FeaturedWork({ title }: FeaturedWorkProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const pointer = useRef<ScenePointer>({ x: 0, y: 0, active: false });

  useEffect(() => {
    const card = cardRef.current;
    const tag = tagRef.current;
    if (!card || !tag) return;

    const onFocus = () => (pointer.current.active = true);
    const onBlur = () => (pointer.current.active = false);
    card.addEventListener("focus", onFocus);
    card.addEventListener("blur", onBlur);

    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      card.classList.add("has-tag");
      gsap.set(card, { transformPerspective: 900 });
      const tiltX = gsap.quickTo(card, "rotationX", { duration: 0.7, ease: "power3" });
      const tiltY = gsap.quickTo(card, "rotationY", { duration: 0.7, ease: "power3" });
      const tagX = gsap.quickTo(tag, "x", { duration: 0.35, ease: "power3" });
      const tagY = gsap.quickTo(tag, "y", { duration: 0.35, ease: "power3" });

      const onMove = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 2 - 1;
        const y = ((e.clientY - r.top) / r.height) * 2 - 1;
        pointer.current.x = x;
        pointer.current.y = y;
        tiltY(x * 7);
        tiltX(y * -6);
        tagX(e.clientX - r.left);
        tagY(e.clientY - r.top);
      };
      const onEnter = (e: PointerEvent) => {
        pointer.current.active = true;
        const r = card.getBoundingClientRect();
        gsap.set(tag, { x: e.clientX - r.left, y: e.clientY - r.top, scale: 0.6 });
        gsap.to(tag, { autoAlpha: 1, scale: 1, duration: 0.25, ease: "power2.out" });
      };
      const onLeave = () => {
        pointer.current.active = false;
        pointer.current.x = 0;
        pointer.current.y = 0;
        tiltX(0);
        tiltY(0);
        gsap.to(tag, { autoAlpha: 0, scale: 0.6, duration: 0.2, ease: "power2.in" });
      };

      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerenter", onEnter);
      card.addEventListener("pointerleave", onLeave);
      return () => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerenter", onEnter);
        card.removeEventListener("pointerleave", onLeave);
        card.classList.remove("has-tag");
      };
    });

    return () => {
      mm.revert();
      card.removeEventListener("focus", onFocus);
      card.removeEventListener("blur", onBlur);
    };
  }, []);

  return (
    <a ref={cardRef} className="featured-work" href="#projects">
      <span className="featured-media">
        <FeaturedScene pointer={pointer} />
      </span>
      <span className="featured-caption">
        <span>
          <span className="featured-label">Fig. 2 — Featured work</span>
          <strong>{title}</strong>
        </span>
        <span className="featured-arrow" aria-hidden="true">
          ↗
        </span>
      </span>
      <span ref={tagRef} className="featured-tag" aria-hidden="true">
        View
      </span>
    </a>
  );
}

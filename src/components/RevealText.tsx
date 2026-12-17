"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

type Tag = "h1" | "h2" | "h3" | "p" | "div";

interface RevealTextProps {
  as?: Tag;
  className?: string;
  /** Static text only: SplitText rewrites the element's children while it animates. */
  children: ReactNode;
  /** Seconds to wait after the trigger before the first line starts. */
  delay?: number;
}

/**
 * Block reveal: a bar in the signal colour sweeps across each line from the left,
 * the line appears underneath it, then the bar leaves to the right. Plays once, on scroll.
 *
 * Text is fully visible without JS and for reduced-motion visitors; it is only hidden
 * once it has been split and is waiting for its trigger. SplitText's `aria: "auto"`
 * keeps the heading readable as one sentence for screen readers, and `autoSplit`
 * re-splits after webfonts load or the width changes, keeping the animation's progress.
 */
export default function RevealText({ as: Tag = "div", className, children, delay = 0 }: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "block-reveal-line",
        autoSplit: true,
        onSplit(self) {
          const bars = self.masks.map((mask) => {
            const m = mask as HTMLElement;
            m.classList.add("block-reveal-mask");
            const bar = document.createElement("span");
            bar.className = "block-reveal-bar";
            bar.setAttribute("aria-hidden", "true");
            m.appendChild(bar);
            return bar;
          });

          gsap.set(self.lines, { autoAlpha: 0 });

          // Returned so autoSplit can carry the progress over to the re-split lines.
          return gsap
            .timeline({
              delay,
              defaults: { ease: "power3.inOut", duration: 0.65 },
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                once: true,
                // Measure after pinned sections (the projects carousel) have added their spacing.
                refreshPriority: -1,
              },
            })
            .fromTo(bars, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, stagger: 0.1 })
            .set(self.lines, { autoAlpha: 1, stagger: 0.1 }, "<0.33")
            .to(bars, { scaleX: 0, transformOrigin: "right center", stagger: 0.1 }, "<0.25");
        },
      });
    });

    return () => mm.revert();
  }, [delay]);

  return (
    <Tag ref={ref as never} className={className ? `block-reveal ${className}` : "block-reveal"}>
      {children}
    </Tag>
  );
}

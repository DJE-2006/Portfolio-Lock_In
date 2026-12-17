"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { gsap } from "gsap";
import { profile } from "@/lib/data";

const ROWS = 5;
const MID = Math.floor(ROWS / 2);
/** Never hold the visitor longer than this, however slow the network is. */
const MAX_WAIT_MS = 5000;

/**
 * Loading screen, shown once per browser session.
 *
 * The pre-paint script in layout.tsx adds `html.intro-playing` (skipped for reduced motion,
 * deep links and repeat visits) and sets a failsafe that removes it if this script never runs.
 * Five rows of the name rise in like proofs pulled off a press, while a counter follows
 * real loading (fonts, then the window load event). Once everything is ready, each row
 * rolls from the first name to the surname, and the paper and signal panels lift away.
 *
 * Interactive: the rows drift apart with the pointer like stacked sheets, the row under
 * the cursor inks in the signal colour, and a click, tap or any key skips straight to the exit.
 */
export default function IntroLoader() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const html = document.documentElement;
    if (!root || !html.classList.contains("intro-playing")) return;

    const counterEl = root.querySelector<HTMLElement>(".intro-count")!;
    const rows = gsap.utils.toArray<HTMLElement>(".intro-row", root);
    const rolls = gsap.utils.toArray<HTMLElement>(".intro-roll", root);
    const paper = root.querySelector<HTMLElement>(".intro-paper")!;
    const signal = root.querySelector<HTMLElement>(".intro-signal")!;

    let finished = false;
    let exiting: gsap.core.Timeline | null = null;
    let inDone = false;
    let ready = false;
    const counter = { value: 0 };
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      // ── Counter: eases toward whatever has actually loaded ──
      const showCount = () => {
        counterEl.textContent = String(Math.round(counter.value)).padStart(3, "0");
      };
      const advance = (to: number) =>
        gsap.to(counter, {
          value: Math.max(counter.value, to),
          duration: 0.6,
          ease: "power2.out",
          overwrite: true,
          onUpdate: showCount,
        });
      advance(28);

      const finish = () => {
        if (finished) return;
        finished = true;
        try {
          sessionStorage.setItem("intro-seen", "1");
        } catch {
          /* private mode: the intro simply plays again next time */
        }
        html.classList.remove("intro-playing");
      };

      // ── Exit: roll every row to the surname, then lift the panels ──
      const exit = (fast = false) => {
        if (exiting) {
          if (fast) exiting.timeScale(2.4);
          return;
        }
        advance(100);
        exiting = gsap
          .timeline({ onComplete: finish })
          .to(rolls, { yPercent: -50, duration: 0.62, ease: "power2.inOut", stagger: 0.045 })
          .to(paper, { yPercent: -100, duration: 0.8, ease: "power3.inOut" }, "+=0.3")
          .to(signal, { yPercent: -100, duration: 0.8, ease: "power3.inOut" }, "<0.14");
        if (fast) exiting.timeScale(2.4);
      };
      const maybeExit = () => inDone && ready && exit();

      // ── Entrance: rows rise and tilt up into place ──
      gsap.fromTo(
        rows,
        { autoAlpha: 0, y: 28, rotationX: -16, transformPerspective: 800 },
        {
          autoAlpha: 1,
          y: 0,
          rotationX: 0,
          duration: 0.72,
          ease: "power3.out",
          stagger: 0.09,
          onComplete: () => {
            inDone = true;
            maybeExit();
          },
        },
      );

      // ── Real loading signals ──
      const fonts = (document.fonts?.ready ?? Promise.resolve()).then(() => advance(70));
      const loaded =
        document.readyState === "complete"
          ? Promise.resolve()
          : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
      const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, MAX_WAIT_MS));
      void Promise.race([Promise.all([fonts, loaded]), timeout]).then(() => {
        ready = true;
        maybeExit();
      });

      // ── Skip: click, tap or any key ──
      const skip = () => exit(true);
      root.addEventListener("click", skip);
      window.addEventListener("keydown", skip);
      cleanups.push(() => {
        root.removeEventListener("click", skip);
        window.removeEventListener("keydown", skip);
      });

      // ── Pointer parallax: outer rows travel further, alternate rows go the other way ──
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const movers = rows.map((row) => ({
          x: gsap.quickTo(row, "x", { duration: 0.9, ease: "power3" }),
          y: gsap.quickTo(row, "y", { duration: 0.9, ease: "power3" }),
        }));
        const onMove = (e: PointerEvent) => {
          if (exiting) return;
          const px = (e.clientX / window.innerWidth) * 2 - 1;
          const py = (e.clientY / window.innerHeight) * 2 - 1;
          movers.forEach((m, i) => {
            const depth = 1 + Math.abs(i - MID) * 0.9;
            const dir = i % 2 === 0 ? 1 : -1;
            m.x(px * 18 * depth * dir);
            if (inDone) m.y(py * 6 * depth);
          });
        };
        window.addEventListener("pointermove", onMove);
        cleanups.push(() => window.removeEventListener("pointermove", onMove));
      }
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="intro"
      role="status"
      aria-live="polite"
      aria-label={`Loading ${profile.name}'s portfolio`}
    >
      <div className="intro-panel intro-signal" aria-hidden="true" />
      <div className="intro-panel intro-paper">
        <div className="intro-meta" aria-hidden="true">
          <span>{profile.name}</span>
          <span>{profile.location}</span>
        </div>

        <ul className="intro-rows" aria-hidden="true">
          {Array.from({ length: ROWS }, (_, i) => (
            <li
              key={i}
              className={`intro-row${i === MID ? " is-solid" : ""}`}
              style={{ "--offset": `${(i - MID) * 0.32}em` } as CSSProperties}
            >
              <span className="intro-roll">
                <span>{profile.firstName}</span>
                <span>
                  {profile.lastName}
                  <span className="intro-stop">.</span>
                </span>
              </span>
            </li>
          ))}
        </ul>

        <div className="intro-meta" aria-hidden="true">
          <span>
            Loading <span className="intro-count">000</span>
          </span>
          <span className="intro-skip">
            <span className="intro-skip-fine">Click or press any key to skip</span>
            <span className="intro-skip-touch">Tap to skip</span>
          </span>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";

type Phase = "loading" | "exit" | "done";

const LOAD_MS = 2200;
const EXIT_MS = 1100;
const STATUS = [
  { at: 0, text: "Initializing" },
  { at: 30, text: "Loading projects" },
  { at: 60, text: "Syncing skills" },
  { at: 90, text: "Locking in" },
  { at: 100, text: "Ready" },
];

const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/**
 * Full-screen tactical-style loading intro, shown once per browser session.
 * The inline script in layout.tsx adds html.intro-skip on repeat visits so it never paints.
 */
export default function Intro() {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const finishRef = useRef<() => void>(() => {});

  useEffect(() => {
    const root = document.documentElement;
    // Repeat visit in this session: CSS (html.intro-skip) already hides the overlay.
    if (root.classList.contains("intro-skip")) return;

    root.classList.add("intro-playing");
    try {
      sessionStorage.setItem("introSeen", "1");
    } catch {
      /* storage blocked — intro just plays again next time */
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loadMs = reduceMotion ? 300 : LOAD_MS;
    let frame = 0;
    let holdTimer = 0;
    let exitTimer = 0;
    let start = 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(holdTimer);
      setPct(100);
      setPhase("exit");
      root.classList.remove("intro-playing"); // hero animations start as the screen splits
      exitTimer = window.setTimeout(() => setPhase("done"), reduceMotion ? 50 : EXIT_MS);
    };
    finishRef.current = finish;

    const tick = (t: number) => {
      if (!start) start = t;
      const x = Math.min(1, (t - start) / loadMs);
      setPct(Math.round(easeInOutCubic(x) * 100));
      if (x < 1) frame = requestAnimationFrame(tick);
      else holdTimer = window.setTimeout(finish, reduceMotion ? 0 : 300);
    };
    frame = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
      window.removeEventListener("keydown", onKey);
      root.classList.remove("intro-playing");
    };
  }, []);

  if (phase === "done") return null;

  const status = [...STATUS].reverse().find((s) => pct >= s.at)?.text ?? STATUS[0].text;

  return (
    <div
      className={`intro${phase === "exit" ? " intro--exit" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio, ${pct} percent`}
    >
      <div className="intro-half intro-half--top" />
      <div className="intro-half intro-half--bottom" />
      <div className="intro-split" aria-hidden="true" />

      <div className="intro-slashes" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="intro-hud" aria-hidden="true">
        <span className="intro-corner tl" />
        <span className="intro-corner tr" />
        <span className="intro-corner bl" />
        <span className="intro-corner br" />
        <span className="intro-hud-text left">SYS // PORTFOLIO.BOOT</span>
        <span className="intro-hud-text right">BUILD 1.0</span>
      </div>

      <div className="intro-content">
        <svg className="intro-mark" viewBox="0 0 100 100" aria-hidden="true">
          <polygon className="intro-mark-outer" points="50,4 92,28 92,72 50,96 8,72 8,28" />
          <polyline className="intro-mark-chevron" points="28,38 50,58 72,38" />
          <polyline className="intro-mark-chevron two" points="34,54 50,68 66,54" />
        </svg>

        <div className="intro-name" data-text={profile.name.toUpperCase()}>
          {profile.name.toUpperCase()}
        </div>
        <div className="intro-role">{profile.role}</div>

        <div className="intro-bar" aria-hidden="true">
          <div className="intro-bar-fill" style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
        <div className="intro-meta">
          <span className="intro-status">
            <span className="intro-blink" aria-hidden="true">▸</span> {status}
          </span>
          <span className="intro-pct">{String(pct).padStart(3, "0")}%</span>
        </div>
      </div>

      <button type="button" className="intro-skipbtn" onClick={() => finishRef.current()}>
        Skip ▸▸
      </button>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { pad2 } from "@/lib/data";
import { scrollToTarget } from "@/lib/smoothScroll";
import { tripInfo, tripQuote, tripStops, tripTakeaways } from "@/lib/trip";
import SectionHead from "./SectionHead";

/** Scroll-driven story of a one-day educational trip: sticky progress rail + one tall card per stop. */
export default function Trip() {
  const storyRef = useRef<HTMLDivElement>(null);
  const stopRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  // React owns these cards' reveal state; a DOM-added class would be wiped on re-render.
  const [seen, setSeen] = useState<boolean[]>(() => tripStops.map(() => false));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const newlySeen = entries
          .filter((e) => e.isIntersecting)
          .map((e) => Number((e.target as HTMLElement).dataset.index));
        if (newlySeen.length === 0) return;
        setSeen((prev) => prev.map((v, i) => v || newlySeen.includes(i)));
        newlySeen.forEach((i) => stopRefs.current[i] && observer.unobserve(stopRefs.current[i]));
      },
      { threshold: 0.12 },
    );
    stopRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Highlight the stop that crosses the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    stopRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Fill the progress line as the story scrolls past (writes a CSS var, no re-render).
  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = story.getBoundingClientRect();
      const center = window.innerHeight / 2;
      const progress = Math.min(1, Math.max(0, (center - rect.top) / rect.height));
      story.style.setProperty("--trip-progress", progress.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Centre the chosen stop in the viewport.
  const goTo = (i: number) => {
    const el = stopRefs.current[i];
    if (el) scrollToTarget(el, -(window.innerHeight - el.offsetHeight) / 2);
  };

  const current = tripStops[active];

  return (
    <section id="trip">
      <SectionHead index="05" label="Field trip" title={tripInfo.title}>
        <p>{tripInfo.summary}</p>
      </SectionHead>

      <dl className="trip-meta reveal">
        <div>
          <dt>Where</dt>
          <dd>{tripInfo.destination}</dd>
        </div>
        <div>
          <dt>When</dt>
          <dd>{tripInfo.dates}</dd>
        </div>
        <div>
          <dt>With</dt>
          <dd>{tripInfo.organizer}</dd>
        </div>
      </dl>

      <div className="trip-stats reveal">
        {tripInfo.stats.map((s) => (
          <div key={s.label} className="trip-stat">
            <div className="trip-stat-num">{s.value}</div>
            <div className="trip-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="trip-story" ref={storyRef}>
        <aside className="trip-rail" aria-label="Trip progress">
          <div className="trip-rail-now">
            <span className="trip-rail-count">
              {String(active + 1).padStart(2, "0")}
              <small> / {String(tripStops.length).padStart(2, "0")}</small>
            </span>
            <span className="trip-rail-title">{current.title}</span>
          </div>
          <div className="trip-rail-bar" aria-hidden="true">
            <div className="trip-rail-fill" />
          </div>
          <ol className="trip-rail-list">
            {tripStops.map((stop, i) => (
              <li key={stop.title}>
                <button
                  type="button"
                  className={`trip-rail-item${i === active ? " active" : ""}${i < active ? " done" : ""}`}
                  aria-current={i === active ? "step" : undefined}
                  onClick={() => goTo(i)}
                >
                  <span className="trip-rail-dot" />
                  <span className="trip-rail-day">{stop.time}</span>
                  <span className="trip-rail-name">{stop.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </aside>

        <div className="trip-stops">
          {tripStops.map((stop, i) => (
            <article
              key={stop.title}
              ref={(el) => {
                stopRefs.current[i] = el;
              }}
              id={`trip-stop-${i + 1}`}
              data-index={i}
              data-reveal="managed"
              className={`trip-stop reveal${seen[i] ? " visible" : ""}${i === active ? " active" : ""}`}
            >
              <div className="trip-photo">
                {stop.image && (
                  <Image
                    src={stop.image}
                    alt={stop.imageAlt ?? stop.title}
                    fill
                    sizes="(max-width: 900px) 100vw, 640px"
                    unoptimized={stop.image.endsWith(".svg")}
                  />
                )}
                <span className="trip-day-badge">{stop.time}</span>
              </div>
              <div className="trip-body">
                <div className="trip-place">{stop.place}</div>
                <h3 className="trip-title">{stop.title}</h3>
                <p className="trip-desc">{stop.desc}</p>
                <ul className="trip-highlights">
                  {stop.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="trip-takeaways-head reveal">
        <h3 className="trip-subtitle">What I took home</h3>
      </div>
      <ol className="trip-takeaways">
        {tripTakeaways.map((t, i) => (
          <li key={t.title} className="trip-takeaway reveal">
            <span className="trip-takeaway-num">{pad2(i + 1)}</span>
            <div className="trip-takeaway-title">{t.title}</div>
            <div className="trip-takeaway-desc">{t.desc}</div>
          </li>
        ))}
      </ol>

      <blockquote className="trip-quote reveal">
        <p>&ldquo;{tripQuote.text}&rdquo;</p>
        <cite>— {tripQuote.author}</cite>
      </blockquote>
    </section>
  );
}

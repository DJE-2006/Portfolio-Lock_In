"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { certificates, pad2 } from "@/lib/data";

/**
 * Horizontal, scroll-snapping certificate slider. Works with swipe, trackpad,
 * keyboard (focus the track, then arrow keys) and the prev/next buttons.
 */
export default function CertificatesSlider() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [perView, setPerView] = useState(1);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Card width + gap, and cards per view. Layout only changes on resize, so measure there, not per scroll.
  const stride = useRef(0);
  const perViewRef = useRef(1);
  const settleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Reads only scroll offsets (no per-card layout), so it is cheap to run.
  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track || stride.current === 0) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    const end = scrollLeft + clientWidth >= scrollWidth - 1;
    const n = certificates.length;
    setAtStart(scrollLeft <= 1);
    setAtEnd(end);
    // At the end the last card may not reach the left edge, so pin to the final page.
    setActive(end ? Math.max(0, n - perViewRef.current) : Math.min(n - 1, Math.round(scrollLeft / stride.current)));
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    stride.current = card.offsetWidth + gap;
    // How many whole cards fit in view (3 on desktop, 2 on tablet, 1 on phones).
    perViewRef.current = Math.max(1, Math.round((track.clientWidth + gap) / stride.current));
    setPerView(perViewRef.current);
    sync();
  }, [sync]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(settleTimer.current);
    };
  }, [measure]);

  // Update once the scroll settles: one re-render (and one live announcement) per gesture, not per frame.
  const onScroll = () => {
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(sync, 120);
  };

  const step = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track || stride.current === 0) return;
    // Buttons use aria-disabled (so they keep focus at the ends), so guard here instead.
    if ((dir === -1 && atStart) || (dir === 1 && atEnd)) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: dir * stride.current, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="certs reveal" role="region" aria-roledescription="carousel" aria-label="Certificates">
      <div className="certs-head">
        <h3 className="certs-title">Certificates</h3>
        <div className="certs-controls">
          <span className="certs-count" aria-live="polite">
            {pad2(active + 1)}
            {perView > 1 && `–${pad2(Math.min(active + perView, certificates.length))}`} / {pad2(certificates.length)}
          </span>
          <button
            type="button"
            className="certs-btn"
            onClick={() => step(-1)}
            aria-disabled={atStart}
            aria-controls="certs-track"
            aria-label="Previous certificate"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="certs-btn"
            onClick={() => step(1)}
            aria-disabled={atEnd}
            aria-controls="certs-track"
            aria-label="Next certificate"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <ul id="certs-track" ref={trackRef} className="certs-track"
        onScroll={onScroll}
        tabIndex={0}
        aria-label="Certificate slides"
      >
        {certificates.map((cert, i) => (
          <li
            key={cert.file}
            className="cert-card"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${certificates.length}: ${cert.title}`}
          >
            <a className="cert-frame" href={cert.file} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
              <Image src={cert.image} alt="" width={900} height={640} sizes="(max-width: 640px) 85vw, 420px" />
            </a>
            <div className="cert-meta">
              <span>{cert.kind}</span>
              <span>{cert.date}</span>
            </div>
            <h4 className="cert-name">{cert.title}</h4>
            <div className="cert-issuer">{cert.issuer}</div>
            <p className="cert-desc">{cert.desc}</p>
            <a
              className="link-arrow cert-link"
              href={cert.file}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${cert.title} ${cert.kind.toLowerCase()} (PDF)`}
            >
              View {cert.kind.toLowerCase()} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

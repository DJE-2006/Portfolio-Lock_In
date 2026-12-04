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

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    const end = scrollLeft + clientWidth >= scrollWidth - 1;
    setAtStart(scrollLeft <= 1);
    setAtEnd(end);

    // Active = the card whose left edge is closest to the track's left edge.
    const cards = Array.from(track.children) as HTMLElement[];
    const left = track.getBoundingClientRect().left;
    const dist = (el: HTMLElement) => Math.abs(el.getBoundingClientRect().left - left);
    let best = 0;
    cards.forEach((card, i) => {
      if (dist(card) < dist(cards[best])) best = i;
    });
    setActive(best);

    // How many whole cards fit in view (3 on desktop, 2 on tablet, 1 on phones).
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    setPerView(Math.max(1, Math.round((clientWidth + gap) / (cards[0].offsetWidth + gap))));
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const step = (dir: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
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
            disabled={atStart}
            aria-controls="certs-track"
            aria-label="Previous certificate"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="certs-btn"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-controls="certs-track"
            aria-label="Next certificate"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <ul id="certs-track" ref={trackRef} className="certs-track" onScroll={update} tabIndex={0}>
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

"use client";

import { useEffect, useState } from "react";

interface TypewriterProps {
  phrases: string[];
  typeDelay?: number;
  deleteDelay?: number;
  holdDelay?: number;
}

/** Types and deletes each phrase in turn, looping forever. */
export default function Typewriter({
  phrases,
  typeDelay = 90,
  deleteDelay = 60,
  holdDelay = 1800,
}: TypewriterProps) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (phrases.length === 0) return;

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = phrases[phraseIndex];

      if (!isDeleting) {
        charIndex++;
        setText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          isDeleting = true;
          timer = setTimeout(tick, holdDelay);
          return;
        }
      } else {
        charIndex--;
        setText(current.slice(0, charIndex));
        if (charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }

      timer = setTimeout(tick, isDeleting ? deleteDelay : typeDelay);
    };

    tick();
    return () => clearTimeout(timer);
  }, [phrases, typeDelay, deleteDelay, holdDelay]);

  return (
    <div className="hero-typewriter" aria-label={phrases.join(", ")}>
      <span id="typewriter" aria-hidden="true">{text}</span>
      <span className="cursor" aria-hidden="true">|</span>
    </div>
  );
}

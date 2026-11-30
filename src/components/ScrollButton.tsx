"use client";

import type { ReactNode } from "react";

interface ScrollButtonProps {
  targetId: string;
  className?: string;
  children: ReactNode;
}

/** Button that smooth-scrolls to the section with the given id. */
export default function ScrollButton({ targetId, className, children }: ScrollButtonProps) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" })}
    >
      {children}
    </button>
  );
}

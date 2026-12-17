import type { ReactNode } from "react";
import RevealText from "./RevealText";

interface SectionHeadProps {
  index: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
}

/**
 * Numbered, left-aligned section heading: "02 — Skills" over a serif title.
 * The title gets the block reveal; the label and description keep the quiet fade,
 * so the two motions never run on the same element.
 */
export default function SectionHead({ index, label, title, children }: SectionHeadProps) {
  return (
    <div className="section-head">
      <div className="section-label reveal">
        <span className="section-index">{index}</span>
        {label}
      </div>
      <RevealText as="h2" className="section-title">
        {title}
      </RevealText>
      {children && <div className="section-desc reveal">{children}</div>}
    </div>
  );
}

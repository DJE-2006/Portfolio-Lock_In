import type { ReactNode } from "react";

interface SectionHeadProps {
  index: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
}

/** Numbered, left-aligned section heading: "02 — Skills" over a serif title. */
export default function SectionHead({ index, label, title, children }: SectionHeadProps) {
  return (
    <div className="section-head reveal">
      <div className="section-label">
        <span className="section-index">{index}</span>
        {label}
      </div>
      <h2 className="section-title">{title}</h2>
      {children && <div className="section-desc">{children}</div>}
    </div>
  );
}

"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { skills, stagger, toolGroups } from "@/lib/data";

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef}>
      <div className="section-head reveal">
        <div className="section-label">What I Do</div>
        <h2 className="section-title">Skills &amp; Expertise</h2>
        <p className="section-desc centered">
          A combination of technical skills and creative instincts — built through projects,
          experiments, and relentless learning.
        </p>
      </div>
      <div className="skills-grid">
        {skills.map((skill, i) => (
          <div key={skill.name} className={`skill-card ${skill.accent} reveal ${stagger(i)}`}>
            <div className={`skill-icon ${skill.accent}`}>{skill.icon}</div>
            <div className="skill-name">{skill.name}</div>
            <div className="skill-desc">{skill.desc}</div>
            <div
              className="skill-bar"
              role="progressbar"
              aria-label={skill.name}
              aria-valuenow={skill.pct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className={`skill-fill ${skill.accent}`}
                style={filled ? { width: `${skill.pct}%` } : undefined}
              />
            </div>
            <div className="skill-pct">{skill.pct}%</div>
          </div>
        ))}
      </div>

      <div className="tools-head reveal">
        <div className="section-label">My Toolbox</div>
        <h3 className="tools-title">Tools I Use Every Day</h3>
      </div>
      <div className="tools-grid">
        {toolGroups.map((group, i) => (
          <div key={group.title} className={`tool-group ${group.accent} reveal ${stagger(i)}`}>
            <div className="tool-group-head">
              <span className={`skill-icon ${group.accent}`}>{group.icon}</span>
              <span className="tool-group-title">{group.title}</span>
            </div>
            <ul className="tool-list">
              {group.tools.map((tool, j) => (
                <li key={tool} className="stack-chip" style={{ "--i": j } as CSSProperties}>
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

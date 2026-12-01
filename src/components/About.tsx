import { facts, stack } from "@/lib/data";
import SectionHead from "./SectionHead";

export default function About() {
  return (
    <section id="about">
      <SectionHead index="01" label="About" title="A student who likes shipping small, working things" />
      <div className="about-grid">
        <div className="about-text reveal">
          <p className="about-lead">
            I&apos;m Dhruv, a third-year BSIT student at Holy Cross of Davao College. I got into
            programming by tinkering late at night, and I still learn best by building something
            and seeing where it breaks.
          </p>
          <p>
            Most of what I make is web and mobile apps for class and for myself: a point-of-sale
            app, a savings tracker, a task manager. I care about the design side too, so I usually
            sketch a screen in Figma before I write the code for it.
          </p>
          <p>
            Lately I&apos;ve been working with AI tools and automation platforms like n8n, mainly to
            cut down on repetitive work.
          </p>
        </div>

        <aside className="about-side reveal">
          <dl className="facts">
            {facts.map((f) => (
              <div key={f.term} className="fact">
                <dt>{f.term}</dt>
                <dd>{f.detail}</dd>
              </div>
            ))}
          </dl>
          <div className="stack">
            <div className="stack-label">Usually working in</div>
            <p className="stack-list">{stack.join(" / ")}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

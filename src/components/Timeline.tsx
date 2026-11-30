import { stagger, timeline } from "@/lib/data";

export default function Timeline() {
  return (
    <section id="timeline">
      <div className="section-head reveal">
        <div className="section-label">My Journey</div>
        <h2 className="section-title">Experience &amp; Education</h2>
      </div>
      <div className="timeline-wrap">
        {timeline.map((item, i) => (
          <div key={item.title} className={`tl-item reveal ${stagger(i)}`}>
            <div className={`tl-dot ${item.accent}`}></div>
            <div className="tl-date">{item.date}</div>
            <div className="tl-title">{item.title}</div>
            <div className="tl-sub">{item.sub}</div>
            <div className="tl-desc">{item.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

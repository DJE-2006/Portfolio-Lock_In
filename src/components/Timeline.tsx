import { timeline } from "@/lib/data";
import CertificatesSlider from "./CertificatesSlider";
import SectionHead from "./SectionHead";

export default function Timeline() {
  return (
    <section id="timeline">
      <SectionHead index="04" label="Journey" title="So far" />
      <ol className="timeline">
        {timeline.map((item) => (
          <li key={item.title} className="tl-item reveal">
            <div className="tl-date">{item.date}</div>
            <div className="tl-main">
              <h3 className="tl-title">{item.title}</h3>
              <div className="tl-sub">{item.sub}</div>
              <p className="tl-desc">{item.desc}</p>
            </div>
          </li>
        ))}
      </ol>
      <CertificatesSlider />
    </section>
  );
}

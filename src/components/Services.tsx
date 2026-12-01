import { pad2, services } from "@/lib/data";
import SectionHead from "./SectionHead";

export default function Services() {
  return (
    <section id="services">
      <SectionHead index="06" label="Services" title="Things I can help with" />
      <ol className="services">
        {services.map((svc, i) => (
          <li key={svc.title} className="svc reveal">
            <span className="svc-num">{pad2(i + 1)}</span>
            <h3 className="svc-title">{svc.title}</h3>
            <p className="svc-desc">{svc.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

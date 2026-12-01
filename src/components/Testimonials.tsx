import { testimonials } from "@/lib/data";
import SectionHead from "./SectionHead";

export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials">
      <SectionHead index="07" label="Kind words" title="What people have said" />
      <div className="testi-list">
        {testimonials.map((t) => (
          <figure key={t.name} className="testi reveal">
            <blockquote>{t.text}</blockquote>
            <figcaption>
              {t.name}, <span>{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

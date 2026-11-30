import { stagger, testimonials } from "@/lib/data";

export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials">
      <div className="section-head reveal">
        <div className="section-label">Social Proof</div>
        <h2 className="section-title">Client Feedback</h2>
      </div>
      <div className="testi-grid">
        {testimonials.map((t, i) => (
          <div key={t.name} className={`testi-card reveal ${stagger(i)}`}>
            <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
            <div className="testi-text">{t.text}</div>
            <div className="testi-author">
              <div className="testi-avatar">{t.initials}</div>
              <div>
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

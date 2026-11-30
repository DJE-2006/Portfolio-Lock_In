import { services, stagger } from "@/lib/data";

export default function Services() {
  return (
    <section id="services">
      <div className="section-head reveal">
        <div className="section-label">What I Offer</div>
        <h2 className="section-title">Services</h2>
      </div>
      <div className="services-grid">
        {services.map((svc, i) => (
          <div key={svc.title} className={`svc-card reveal ${stagger(i)}`}>
            <span className="svc-emoji">{svc.emoji}</span>
            <div className="svc-title">{svc.title}</div>
            <div className="svc-desc">{svc.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

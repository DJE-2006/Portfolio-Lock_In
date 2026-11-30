"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { contactLinks } from "@/lib/data";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY_FORM: FormState = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [sent, setSent] = useState(false);

  const update =
    (field: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // No backend yet: same behavior as the original static site.
    setSent(true);
  };

  return (
    <section id="contact">
      <div className="section-head reveal">
        <div className="section-label">Get In Touch</div>
        <h2 className="section-title">
          Let&apos;s Build Something <span className="grad-text">Together</span>
        </h2>
      </div>
      <div className="contact-grid">
        <div className="contact-info reveal-left">
          <h3>Open for projects &amp; opportunities</h3>
          <p>
            Whether you have a project in mind, need a developer on your team, or just want to say
            hello — my inbox is always open. I typically respond within 24 hours.
          </p>
          <div className="contact-links">
            {contactLinks.map((link) => (
              <div key={link.text} className="contact-link">
                <div className="contact-link-icon">{link.icon}</div>
                {link.text}
              </div>
            ))}
          </div>
        </div>
        <form className="contact-form reveal-right" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="contact-name">Name</label>
              <input id="contact-name" className="form-input" type="text" placeholder="Your name" value={form.name} onChange={update("name")} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-email">Email</label>
              <input id="contact-email" className="form-input" type="email" placeholder="your@email.com" value={form.email} onChange={update("email")} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="contact-subject">Subject</label>
            <input id="contact-subject" className="form-input" type="text" placeholder="Project inquiry, collaboration..." value={form.subject} onChange={update("subject")} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="contact-message">Message</label>
            <textarea id="contact-message" className="form-input" placeholder="Tell me about your project or idea..." value={form.message} onChange={update("message")} />
          </div>
          <button type="submit" className={`btn-primary btn-submit${sent ? " sent" : ""}`} disabled={sent}>
            {sent ? "Message Sent ✓" : "Send Message →"}
          </button>
        </form>
      </div>
    </section>
  );
}

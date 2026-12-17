"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { contactLinks, profile, testimonials } from "@/lib/data";
import RevealText from "./RevealText";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY_FORM: FormState = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  const update =
    (field: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  // No backend: hand the message to the visitor's own email app, addressed to profile.email.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = form.subject.trim() || `Message from ${form.name.trim() || "your portfolio"}`;
    const body = `${form.message.trim()}\n\n${form.name.trim()}${form.email.trim() ? ` <${form.email.trim()}>` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact">
      <div className="section-label reveal">
        <span className="section-index">{testimonials.length > 0 ? "08" : "07"}</span>
        Contact
      </div>
      <RevealText as="h2" className="contact-title">
        Have an internship opening or a small project? <em>Write to me</em>
      </RevealText>

      <div className="contact-grid">
        <dl className="contact-links reveal">
          {contactLinks.map((link) => (
            <div key={link.label} className="contact-link">
              <dt>{link.label}</dt>
              <dd>
                {link.href ? (
                  <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {link.text}
                  </a>
                ) : (
                  link.text
                )}
              </dd>
            </div>
          ))}
        </dl>

        {profile.email && (
        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="form-group">
              <span className="form-label">Name</span>
              <input className="form-input" type="text" autoComplete="name" value={form.name} onChange={update("name")} />
            </label>
            <label className="form-group">
              <span className="form-label">Email</span>
              <input className="form-input" type="email" autoComplete="email" value={form.email} onChange={update("email")} />
            </label>
          </div>
          <label className="form-group">
            <span className="form-label">Subject</span>
            <input className="form-input" type="text" value={form.subject} onChange={update("subject")} />
          </label>
          <label className="form-group">
            <span className="form-label">Message</span>
            <textarea className="form-input" rows={5} required value={form.message} onChange={update("message")} />
          </label>
          <button type="submit" className="btn-submit">
            Send message <span aria-hidden="true">→</span>
          </button>
          <p className="form-note">Opens your email app with this message filled in</p>
        </form>
        )}
      </div>
    </section>
  );
}

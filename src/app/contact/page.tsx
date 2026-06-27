"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const PHONE    = "+919944941318";
const WA_LINK  = `https://wa.me/${PHONE.replace("+", "")}?text=${encodeURIComponent("Hi Poornesh! I'd like to discuss a project with you.")}`;
const EMAIL    = "poorneshv09@gmail.com";
const ADDRESS  = "Thudiyalur, Coimbatore, Tamil Nadu";

const SERVICES = [
  "SEO", "Google Ads", "Meta Ads", "Social Media Marketing",
  "Creative Design", "Video Production", "Content Marketing",
  "Email Marketing", "Business Analysis", "Growth Strategy",
  "Influencer & PR", "Website Strategy", "Other / Not Sure",
];

function ContactForm() {
  const searchParams  = useSearchParams();
  const preService    = searchParams.get("service") || "";

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted,    setSubmitted]    = useState(false);
  const [service,      setService]      = useState(preService);

  useEffect(() => { if (preService) setService(preService); }, [preService]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setIsSubmitting(true);
    setTimeout(() => { setIsSubmitting(false); setSubmitted(true); }, 1600);
  };

  if (submitted) {
    return (
      <div className="ct-success">
        <div className="ct-success-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--a1)" }}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <h3>Message Received!</h3>
        <p>I'll get back to you within 24 hours — usually much faster. Check your email for a confirmation.</p>
        <div className="ct-success-actions">
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-magnetic">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Continue on WhatsApp
          </a>
          <button className="btn btn-outline" onClick={() => setSubmitted(false)}>Send Another</button>
        </div>
      </div>
    );
  }

  return (
    <form className="ct-form" noValidate onSubmit={handleSubmit}>
      <div className="ct-form-row">
        <div className="form-group">
          <label htmlFor="name">Your Name *</label>
          <input type="text" id="name" name="name" placeholder="Mohammad Razak" required />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone / WhatsApp *</label>
          <input type="tel" id="phone" name="phone" placeholder="+91 98765 43210" required />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="email">Email Address *</label>
        <input type="email" id="email" name="email" placeholder="arun@company.com" required />
      </div>
      <div className="form-group">
        <label htmlFor="service">Service You Need *</label>
        <select id="service" name="service" required value={service} onChange={e => setService(e.target.value)}>
          <option value="">Select a service...</option>
          {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="budget">Monthly Budget</label>
        <select id="budget" name="budget">
          <option value="">Select budget range...</option>
          <option value="under-10k">Under ₹10,000 / month</option>
          <option value="10k-30k">₹10,000 – ₹30,000 / month</option>
          <option value="30k-75k">₹30,000 – ₹75,000 / month</option>
          <option value="75k-2l">₹75,000 – ₹2,00,000 / month</option>
          <option value="above-2l">Above ₹2,00,000 / month</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="message">Tell Me About Your Brand &amp; Goals *</label>
        <textarea id="message" name="message"
          placeholder="What does your brand do? What's your biggest challenge right now? What results do you want?..."
          required />
      </div>
      <button
        type="submit"
        className={`ct-submit${isSubmitting ? " ct-submit--loading" : ""}`}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <><span className="ct-spinner" />Sending...</>
        ) : (
          <>Send My Message <span className="arrow">→</span></>
        )}
      </button>
      <p className="ct-form-note">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display:"inline",verticalAlign:"middle",marginRight:"5px" }}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        Your info is 100% private. No spam, ever.
      </p>
    </form>
  );
}

export default function Contact() {
  return (
    <main className="ct-root">

      {/* ══ HERO ══ */}
      <section className="ct-hero">
        <div className="ct-hero-orb ct-hero-orb-1" />
        <div className="ct-hero-orb ct-hero-orb-2" />

        <div className="container ct-hero-split">

          {/* ── LEFT ── */}
          <div className="ct-hl">
            <span className="label-tag">Let's Work Together</span>
            <h1 className="ct-hero-title">
              Start Your<br />
              <span className="animated-gradient-text">Growth Journey</span><br />
              Today.
            </h1>
            <p className="ct-hero-sub">
              I personally respond to every message — fast, honest, no pressure.
            </p>

            {/* ── Why choose points ── */}
            <ul className="ct-why-list">
              {[
                { icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>, t: "Reply within 24 hours" },
                { icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.56 4.87 2 2 0 0 1 3.53 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.32a16 16 0 0 0 6 6z"/></svg>, t: "First strategy call — completely free" },
                { icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>, t: "Custom plan for your exact business" },
                { icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>, t: "100% confidential & no spam" },
              ].map(({ icon, t }) => (
                <li key={t} className="ct-why-item">
                  <span className="ct-why-icon">{icon}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <p className="ct-hero-location">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display:"inline",verticalAlign:"middle",marginRight:"5px",color:"var(--a1)" }}><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Thudiyalur, Coimbatore, Tamil Nadu &nbsp;·&nbsp; India & Global
            </p>
          </div>

          {/* ── RIGHT ── */}
          <div className="ct-hr">

            {/* WhatsApp */}
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="ct-cta-card ct-cta-wa">
              <div className="ct-cta-card-pulse" />
              <div className="ct-cta-left">
                <div className="ct-cta-icon ct-cta-icon--wa">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div className="ct-cta-info">
                  <span className="ct-cta-title">Chat on WhatsApp</span>
                  <span className="ct-cta-sub">Usually replies within 1 hour</span>
                </div>
              </div>
              <div className="ct-cta-right">
                <span className="ct-cta-live"><span className="ct-live-dot" />Online Now</span>
                <span className="ct-cta-arr">→</span>
              </div>
            </a>

            {/* Free Call */}
            <a href={`tel:${PHONE}`} className="ct-cta-card ct-cta-call">
              <div className="ct-cta-card-pulse" />
              <div className="ct-cta-left">
                <div className="ct-cta-icon ct-cta-icon--call">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63 19.79 19.79 0 01.07 4 2 2 0 012.07 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.18 6.18l1.28-.42a2 2 0 012.11.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </div>
                <div className="ct-cta-info">
                  <span className="ct-cta-title">Call Now — Free Consultation</span>
                  <span className="ct-cta-sub">{PHONE} &nbsp;·&nbsp; Mon–Sat, 9am–8pm</span>
                </div>
              </div>
              <div className="ct-cta-right">
                <span className="ct-cta-free">FREE</span>
                <span className="ct-cta-arr">→</span>
              </div>
            </a>

            {/* Email */}
            <a href={`mailto:${EMAIL}`} className="ct-cta-card ct-cta-email">
              <div className="ct-cta-left">
                <div className="ct-cta-icon ct-cta-icon--email">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div className="ct-cta-info">
                  <span className="ct-cta-title">Send an Email</span>
                  <span className="ct-cta-sub">{EMAIL}</span>
                </div>
              </div>
              <div className="ct-cta-right">
                <span className="ct-cta-arr">→</span>
              </div>
            </a>

            {/* Scroll to form */}
            <a href="#contact-form" className="ct-cta-card ct-cta-form">
              <div className="ct-cta-left">
                <div className="ct-cta-icon ct-cta-icon--form">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10 9 9 9 8 9"/>
                  </svg>
                </div>
                <div className="ct-cta-info">
                  <span className="ct-cta-title">Fill the Contact Form</span>
                  <span className="ct-cta-sub">Detailed project enquiry — I'll reply within 24hrs</span>
                </div>
              </div>
              <div className="ct-cta-right">
                <span className="ct-cta-arr">→</span>
              </div>
            </a>

          </div>{/* /ct-hr */}
        </div>
      </section>

      {/* ══ MAIN CONTENT — Form + Info ══ */}
      <section id="contact-form" className="section-padding ct-main-section">
        <div className="container">
          <div className="ct-main-grid">

            {/* ── FORM ── */}
            <div className="ct-form-col" data-reveal="left">
              <div className="ct-form-header">
                <span className="label-tag">Send a Message</span>
                <h2>Tell Me About<br /><span className="gradient-heading">Your Project</span></h2>
                <p>Fill this form and I'll personally reply within a day.</p>
              </div>
              <Suspense fallback={<div style={{ color: "var(--text-3)", padding: "2rem" }}>Loading form...</div>}>
                <ContactForm />
              </Suspense>
            </div>

            {/* ── INFO SIDEBAR ── */}
            <div className="ct-info-col" data-reveal="right">

              {/* Profile card */}
              <div className="ct-profile-card">
                <div className="ct-profile-avatar">P</div>
                <div className="ct-profile-body">
                  <span className="ct-profile-name">Poornesh S</span>
                  <span className="ct-profile-role">Digital Marketing Professional</span>
                  <span className="ct-profile-status">
                    <span className="ct-avail-dot" />
                    Usually replies within a day
                  </span>
                </div>
              </div>

              {/* Contact info cards */}
              <div className="ct-info-cards">
                <a href={`tel:${PHONE}`} className="ct-info-card ct-info-card--call">
                  <div className="ct-info-card-icon-wrap ct-info-card-icon-wrap--call">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63 19.79 19.79 0 01.07 4 2 2 0 012.07 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.18 6.18l1.28-.42a2 2 0 012.11.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                  </div>
                  <div className="ct-info-card-body">
                    <span className="ct-info-card-label">Call / WhatsApp</span>
                    <span className="ct-info-card-value">{PHONE}</span>
                    <span className="ct-info-card-sub">Mon–Sat · 9am–8pm IST</span>
                  </div>
                  <span className="ct-info-card-arrow">›</span>
                </a>

                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="ct-info-card ct-info-card--wa">
                  <div className="ct-info-card-icon-wrap ct-info-card-icon-wrap--wa">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div className="ct-info-card-body">
                    <span className="ct-info-card-label">WhatsApp Chat</span>
                    <span className="ct-info-card-value">Message Instantly</span>
                    <span className="ct-info-card-sub">Usually replies within a day</span>
                  </div>
                  <span className="ct-info-card-arrow">›</span>
                </a>

                <a href={`mailto:${EMAIL}`} className="ct-info-card ct-info-card--email">
                  <div className="ct-info-card-icon-wrap ct-info-card-icon-wrap--email">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div className="ct-info-card-body">
                    <span className="ct-info-card-label">Email</span>
                    <span className="ct-info-card-value">{EMAIL}</span>
                    <span className="ct-info-card-sub">Detailed enquiries</span>
                  </div>
                  <span className="ct-info-card-arrow">›</span>
                </a>

                <div className="ct-info-card">
                  <div className="ct-info-card-icon-wrap ct-info-card-icon-wrap--loc">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div className="ct-info-card-body">
                    <span className="ct-info-card-label">Location</span>
                    <span className="ct-info-card-value">{ADDRESS}</span>
                    <span className="ct-info-card-sub">Available Pan-India &amp; Remote</span>
                  </div>
                </div>
              </div>

              {/* Availability */}
              <div className="ct-avail-card">
                <div className="ct-avail-dot" />
                <div>
                  <span className="ct-avail-title">Currently Accepting New Projects</span>
                  <span className="ct-avail-sub">
                    Limited slots available for {new Date().toLocaleString("en-IN", { month: "long", year: "numeric" })}
                  </span>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="ct-wa-big">
                <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" style={{ flexShrink: 0 }}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <div>
                  <span className="ct-wa-big-title">WhatsApp Poornesh Now</span>
                  <span className="ct-wa-big-sub">Usually replies within a day</span>
                </div>
                <span className="ct-wa-big-arrow">→</span>
              </a>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

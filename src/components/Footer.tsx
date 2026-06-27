import Link from "next/link";

const PHONE   = "+919944941318";
const EMAIL   = "poorneshv09@gmail.com";
const WA_LINK = `https://wa.me/919944941318?text=${encodeURIComponent("Hi Poornesh! I'd like to discuss a project with you.")}`;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-root">

      {/* ── Top marquee strip ── */}
      <div className="footer-marquee" aria-hidden="true">
        <div className="footer-marquee-track">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="footer-marquee-group">
              <span className="fmq-text">SEO Specialist</span><span className="fmq-sep">✦</span>
              <span className="fmq-text">Brand Strategist</span><span className="fmq-sep">✦</span>
              <span className="fmq-text">Meta Ads Expert</span><span className="fmq-sep">✦</span>
              <span className="fmq-text">Google Ads Pro</span><span className="fmq-sep">✦</span>
              <span className="fmq-text">Creative Designer</span><span className="fmq-sep">✦</span>
              <span className="fmq-text">Video Editor</span><span className="fmq-sep">✦</span>
              <span className="fmq-text">Growth Partner</span><span className="fmq-sep">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Main footer body ── */}
      <div className="footer-body">
        <div className="container footer-grid">

          {/* ── Col 1 — Brand ── */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              Poornesh<span className="footer-logo-dot">.</span>
            </Link>
            <p className="footer-tagline">
              A business-minded growth partner helping brands rank, convert and grow faster through strategic digital marketing.
            </p>
            {/* Availability badge */}
            <div className="footer-avail">
              <span className="footer-avail-dot" />
              <span>Available for new projects</span>
            </div>
            {/* Socials */}
            <div className="footer-socials">
              {[
                {
                  label: "Instagram", href: "https://instagram.com",
                  d: "M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM12 9a3 3 0 100 6 3 3 0 000-6z",
                  d2: "M17.5 6.5h.01"
                },
                {
                  label: "LinkedIn", href: "https://linkedin.com",
                  d: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z",
                  d2: "M2 9h4v12H2z M4 4a2 2 0 100 4 2 2 0 000-4z"
                },
                {
                  label: "YouTube", href: "https://youtube.com",
                  d: "M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z",
                  d2: "M9.75 15.02l5.75-3.02-5.75-3.02v6.04z"
                },
              ].map(({ label, href, d, d2 }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="footer-social-link">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={d} />{d2 && <path d={d2} />}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* ── Col 2 — Services ── */}
          <div className="footer-col">
            <h6 className="footer-col-heading">Services</h6>
            <ul className="footer-links">
              {[
                ["SEO & Content", "/services"],
                ["Google Ads", "/services"],
                ["Meta Ads", "/services"],
                ["Social Media Marketing", "/services"],
                ["Creative Design", "/services"],
                ["Video Production", "/services"],
                ["Business Analysis", "/services"],
                ["Growth Strategy", "/services"],
              ].map(([label, href]) => (
                <li key={label}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* ── Col 3 — Pages ── */}
          <div className="footer-col">
            <h6 className="footer-col-heading">Quick Links</h6>
            <ul className="footer-links">
              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Services", "/services"],
                ["Portfolio", "/portfolio"],
                ["Process", "/process"],
                ["Blog", "/blog"],
                ["Testimonials", "/testimonials"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={label}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* ── Col 4 — Contact ── */}
          <div className="footer-col">
            <h6 className="footer-col-heading">Get in Touch</h6>
            <div className="footer-contact-list">

              <a href={`tel:${PHONE}`} className="footer-contact-item">
                <span className="footer-contact-icon footer-contact-icon--call">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63 19.79 19.79 0 01.07 4 2 2 0 012.07 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.18 6.18l1.28-.42a2 2 0 012.11.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </span>
                <div>
                  <span className="footer-contact-label">Phone / WhatsApp</span>
                  <span className="footer-contact-val">{PHONE}</span>
                </div>
              </a>

              <a href={`mailto:${EMAIL}`} className="footer-contact-item">
                <span className="footer-contact-icon footer-contact-icon--email">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <div>
                  <span className="footer-contact-label">Email</span>
                  <span className="footer-contact-val">{EMAIL}</span>
                </div>
              </a>

              <div className="footer-contact-item">
                <span className="footer-contact-icon footer-contact-icon--loc">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </span>
                <div>
                  <span className="footer-contact-label">Location</span>
                  <span className="footer-contact-val">Thudiyalur, Coimbatore</span>
                  <span className="footer-contact-sub">Tamil Nadu · Pan-India</span>
                </div>
              </div>

            </div>

            {/* CTA */}
            <Link href="/contact" className="footer-cta-btn">
              Start a Project <span>→</span>
            </Link>

          </div>

        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span className="footer-copy">
            © {year} Poornesh S · All rights reserved · Thudiyalur, Coimbatore, Tamil Nadu
          </span>
          <div className="footer-legal">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
          </div>
        </div>
      </div>

    </footer>
  );
}

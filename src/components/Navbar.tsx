"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* ── SVG icon helper ── */
const Icon = ({ d, d2 }: { d: string; d2?: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
    {d2 && <path d={d2} />}
  </svg>
);

const MEGA_MENU = [
  {
    category: "Digital Marketing",
    accent: "#FF5E14",
    items: [
      { label: "SEO",                    d: "M21 21l-4.35-4.35M11 19A8 8 0 1011 3a8 8 0 000 16z" },
      { label: "Google Ads",             d: "M22 12h-4l-3 9L9 3l-3 9H2" },
      { label: "Meta Ads",               d: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
      { label: "Social Media Marketing", d: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2", d2: "M9 7a4 4 0 100 8 4 4 0 000-8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" },
      { label: "Email Marketing",        d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z", d2: "M22 6l-10 7L2 6" },
      { label: "Content Marketing",      d: "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7", d2: "M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" },
      { label: "YouTube Marketing",      d: "M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z", d2: "M9.75 15.02l5.75-3.02-5.75-3.02v6.04z" },
      { label: "Performance Marketing",  d: "M18 20V10M12 20V4M6 20v-6" },
      { label: "Local SEO",              d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z", d2: "M12 10a3 3 0 100-6 3 3 0 000 6z" },
    ],
  },
  {
    category: "Brand & Design",
    accent: "#FF8C00",
    items: [
      { label: "Logo Design",            d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" },
      { label: "Brand Identity",         d: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" },
      { label: "Poster Design",          d: "M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z", d2: "M8.5 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM21 15l-5-5L5 21" },
      { label: "Social Media Creatives", d: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" },
      { label: "Video Editing",          d: "M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" },
      { label: "Reels & Short Videos",   d: "M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z", d2: "M9.75 15.02l5.75-3.02-5.75-3.02v6.04z" },
      { label: "Sign Boards & Outdoor",  d: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z", d2: "M9 22V12h6v10" },
    ],
  },
  {
    category: "Business Growth",
    accent: "#FFB347",
    items: [
      { label: "Business Analysis",      d: "M18 20V10M12 20V4M6 20v-6" },
      { label: "Growth Strategy",        d: "M23 6l-9.5 9.5-5-5L1 18", d2: "M17 6h6v6" },
      { label: "Market Research",        d: "M21 21l-4.35-4.35M11 19A8 8 0 1011 3a8 8 0 000 16z", d2: "M11 8v6M8 11h6" },
      { label: "Brand Strategy",         d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
      { label: "Influencer & PR",        d: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2", d2: "M9 7a4 4 0 100 8 4 4 0 000-8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" },
      { label: "Customer Experience",    d: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" },
      { label: "Website Strategy",       d: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" },
      { label: "Email Automation",       d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z", d2: "M22 6l-10 7L2 6" },
    ],
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [megaOpen,   setMegaOpen]   = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname   = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setIsMenuOpen(false); setMegaOpen(false); }, [pathname]);

  const openMega  = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setMegaOpen(true); };
  const closeMega = () => { closeTimer.current = setTimeout(() => setMegaOpen(false), 150); };

  const navLinks = [
    { name: "Home",     path: "/" },
    { name: "About",    path: "/about" },
    { name: "Services", path: "/services", mega: true },
    { name: "Work",     path: "/portfolio" },
    { name: "Process",  path: "/process" },
    { name: "Blog",     path: "/blog" },
    { name: "Contact",  path: "/contact" },
  ];

  return (
    <>
      <nav className={`navbar${isScrolled ? " scrolled" : ""}`} id="navbar" role="navigation" aria-label="Main navigation">
        <div className="container nav-container">
          <Link href="/" className="logo" aria-label="Poornesh home">
            Poornesh<span className="dot">.</span>
          </Link>

          <div className="nav-links" role="menubar">
            {navLinks.map((link) =>
              link.mega ? (
                <div
                  key={link.path}
                  className="nav-mega-trigger"
                  onMouseEnter={openMega}
                  onMouseLeave={closeMega}
                >
                  <Link
                    href={link.path}
                    role="menuitem"
                    className={`nav-link${pathname === link.path ? " active" : ""}`}
                    aria-haspopup="true"
                    aria-expanded={megaOpen}
                  >
                    {link.name}
                    <svg
                      width="11" height="11" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`mega-chevron-svg${megaOpen ? " open" : ""}`}
                      style={{ display: "inline-block", verticalAlign: "middle" }}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </Link>

                  {/* ══ MEGA MENU ══ */}
                  <div
                    className={`mega-menu${megaOpen ? " mega-menu--open" : ""}`}
                    onMouseEnter={openMega}
                    onMouseLeave={closeMega}
                    role="menu"
                  >
                    {/* orange top bar */}
                    <div className="mega-topbar" />

                    <div className="mega-inner">
                      {/* header row */}
                      <div className="mega-header">
                        <div className="mega-header-left">
                          <span className="mega-header-title">All Services</span>
                          <span className="mega-header-sub">
                            Click any service — get a free consultation
                          </span>
                        </div>
                        <Link
                          href="/contact"
                          className="mega-header-cta"
                          onClick={() => setMegaOpen(false)}
                        >
                          Book Free Call →
                        </Link>
                      </div>

                      {/* 3 columns */}
                      <div className="mega-cols">
                        {MEGA_MENU.map(({ category, accent, items }) => (
                          <div key={category} className="mega-col">
                            {/* Category heading */}
                            <div className="mega-cat-row">
                              <span
                                className="mega-cat-bar"
                                style={{ background: accent }}
                              />
                              <span className="mega-cat">{category}</span>
                            </div>

                            {/* Items */}
                            <ul className="mega-list">
                              {items.map(({ label, d, d2 }) => (
                                <li key={label}>
                                  <Link
                                    href={`/contact?service=${encodeURIComponent(label)}`}
                                    className="mega-item"
                                    onClick={() => setMegaOpen(false)}
                                  >
                                    <span
                                      className="mega-item-icon"
                                      style={{ color: accent }}
                                    >
                                      <Icon d={d} d2={d2} />
                                    </span>
                                    <span className="mega-item-label">{label}</span>
                                    <span className="mega-item-arrow" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {/* bottom strip */}
                      <div className="mega-footer">
                        <span className="mega-footer-left">
                          <span className="mega-footer-dot" />
                          Currently accepting new projects
                        </span>
                        <Link
                          href="/services"
                          className="mega-footer-right"
                          onClick={() => setMegaOpen(false)}
                        >
                          View All Services →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.path}
                  href={link.path}
                  role="menuitem"
                  className={`nav-link${pathname === link.path ? " active" : ""}`}
                >
                  {link.name}
                </Link>
              )
            )}
          </div>

          <div className="nav-right">
            <Link href="/contact" className="btn btn-primary" style={{ padding: "0.65rem 1.4rem", fontSize: "0.85rem" }}>
              Let&apos;s Work <span className="arrow">→</span>
            </Link>
            <button
              className={`mobile-toggle${isMenuOpen ? " active" : ""}`}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((v) => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* ── MOBILE MENU ── */}
      <div
        className={`mob-menu${isMenuOpen ? " mob-menu--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* backdrop */}
        <div className="mob-backdrop" onClick={() => setIsMenuOpen(false)} />

        {/* drawer panel */}
        <div className="mob-panel">

          {/* header row */}
          <div className="mob-header">
            <Link href="/" className="logo" onClick={() => setIsMenuOpen(false)}>
              Poornesh<span className="dot">.</span>
            </Link>
            <button
              className="mob-close"
              aria-label="Close menu"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          {/* nav links */}
          <nav className="mob-nav">
            {[...navLinks, { name: "Testimonials", path: "/testimonials" }].map((link, i) => (
              <Link
                key={link.path}
                href={link.path}
                className={`mob-link${pathname === link.path ? " mob-link--active" : ""}`}
                style={{ transitionDelay: isMenuOpen ? `${0.06 + i * 0.055}s` : "0s" }}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="mob-link-text">{link.name}</span>
                <svg className="mob-link-arrow" width="16" height="16" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="mob-footer" style={{ transitionDelay: isMenuOpen ? "0.55s" : "0s" }}>
            <Link
              href="/contact"
              className="btn btn-primary"
              style={{ width: "100%", justifyContent: "center", fontSize: "1rem", padding: "0.9rem" }}
              onClick={() => setIsMenuOpen(false)}
            >
              Let&apos;s Work Together <span className="arrow">→</span>
            </Link>
            <p className="mob-avail">
              <span className="green-dot" />
              Available for new projects — 2026
            </p>
          </div>

        </div>
      </div>
    </>
  );
}

import Link from "next/link";
import { Metadata } from "next";
import CtaSection from "@/components/CtaSection";

export const metadata: Metadata = {
  title: "Testimonials | Poornesh — Client Reviews & Success Stories",
  description:
    "Read genuine testimonials from Poornesh's clients — brands that grew their traffic, revenue, and brand presence through strategic digital marketing.",
  alternates: {
    canonical: "https://poornesh.in/testimonials",
  },
};

export default function Testimonials() {
  return (
    <main>
      {/* HERO (REDESIGNED) */}
      <section style={{ paddingTop: "8rem", borderBottom: "1px solid var(--border)" }}>
        {/* Top Header Part */}
        <div style={{ background: "linear-gradient(to bottom, rgba(255, 94, 20, 0.05), transparent)", padding: "4rem 0 3rem" }}>
          <div className="container text-center" data-reveal="true">
            <h1 style={{ marginBottom: "1rem" }}>Client Testimonials</h1>
            <p style={{ maxWidth: "600px", margin: "0 auto", fontSize: "18px", color: "var(--text-2)" }}>
              What Our 30+ Valued Clients Say About Poornesh
            </p>
          </div>
        </div>

        {/* Stats Summary Part */}
        <div style={{ background: "var(--bg-2)", padding: "4rem 0" }}>
          <div className="container">
            <div className="split-layout" style={{ alignItems: "center" }} data-reveal="true">
              {/* Left Column: Rating */}
              <div className="text-center" style={{ position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(145deg, var(--surface), #0a0a0a)", padding: "4rem 2rem", borderRadius: "var(--r-xl)", border: "1px solid rgba(255, 94, 20, 0.15)", height: "100%", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
                {/* Glow effect in background */}
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "150px", height: "150px", background: "var(--a1)", filter: "blur(90px)", opacity: "0.2", pointerEvents: "none" }} />
                
                <div style={{ fontSize: "5.5rem", fontWeight: "900", background: "var(--grad-primary)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: "1", filter: "drop-shadow(0px 8px 16px rgba(255,94,20,0.25))" }}>
                  5.0
                </div>
                <div style={{ fontSize: "2.5rem", color: "var(--a3)", margin: "0.75rem 0", letterSpacing: "4px", filter: "drop-shadow(0px 0px 10px rgba(255, 179, 71, 0.4))" }}>
                  ★★★★★
                </div>
                <p style={{ margin: 0, fontSize: "16px", fontWeight: "600", color: "var(--text)", textTransform: "uppercase", letterSpacing: "0.15em" }}>
                  Average Rating
                </p>
              </div>

              {/* Right Column: 2x2 Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
                <div className="card-premium text-center" style={{ padding: "2.5rem 1.5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ fontSize: "3rem", fontWeight: "800", color: "var(--text)", marginBottom: "0.5rem", lineHeight: "1" }}>30<span style={{ color: "var(--a1)" }}>+</span></div>
                  <div style={{ fontSize: "14px", color: "var(--text-2)", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.08em" }}>Projects Delivered</div>
                </div>
                <div className="card-premium text-center" style={{ padding: "2.5rem 1.5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ fontSize: "3rem", fontWeight: "800", color: "var(--text)", marginBottom: "0.5rem", lineHeight: "1" }}>10<span style={{ color: "var(--a1)" }}>+</span></div>
                  <div style={{ fontSize: "14px", color: "var(--text-2)", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.08em" }}>Active Projects</div>
                </div>
                <div className="card-premium text-center" style={{ padding: "2.5rem 1.5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ fontSize: "3rem", fontWeight: "800", color: "var(--text)", marginBottom: "0.5rem", lineHeight: "1" }}>30<span style={{ color: "var(--a1)" }}>+</span></div>
                  <div style={{ fontSize: "14px", color: "var(--text-2)", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.08em" }}>Happy Clients</div>
                </div>
                <div className="card-premium text-center" style={{ padding: "2.5rem 1.5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ fontSize: "3rem", fontWeight: "800", color: "var(--text)", marginBottom: "0.5rem", lineHeight: "1" }}>3<span style={{ color: "var(--a1)" }}>+</span></div>
                  <div style={{ fontSize: "14px", color: "var(--text-2)", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.08em" }}>Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS GRID */}
      <section className="section-padding">
        <div className="container">
          <div className="grid-3" data-reveal="true">
            {[
              { letter: "S", grad: "var(--grad-fire)",                        name: "Santhosh",  business: "Gym",               location: "Coimbatore", stars: "★★★★★", quote: "Poornesh transformed our digital presence. Our organic traffic 4x'd in 4 months and the leads keep coming. Best investment we made this year." },
              { letter: "A", grad: "var(--grad-ocean)",                       name: "Aamila",    business: "Boutique",          location: "Tirupur",    stars: "★★★★☆", quote: "Finally, a marketer who thinks like a business owner. Data-driven, transparent, and genuinely invested in our growth. Our ROAS went from 1.8x to 4.2x." },
              { letter: "K", grad: "var(--grad-forest)",                      name: "Kiran",     business: "Real Estate",       location: "Erode",      stars: "★★★★★", quote: "Working with Poornesh feels like having a full marketing team. Strategic, creative, and always responsive. Our Instagram grew from 500 to 12K followers." },
              { letter: "P", grad: "var(--grad-cosmic)",                      name: "Priya",     business: "Beauty Parlour",    location: "Salem",      stars: "★★★★☆", quote: "The logo and brand identity Poornesh created for us is exactly what we envisioned — and more. Clients constantly compliment our branding now." },
              { letter: "R", grad: "var(--grad-solar)",                       name: "Ramesh",    business: "Building Materials",location: "Namakkal",   stars: "★★★★★", quote: "Our Google Ads were bleeding money before Poornesh stepped in. Within 6 weeks, cost per lead dropped by 60% and conversion rate doubled." },
              { letter: "D", grad: "linear-gradient(135deg,#00CC88,#0066FF)", name: "Divya",     business: "Yoga Studio",       location: "Madurai",    stars: "★★★★★", quote: "The reels Poornesh created for our yoga studio went viral. 2.3M views combined, 3,000 new followers in a month, and our classes are now fully booked." },
              { letter: "M", grad: "linear-gradient(135deg,#FF9900,#FF3366)", name: "Murugan",   business: "Sweets & Snacks",   location: "Pollachi",   stars: "★★★★☆", quote: "I was skeptical about hiring a freelancer over an agency. Poornesh proved me completely wrong. Better results, better communication, better value." },
              { letter: "N", grad: "linear-gradient(135deg,#9900FF,#00CCFF)", name: "Nithya",    business: "Jewellery Store",   location: "Karur",      stars: "★★★★★", quote: "Our D2C jewelry brand went from ₹0 to ₹8L/month in 90 days. Poornesh's Meta Ads strategy was the game-changer we needed." },
              { letter: "V", grad: "linear-gradient(135deg,#0066FF,#9900FF)", name: "Vijay",     business: "Heavy Equipment",   location: "Coimbatore", stars: "★★★★☆", quote: "The weekly reports and monthly calls keep us fully informed. Poornesh is the most transparent marketer I've ever worked with. Highly recommend." },
            ].map(({ letter, grad, name, business, location, stars, quote }, i) => (
              <div key={i} className="testimonial-card" style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                  <div className="testimonial-stars" style={{ color: "var(--a3)", margin: 0, letterSpacing: "2px", filter: "drop-shadow(0 0 8px rgba(255,179,71,0.3))" }}>{stars}</div>
                  <span className="quote-mark" style={{ margin: 0, fontSize: "2rem", opacity: 0.3, lineHeight: 1 }}>"</span>
                </div>
                <p className="testimonial-quote" style={{ flexGrow: 1, fontSize: "15px", lineHeight: "1.7", color: "var(--text-2)" }}>
                  "{quote}"
                </p>
                <div className="testimonial-author" style={{ marginTop: "1.5rem", paddingTop: "1.25rem", borderTop: "1px solid var(--border-2)", display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{
                    background: grad,
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                    fontWeight: "800",
                    color: "white",
                    fontFamily: "var(--font-display)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                    letterSpacing: 0,
                  }}>
                    {letter}
                  </div>
                  <div>
                    <p className="author-name" style={{ fontSize: "15px", fontWeight: "700", color: "var(--text)" }}>{name}</p>
                    <p className="author-role" style={{ fontSize: "13px", color: "var(--text-3)", marginTop: "2px" }}>
                      {business} &middot; {location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* TRUST BADGES */}
      <section
        className="section-padding"
        style={{ background: "var(--surface-2)" }}
      >
        <div className="container text-center" data-reveal="true">
          <span className="label-tag">Trusted & Verified</span>
          <h2>
            Why Clients <span className="gradient-heading">Trust</span> Me
          </h2>
          <div className="grid-4" style={{ marginTop: "2.5rem" }}>
            <div className="card-premium text-center">
              <div className="stat-icon-wrap" style={{ margin: "0 auto 1rem" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </div>
              <h4>NDA Protected</h4>
              <p style={{ fontSize: "14px" }}>
                Every engagement is covered by a mutual NDA. Your data stays
                private.
              </p>
            </div>
            <div className="card-premium text-center">
              <div className="stat-icon-wrap" style={{ margin: "0 auto 1rem" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              </div>
              <h4>Transparent Reporting</h4>
              <p style={{ fontSize: "14px" }}>
                Weekly reports, live dashboards, monthly calls. You always know
                what's happening.
              </p>
            </div>
            <div className="card-premium text-center">
              <div className="stat-icon-wrap" style={{ margin: "0 auto 1rem" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <h4>100% Referral-Driven</h4>
              <p style={{ fontSize: "14px" }}>
                Most of my clients come from referrals. That says everything about
                the quality of work.
              </p>
            </div>
            <div className="card-premium text-center">
              <div className="stat-icon-wrap" style={{ margin: "0 auto 1rem" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </div>
              <h4>5-Star Rated</h4>
              <p style={{ fontSize: "14px" }}>
                30+ clients, 100% satisfaction rate. Not a single client has left
                unhappy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        labelTag="Join the List"
        heading="Ready to Be the Next"
        highlight="Success Story?"
        sub="Let's have a no-commitment conversation about your brand's growth potential — one call changes everything."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="View My Work"
        secondaryHref="/portfolio"
      />
    </main>
  );
}

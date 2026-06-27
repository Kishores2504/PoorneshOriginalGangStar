import Link from "next/link";

interface CtaSectionProps {
  heading?: string;
  highlight?: string;
  sub?: string;
  labelTag?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CtaSection({
  heading      = "Ready to Grow Your",
  highlight    = "Brand Faster?",
  sub          = "One focused conversation is all it takes. Tell me about your brand and I'll map out exactly how I'd grow it — no fluff, no pressure.",
  labelTag     = "Let's Build Something",
  primaryLabel = "Start a Project",
  primaryHref  = "/contact",
  secondaryLabel = "See My Work",
  secondaryHref  = "/portfolio",
}: CtaSectionProps) {
  return (
    <section className="shared-cta-section">
      {/* background orbs */}
      <div className="shared-cta-orb shared-cta-orb-1" />
      <div className="shared-cta-orb shared-cta-orb-2" />

      <div className="container">
        <div className="shared-cta-inner">

          {/* ── LEFT ── */}
          <div className="shared-cta-left" data-reveal="left">
            <span className="label-tag">{labelTag}</span>

            <h2 className="shared-cta-heading">
              {heading}<br />
              <span className="animated-gradient-text">{highlight}</span>
            </h2>

            <p className="shared-cta-sub">{sub}</p>

            {/* trust pills */}
            <div className="shared-cta-pills">
              {[
                { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>, text: "Free 30-min Strategy Call" },
                { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>, text: "Custom Growth Roadmap" },
                { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>, text: "NDA on Every Project" },
                { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>, text: "24hr Response Guarantee" },
              ].map(({ icon, text }) => (
                <span key={text} className="shared-cta-pill">
                  <span className="shared-cta-pill-icon">{icon}</span>
                  {text}
                </span>
              ))}
            </div>

            <p className="shared-cta-email">
              or email directly —{" "}
              <a href="mailto:poorneshv09@gmail.com">poorneshv09@gmail.com</a>
            </p>
          </div>

          {/* ── RIGHT ── */}
          <div className="shared-cta-right" data-reveal="right">

            {/* Primary card */}
            <div className="shared-cta-card shared-cta-card--primary">
              <div className="shared-cta-card-glow" />
              <div className="shared-cta-card-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </div>
              <h4>Start a Project</h4>
              <p>
                Share your goals and let's build a strategy that moves
                the needle — measurable results, not just activity.
              </p>
              <Link href={primaryHref} className="btn btn-primary btn-magnetic shared-cta-btn">
                {primaryLabel} <span className="arrow">→</span>
              </Link>
              <div className="shared-cta-proof">
                <span className="shared-cta-stars">★★★★★</span>
                <span>Trusted by 30+ brands globally</span>
              </div>
            </div>

            {/* Secondary card */}
            <div className="shared-cta-card shared-cta-card--secondary">
              <div className="shared-cta-card-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
              </div>
              <h4>See My Work</h4>
              <p>
                Real results from real brands — campaigns, SEO wins,
                brand identities and video work.
              </p>
              <Link href={secondaryHref} className="btn btn-outline btn-magnetic shared-cta-btn">
                {secondaryLabel}
              </Link>
            </div>

            {/* Stats strip */}
            <div className="shared-cta-stats">
              {[
                { num: "30+",  label: "Projects" },
                { num: "10+",  label: "Active" },
                { num: "30+",  label: "Clients" },
                { num: "3+",   label: "Years" },
              ].map(({ num, label }) => (
                <div key={label} className="shared-cta-stat">
                  <span className="shared-cta-stat-num">{num}</span>
                  <span className="shared-cta-stat-label">{label}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

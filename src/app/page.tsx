import Link from "next/link";
import Poornesh from "../../public/images/poornesh_home_poster.png"
import {
  POSTER_GRADIENTS,
  PosterVisualAds,
  PosterVisualAnalytics,
  PosterVisualContent,
  PosterVisualDesign,
  PosterVisualFounder,
  PosterVisualSeo,
  PosterVisualVideo,
} from "@/components/TeamPosterVisuals";
import CtaSection from "@/components/CtaSection";

export default function Home() {
  return (
    <main>

      {/* ══════════ HERO ══════════ */}
      <section className="hero mesh-bg" id="hero">
        {/* <div className="orb orb-1" style={{ top: "-10%", right: "-8%", opacity: "0.45" }} />
        <div className="orb orb-2" style={{ bottom: "5%",  left: "-6%",  opacity: "0.35" }} />
        <div className="orb orb-3" style={{ top: "55%",   right: "18%",  opacity: "0.25" }} /> */}

        <div className="container hero-content">
          <div className="hero-grid">

            {/* LEFT */}
            <div>
              <div className="eyebrow-badge" style={{ animationDelay: "0.1s" }}>
                <span className="green-dot" />
                Available for New Projects — 2026
              </div>

              <h1 className="hero-title">
                <span className="hero-word" style={{ animationDelay: "0.15s" }}>Helping</span>{" "}
                <span className="hero-word" style={{ animationDelay: "0.22s" }}>Brands</span><br />
                <span className="hero-word" style={{ animationDelay: "0.28s" }}>Rank,</span>{" "}
                <span className="hero-word" style={{ animationDelay: "0.34s" }}>Convert</span>{" "}
                <span className="hero-word" style={{ animationDelay: "0.4s" }}>&amp;</span><br />
                <span className="animated-gradient-text" style={{ animationDelay: "0.46s" }}>Grow Faster.</span>
              </h1>

              <p className="hero-subtitle">
                From market research to ad campaigns, brand identity to video
                production — I handle the full journey. One expert. Zero compromise.
              </p>

              <div className="hero-cta">
                <Link href="/services" className="btn btn-primary btn-magnetic">
                  Explore Services <span className="arrow">→</span>
                </Link>
                <Link href="/portfolio" className="btn btn-outline btn-magnetic">
                  See My Work
                </Link>
              </div>

              <p className="hero-proof">★★★★★ Trusted by 30+ brands across India and Global</p>
            </div>

            {/* RIGHT — animated visual */}
            {/* <div className="hero-visual" data-reveal="right">
              <div className="hero-photo-wrapper">
                <div className="hero-photo-blob" />
                <div className="photo-placeholder hero-photo">
                  <PosterVisualFounder className="poster-svg-art" />
                </div>
              </div>
              <div className="floating-card floating-card-1">
                <span className="fc-emoji"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg></span>
                +<span className="fc-val">340%</span> Organic Traffic
              </div>
              <div className="floating-card floating-card-2">
                <span className="fc-emoji"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></span>
                <span className="fc-val">4.2x</span> ROAS Meta Ads
              </div>
              <div className="floating-card floating-card-3">
                <span className="fc-emoji"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>
                <span className="fc-val">100%</span> Client Satisfaction
              </div>
            </div> */}
          </div>
        </div>

        <a className="scroll-indicator" href="#stats" aria-label="Scroll down">
          <div className="scroll-arrow-wrap">
            <span /><span /><span />
          </div>
          <span className="scroll-label">Scroll</span>
        </a>
      </section>

      {/* ══════════ MARQUEE STRIP ══════════ */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          {[...Array(4)].map((_, gi) => (
            <div key={gi} className="marquee-group">
              <span className="mq-item mq-text">SEO Specialist</span>
              <span className="mq-sep">✦</span>
              <span className="mq-item mq-accent">Brand Strategist</span>
              <span className="mq-sep">✦</span>
              <span className="mq-item mq-text">Creative Designer</span>
              <span className="mq-sep">✦</span>
              <span className="mq-item mq-accent">Meta Ads Expert</span>
              <span className="mq-sep">✦</span>
              <span className="mq-item mq-text">Content Creator</span>
              <span className="mq-sep">✦</span>
              <span className="mq-item mq-accent">Google Ads Pro</span>
              <span className="mq-sep">✦</span>
              <span className="mq-item mq-text">Video Editor</span>
              <span className="mq-sep">✦</span>
              <span className="mq-item mq-accent">Innovation Strategist</span>
              <span className="mq-sep">✦</span>
              <span className="mq-item mq-text">Logo Designer</span>
              <span className="mq-sep">✦</span>
              <span className="mq-item mq-accent">Business Analyst</span>
              <span className="mq-sep">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════ STATS ══════════ */}
      <section className="section-padding" id="stats" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <div className="grid-4" data-reveal="true">
            {[
              {
                icon: <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>,
                count: "30",  suffix: "+", label: "Projects Delivered",  cls: "grad-fire",
              },
              {
                icon: <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
                count: "10",  suffix: "+", label: "Active Projects",      cls: "grad-ocean",
              },
              {
                icon: <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
                count: "30",  suffix: "+", label: "Happy Clients",        cls: "grad-cosmic",
              },
              {
                icon: <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
                count: "3",   suffix: "+", label: "Years Experience",     cls: "grad-forest",
              },
            ].map(({ icon, count, suffix, label, cls }) => (
              <div key={label} className="stat-card">
                <div className="stat-icon-wrap">{icon}</div>
                <div className={`stat-number ${cls}`} data-count={count} data-suffix={suffix}>0{suffix}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ SERVICES GRID ══════════ */}
      <section className="section-padding" id="services-preview">
        <div className="container">
          <div className="text-center" style={{ marginBottom: "3.5rem" }} data-reveal="true">
            <span className="label-tag">Complete Digital Suite</span>
            <h2>Everything Your Brand <span className="gradient-heading-ocean">Needs.</span></h2>
            <p style={{ maxWidth: "520px", margin: "1rem auto 0" }}>
              End-to-end digital marketing solutions designed to move the needle — not just tick boxes.
            </p>
          </div>

          <div className="svc-grid">
            {/* Card 1 — Research */}
            <div className="svc-card svc-card-wide" data-reveal="left" style={{"--delay":"0s"} as React.CSSProperties}>
              <div className="svc-icon-wrap svc-icon-orange">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
                  <path d="M11 8v6M8 11h6"/>
                </svg>
              </div>
              <div className="svc-body">
                <h4>Research &amp; Strategy</h4>
                <p>Market research, competitor analysis, audience insights and strategic roadmaps that set the foundation for everything.</p>
                <ul className="svc-tags">
                  <li>Market Research</li><li>Competitor Analysis</li><li>Audience Insights</li><li>90-Day Roadmap</li>
                </ul>
              </div>
              <div className="svc-bg-anim svc-bars">
                <span/><span/><span/><span/><span/>
              </div>
            </div>

            {/* Card 2 — Digital Marketing */}
            <div className="svc-card" data-reveal="true" style={{"--delay":"0.08s"} as React.CSSProperties}>
              <div className="svc-icon-wrap svc-icon-amber">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </div>
              <h4>Digital Marketing</h4>
              <p>SEO, Google Ads, Meta Ads, social media, and email campaigns engineered for measurable ROAS.</p>
              <div className="svc-bg-anim svc-wave">
                <svg viewBox="0 0 120 40" preserveAspectRatio="none"><path d="M0 20 Q15 5 30 20 Q45 35 60 20 Q75 5 90 20 Q105 35 120 20" fill="none" stroke="currentColor" strokeWidth="2" className="svc-wave-path"/></svg>
              </div>
            </div>

            {/* Card 3 — Creative Design */}
            <div className="svc-card" data-reveal="true" style={{"--delay":"0.16s"} as React.CSSProperties}>
              <div className="svc-icon-wrap svc-icon-gold">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
              </div>
              <h4>Creative Design</h4>
              <p>Logo design, brand identity systems, social media visuals and poster design that make you stand out.</p>
              <div className="svc-bg-anim svc-rings">
                <span/><span/><span/>
              </div>
            </div>

            {/* Card 4 — Video Production */}
            <div className="svc-card" data-reveal="true" style={{"--delay":"0.24s"} as React.CSSProperties}>
              <div className="svc-icon-wrap svc-icon-orange">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                </svg>
              </div>
              <h4>Video Production</h4>
              <p>Reels, brand films, ad videos and editing that captures attention and drives real action.</p>
              <div className="svc-bg-anim svc-play">
                <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="none" stroke="currentColor" strokeWidth="1.5" className="svc-play-ring"/><polygon points="24,20 44,30 24,40" fill="currentColor" className="svc-play-tri"/></svg>
              </div>
            </div>

            {/* Card 5 — Brand Promotion */}
            <div className="svc-card" data-reveal="true" style={{"--delay":"0.32s"} as React.CSSProperties}>
              <div className="svc-icon-wrap svc-icon-amber">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
                </svg>
              </div>
              <h4>Brand Promotion</h4>
              <p>Brand strategy, influencer marketing, ORM and PR to build a brand people remember and trust.</p>
              <div className="svc-bg-anim svc-orbit">
                <span className="svc-orbit-ring"/><span className="svc-orbit-dot"/>
              </div>
            </div>

            {/* Card 6 — Business Analysis */}
            <div className="svc-card" data-reveal="true" style={{"--delay":"0.4s"} as React.CSSProperties}>
              <div className="svc-icon-wrap svc-icon-gold">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
                </svg>
              </div>
              <h4>Business Analysis</h4>
              <p>Data analysis, KPI dashboards and reporting that turn raw numbers into confident decisions.</p>
              <div className="svc-bg-anim svc-dots">
                <span/><span/><span/><span/><span/><span/>
              </div>
            </div>

            {/* Card 7 — Email Marketing */}
            <div className="svc-card" data-reveal="true" style={{"--delay":"0.48s"} as React.CSSProperties}>
              <div className="svc-icon-wrap svc-icon-orange">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h4>Email Marketing</h4>
              <p>Automated sequences, newsletters and drip campaigns that nurture leads and drive repeat purchases consistently.</p>
              <ul className="svc-tags">
                <li>Automation Flows</li><li>List Building</li><li>A/B Testing</li>
              </ul>
              <div className="svc-bg-anim svc-pulse-ring">
                <span/><span/>
              </div>
            </div>

            {/* Card 8 — Social Media Growth */}
            <div className="svc-card" data-reveal="right" style={{"--delay":"0.56s"} as React.CSSProperties}>
              <div className="svc-icon-wrap svc-icon-amber">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <h4>Social Media Growth</h4>
              <p>Platform strategy, content calendars, community management and growth hacking to build a loyal audience.</p>
              <ul className="svc-tags">
                <li>Content Calendar</li><li>Engagement</li><li>Growth Strategy</li>
              </ul>
              <div className="svc-bg-anim svc-connect">
                <span/><span/><span/>
              </div>
            </div>
          </div>

          <div className="text-center" style={{ marginTop: "3rem" }} data-reveal="true">
            <Link href="/services" className="btn btn-dark btn-magnetic">
              View All Services <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ WHY CHOOSE ME ══════════ */}
      <section className="section-padding" style={{ background: "var(--bg-2)" }} id="why">
        <div className="container">
          <div className="split-layout">
            <div data-reveal="left">
              <span className="label-tag">Why Me?</span>
              <h2>Why Brands Choose Poornesh Over <span className="gradient-heading">Agencies</span></h2>
              <p style={{ marginTop: "1rem" }}>
                I don't believe in cookie-cutter solutions. Every strategy is handcrafted to your unique business model, audience, and goals.
              </p>
              <Link href="/about" className="btn btn-ghost" style={{ marginTop: "0.5rem" }}>
                Learn More About Me <span className="arrow">→</span>
              </Link>
            </div>
            <div data-reveal="right">
              {[
                { n: "01", h: "Direct Access",          p: "You talk to me directly — always. No account managers, no relay, no middlemen." },
                { n: "02", h: "Full-Stack Marketing",   p: "SEO, ads, content, design, video — all under one roof with zero coordination overhead." },
                { n: "03", h: "Data-Driven Precision",  p: "Every decision backed by numbers. Custom dashboards and transparent weekly reporting." },
                { n: "04", h: "Founder-Level Commitment", p: "I treat your brand like my own. Your success is the only KPI I really care about." },
                { n: "05", h: "Honest Pricing",         p: "No inflated agency fees. You pay for results, not for a fancy office or a big team." },
              ].map(({ n, h, p }) => (
                <div key={n} className="reason-card">
                  <span className="reason-num">{n}</span>
                  <div>
                    <h5>{h}</h5>
                    <p>{p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ TEAM — Motion Poster Cards ══════════ */}
      <section className="section-padding poster-section" id="team">
        <div className="container">

          {/* Heading */}
          <div className="text-center" style={{ marginBottom: "4rem" }}>
            <span className="label-tag" data-reveal="true">Your One-Person Power Team</span>
            <h2 data-reveal="true">
              One Expert.{" "}
              <span className="gradient-heading-cosmic">A Network of Specialists.</span>
            </h2>
            <p style={{ maxWidth: "460px", margin: "0.75rem auto 0" }} data-reveal="true">
              Poornesh leads every project personally — backed by a handpicked remote team ready to scale your brand.
            </p>
          </div>

          {/* ── Poster grid ── */}
          <div className="poster-grid" data-reveal="true">

            {/* Card 1 — Poornesh (featured, tall) */}
            <div className="poster-card poster-card--featured">
              <div className="poster-img-wrap">
                <div className="poster-img" style={{ background: POSTER_GRADIENTS.founder }}>
                  <img src={Poornesh.src} alt="Poornesh.png" />
                </div>
                <div className="poster-shimmer" />
              </div>
              <div className="poster-info">
                <span className="poster-chip poster-chip--founder">Founder</span>
                <h3 className="poster-name">Poornesh</h3>
                <p className="poster-role">Lead Strategist &amp; Director</p>
                <span className="poster-live"><span className="green-dot"/>Available Now</span>
              </div>
              <div className="poster-number">01</div>
            </div>

            {/* Right column — 2 rows × 2 cols */}
            <div className="poster-right-col">

              {/* Row 1 */}
              <div className="poster-row">

                {/* Card 2 — SEO */}
                <div className="poster-card">
                  <div className="poster-img-wrap">
                    <div className="poster-img" style={{ background: POSTER_GRADIENTS.seo }}>
                      <PosterVisualSeo />
                    </div>
                    <div className="poster-shimmer" />
                  </div>
                  <div className="poster-info">
                    <span className="poster-chip poster-chip--seo">SEO</span>
                    <h4 className="poster-name">SEO Specialist</h4>
                    <p className="poster-role">Search &amp; Organic Growth</p>
                  </div>
                  <div className="poster-number">02</div>
                </div>

                {/* Card 3 — Design */}
                <div className="poster-card">
                  <div className="poster-img-wrap">
                    <div className="poster-img" style={{ background: POSTER_GRADIENTS.design }}>
                      <PosterVisualDesign />
                    </div>
                    <div className="poster-shimmer" />
                  </div>
                  <div className="poster-info">
                    <span className="poster-chip poster-chip--design">Design</span>
                    <h4 className="poster-name">UI/UX Designer</h4>
                    <p className="poster-role">Design &amp; Wireframes</p>
                  </div>
                  <div className="poster-number">03</div>
                </div>

                {/* Card 4 — Content */}
                <div className="poster-card">
                  <div className="poster-img-wrap">
                    <div className="poster-img" style={{ background: POSTER_GRADIENTS.content }}>
                      <PosterVisualContent />
                    </div>
                    <div className="poster-shimmer" />
                  </div>
                  <div className="poster-info">
                    <span className="poster-chip poster-chip--content">Content</span>
                    <h4 className="poster-name">Content Writer</h4>
                    <p className="poster-role">Copy &amp; Strategy</p>
                  </div>
                  <div className="poster-number">04</div>
                </div>

              </div>{/* /row 1 */}

              {/* Row 2 */}
              <div className="poster-row">

                {/* Card 5 — Video */}
                <div className="poster-card">
                  <div className="poster-img-wrap">
                    <div className="poster-img" style={{ background: POSTER_GRADIENTS.video }}>
                      <PosterVisualVideo />
                    </div>
                    <div className="poster-shimmer" />
                  </div>
                  <div className="poster-info">
                    <span className="poster-chip poster-chip--video">Video</span>
                    <h4 className="poster-name">Video Editor</h4>
                    <p className="poster-role">Reels &amp; Brand Films</p>
                  </div>
                  <div className="poster-number">05</div>
                </div>

                {/* Card 6 — Ads */}
                <div className="poster-card">
                  <div className="poster-img-wrap">
                    <div className="poster-img" style={{ background: POSTER_GRADIENTS.ads }}>
                      <PosterVisualAds />
                    </div>
                    <div className="poster-shimmer" />
                  </div>
                  <div className="poster-info">
                    <span className="poster-chip poster-chip--ads">Ads</span>
                    <h4 className="poster-name">Ads Manager</h4>
                    <p className="poster-role">Meta &amp; Google Ads</p>
                  </div>
                  <div className="poster-number">06</div>
                </div>

                {/* Card 7 — Analytics */}
                <div className="poster-card">
                  <div className="poster-img-wrap">
                    <div className="poster-img" style={{ background: POSTER_GRADIENTS.analytics }}>
                      <PosterVisualAnalytics />
                    </div>
                    <div className="poster-shimmer" />
                  </div>
                  <div className="poster-info">
                    <span className="poster-chip poster-chip--analytics">Analytics</span>
                    <h4 className="poster-name">Data Analyst</h4>
                    <p className="poster-role">KPI &amp; Reporting</p>
                  </div>
                  <div className="poster-number">07</div>
                </div>

              </div>{/* /row 2 */}

            </div>{/* /poster-right-col */}
          </div>{/* /poster-grid */}

          {/* ── Bottom strip ── */}
          <div className="poster-strip" data-reveal="true">
            <div className="poster-strip-item">
              <span className="poster-strip-num">Pan-India</span>
              <span className="poster-strip-label">Coverage</span>
            </div>
            <span className="poster-strip-dot">✦</span>
            <div className="poster-strip-item">
              <span className="poster-strip-num">48hr</span>
              <span className="poster-strip-label">Turnaround</span>
            </div>
            <span className="poster-strip-dot">✦</span>
            <div className="poster-strip-item">
              <span className="poster-strip-num">NDA</span>
              <span className="poster-strip-label">Every Project</span>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════ FEATURED WORK ══════════ */}
      <section className="section-padding" style={{ background: "var(--bg-2)" }} id="work-preview">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }} data-reveal="true">
            <div>
              <span className="label-tag">Selected Work</span>
              <h2>Results That <span className="gradient-heading">Speak</span></h2>
            </div>
            <Link href="/portfolio" className="btn btn-outline btn-magnetic">
              View All Projects <span className="arrow">→</span>
            </Link>
          </div>

          <div className="grid-3" data-reveal="true">
            {[
              {
                src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=560&fit=crop&crop=center&q=90",
                alt: "SkinCare Brand SEO",
                pill: "SEO", pillCls: "pill-red",
                title: "SkinCare Brand SEO",
                result: "↑ 340% Organic Traffic in 4 Months",
                desc: "340% organic traffic growth in 4 months through strategic SEO and content pipeline.",
              },
              {
                src: "https://images.unsplash.com/photo-1448630360428-65456885c650?w=800&h=560&fit=crop&crop=center&q=90",
                alt: "Real Estate Google Ads",
                pill: "Ads", pillCls: "pill-blue",
                title: "Real Estate Google Ads",
                result: "₹2.8L Revenue from ₹40K Spend",
                desc: "₹2.8L revenue from ₹40K spend — Google Ads campaign for real estate brand.",
              },
              {
                src: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=560&fit=crop&crop=center&q=90",
                alt: "Yoga Studio Reels",
                pill: "Video", pillCls: "pill-violet",
                title: "Yoga Studio Reels",
                result: "12 Viral Reels · 2.3M Views",
                desc: "12 viral reels, 2.3M combined views for a yoga studio's social media campaign.",
              },
            ].map(({ src, alt, pill, pillCls, title, result, desc }) => (
              <div key={title} className="project-card">
                <div className="project-visual">
                  <img src={src} alt={alt} className="project-visual-img" />
                  <div className="project-overlay">
                    <p>{desc}</p>
                    <Link href="/portfolio" className="btn btn-primary" style={{ fontSize: "0.82rem", padding: "0.55rem 1.3rem" }}>
                      View Case Study
                    </Link>
                  </div>
                </div>
                <div className="project-info">
                  <span className={`pill ${pillCls}`} style={{ marginBottom: "0.5rem" }}>{pill}</span>
                  <h4>{title}</h4>
                  <p className="project-result">{result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ TESTIMONIALS PREVIEW ══════════ */}
      <section className="section-padding" id="testimonials-preview">
        <div className="container text-center">
          <span className="label-tag" data-reveal="true">Client Love</span>
          <h2 data-reveal="true">What They <span className="gradient-heading-cosmic">Say</span></h2>
          <p style={{ maxWidth: "480px", margin: "0.75rem auto 2.5rem" }} data-reveal="true">
            Real results, real feedback from the founders and teams I&apos;ve worked with.
          </p>

          <div className="grid-3" data-reveal="true">
            {[
              { letter: "S", grad: "var(--grad-fire)",   name: "Santhosh", business: "Gym",         location: "Coimbatore", quote: "Poornesh transformed our digital presence. Our organic traffic 4x'd and the leads keep coming. Best investment we made this year." },
              { letter: "A", grad: "var(--grad-warm)",   name: "Aamila",   business: "Boutique",    location: "Tirupur",    quote: "Finally, a marketer who thinks like a business owner. Data-driven, transparent, and genuinely invested in our growth." },
              { letter: "K", grad: "var(--grad-gold)",   name: "Kiran",    business: "Real Estate", location: "Erode",      quote: "Working with Poornesh feels like having a full marketing team. Strategic, creative, and always responsive. Highly recommend." },
            ].map(({ letter, grad, name, business, location, quote }) => (
              <div key={name} className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>
                <span className="quote-mark">&ldquo;</span>
                <p className="testimonial-quote">{quote}</p>
                <div className="testimonial-author">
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
                    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
                  }}>
                    {letter}
                  </div>
                  <div>
                    <p className="author-name" style={{ fontWeight: 700 }}>{name}</p>
                    <p className="author-role">{business} &middot; {location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "2rem" }} data-reveal="true">
            <Link href="/testimonials" className="btn btn-outline btn-magnetic">
              Read All Testimonials <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ BLOG PREVIEW ══════════ */}
      <section className="section-padding" style={{ background: "var(--bg-2)" }} id="blog-preview">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }} data-reveal="true">
            <div>
              <span className="label-tag">Insights</span>
              <h2>From the <span className="gradient-heading-ocean">Blog</span></h2>
            </div>
            <Link href="/blog" className="btn btn-outline btn-magnetic">
              All Articles <span className="arrow">→</span>
            </Link>
          </div>

          <div className="grid-3" data-reveal="true">
            {[
              { grad: "var(--grad-fire)",    pillCls: "pill-red",    pill: "SEO",      title: "The 2026 SEO Playbook: What Actually Works",       meta: "Poornesh · Feb 2026 · 8 min", excerpt: "Forget outdated tactics. Here are the strategies driving real organic growth this year." },
              { grad: "var(--grad-warm)",    pillCls: "pill-blue",   pill: "Ads",      title: "How I Achieved 5x ROAS on a ₹10L/Month Budget",    meta: "Poornesh · Jan 2026 · 12 min", excerpt: "Breaking down the exact campaign structure, audiences, and creative strategy that worked." },
              { grad: "var(--grad-sunset)",  pillCls: "pill-violet", pill: "Strategy", title: "Why Your Content Strategy Isn't Working (Fix It)", meta: "Poornesh · Dec 2024 · 10 min", excerpt: "Most brands create content without a system. Here's the framework I use for every client." },
            ].map(({ grad, pillCls, pill, title, meta, excerpt }) => (
              <div key={title} className="blog-card">
                <div className="blog-card-stripe" style={{ background: grad }} />
                <div className="blog-card-body">
                  <span className={`pill ${pillCls}`}>{pill}</span>
                  <h4>{title}</h4>
                  <p className="blog-meta">By {meta} read</p>
                  <p className="blog-excerpt">{excerpt}</p>
                  <Link href="/contact" className="blog-link">Read More <span className="arrow">→</span></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <CtaSection />

    </main>
  );
}

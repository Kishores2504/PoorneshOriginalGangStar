import Link from "next/link";
import { Metadata } from "next";
import CtaSection from "@/components/CtaSection";
import ExperienceConsole from "@/components/ExperienceConsole";
import AboutImage from "../../../public/images/system thinks it’s real.jpg"
export const metadata: Metadata = {
  title: "About Poornesh S | Digital Marketing Professional — My Story",
  description:
    "Poornesh S is more than a digital marketer — a business-minded growth partner who learned real-world business operations before entering digital marketing.",
  alternates: { canonical: "https://poornesh.in/about" },
};

export default function About() {
  return (
    <main className="ab-root">

      {/* ══════════ S1 — HERO ══════════ */}
      <section className="ab-hero">

        <div className="container ab-hero-wrap">

          {/* ── LEFT — text ── */}
          <div className="ab-hero-text">
            <span className="label-tag">The Person Behind the Strategy</span>

            <h1 className="ab-hero-title">
              More Than a<br />
              Digital Marketer.<br />
              <span className="animated-gradient-text">A Business-Minded<br />Growth Partner.</span>
            </h1>

            <p className="ab-hero-sub">
              I didn't start my journey behind a laptop. I started on the ground —
              learning how businesses really operate, how customers think, and
              what it takes to build something from nothing.
            </p>
            <p className="ab-hero-sub" style={{ marginTop: "0.75rem" }}>
              Today, I bring that real-world experience into every strategy
              I build for your brand.
            </p>

            <div className="ab-hero-cta">
              <Link href="/portfolio" className="btn btn-primary btn-magnetic">
                View My Work <span className="arrow">→</span>
              </Link>
              <Link href="/contact" className="btn btn-outline btn-magnetic">
                Let's Talk
              </Link>
            </div>

            {/* mini stats */}
            {/* <div className="ab-hero-mini-stats">
              {[
                { n: "30+", l: "Projects" },
                { n: "10+", l: "Active" },
                { n: "30+", l: "Clients" },
                { n: "3+",  l: "Years" },
              ].map(({ n, l }) => (
                <div key={l} className="ab-ms">
                  <span className="ab-ms-n">{n}</span>
                  <span className="ab-ms-l">{l}</span>
                </div>
              ))}
            </div> */}
          </div>

          {/* ── RIGHT — orbit diagram ── */}
          <div className="ab-orbit-wrap">
            <img src={AboutImage.src} alt="" />
          </div>
        </div>
      </section>

      {/* ══════════ S2 — MY STORY ══════════ */}
      <section className="section-padding ab-story-section">
        <div className="container">

          {/* ── TOP ROW: Copy + Quote Card side-by-side ── */}
          <div className="ab-story-top">
            <div className="ab-story-copy" data-reveal="left">
              <span className="label-tag">My Story</span>
              <h2>Built from the <span className="gradient-heading">Ground Up</span></h2>
              <p>
                At the age of 18, I stepped into the working world with one goal:
                to learn, grow, and create a better future. My journey began far
                away from digital marketing.
              </p>
              <p>
                Over the years I worked in different industries and roles. Every job
                taught me something valuable — discipline, communication, customer
                behavior, and how businesses survive, grow, and sometimes fail.
              </p>
              <p>
                While many people only see the marketing side of a business, I had
                the opportunity to understand what happens <em>behind the scenes</em>.
                Those experiences became my real-world business education.
              </p>

              {/* Lesson tags */}
              <div className="ab-lesson-tags">
                {["Discipline","Communication","Customer Behavior","Business Operations","Resilience","Street Smarts"].map(t => (
                  <span key={t} className="ab-lesson-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="ab-story-quote-card" data-reveal="right">
              <div className="ab-story-card">
                <div className="ab-story-card-top">
                  <span className="ab-story-age">Age 18</span>
                  <span className="ab-story-tag">Where it began</span>
                </div>
                <p className="ab-story-quote">
                  &ldquo;I stepped into the working world with one goal — to learn, grow,
                  and create a better future.&rdquo;
                </p>
                <div className="ab-story-card-stat-row">
                  {[
                    { n: "9+", l: "Industries" },
                    { n: "3+", l: "Years of Hustle" },
                  ].map(({ n, l }) => (
                    <div key={l} className="ab-story-card-stat">
                      <span className="ab-story-card-stat-n">{n}</span>
                      <span className="ab-story-card-stat-l">{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── BOTTOM: Interactive Experience Console ── */}
          <ExperienceConsole />

        </div>
      </section>

      {/* ══════════ S3 — WHAT TRAVELLING TAUGHT ME ══════════ */}
      <section className="section-padding" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: "3.5rem" }} data-reveal="true">
            <span className="label-tag">Beyond the Workplace</span>
            <h2>Lessons Beyond the <span className="gradient-heading-ocean">Workplace</span></h2>
            <p style={{ maxWidth: "560px", margin: "0.75rem auto 0" }}>
              Working in different environments and travelling to different locations
              exposed me to a wide variety of businesses, people, and industries.
            </p>
          </div>

          <div className="ab-obs-grid" data-reveal="true">
            {[
              { icon: "👁️",  h: "Customer Attraction",     p: "How local businesses attract and retain customers through trust and presence." },
              { icon: "🚀",  h: "Growth Patterns",          p: "Why some businesses grow faster than others — and the real drivers behind it." },
              { icon: "🎨",  h: "Branding Power",           p: "The importance of branding and presentation in building perceived value." },
              { icon: "💬",  h: "Customer Experience",      p: "How customer experience directly affects sales, referrals, and loyalty." },
              { icon: "📍",  h: "Location & Visibility",    p: "The impact of location, signage, and physical presence on business growth." },
              { icon: "🤝",  h: "Trust in Business",        p: "The power of trust — how businesses that earn it grow sustainably." },
            ].map(({ icon, h, p }) => (
              <div key={h} className="ab-obs-card">
                <div className="ab-obs-icon">{icon}</div>
                <h4>{h}</h4>
                <p>{p}</p>
              </div>
            ))}
          </div>

          <p className="ab-obs-footer" data-reveal="true">
            These experiences helped me develop a broader understanding of business growth
            — <strong>beyond textbooks and courses.</strong>
          </p>
        </div>
      </section>

      {/* ══════════ S4 — WHY DIGITAL MARKETING ══════════ */}
      <section className="section-padding ab-why-section">
        <div className="container">
          <div className="ab-why-inner">
            <div className="ab-why-left" data-reveal="left">
              <span className="label-tag">The Turning Point</span>
              <h2>Why I Chose <span className="gradient-heading-cosmic">Digital Marketing</span></h2>
              <p>I always dreamed of building multiple businesses. But I realized something important.</p>
              <div className="ab-insight-block">
                <span className="ab-insight-num">01</span>
                <p>One person cannot run every business.</p>
              </div>
              <div className="ab-insight-block">
                <span className="ab-insight-num">02</span>
                <p>However, one person <em>can</em> help many businesses grow.</p>
              </div>
              <p style={{ marginTop: "1.5rem" }}>
                Digital marketing gave me the opportunity to combine my passion for
                business, creativity, strategy, and problem-solving into one profession.
              </p>
              <p>
                Today, I don't see myself as someone who simply runs advertisements.
                I see myself as a <strong style={{ color: "var(--a1)" }}>growth partner for businesses</strong>.
                Because when my clients grow — I grow with them.
              </p>
            </div>

            <div className="ab-why-right" data-reveal="right">
              <div className="ab-why-visual">
                <div className="ab-why-ring ab-why-ring-1" />
                <div className="ab-why-ring ab-why-ring-2" />
                <div className="ab-why-ring ab-why-ring-3" />
                <div className="ab-why-center">
                  <span className="ab-why-emoji">🎯</span>
                  <span className="ab-why-center-label">Growth Partner</span>
                </div>
                {/* Orbiting skills */}
                {[
                  { label: "Business",   deg: 0   },
                  { label: "Creativity", deg: 60  },
                  { label: "Strategy",   deg: 120 },
                  { label: "Data",       deg: 180 },
                  { label: "Empathy",    deg: 240 },
                  { label: "Execution",  deg: 300 },
                ].map(({ label, deg }) => (
                  <div
                    key={label}
                    className="ab-why-orbit-node"
                    style={{ "--deg": `${deg}deg` } as React.CSSProperties}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ S5 — HOW I HELP ══════════ */}
      <section className="section-padding" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: "3.5rem" }} data-reveal="true">
            <span className="label-tag">Full-Spectrum Help</span>
            <h2>I Think Beyond <span className="gradient-heading">Marketing</span></h2>
            <p style={{ maxWidth: "540px", margin: "0.75rem auto 0" }}>
              Most marketers focus only on online promotion. I focus on the
              entire business growth journey.
            </p>
          </div>

          <div className="ab-svc-bento" data-reveal="true">
            {[
              { icon: "📊", h: "Business Analysis",            p: "Understanding the business model, market position, competitors, and growth opportunities.", accent: "#FF5E14" },
              { icon: "🎨", h: "Branding Strategy",            p: "Building a strong and memorable brand identity that customers trust and recognise.", accent: "#FF8C00" },
              { icon: "📍", h: "Location Visibility",          p: "Helping businesses improve visibility and attract the right local audience.", accent: "#FFB347" },
              { icon: "🏪", h: "Customer Experience",          p: "Insights that improve customer impressions, engagement, and retention.", accent: "#FF5E14" },
              { icon: "🪧", h: "Sign Boards & Outdoor",        p: "Ensuring businesses are visible both online and offline through cohesive branding.", accent: "#FF8C00" },
              { icon: "✏️", h: "Creative Design",              p: "Posters, social media creatives, promotional materials, and branding assets.", accent: "#FFB347" },
              { icon: "📱", h: "Digital Marketing",            p: "SEO, Social Media, Paid Advertising, Content Strategy, and Lead Generation.", accent: "#FF5E14", wide: true },
              { icon: "🔭", h: "Growth Strategy",              p: "Creating systems and strategies that help businesses scale sustainably.", accent: "#FF8C00" },
              { icon: "📧", h: "Email Marketing",              p: "Automated sequences, newsletters and drip campaigns that nurture leads and drive repeat purchases.", accent: "#FFB347" },
              { icon: "🤝", h: "Influencer & PR",              p: "Brand collaborations, influencer outreach and ORM to build trust and expand reach.", accent: "#FF5E14" },
              { icon: "🌐", h: "Website Strategy",             p: "Landing page planning, conversion optimisation and user experience that turns visitors into customers.", accent: "#FF8C00" },
            ].map(({ icon, h, p, accent, wide }) => (
              <div key={h} className={`ab-svc-card${wide ? " ab-svc-card--wide" : ""}`} style={{ "--accent": accent } as React.CSSProperties}>
                <div className="ab-svc-icon-wrap">
                  <span className="ab-svc-icon">{icon}</span>
                </div>
                <h4>{h}</h4>
                <p>{p}</p>
                <div className="ab-svc-glow" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ S6 — MY APPROACH ══════════ */}
      <section className="section-padding ab-approach-section">
        <div className="container">
          <div className="ab-approach-grid">
            <div data-reveal="left">
              <span className="label-tag">My Process</span>
              <h2>How I <span className="gradient-heading-forest">Work</span></h2>
              <p>I approach every project as if it were my own business.</p>
              <p>
                Before running campaigns or creating content, I focus on deep
                understanding — because strategy without context is just noise.
              </p>
              <p>
                My goal is not just to generate likes or followers. My goal is to
                help businesses create <strong style={{ color: "var(--a1)" }}>real, measurable results</strong>.
              </p>
            </div>

            <div className="ab-approach-steps" data-reveal="right">
              {[
                { n: "01", label: "The Business",     desc: "Business model, revenue streams, and goals" },
                { n: "02", label: "The Audience",     desc: "Who they are, what they need, how they decide" },
                { n: "03", label: "The Competition",  desc: "Who else is competing and how" },
                { n: "04", label: "The Strengths",    desc: "What unique advantages can we amplify" },
                { n: "05", label: "The Opportunity",  desc: "Gaps in the market we can own" },
              ].map(({ n, label, desc }) => (
                <div key={n} className="ab-approach-step">
                  <span className="ab-approach-n">{n}</span>
                  <div className="ab-approach-text">
                    <span className="ab-approach-label">{label}</span>
                    <span className="ab-approach-desc">{desc}</span>
                  </div>
                  <div className="ab-approach-bar" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ S7 — VALUES ══════════ */}
      <section className="section-padding" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: "3.5rem" }} data-reveal="true">
            <span className="label-tag">Core Beliefs</span>
            <h2>What I <span className="gradient-heading-solar">Believe</span></h2>
          </div>
          <div className="ab-values-grid" data-reveal="true">
            {[
              { icon: "📚", h: "Learn Continuously",   p: "Every experience teaches something valuable. I never stop learning." },
              { icon: "🏢", h: "Think Like an Owner",  p: "Treat every client project as my own business — with full commitment." },
              { icon: "📈", h: "Focus on Results",     p: "Growth matters more than vanity metrics. Results are the only scorecard." },
              { icon: "🤝", h: "Build Relationships",  p: "Long-term partnerships create long-term success for everyone." },
              { icon: "🔄", h: "Stay Adaptable",       p: "Markets change. Strategies must evolve. Rigidity kills growth." },
              { icon: "🌱", h: "Grow Together",        p: "Success is strongest when both client and partner benefit equally." },
            ].map(({ icon, h, p }) => (
              <div key={h} className="ab-value-card">
                <div className="ab-value-icon-wrap">
                  <span className="ab-value-icon">{icon}</span>
                </div>
                <h4>{h}</h4>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ S8 — TIMELINE ══════════ */}
      <section className="section-padding ab-tl-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: "4rem" }} data-reveal="true">
            <span className="label-tag">The Journey</span>
            <h2>My Journey <span className="gradient-heading-cosmic">So Far</span></h2>
          </div>

          <div className="ab-tl-wrap">
            <div className="ab-tl-line" aria-hidden="true" />
            {[
              { side: "left",  icon: "🌅", label: "Age 18",    text: "Started working and exploring different industries with a hunger to grow." },
              { side: "right", icon: "🏍️", label: "Mechanic",  text: "Worked as a Mechanic — learned precision, patience, and hands-on problem solving." },
              { side: "left",  icon: "🛡️", label: "Security / Bouncer",  text: "Worked in Security — learned responsibility, professionalism, and trust." },
              { side: "right", icon: "🍽️", label: "Catering",  text: "Worked in Catering — learned teamwork, execution under pressure, and customer satisfaction." },
              { side: "left",  icon: "📦", label: "Delivery & Courier", text: "Handled delivery and courier logistics, mastering time management and efficiency." },
              { side: "right", icon: "🎧", label: "DJing", text: "Managed events as a DJ, understanding crowd psychology and entertainment." },
              { side: "left",  icon: "🏋️", label: "Fitness Trainer",  text: "Coached clients as a Fitness Trainer, developing motivation and leadership skills." },
              { side: "right", icon: "🚕", label: "Driver", text: "Worked as a Driver, maintaining focus, safety, and reliability on the road." },
              { side: "left",  icon: "🌏", label: "All-Rounder", text: "Adapted to various roles, building a versatile foundation for any challenge." },
              { side: "right", icon: "📱", label: "Digital Marketing", text: "Entered the Digital Marketing industry — combining all real-world lessons into strategy." },
              { side: "left",  icon: "🚀", label: "Today",      text: "Helping businesses grow through strategy, creativity, and data-driven marketing." },
            ].map(({ side, icon, label, text }, i) => (
              <div key={i} className={`ab-tl-item ab-tl-item--${side}`} data-reveal={side === "left" ? "left" : "right"}>
                <div className="ab-tl-card">
                  <div className="ab-tl-icon">{icon}</div>
                  <div>
                    <span className="ab-tl-label">{label}</span>
                    <p className="ab-tl-text">{text}</p>
                  </div>
                </div>
                <div className="ab-tl-dot" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ S9 — QUOTE ══════════ */}
      <section className="ab-quote-section">
        <div className="ab-quote-orb-1" />
        <div className="ab-quote-orb-2" />
        <div className="container" data-reveal="scale">
          <div className="ab-quote-wrap">
            <span className="ab-quote-mark">&ldquo;</span>
            <blockquote className="ab-quote-text">
              My journey didn't begin with marketing.<br />
              It began with learning people, businesses, and real-world challenges.<br />
              <span className="gradient-heading-cosmic">
                Today, I use those lessons to help businesses grow stronger, smarter, and faster.
              </span>
            </blockquote>
            <cite className="ab-quote-cite">— Poornesh S</cite>
          </div>
        </div>
      </section>

      {/* ══════════ S10 — FINAL CTA ══════════ */}
      <CtaSection
        labelTag="Ready?"
        heading="Let's Grow Your"
        highlight="Business Together"
        sub="Whether you're starting from scratch or looking to scale — I'm here to help you build a stronger brand, attract more customers, and create sustainable growth."
        primaryLabel="Let's Work Together"
        primaryHref="/contact"
        secondaryLabel="View Portfolio"
        secondaryHref="/portfolio"
      />
    </main>
  );
}

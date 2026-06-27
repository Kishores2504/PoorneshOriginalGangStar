import Link from "next/link";
import { Metadata } from "next";
import CtaSection from "@/components/CtaSection";

export const metadata: Metadata = {
  title: "My Process | Poornesh — How I Work",
  description:
    "Discover Poornesh's transparent 6-step digital marketing process — from discovery and strategy to execution, optimization, and reporting.",
  alternates: {
    canonical: "https://poornesh.in/process",
  },
};

export default function Process() {
  return (
    <main>
      {/* HERO */}
      <section className="process-hero">
        <div
          className="orb orb-3"
          style={{ top: "-10%", right: "-5%", opacity: "0.3" }}
        ></div>
        <div className="container">
          <div className="text-center" data-reveal="true">
            <span className="label-tag">How I Work</span>
            <h1>
              A Process Built for{" "}
              <span className="gradient-heading-forest">Results</span>
            </h1>
            <p style={{ maxWidth: "560px", margin: "1rem auto 0", fontSize: "18px" }}>
              No guesswork. No surprises. A clear, repeatable system that
              delivers every time.
            </p>
          </div>
        </div>
      </section>

      {/* PROCESS STEPS */}
      <section className="section-padding">
        <div className="container">
          <div className="process-steps">
            <div className="process-step" data-reveal="left">
              <div className="step-content">
                <div className="step-num">01</div>
                <h3>Discovery Call</h3>
                <p>
                  We start with a 30-minute no-commitment call. I learn about
                  your brand, goals, challenges, and budget. You ask me
                  anything. No sales pitch — just an honest conversation.
                </p>
                <div
                  style={{
                    marginTop: "1rem",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  <span className="pill pill-red">Brand audit</span>
                  <span className="pill pill-blue">Goal alignment</span>
                  <span className="pill pill-green">Budget discussion</span>
                </div>
              </div>
              <div className="step-center">
                <div
                  className="step-icon-circle"
                  style={{
                    background: "rgba(255,51,102,0.1)",
                    borderColor: "rgba(255,51,102,0.2)",
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.56 4.87 2 2 0 0 1 3.53 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.32a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div className="process-connector"></div>
              </div>
              <div className="step-empty"></div>
            </div>

            <div className="process-step" data-reveal="right">
              <div className="step-empty"></div>
              <div className="step-center">
                <div
                  className="step-icon-circle"
                  style={{
                    background: "rgba(0,102,255,0.1)",
                    borderColor: "rgba(0,102,255,0.2)",
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>
                </div>
                <div className="process-connector"></div>
              </div>
              <div className="step-content">
                <div className="step-num">02</div>
                <h3>Deep Research & Audit</h3>
                <p>
                  I audit your current digital presence, analyze competitors,
                  research your audience, and identify the biggest opportunities.
                  This takes 3-5 days and is the foundation of everything.
                </p>
                <div
                  style={{
                    marginTop: "1rem",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  <span className="pill pill-blue">Competitor analysis</span>
                  <span className="pill pill-violet">SEO audit</span>
                  <span className="pill pill-orange">Audience research</span>
                </div>
              </div>
            </div>

            <div className="process-step" data-reveal="left">
              <div className="step-content">
                <div className="step-num">03</div>
                <h3>Custom Strategy</h3>
                <p>
                  Based on the research, I build a tailored 90-day strategy with
                  clear goals, channels, timelines, and KPIs. You review it, we
                  refine it together, and then we lock it in.
                </p>
                <div
                  style={{
                    marginTop: "1rem",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  <span className="pill pill-green">90-day roadmap</span>
                  <span className="pill pill-red">KPI framework</span>
                  <span className="pill pill-blue">Channel mix</span>
                </div>
              </div>
              <div className="step-center">
                <div
                  className="step-icon-circle"
                  style={{
                    background: "rgba(0,204,136,0.1)",
                    borderColor: "rgba(0,204,136,0.2)",
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
                </div>
                <div className="process-connector"></div>
              </div>
              <div className="step-empty"></div>
            </div>

            <div className="process-step" data-reveal="right">
              <div className="step-empty"></div>
              <div className="step-center">
                <div
                  className="step-icon-circle"
                  style={{
                    background: "rgba(255,153,0,0.1)",
                    borderColor: "rgba(255,153,0,0.2)",
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
                <div className="process-connector"></div>
              </div>
              <div className="step-content">
                <div className="step-num">04</div>
                <h3>Execution</h3>
                <p>
                  This is where the work happens. Campaigns go live, content
                  gets published, ads start running. I handle everything — you
                  stay informed without being overwhelmed.
                </p>
                <div
                  style={{
                    marginTop: "1rem",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  <span className="pill pill-orange">Campaign launch</span>
                  <span className="pill pill-violet">Content creation</span>
                  <span className="pill pill-red">Creative production</span>
                </div>
              </div>
            </div>

            <div className="process-step" data-reveal="left">
              <div className="step-content">
                <div className="step-num">05</div>
                <h3>Monitor & Optimize</h3>
                <p>
                  I track every metric daily. What's working gets scaled. What's
                  not gets fixed or cut. Continuous optimization is what
                  separates good results from great ones.
                </p>
                <div
                  style={{
                    marginTop: "1rem",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  <span className="pill pill-blue">A/B testing</span>
                  <span className="pill pill-green">Bid optimization</span>
                  <span className="pill pill-red">CRO</span>
                </div>
              </div>
              <div className="step-center">
                <div
                  className="step-icon-circle"
                  style={{
                    background: "rgba(153,0,255,0.1)",
                    borderColor: "rgba(153,0,255,0.2)",
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                </div>
                <div className="process-connector"></div>
              </div>
              <div className="step-empty"></div>
            </div>

            <div className="process-step" data-reveal="right">
              <div className="step-empty"></div>
              <div className="step-center">
                <div
                  className="step-icon-circle"
                  style={{
                    background: "rgba(0,204,255,0.1)",
                    borderColor: "rgba(0,204,255,0.2)",
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
                </div>
              </div>
              <div className="step-content">
                <div className="step-num">06</div>
                <h3>Report & Scale</h3>
                <p>
                  Every Monday you get a performance report. Every month we have
                  a strategy call. When results are strong, we scale. When they
                  need work, we pivot. Transparent, always.
                </p>
                <div
                  style={{
                    marginTop: "1rem",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  <span className="pill pill-blue">Weekly reports</span>
                  <span className="pill pill-green">Monthly reviews</span>
                  <span className="pill pill-violet">Scale strategy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section
        className="section-padding"
        style={{ background: "var(--surface-2)" }}
      >
        <div className="container">
          <div
            className="text-center"
            style={{ marginBottom: "3rem" }}
            data-reveal="true"
          >
            <span className="label-tag">What's Included</span>
            <h2>
              What You Get When You <span className="gradient-heading">Work With Me</span>
            </h2>
          </div>
          <div className="grid-3" data-reveal="true">
            <div className="card-premium">
              <div className="stat-icon-wrap" style={{ margin: "0 0 1rem" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.56 4.87 2 2 0 0 1 3.53 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.32a16 16 0 0 0 6 6z"/></svg>
              </div>
              <h4>Direct Access</h4>
              <p>
                My personal WhatsApp number. Message me anytime — I respond
                within hours, not days.
              </p>
            </div>
            <div className="card-premium">
              <div className="stat-icon-wrap" style={{ margin: "0 0 1rem" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              </div>
              <h4>Weekly Reports</h4>
              <p>
                Every Monday, a clear performance report lands in your inbox. No
                jargon, just results.
              </p>
            </div>
            <div className="card-premium">
              <div className="stat-icon-wrap" style={{ margin: "0 0 1rem" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <h4>Monthly Strategy Calls</h4>
              <p>
                A 60-minute Zoom call every month to review performance, adjust
                strategy, and plan ahead.
              </p>
            </div>
            <div className="card-premium">
              <div className="stat-icon-wrap" style={{ margin: "0 0 1rem" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
              </div>
              <h4>Custom Dashboards</h4>
              <p>
                Live Looker Studio dashboards so you can see your numbers
                anytime, in real time.
              </p>
            </div>
            <div className="card-premium">
              <div className="stat-icon-wrap" style={{ margin: "0 0 1rem" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </div>
              <h4>NDA Protection</h4>
              <p>
                Your business data, strategies, and campaigns are always
                confidential. Always.
              </p>
            </div>
            <div className="card-premium">
              <div className="stat-icon-wrap" style={{ margin: "0 0 1rem" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              </div>
              <h4>48hr Turnaround</h4>
              <p>
                For most deliverables, you get a 48-hour turnaround. Urgent?
                I'll make it happen faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        labelTag="Step 1 of 6"
        heading="Ready to Start the"
        highlight="Process?"
        sub="Book your free discovery call and let's figure out exactly how to grow your brand — step by step."
        primaryLabel="Book Discovery Call"
        primaryHref="/contact"
        secondaryLabel="See Work Examples"
        secondaryHref="/portfolio"
      />
    </main>
  );
}

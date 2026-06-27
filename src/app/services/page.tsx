import Link from "next/link";
import { Metadata } from "next";
import ServiceTabs from "@/components/ServiceTabs";
import CtaSection from "@/components/CtaSection";

export const metadata: Metadata = {
  title: "Services | Poornesh — SEO, Ads, Design, Video & Brand Strategy",
  description:
    "Explore Poornesh's full suite of digital marketing services: SEO, Google Ads, Meta Ads, logo design, video editing, brand strategy, and business analysis.",
  alternates: {
    canonical: "https://poornesh.in/services",
  },
};

export default function Services() {
  return (
    <main>
      {/* HERO */}
      <section className="services-hero">
        <div
          className="orb orb-2"
          style={{ top: "-10%", left: "-5%", opacity: "0.3" }}
        ></div>
        <div className="container">
          <div className="text-center" data-reveal="true">
            <span className="label-tag">What I Offer</span>
            <h1>
              Full-Stack Digital{" "}
              <span className="gradient-heading-ocean">Marketing</span>
            </h1>
            <p style={{ maxWidth: "580px", margin: "1rem auto 0", fontSize: "18px" }}>
              From strategy to execution — every service you need to grow, under
              one expert roof.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES TABS */}
      <section className="section-padding">
        <div className="container">
          <ServiceTabs />
          
          {/* PRICING CALLOUT */}
          <div className="pricing-callout" data-reveal="true">
            <span className="label-tag">Transparent Pricing</span>
            <h3>Custom Packages for Every Budget</h3>
            <p>
              I don't believe in one-size-fits-all pricing. Every engagement is
              scoped based on your specific needs, goals, and budget. Let's talk
              and I'll give you an honest quote.
            </p>
            <Link href="/contact" className="btn btn-primary btn-magnetic">
              Get a Custom Quote <span className="arrow">→</span>
            </Link>
          </div>

          {/* FAQ */}
          <div data-reveal="true">
            <div className="text-center" style={{ marginBottom: "2.5rem" }}>
              <span className="label-tag">FAQ</span>
              <h2>
                Common <span className="gradient-heading">Questions</span>
              </h2>
            </div>
            <div className="faq-list">
              <div className="accordion-item">
                <div className="accordion-header">
                  How long does it take to see results from SEO?{" "}
                  <span className="accordion-icon">+</span>
                </div>
                <div className="accordion-body">
                  <p>
                    SEO is a long-term investment. You'll typically see initial
                    improvements in 60-90 days, with significant results in 4-6
                    months. I set realistic expectations from day one and track
                    progress transparently every week.
                  </p>
                </div>
              </div>
              <div className="accordion-item">
                <div className="accordion-header">
                  What's the minimum budget for Google/Meta Ads?{" "}
                  <span className="accordion-icon">+</span>
                </div>
                <div className="accordion-body">
                  <p>
                    I recommend a minimum ad spend of ₹15,000/month for Google
                    Ads and ₹10,000/month for Meta Ads to get statistically
                    meaningful data. My management fee is separate and depends
                    on the scope of work.
                  </p>
                </div>
              </div>
              <div className="accordion-item">
                <div className="accordion-header">
                  Do you work with businesses outside India?{" "}
                  <span className="accordion-icon">+</span>
                </div>
                <div className="accordion-body">
                  <p>
                    Yes! While I'm based in India, I work with clients globally.
                    All communication happens via WhatsApp, Zoom, or email —
                    timezone differences are never a problem.
                  </p>
                </div>
              </div>
              <div className="accordion-item">
                <div className="accordion-header">
                  How do you report results and communicate progress?{" "}
                  <span className="accordion-icon">+</span>
                </div>
                <div className="accordion-body">
                  <p>
                    You get a weekly performance report every Monday, a monthly
                    strategy review call, and 24/7 WhatsApp access for urgent
                    questions. No waiting, no guessing.
                  </p>
                </div>
              </div>
              <div className="accordion-item">
                <div className="accordion-header">
                  Can I hire you for just one service?{" "}
                  <span className="accordion-icon">+</span>
                </div>
                <div className="accordion-body">
                  <p>
                    Absolutely. You can hire me for a single service like SEO or
                    logo design, or for a full-stack engagement. I'm flexible
                    and will scope the project based on exactly what you need.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        labelTag="Let's Build Something"
        heading="Ready to Get"
        highlight="Started?"
        sub="Tell me about your brand and I'll map out exactly how to grow it — with real strategy, not guesswork."
        primaryLabel="Book a Free Strategy Call"
        primaryHref="/contact"
        secondaryLabel="View My Work"
        secondaryHref="/portfolio"
      />
    </main>
  );
}

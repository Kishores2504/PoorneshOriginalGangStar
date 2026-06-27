"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Service = {
  icon: string;
  title: string;
  tagline: string;
  desc: string;
  items: string[];
  badge?: string;
  accent: string;
};

const SERVICES: Service[] = [
  {
    icon: "🔍",
    title: "SEO",
    tagline: "Rank Higher. Get Found. Grow Organically.",
    desc: "I help your business rank on the first page of Google through proven on-page, off-page and technical SEO strategies — driving consistent, compounding traffic.",
    items: ["Technical SEO Audit", "On-Page Optimization", "Keyword Strategy", "Link Building", "Local SEO", "Monthly Reporting"],
    badge: "Most Popular",
    accent: "#FF5E14",
  },
  {
    icon: "🎯",
    title: "Google Ads",
    tagline: "Pay Only for Results. Scale What Works.",
    desc: "Search, Display, Shopping and YouTube campaigns built to maximize your ROAS. Every rupee tracked, every conversion counted.",
    items: ["Campaign Setup & Structure", "Keyword Research", "Ad Copy Writing", "Conversion Tracking", "A/B Testing", "Weekly Optimization"],
    accent: "#FF8C00",
  },
  {
    icon: "📘",
    title: "Meta Ads",
    tagline: "Reach the Right People. Drive Real Sales.",
    desc: "Scroll-stopping Facebook and Instagram ad campaigns with precise audience targeting, creative strategy and retargeting funnels.",
    items: ["Audience Research & Targeting", "Creative Strategy", "Retargeting Funnels", "A/B Testing", "Budget Optimization", "Performance Reporting"],
    accent: "#FF5E14",
  },
  {
    icon: "📣",
    title: "Social Media Marketing",
    tagline: "Build a Brand People Follow and Trust.",
    desc: "Strategic content calendars, platform management and community engagement that grow your audience and build real brand loyalty.",
    items: ["Content Calendar", "Platform Management", "Community Engagement", "Hashtag Strategy", "Analytics & Insights", "Monthly Reports"],
    accent: "#FFB347",
  },
  {
    icon: "🎨",
    title: "Creative Design",
    tagline: "Look Premium. Stand Out Everywhere.",
    desc: "Logo design, brand identity systems, social media visuals, poster design and all creative assets that make your brand impossible to ignore.",
    items: ["Logo Design", "Brand Identity System", "Social Media Creatives", "Poster & Banner Design", "Ad Creatives", "Brand Style Guide"],
    accent: "#FF8C00",
  },
  {
    icon: "🎬",
    title: "Video Production",
    tagline: "Tell Your Story. Capture Attention.",
    desc: "Reels, brand films, ad videos and professional editing that capture attention, build trust and drive viewers to take action.",
    items: ["Instagram Reels", "Brand Films", "Ad Video Production", "YouTube Videos", "Video Editing", "Thumbnail Design"],
    badge: "High Demand",
    accent: "#FF5E14",
  },
  {
    icon: "✍️",
    title: "Content Marketing",
    tagline: "Educate. Engage. Convert.",
    desc: "Strategic blog content, pillar pages and long-form articles that build authority, drive organic traffic and convert readers into customers.",
    items: ["Blog Strategy", "Long-Form Content", "Pillar Page Creation", "Content Distribution", "SEO Writing", "Editorial Calendar"],
    accent: "#FFB347",
  },
  {
    icon: "📧",
    title: "Email Marketing",
    tagline: "Nurture Leads. Drive Repeat Sales.",
    desc: "Automated email sequences, newsletters and drip campaigns that keep your audience engaged and convert leads into loyal customers.",
    items: ["Automation Flows", "Newsletter Campaigns", "List Building Strategy", "A/B Testing", "Deliverability Optimization", "Analytics"],
    accent: "#FF8C00",
  },
  {
    icon: "📊",
    title: "Business Analysis",
    tagline: "Understand Your Business. Make Smarter Decisions.",
    desc: "In-depth analysis of your business model, competitors, market position and growth opportunities — before spending a single rupee on marketing.",
    items: ["Market Research", "Competitor Analysis", "SWOT Analysis", "Audience Persona Mapping", "KPI Framework", "90-Day Strategy Roadmap"],
    accent: "#FF5E14",
  },
  {
    icon: "🌟",
    title: "Influencer & PR",
    tagline: "Amplify Your Brand Through Trust.",
    desc: "Strategic influencer collaborations, online reputation management and PR placements that build credibility and expand brand reach.",
    items: ["Influencer Identification", "Campaign Management", "ORM & Review Strategy", "Media Outreach", "Brand Collaborations", "ROI Reporting"],
    accent: "#FFB347",
  },
  {
    icon: "🔭",
    title: "Growth Strategy",
    tagline: "Build Systems That Scale.",
    desc: "End-to-end growth planning — from identifying opportunities to creating repeatable systems that help your business scale sustainably and profitably.",
    items: ["Growth Audit", "Channel Strategy", "Funnel Optimization", "Quarterly Roadmap", "Budget Allocation", "Monthly Strategy Reviews"],
    accent: "#FF8C00",
  },
  {
    icon: "🌐",
    title: "Website Strategy",
    tagline: "Turn Visitors Into Customers.",
    desc: "Landing page planning, conversion rate optimization and UX improvements that maximize the value of every visitor who lands on your site.",
    items: ["Landing Page Planning", "CRO Audit", "User Experience Review", "A/B Testing", "Heatmap Analysis", "Conversion Tracking"],
    accent: "#FF5E14",
  },
];

export default function ServiceTabs() {
  const [selected, setSelected] = useState<Service | null>(null);

  // Lock body scroll when modal open
  useEffect(() => {
    if (selected) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* ── Service Cards Grid ── */}
      <div className="svc-pg-grid">
        {SERVICES.map((svc) => (
          <button
            key={svc.title}
            className="svc-pg-card"
            onClick={() => setSelected(svc)}
            style={{ "--svc-accent": svc.accent } as React.CSSProperties}
            aria-label={`Learn more about ${svc.title}`}
          >
            {svc.badge && <span className="svc-pg-badge">{svc.badge}</span>}
            <div className="svc-pg-icon">{svc.icon}</div>
            <h3 className="svc-pg-title">{svc.title}</h3>
            <p className="svc-pg-tagline">{svc.tagline}</p>
            <ul className="svc-pg-pills">
              {svc.items.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <span className="svc-pg-cta">
              View Details <span className="svc-pg-arrow">→</span>
            </span>
          </button>
        ))}
      </div>

      {/* ── Modal Overlay ── */}
      {selected && (
        <div
          className="svc-modal-overlay"
          onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} service details`}
        >
          <div className="svc-modal" style={{ "--svc-accent": selected.accent } as React.CSSProperties}>

            {/* Close */}
            <button className="svc-modal-close" onClick={() => setSelected(null)} aria-label="Close">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>

            {/* Top accent bar */}
            <div className="svc-modal-bar" />

            {/* Header */}
            <div className="svc-modal-header">
              <span className="svc-modal-icon">{selected.icon}</span>
              <div>
                <h2 className="svc-modal-title">{selected.title}</h2>
                <p className="svc-modal-tagline">{selected.tagline}</p>
              </div>
            </div>

            {/* Description */}
            <p className="svc-modal-desc">{selected.desc}</p>

            {/* What's included */}
            <div className="svc-modal-includes">
              <span className="svc-modal-includes-label">What&apos;s Included</span>
              <ul className="svc-modal-list">
                {selected.items.map((item) => (
                  <li key={item}>
                    <span className="svc-modal-check">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="svc-modal-actions">
              <Link
                href={`/contact?service=${encodeURIComponent(selected.title)}`}
                className="svc-modal-btn-primary"
                onClick={() => setSelected(null)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                Fill the Contact Form
              </Link>
              <a
                href="tel:+919999999999"
                className="svc-modal-btn-secondary"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.56 4.87 2 2 0 0 1 3.53 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.32a16 16 0 0 0 6 6z"/></svg>
                Call Now — Free Consultation
              </a>
            </div>

            {/* Trust note */}
            <p className="svc-modal-trust">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display:"inline",verticalAlign:"middle",marginRight:"4px" }}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              Free strategy call · No commitment · Response within 24hrs
            </p>
          </div>
        </div>
      )}
    </>
  );
}
